const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// --- 1. ROTA DE USABILIDADE (Design de API Intuitivo) ---
// Conceito: "Teste de Intuição de Endpoints".
app.get('/api/v1/testes/usabilidade', (req, res) => {
    res.status(200).json({
        titulo: "Teste de Usabilidade no Backend",
        objetivo: "Reduzir a carga cognitiva do desenvolvedor",
        pilares: [
            "Aprendizado rápido",
            "Prevenção de erros",
            "Consistência de contratos"
        ]
    });
});

// --- 2. ROTA DE PREVENÇÃO DE ERROS (O "Teste do 400") ---
// Conceito: "O sistema ajuda o usuário a não errar?".
app.post('/api/v1/testes/validacao', (req, res) => {
    const { codigo, titulo } = req.body;

    // Se faltar dados, a resposta deve ser instrutiva (Usabilidade)
    if (!codigo || !titulo) {
        return res.status(400).json({
            status: "Erro de Requisição (400)",
            mensagem: "Faltam campos obrigatórios.",
            ajuda: "Certifique-se de enviar 'codigo' (número) e 'titulo' (string) no corpo da requisição.",
            exemplo_correto: { codigo: 2.1, titulo: "Teste de Usabilidade" }
        });
    }

    res.status(201).json({
        mensagem: "Sucesso! Dados validados conforme o contrato.",
        recebido: { codigo, titulo }
    });
});

// --- 3. ROTA DE CONFIABILIDADE (Monitoração e Saúde) ---
// Conceito: "Maturidade e Disponibilidade (MTBF)".
app.get('/api/v1/testes/confiabilidade', (req, res) => {
    const uptime = process.uptime();
    
    res.status(200).json({
        servico: "API de Testes",
        status: "Operacional (Maturidade: Alta)",
        uptime: `${Math.floor(uptime)} segundos`,
        resiliencia: "Tolerância a falhas ativada",
        recuperabilidade: "Sinais de SIGTERM configurados"
    });
});

// --- 4. ROTA DE BUSCA POR ID (Consistência de Dados) ---
app.get('/api/v1/testes/:id', (req, res) => {
    const { id } = req.params;
    res.status(200).json({
        info: `Você buscou pelo ID ${id}`,
        contexto: "Simulando a busca de requisitos ou casos de teste."
    });
});

const server = app.listen(PORT, () => {
    console.log(`🚀 Servidor pronto para o Postman em http://localhost:${PORT}`);
});