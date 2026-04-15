# Guia de Deploy - VIP Leilões no Netlify

## Pré-requisitos

1. Conta no [Netlify](https://netlify.com)
2. Projeto Supabase configurado
3. Todos os arquivos do projeto

---

## Configuração do Netlify

### 1. Fazer Upload dos Arquivos

Você tem duas opções:

#### Opção A: Deploy via Git (Recomendado)
```bash
# Se você inicializar um repositório Git futuramente:
git init
git add .
git commit -m "Initial commit"
# Conectar ao Netlify via GitHub/GitLab/Bitbucket
```

#### Opção B: Deploy Manual (Drag & Drop)
1. Acesse [netlify.com](https://netlify.com)
2. Faça login
3. Clique em **"Add new site"** > **"Direct deploy"**
4. Arraste a pasta com todos os arquivos do projeto
5. O Netlify fará o deploy automaticamente

---

### 2. Configurar Variáveis de Ambiente

Após o deploy, configure as variáveis de ambiente:

1. No painel do Netlify, vá em **Site settings** > **Environment Variables**
2. Adicione as seguintes variáveis:

| Variável | Valor | Descrição |
|----------|-------|-----------|
| `ADMIN_EMAIL` | `leonardoferreira.ginde10@gmail.com` | Email do admin |
| `ADMIN_SENHA` | `Leo2026@` | Senha do admin |
| `SUPABASE_URL` | `https://nmodxfqgczpzkmgjtofm.supabase.co` | URL do projeto Supabase |
| `SUPABASE_ANON_KEY` | `(sua anon key)` | Chave pública do Supabase |

---

### 3. Arquivos Criados

O projeto agora inclui:

| Arquivo | Descrição |
|---------|-----------|
| [`netlify.toml`](netlify.toml) | Configuração do Netlify (build, headers de segurança) |
| [`netlify/functions/admin-auth.js`](netlify/functions/admin-auth.js) | Função serverless para autenticação segura do admin |
| [`supabase-config.js`](supabase-config.js) | Atualizado para usar variáveis de ambiente |

---

### 4. Verificar Funcionamento

1. Acesse a URL do seu site no Netlify
2. Teste o login de admin em [`admin-login.html`](admin-login.html)
3. Verifique no console (F12) se não há erros

---

## Estrutura do Projeto

```
vipleiloesatualizado/
├── netlify.toml                    # Configuração do Netlify
├── netlify/
│   └── functions/
│       └── admin-auth.js          # Função serverless (protegida)
├── supabase-config.js             # Configuração do Supabase (segura)
├── plans/
│   └── NETLIFY_SUPABASE_PLANO.md  # Plano original
├── *.html                         # Páginas do site
├── *.js                           # Scripts
├── *.css                          # Estilos
├── *.webp, *.jpg, *.png          # Imagens
└── *.pdf                          # Documentos
```

---

## Medidas de Segurança Implementadas

### ✅ Credenciais Protegidas
- As credenciais do admin agora estão no **backend** (função serverless)
- O frontend **nunca** vê a senha do admin
- Variáveis de ambiente no Netlify

### ✅ Headers de Segurança
O `netlify.toml` inclui:
- `X-Frame-Options: DENY` (evita clickjacking)
- `X-XSS-Protection` (proteção XSS)
- `Content-Security-Policy` (CSP)

### ✅ Autenticação Serverless
- A função `admin-auth.js` valida credenciais no servidor
- Retorna token de sessão
- Fallback apenas para desenvolvimento local

---

## Troubleshooting

### Erro: "netlify/functions not found"
- Certifique-se de que a pasta `netlify/functions` existe
- Verifique se o `netlify.toml` aponta para o diretório correto

### Erro: "Variáveis de ambiente não definidas"
- Configure as variáveis no painel do Netlify
- Reinicie o deploy após adicionar variáveis

### Erro: "CORS" no login de admin
- A função serverless inclui headers CORS
- Verifique se o deploy foi concluído com sucesso

---

## Próximos Passos (Sugeridos)

1. **Inicializar Git**: `git init` para versionar o projeto
2. **Configurar RLS no Supabase**: Ir no painel do Supabase > SQL Editor
3. **Fazer backup**: Baixar todos os arquivos do projeto

---

**Versão:** 1.0  
**Data:** 08/04/2026  
**Projeto:** VIP Leilões