import fastifyPostgres from "@fastify/postgres";

export async function setupDB(fastify) {
    fastify.register(fastifyPostgres, {
        connectionString: process.env.DATABASE_URL,
    });
}