import userService from "../services/user.service.js";
import userRepository from "../repositories/user.repository.js";
import {
    createUserSchema,
    updateUserSchema,
    loginUserSchema,
    listUserSchema,
    refreshTokenSchema,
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

                const token = fastify.jwt.sign({id: user.id, email: user.email}, {expiresIn: '1h'});
                const refresh_token = fastify.jwt.sign({id:user.id}, {expiresIn: '7d'});

                reply.send({user, token, refresh_token});
            } catch (err) {
                reply.code(401).send({ error: err.message });
            }
        })
    });

    fastify.post("/refresh", {schema: refreshTokenSchema}, async (request, reply) => {
        try {
            const { refresh_token } = request.body;
            const payload = fastify.jwt.verify(refresh_token);
            const user_id = payload.id;

            const newToken = fastify.jwt.sign({id: user_id}, {expiresIn: '1h'});
            reply.send({token : newToken});
        } catch (error) {
            reply.code(401).send({error: "Refresh token inválido ou expirado"});
        }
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