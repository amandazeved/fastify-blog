import AppError from "../utils/appError.js";

export default function postService(postRepository){
    return {
        async createPost(data, user_id ){
            const post = await postRepository.create(data, user_id);
            return post;
        },

        async updatePost(id, data){
            const post = await postRepository.findById(id);
            if (!post) throw new AppError('Post não encontrado', 404);
            return postRepository.update(id, data);
        },

        async getPost(id){
            const post = await postRepository.findById(id);
            if (!post) throw new AppError('Post não encontrado', 404);
            return post;
        },

        async getAllPosts(){
            return postRepository.findAll();
        },

        async deletePost(id){   
            const post = await postRepository.findById(id);
            if (!post) throw new AppError('Post não encontrado', 404);
            await postRepository.delete(id);
        }

    }
}
