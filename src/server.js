import fastify from "fastify";
import dotenv from "dotenv";
import { setupDB } from "./db/index.js";
import postRoutes from "./router/postRouter.js";

dotenv.config();

const app = fastify({
    logger: {
        transport:{
            target: 'pino-pretty' // para deixar mais bonito o logger
        }
    }
});

await setupDB(app);

// Registras as rotas
app.register(postRoutes);

// Rota de teste banco
app.get('/', async (req, reply) => {
    try {
        const client = await app.pg.connect();
        const { rows } = await client.query("SELECT NOW()");
        client.release(); // libera o client de volta para o pool
        return { time: rows[0].now };
    } catch (err) {
        return { error: err.message };
    }
})

app.listen({
    host: '0.0.0.0',
    port: process.env.API_PORT
})
    .then(()=> console.log(`API runnig`))
    .catch(err =>{
        console.error(err);
    });

