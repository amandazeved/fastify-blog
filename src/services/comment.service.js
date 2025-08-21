import AppError from "../utils/appError.js";

export default function commentsService(commentsRepository){
    return {
        async createComment(user_id, post_id, content){
            const comment = await commentsRepository.create(user_id, post_id, content);
            return comment;
        },

        async updateComent(id, content, user_id){
            const comment = await commentsRepository.findById(id);
            if (!comment) throw new AppError('Comentário não encontrado', 404);
            if (comment.user_id != user_id) throw new AppError("Usuário não é o criador do comentário", 401);
            
            return commentsRepository.update(id, content);
        },

        async getComment(id){
            const comment = await commentsRepository.findById(id);
            if (!comment) throw new AppError('Comentário não encontrado', 404);
            return comment;
        },

        async getAllCommentsByPost(post_id){
            return commentsRepository.findAllByPost(post_id);
        },

        async deleteComment(id, user_id){   
            const comment = await commentsRepository.findById(id);
            if (!comment) throw new AppError('Comentário não encontrado', 404);
            if (comment.user_id != user_id) throw new AppError("Usuário não é o criador do comentário", 401);

            await commentsRepository.delete(id);
        }

    }
}
