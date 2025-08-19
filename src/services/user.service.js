import fastify from "fastify";
import AppError from "../utils/appError.js";
import { comparePassword, hashPassword } from "../utils/password.js";

export default function userService(userRepository){
    return {
        async login(data){
            const user = await userRepository.findByEmail(data.email);
            if (!user) throw new AppError('Usuário não encontrado', 404);

            console.log(user)
            const isValid = await comparePassword(data.password, user.password_hash);
            console.log(isValid)
            if (!isValid) throw new AppError('Senha inválida', 401);

            return user;
        },

        async createUser(data){
            const password_hash = await hashPassword(data.password);
            const userData = {...data, password: password_hash}
            return userRepository.create(userData);
        },

        async updateUser(id, data){
            const user = await userRepository.findById(id);
            if (!user) throw new AppError('Usuário não encontrado', 404);
            const password_hash = await hashPassword(data.password);
            const userData = {...data, password: password_hash};
            return userRepository.update(id, userData);
        },

        async getUserById(id){
            const user = await userRepository.findById(id);
            if (!user) throw new AppError('Usuário não encontrado', 404);
            return user;
        },

        async getAllUsers(){
            return userRepository.findAll();
        },

        async deletePost(id){   
            const user = await userRepository.findById(id);
            if (!user) throw new AppError('Usuário não encontrado', 404);
            await userRepository.delete(id);
        }

    }
}