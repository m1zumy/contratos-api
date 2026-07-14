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

app.get('/contratos', async (request: any, reply: any) => {
    try {
        const contratos = await listarContratos();
        reply.send(contratos);
    } catch (error) {
        reply.status(500).send({ error: "Erro ao buscar contratos:" });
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


