import likeService from "../services/like.service.js"
import likeRepository from "../repositories/like.repository.js";
import {
    createLikeSchema,
    listLikeSchema,
    deleteLikeSchema
} from "../schemas/like.schema.js";
import { withService } from "../utils/withService.js";


export default async function postRoutes(fastify) {

    // dá like em post
    fastify.post("/like/:post_id", {schema: createLikeSchema, preHandler: [fastify.authenticate]}, async (request, reply) => {
        return withService(fastify, likeRepository, likeService, async (service) => {
            const like = await service.createLike( request.user.id, request.params.post_id);
            reply.code(201).send(like);
        });
    });

    // listar todos os likes de um post
    fastify.get("/like/:post_id", {schema: listLikeSchema}, async (request, reply) => {
        return withService(fastify, likeRepository, likeService, async (service)=> {
            return service.getAllPosts(request.params.post_id);
        })
    });

    // deletar like 
    fastify.delete("/like/:post_id", {schema: deleteLikeSchema, preHandler: [fastify.authenticate]}, async (request, reply) => {
        return withService(fastify, likeRepository, likeService, async (service) => {
            await service.deleteLike(request.user.id, request.params.post_id);
            reply.code(204).send({ message: "Like deletado"});
        });
    });
}