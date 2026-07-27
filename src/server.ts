require("dotenv").config();
const fastify = require("fastify");
const { supabase } = require("./plugins/supabase");
const { getContratos } = require ("./repositories/contratos.repository");
const { listarContratos } = require ("./services/contratos.service");


const app = fastify({ logger: true})
app.get('/teste', async (request: any, reply: any) => {
    try {
        const contratos = await getContratos();
        reply.send(contratos);
    } catch (error) {
        reply.status(500).send({ error: "Erro ao buscar contratos:"})
    }
})

const LIMITE_RESULTADOS = 50;

app.get('/contratos', async (request: any, reply: any) => {
    const inicio = Date.now();

    if (request.query.key !== process.env.API_KEY) {
        reply.send({ sucesso: false, erro: "API key inválida ou ausente. Inclua ?key=SUA_CHAVE na URL." });
        return;
    }

    const filtros = {
        cliente: String(request.query.cliente || "").trim().toLowerCase(),
        local: String(request.query.local || "").trim().toLowerCase(),
        contrato: String(request.query.contrato || "").trim(),
        produto: String(request.query.produto || "").trim().toLowerCase(),
        item: String(request.query.item || "").trim().toLowerCase(),
        fase: String(request.query.fase || "").trim().toLowerCase(),
        filial: String(request.query.filial || "").trim().toLowerCase(),
    };

    try {
        const { contratos, totalItens } = await listarContratos(filtros);
        const limitados = contratos.slice(0, LIMITE_RESULTADOS);

        reply.send({
            sucesso: true,
            tempo_ms: Date.now() - inicio,
            total_contratos: contratos.length,
            total_itens: totalItens,
            limite_aplicado: contratos.length > LIMITE_RESULTADOS,
            filtros_aplicados: filtros,
            contratos: limitados,
        });
    } catch (error) {
        app.log.error(error);
        reply.status(500).send({ sucesso: false, erro: "Erro ao buscar contratos." });
    }
});

async function start() {
    try {
        await app.listen({ port: Number(process.env.PORT || 3000), host: "0.0.0.0" })
    } catch (err) {
        app.log.error(err)
        process.exit(1)
    }
    }
    start();


