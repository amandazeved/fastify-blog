import AppError from "../utils/appError.js";

export default async function errorHandler(fastify) {
    fastify.setErrorHandler((error, request, reply) => {
        if (error instanceof AppError){
            return reply.status(error.statusCode).send({
                error: error.message
            });
        }

        // Erros de validação
        if (error.validation) {
            return reply.status(400).send({
                error: 'Erro de validação',
                details: error.validation.map(err => ({
                field: err.instancePath || err.params.missingProperty,
                message: err.message
                }))
            });
        }

        // Erros inesperados
        fastify.log.error(error);
        return reply.status(500).send({
            error: 'Error interno no servidor'
        });
    });
}