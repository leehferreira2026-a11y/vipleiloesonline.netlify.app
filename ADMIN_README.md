# Sistema Administrativo - VIP Leilões

## 📋 Visão Geral

Sistema web completo com login e painel administrativo para gerenciamento de usuários, lances e pagamentos via TED.

## 🔐 Acesso ao Sistema

### Login de Administrador

- **URL:** `admin-login.html`
- **E-mail:** `leonardoferreira.ginde10@gmail.com`
- **Senha:** `Leo2026@`

> ⚠️ **IMPORTANTE:** O sistema NÃO permite cadastro de administrador. O acesso é feito apenas com as credenciais acima.

## 🎯 Funcionalidades

### 1. Dashboard

- Visualização de estatísticas gerais
- Total de usuários cadastrados
- Total de lances realizados
- Lances arrematados
- Valor total em lances
- Últimos lances realizados

### 2. Gerenciamento de Usuários

- Listagem de todos os usuários cadastrados
- Visualização de detalhes completos:
  - Nome
  - CPF
  - Telefone
  - E-mail
  - Endereço
  - Cidade
  - Estado
  - CEP
  - Data de cadastro

### 3. Monitoramento de Lances

- Listagem de todos os lances realizados
- Visualização de detalhes do lance:
  - ID do lance
  - Usuário que realizou o lance
  - Veículo
  - Valor do lance
  - Status (Realizado, Pendente, Arrematado)
  - Data do lance
- Arrematação de lances

### 4. Sistema de Pagamento via TED

- Cadastro de dados bancários do recebedor:
  - Nome do titular
  - CPF/CNPJ
  - Banco
  - Agência
  - Conta
- Geração automática de instruções de pagamento
- Visualização de pagamentos pendentes

### 5. Configurações

- Alteração de credenciais do administrador:
  - E-mail
  - Senha

## 📁 Estrutura de Arquivos

```
├── admin-login.html      # Página de login do administrador
├── admin-painel.html     # Painel administrativo completo
├── admin-api.php         # API para gerenciamento de dados
├── admin-data.json       # Arquivo de dados (criado automaticamente)
└── ADMIN_README.md       # Este arquivo
```

## 🔧 Como Usar

### 1. Acesso Inicial

1. Acesse `admin-login.html`
2. Insira as credenciais:
   - E-mail: `admin@vipleiloes.com`
   - Senha: `admin123`
3. Clique em "Entrar"

### 2. Gerenciamento de Usuários

1. No painel, clique em "Usuários" no menu lateral
2. Visualize todos os usuários cadastrados
3. Clique em "Ver Detalhes" para ver informações completas

### 3. Monitoramento de Lances

1. No painel, clique em "Lances" no menu lateral
2. Visualize todos os lances realizados
3. Clique em "Ver Detalhes" para ver informações completas
4. Clique em "Arrematar" para marcar um lance como arrematado

### 4. Configuração de Pagamentos

1. No painel, clique em "Pagamentos" no menu lateral
2. Preencha os dados bancários:
   - Nome do titular
   - CPF/CNPJ
   - Banco
   - Agência
   - Conta
3. Clique em "Salvar Dados Bancários"

### 5. Alteração de Credenciais

1. No painel, clique em "Configurações" no menu lateral
2. Preencha os novos dados:
   - Novo e-mail (opcional)
   - Nova senha (opcional)
   - Confirmar nova senha
3. Clique em "Salvar Configurações"

## 🔒 Segurança

- O sistema utiliza autenticação baseada em sessão
- As credenciais são armazenadas localmente
- O acesso ao painel é restrito ao administrador
- Não é possível cadastrar novos administradores

## 💾 Armazenamento de Dados

Os dados são armazenados em formato JSON no arquivo `admin-data.json`, que é criado automaticamente na primeira execução.

### Estrutura do Arquivo de Dados

```json
{
  "usuarios": [
    {
      "id": "id_1234567890_abc123",
      "nome": "Nome do Usuário",
      "cpf": "000.000.000-00",
      "telefone": "(00) 00000-0000",
      "email": "usuario@email.com",
      "endereco": "Rua Example, 123",
      "cidade": "São Paulo",
      "estado": "SP",
      "cep": "00000-000",
      "dataCadastro": "2026-03-26 23:45:00"
    }
  ],
  "lances": [
    {
      "id": "id_1234567890_def456",
      "usuarioId": "id_1234567890_abc123",
      "usuarioNome": "Nome do Usuário",
      "veiculo": "Porsche Panamera 2026",
      "valor": 500000.00,
      "status": "arrematado",
      "data": "2026-03-26 23:50:00",
      "dataArrematacao": "2026-03-26 23:55:00"
    }
  ],
  "dadosBancarios": {
    "titular": "Nome do Titular",
    "cpfCnpj": "000.000.000-00",
    "banco": "Banco do Brasil",
    "agencia": "0000",
    "conta": "00000-0",
    "dataAtualizacao": "2026-03-26 23:45:00"
  },
  "configuracoes": {
    "email": "admin@vipleiloes.com",
    "senha": "admin123"
  }
}
```

## 📱 Responsividade

O sistema é totalmente responsivo e funciona em:
- Desktop
- Tablet
- Mobile

## 🎨 Interface

- Design moderno e limpo
- Cores profissionais (roxo e branco)
- Ícones intuitivos
- Animações suaves
- Feedback visual para ações

## 🔄 Fluxo de Trabalho

### Fluxo de Pagamento via TED

1. Usuário realiza um lance na página `Panamera.html`
2. Lance aparece no painel administrativo
3. Administrador arremata o lance
4. Sistema gera instruções de pagamento via TED
5. Usuário recebe:
   - Valor a pagar
   - Dados bancários do recebedor
   - Instruções claras para transferência

## 🛠️ Tecnologias Utilizadas

- **Front-end:**
  - HTML5
  - CSS3 (com Flexbox e Grid)
  - JavaScript (ES6+)
  - LocalStorage para armazenamento

- **Back-end:**
  - PHP 7.4+
  - JSON para armazenamento de dados

## 📝 Notas Importantes

1. **Credenciais Padrão:**
   - E-mail: `leonardoferreira.ginde10@gmail.com`
   - Senha: `Leo2026@`
   - Estas credenciais podem ser alteradas no painel

2. **Armazenamento:**
   - Os dados são armazenados localmente
   - O arquivo `admin-data.json` é criado automaticamente
   - Faça backup regular do arquivo de dados

3. **Segurança:**
   - Em ambiente de produção, utilize HTTPS
   - Considere utilizar banco de dados real
   - Implemente autenticação mais robusta

4. **Compatibilidade:**
   - Navegadores modernos (Chrome, Firefox, Safari, Edge)
   - Internet Explorer não é suportado

## 🆘 Solução de Problemas

### Não consigo fazer login

- Verifique se as credenciais estão corretas
- E-mail: `leonardoferreira.ginde10@gmail.com`
- Senha: `Leo2026@`
- Limpe o cache do navegador

### Dados não são salvos

- Verifique se o navegador permite LocalStorage
- Verifique se há espaço em disco
- Verifique permissões de escrita no servidor

### Página não carrega

- Verifique se todos os arquivos estão presentes
- Verifique se o servidor PHP está rodando
- Verifique o console do navegador para erros

## 📞 Suporte

Para dúvidas ou problemas, consulte a documentação ou entre em contato com o suporte técnico.

---

**Versão:** 1.0.0  
**Última Atualização:** 26 de Março de 2026  
**Desenvolvido para:** VIP Leilões
