import {v4 as uuidv4} from "uuid";

export default function postRepository(db){
    
    return {
        async create({title, content}, user_id){
            const id = uuidv4();
            const { rows } = await db.query(
                "INSERT INTO posts (id, user_id, title, content) VALUES ($1, $2, $3, $4) RETURNING *",
                [id, user_id, title, content]
            )
            return rows[0];
        },

        async update(id, {title, content}){
            const { rows } = await db.query(
                "UPDATE posts SET title = $1, content = $2 WHERE id = $3 RETURNING *",
                [title, content, id]
            );
            return rows[0];
        },

        async findById(id){
            const { rows } = await db.query(
                `SELECT p.id, p.title, p.content, u.username, p.create_at
                FROM posts p
                JOIN users u ON u.id = p.user_id
                WHERE p.id = $1`,
                [id]
            );
            return rows[0] || null;
        },

        async findAll(){
            const { rows } = await db.query(
                `SELECT p.id, p.title, p.content, u.username, p.create_at
                FROM posts p
                JOIN users u ON u.id = p.user_id`
            );
            return rows;
        },

        async delete(id){
            const {rowCount} =  await db.query(
                "DELETE FROM posts WHERE id = $1",
                [id]
            );
            return rowCount;
        }
    };
}