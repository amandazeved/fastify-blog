
export default function likeRepository(db){
    
    return {
        async create(user_id, post_id){
            const { rows } = await db.query(
                "INSERT INTO likes (user_id, post_id) VALUES ($1, $2) RETURNING *",
                [user_id, post_id]
            )
            return rows[0];
        },

        async findByUserAndPost(post_id, user_id){
            const {rows} = await db.query(
                `SELECT * FROM likes WHERE post_id = $1 AND user_id= $2`,
                [post_id, user_id]
            );
            return rows;
        },

        async findAllByPost(post_id){
            const { rows } = await db.query(
                `SELECT l.user_id, u.username
                FROM likes l
                JOIN users u on u.id = l.user_id
                WHERE l.post_id = $1`,
                [post_id]
            );
            return rows;
        },

        async delete(user_id, post_id){
            const {rowCount} =  await db.query(
                "DELETE FROM likes WHERE user_id = $1 AND post_id = $2",
                [user_id, post_id]
            );
            return rowCount;
        }
    };
}