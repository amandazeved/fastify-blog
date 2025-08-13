import * as postService from "../services/postService.js"

export default async function postRoutes(fastify) {
    fastify.post("/post", async (request, reply) =>{
        try {
            const post = await postService.createPost(fastify, request.body);
            return post;
        } catch (err) {
            reply.code(500).send({ error: err.message});
        }
    });

    fastify.get("/post", async (request, reply) => {
        try {
            return postService.getAllPosts(fastify);
        } catch (err) {
            reply.code(500).send({ error: err.message});
        }
    });

    fastify.put("/post/:id", async (request, reply) => {
        try {
            const id = request.params.id;
            return postService.updatePost(fastify, id, request.body);
        } catch (err) {
            reply.code(500).send({ error: err.message});
        }
    });

    fastify.delete("/post/:id", async (request, reply) => {
        try {
            const id = request.params.id;
            const deleted = await postService.deletePost(fastify, id);
            
            if (deleted) {
                return { message: "Post deletado" };
            } else {
                reply.code(404).send({ message: "Post não encontrado" });
            }
        } catch (err) {
            reply.code(500).send({ error: err.message});
        }
    });
}