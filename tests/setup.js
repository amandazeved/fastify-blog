import fastify from "fastify";
import dotenv from "dotenv";
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import autoload from '@fastify/autoload';

const envPath = process.env.ENV_PATH || '.env';
dotenv.config({ path: envPath });

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

let app;

export async function  setupTestServer() {
    app = fastify();
    console.log(process.env.DATABASE_URL)

    await app.register(autoload, {
        dir: join(__dirname, '../src/plugins')
    });

    // await app.register(autoload, {
    //     dir: join(__dirname, '../src/routes')
    // });

    await app.get('/health', async () => {
        try {
        const { rows } = await app.pg.query("SELECT 1 as ok");
        return { status: "ok", db: rows[0].ok === 1 };
      } catch (err) {
        return { status: "error", db: false, error: err.message };
      }
    });

    await app.ready();

    return {app};
}

export async function teardownTestServer() {
    if (app){
        await app.close();
    }
}