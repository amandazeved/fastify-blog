import fp from 'fastify-plugin';
import fastifySwagger from '@fastify/swagger';
import fastifySwaggerUi from '@fastify/swagger-ui';

export default fp(async (fastify) => {
    fastify.register(fastifySwagger, {
        openapi: {
            info: {
                title: 'API Blog',
                description: 'Documentação da API',
                version: '0.0.0',
            },
            servers: [
                { url: 'http://localhost:3000', description: 'Servidor local'},
            ],
        },
    });

    // interface
    fastify.register(fastifySwaggerUi, {
        routePrefix: '/docs',
        uiConfig:{
            docExpansion: 'list',
            deepLinking: true,
        }
    })
});