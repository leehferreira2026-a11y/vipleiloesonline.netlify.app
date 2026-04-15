// 1. Configuração do Supabase
const SUPABASE_URL = 'https://nmodxfqgczpzkmgjtofm.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_KSFzfO7mXGmy5Qn33U4e8w_h7sC5oiV';

// 2. Inicialização do cliente Supabase
let supabase = null;

if (typeof window !== 'undefined') {
    if (window.supabase) {
        supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    } else if (typeof supabase !== 'undefined') {
        supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    } else {
        console.error("⚠️ Alerta: Biblioteca Supabase não carregada. Verifique a tag <script> do Supabase.");
    }
}

// Função para criar hash de senha usando SHA-256
async function hashSenha(senha) {
    const encoder = new TextEncoder();
    const data = encoder.encode(senha);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Função para cadastrar usuário
async function cadastrarUsuario(userData) {
    if (!supabase) throw new Error("Cliente Supabase não inicializado.");

    const dbData = {};
    
    // Validações básicas
    if (!userData.email || !userData.senha || !userData.nome) {
        throw new Error('Email, senha e nome são obrigatórios');
    }

    dbData.email = userData.email.toLowerCase().trim();
    dbData.nome = userData.nome.trim();
    dbData.senha_hash = await hashSenha(userData.senha);

    // Mapeamento dinâmico
    const camposOpcionais = [
        'telefone', 'endereco', 'cidade', 'estado', 'data_nascimento', 
        'tipo_usuario', 'rg', 'cpf', 'cnpj', 'cep', 'bairro', 'numero',
        'razao_social', 'nome_fantasia', 'inscricao_estadual', 
        'inscricao_municipal', 'apelido', 'telefone_fixo'
    ];

    camposOpcionais.forEach(campo => {
        if (userData[campo]) dbData[campo] = userData[campo];
    });

    dbData.data_cadastro = new Date().toISOString();

    try {
        const { data, error } = await supabase
            .from('usuarios')
            .insert([dbData]) // Mantido como array (boa prática do Supabase)
            .select();
        
        if (error) {
            if (error.code === '23505') throw new Error('Este email já está cadastrado');
            if (error.code === '42501') throw new Error('Erro de permissão no Supabase. Ative o RLS ou crie uma política de INSERT.');
            if (error.code === '42P01') throw new Error('Tabela "usuarios" não existe no banco.');
            throw new Error(error.message);
        }
        
        return data;
    } catch (err) {
        console.error('Erro no cadastro:', err);
        throw err;
    }
}

// Função para buscar usuário por email
async function buscarUsuarioPorEmail(email) {
    if (!supabase) throw new Error("Cliente Supabase não inicializado.");
    if (!email) throw new Error('Email é obrigatório para busca');
    
    const { data, error } = await supabase
        .from('usuarios')
        .select('*')
        .eq('email', email.toLowerCase().trim());
    
    if (error) throw new Error(error.message);
    return data || [];
}

// Função para fazer login
async function fazerLogin(email, senha) {
    if (!email || !senha) throw new Error('Email e senha são obrigatórios');
    
    const usuarios = await buscarUsuarioPorEmail(email);
    
    if (usuarios.length === 0) {
        throw new Error('Usuário não encontrado. Verifique seu email.');
    }
    
    const usuario = usuarios[0];
    const senhaHash = await hashSenha(senha);
    
    // Validação de senha segura
    if (usuario.senha_hash && usuario.senha_hash !== senhaHash) {
        throw new Error('Senha incorreta');
    }
    
    // Compatibilidade com senhas antigas (caso você ainda tenha usuários antigos)
    if (!usuario.senha_hash && usuario.senha !== senha) {
        throw new Error('Senha incorreta');
    }
    
    return {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        telefone: usuario.telefone,
        tipo_usuario: usuario.tipo_usuario
    };
}

// ⚠️ ATENÇÃO: Esta função agora chama a função serverless do Netlify
// As credenciais do admin estão protegidas no backend
async function verificarAdmin(email, senha) {
    if (!email || !senha) {
        return { success: false, admin: false, error: 'Email e senha são obrigatórios' };
    }
    
    try {
        // Chamar a função serverless do Netlify
        const response = await fetch('/.netlify/functions/admin-auth', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, senha })
        });
        
        const data = await response.json();
        
        if (data.success) {
            // Armazenar token de sessão
            localStorage.setItem('admin_token', data.token);
            localStorage.setItem('admin_email', data.email);
            return { 
                success: true, 
                admin: true, 
                email: data.email,
                token: data.token
            };
        }
        
        return { success: false, admin: false, error: data.error || 'Credenciais inválidas' };
        
    } catch (error) {
        console.error('Erro na verificação de admin:', error);
        return { success: false, admin: false, error: 'Erro ao verificar credenciais. Tente novamente mais tarde.' };
    }
}

// Função para atualizar dados do usuário
async function atualizarUsuario(id, userData) {
    if (!supabase) throw new Error("Cliente Supabase não inicializado.");
    
    const { data, error } = await supabase
        .from('usuarios')
        .update(userData)
        .eq('id', id)
        .select();
    
    if (error) throw new Error(error.message);
    return data;
}

// Função para deletar usuário
async function deletarUsuario(id) {
    if (!supabase) throw new Error("Cliente Supabase não inicializado.");
    
    const { error } = await supabase
        .from('usuarios')
        .delete()
        .eq('id', id);
    
    if (error) throw new Error(error.message);
}

// Função para listar todos os usuários
async function listarUsuarios() {
    if (!supabase) throw new Error("Cliente Supabase não inicializado.");
    
    const { data, error } = await supabase
        .from('usuarios')
        .select('*');
    
    if (error) throw new Error(error.message);
    return data || [];
}

// Exportar funções para o escopo global do navegador
window.SupabaseAPI = {
    cadastrarUsuario,
    buscarUsuarioPorEmail,
    fazerLogin,
    verificarAdmin,
    atualizarUsuario,
    deletarUsuario,
    listarUsuarios,
    hashSenha,
    SUPABASE_URL,
    SUPABASE_ANON_KEY,
    supabase // Exporta a instância única
};

console.log('🚀 SupabaseAPI carregado com sucesso!');