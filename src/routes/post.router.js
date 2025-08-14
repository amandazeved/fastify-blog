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

    fastify.post("/post", {schema: createPostSchema}, async (request, reply) =>{
        return withService(fastify, postRepository, postService, async (service) => {
            const post = await service.createPost(request.body);
            reply.code(201).send(post);
        })
    });

    fastify.get("/post", {schema: listPostSchema}, async (request, reply) => {
        return withService(fastify, postRepository, postService, async (service)=> {
            return service.getAllPosts();
        })
    });

    fastify.get('/post/:id', {schema: getPostSchema}, async (request, reply) => {
        return withService(fastify, postRepository, postService, async (service) => {
            return service.getPost(request.params.id);
        });
    });

    fastify.put("/post/:id", {schema: updatePostSchema}, async (request, reply) => {
        return withService(fastify, postRepository, postService, async (service) => {
            const post = await service.updatePost(request.params.id, request.body);
            reply.send(post);
        });
    });

    fastify.delete("/post/:id", {schema: deletePostSchema}, async (request, reply) => {
        return withService(fastify, postRepository, postService, async (service) => {
            await service.deletePost(request.params.id);
            reply.code(204).send({ message: "Post deletado"});
        });
    });
}