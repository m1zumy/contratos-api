import "dotenv/config"
import fastify = require("fastify");
import  { supabase } from "./plugins/supabase";


const app = fastify({ logger: true})
app.get('/teste', async (request, reply) => {
    const { data, error } = await supabase.from ('Contratos').select('*').limit(5)
    if (error) {
        reply.status(500).send({ error: error.message })
    } else {
        reply.send(data)
    }
})

async function start() {
    try {
        await app.listen({ port: Number(process.env.PORT || 3000), host: "0.0.0.0" })
    } catch (err) {
        app.log.error(err)
        process.exit(1)
    }
    }
    start();
