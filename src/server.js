import fastify from "fastify";
import cors from '@fastify/cors'
import dotenv from "dotenv";
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import autoload from '@fastify/autoload';
import errorHandler from "./plugins/errorHandler.js";

dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = fastify({
    logger: {
        transport:{
            target: 'pino-pretty' // para deixar mais bonito o logger
        }
    }
});

// Configura o CORS
await app.register(cors, {
  origin: 'http://localhost:3000', // libera só para o React
  methods: ['GET', 'POST', 'PUT', 'DELETE'], // métodos permitidos
})

// Plugins (Banco, Swagger, handler de erros)
app.register(errorHandler);
app.register(autoload, {
    dir: join(__dirname, 'plugins')
});

// Registrar todas as rotas
app.register(autoload, {
    dir: join(__dirname, 'routes')
});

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

