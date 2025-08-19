import userService from "../services/user.service.js";
import userRepository from "../repositories/user.repository.js";
import {
    createUserSchema,
    updateUserSchema,
    loginUserSchema,
    listUserSchema,
    getUserSchema,
    deleteUserSchema
} from '../schemas/user.schema.js'
import { withService } from "../utils/withService.js";


export default async function userRoutes(fastify) {
    // criar user
    fastify.post("/user", {schema: createUserSchema}, async (request, reply) => {
        return withService(fastify, userRepository, userService, async (service) => {
            const user = await service.createUser(request.body);
            reply.code(201).send(user);
        })
    });

    // fazer login
    fastify.post("/login", {schema: loginUserSchema}, async (request, reply) => {
        return withService(fastify, userRepository, userService, async (service) => {
            try {
                const user = await service.login(request.body);
                const token = fastify.jwt.sign({id: user.id, email: user.email});
                
                reply.send({user, token});
            } catch (err) {
                reply.code(401).send({ error: err.message });
            }
        })
    });

    // listar todos os usuarios
    fastify.get('/users', {schema: listUserSchema}, async (request, reply) => {
        return withService(fastify, userRepository, userService, async (service) => {
            return service.getAllUsers();
        })
    });

    // editar um usuario pelo id
    fastify.put("/user/:id", { schema: updateUserSchema}, async (request, reply) => {
        return withService(fastify, userRepository, userService, async (service) => {
            const user = await service.updateUser(request.params.id, request.body);
            reply.send(user);
        })
    });

}