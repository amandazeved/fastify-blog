
// 
export async function withService(fastify, RepoClass, ServiceClass, callback) {
  const client = await fastify.pg.connect();
  try {
    const repo = RepoClass(client);
    const service = ServiceClass(repo);
    return await callback(service);
  } finally {
    client.release(); // sempre libera a conexão
  }
}
