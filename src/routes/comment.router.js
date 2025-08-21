import commentService from "../services/comment.service.js"
import commentRepository from "../repositories/comment.repository.js";
import {
    createCommentSchema,
    updateCommentSchema,
    getCommentSchema,
    listCommentSchema,
    deleteCommentSchema
} from "../schemas/comment.schema.js";
import { withService } from "../utils/withService.js";


export default async function commentRoutes(fastify) {
    // criar um comentario
    fastify.post("/comment/:post_id", {schema: createCommentSchema, preHandler: [fastify.authenticate]}, async (request, reply) =>{
        return withService(fastify, commentRepository, commentService, async (service) => {
            const {content} = request.body;
            const comment = await service.createComment(request.user.id, request.params.post_id, content);
            reply.code(201).send(comment);
        })
    });

    // listar todos os comentario de um post
    fastify.get("/post/comment/:post_id", {schema: listCommentSchema}, async (request, reply) => {
        return withService(fastify, commentRepository, commentService, async (service)=> {
            return service.getAllCommentsByPost(request.params.post_id);
        })
    });

    // pegar um comentario pelo id
    fastify.get('/comment/:id', {schema: getCommentSchema}, async (request, reply) => {
        return withService(fastify, commentRepository, commentService, async (service) => {
            return service.getComment(request.params.id);
        });
    });

    // editar um comentario pelo id
    fastify.put("/comment/:id", {schema: updateCommentSchema, preHandler: [fastify.authenticate]}, async (request, reply) => {
        return withService(fastify, commentRepository, commentService, async (service) => {
            const {content} = request.body;
            const comment = await service.updateComent(request.params.id, content, request.user.id);
            reply.send(comment);
        });
    });

    // deletar um comentario pelo id
    fastify.delete("/comment/:id", {schema: deleteCommentSchema, preHandler: [fastify.authenticate]}, async (request, reply) => {
        return withService(fastify, commentRepository, commentService, async (service) => {
            await service.deleteComment(request.params.id, request.user.id);
            reply.code(204).send({ message: "Comentário deletado"});
        });
    });
}