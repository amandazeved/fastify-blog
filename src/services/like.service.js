
export default function likeService(likeRepository){
    return {
        async createLike(user_id, post_id ){
            const like = await likeRepository.create(user_id, post_id);
            return like;
        },

        async getAllPosts(post_id){
            return likeRepository.findAllByPost(post_id);
        },

        async deleteLike(user_id, post_id){   
            await likeRepository.delete(user_id, post_id);
        }

    }
}
