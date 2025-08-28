import AppError from "../utils/appError.js";

export default function postService(postRepository){
    return {
        async createPost(data, user_id ){
            const post = await postRepository.create(data, user_id);
            return post;
        },

        async updatePost(id, data, user_id){
            const post = await postRepository.findById(id);
            if (!post) throw new AppError('Post não encontrado', 404);
            if (post.user_id != user_id) throw new AppError("Usuário não é o criador do post.", 401);

            return postRepository.update(id, data);
        },

        async getPost(id){
            const post = await postRepository.findById(id);
            if (!post) throw new AppError('Post não encontrado', 404);
            return post;
        },

        async getAllPosts(page, limit){
            return postRepository.findAll(page, limit);
        },

        async deletePost(id, user_id){   
            const post = await postRepository.findById(id);
            if (!post) throw new AppError('Post não encontrado', 404);
            if (post.user_id != user_id) throw new AppError("Usuário não é o criador do post.", 401);

            await postRepository.delete(id);
        }

    }
}
