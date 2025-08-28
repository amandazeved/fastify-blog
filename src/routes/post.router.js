import postService from "../services/post.service.js"
import postRepository from "../repositories/post.repository.js";
import {
    createPostSchema,
    updatePostSchema,
    getPostSchema,
    listPostSchema,
    deletePostSchema
} from "../schemas/post.schema.js";
import { withService } from "../utils/withService.js";


export default async function postRoutes(fastify) {
    // criar um post
    fastify.post("/post", {schema: createPostSchema, preHandler: [fastify.authenticate]}, async (request, reply) =>{
        return withService(fastify, postRepository, postService, async (service) => {
            const post = await service.createPost(request.body, request.user.id);
            reply.code(201).send(post);
        })
    });

    // listar todos os posts
    fastify.get("/post", {schema: listPostSchema}, async (request, reply) => {
        return withService(fastify, postRepository, postService, async (service)=> {
            const {page = 1, limit = 15} = request.query; 
            
            return service.getAllPosts(page, limit);
        })
    });

    // pegar um post pelo id
    fastify.get('/post/:id', {schema: getPostSchema}, async (request, reply) => {
        return withService(fastify, postRepository, postService, async (service) => {
            return service.getPost(request.params.id);
        });
    });

    // editar um post pelo id
    fastify.put("/post/:id", {schema: updatePostSchema, preHandler: [fastify.authenticate]}, async (request, reply) => {
        return withService(fastify, postRepository, postService, async (service) => {
            const post = await service.updatePost(request.params.id, request.body, request.user.id);
            reply.send(post);
        });
    });

    // deletar um post pelo id
    fastify.delete("/post/:id", {schema: deletePostSchema, preHandler: [fastify.authenticate]}, async (request, reply) => {
        return withService(fastify, postRepository, postService, async (service) => {
            await service.deletePost(request.params.id, request.user.id);
            reply.code(204).send({ message: "Post deletado"});
        });
    });
}