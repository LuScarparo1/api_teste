# API de Testes

Esta é uma API simples para testes de conceitos de usabilidade, validação, confiabilidade e consistência de dados.

## Rotas Disponíveis

### 1. GET /api/v1/testes/usabilidade
Retorna informações sobre teste de usabilidade no backend.

**Resposta (200 OK):**
```json
{
  "titulo": "Teste de Usabilidade no Backend",
  "objetivo": "Reduzir a carga cognitiva do desenvolvedor",
  "pilares": [
    "Aprendizado rápido",
    "Prevenção de erros",
    "Consistência de contratos"
  ]
}
```

### 2. POST /api/v1/testes/validacao
Valida dados enviados no corpo da requisição.

**Formato do POST:**
```json
{
  "codigo": 2.1,
  "titulo": "Teste de Usabilidade"
}
```

**Campos obrigatórios:**
- `codigo` (número): Código do teste
- `titulo` (string): Título do teste

**Resposta de Sucesso (201 Created):**
```json
{
  "mensagem": "Sucesso! Dados validados conforme o contrato.",
  "recebido": {
    "codigo": 2.1,
    "titulo": "Teste de Usabilidade"
  }
}
```

**Resposta de Erro (400 Bad Request):**
```json
{
  "status": "Erro de Requisição (400)",
  "mensagem": "Faltam campos obrigatórios.",
  "ajuda": "Certifique-se de enviar 'codigo' (número) e 'titulo' (string) no corpo da requisição.",
  "exemplo_correto": {
    "codigo": 2.1,
    "titulo": "Teste de Usabilidade"
  }
}
```

### 3. GET /api/v1/testes/confiabilidade
Retorna informações sobre a confiabilidade e saúde do serviço.

**Resposta (200 OK):**
```json
{
  "servico": "API de Testes",
  "status": "Operacional (Maturidade: Alta)",
  "uptime": "123 segundos",
  "resiliencia": "Tolerância a falhas ativada",
  "recuperabilidade": "Sinais de SIGTERM configurados"
}
```

### 4. GET /api/v1/testes/:id
Busca um teste por ID.

**Parâmetros:**
- `id` (path parameter): ID do teste a ser buscado

**Resposta (200 OK):**
```json
{
  "info": "Você buscou pelo ID 123",
  "contexto": "Simulando a busca de requisitos ou casos de teste."
}
```

## Como Executar

1. Instale as dependências:
```bash
npm install
```

2. Execute o servidor:
```bash
node src/server.js
```

O servidor estará disponível em `http://localhost:3000`.

## Testando com Postman

- Use o método GET para as rotas de leitura.
- Para a rota POST `/api/v1/testes/validacao`, envie o corpo no formato JSON conforme especificado acima.