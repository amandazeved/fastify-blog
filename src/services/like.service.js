
export default function likeService(likeRepository){
    return {
        async createLike(user_id, post_id ){
            try {
                const existingLike = await likeRepository.findByUserAndPost(post_id, user_id);
                if (existingLike.length > 0){
                    throw new Error("Usuário já curtiu este post");
                }

                const like = await likeRepository.create(user_id, post_id);
                return like;
            } catch (error) {
                throw error;
            }
        },

        async getAllPosts(post_id){
            return likeRepository.findAllByPost(post_id);
        },

        async deleteLike(user_id, post_id){   
            await likeRepository.delete(user_id, post_id);
        }

    }
}
