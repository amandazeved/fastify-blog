import {v4 as uuidv4} from "uuid";

export default function commentsRepository(db){
    
    return {
        async create( user_id, post_id, content,){
            const id = uuidv4();
            const { rows } = await db.query(
                "INSERT INTO comments (id, user_id, post_id, content) VALUES ($1, $2, $3, $4) RETURNING *",
                [id, user_id, post_id, content]
            )
            return rows[0];
        },

        async update(id, content){
            const { rows } = await db.query(
                "UPDATE comments SET content = $1 WHERE id = $2 RETURNING *",
                [content, id]
            );
            return rows[0];
        },

        async findById(id){
            const { rows } = await db.query(
                `SELECT c.id, c.content, c.post_id, u.username 
                FROM comments c
                JOIN users u ON u.id = c.user_id
                WHERE c.id = $1`,
                [id]
            );
            return rows[0] || null;
        },

        async findAllByPost(post_id){
            const { rows } = await db.query(
                `SELECT c.id, c.content, u.username
                FROM comments c
                JOIN users u ON u.id = c.user_id
                WHERE c.post_id = $1`,
                [post_id]
            );
            return rows;
        },

        async delete(id){
            const {rowCount} =  await db.query(
                "DELETE FROM comments WHERE id = $1",
                [id]
            );
            return rowCount;
        }
    };
}