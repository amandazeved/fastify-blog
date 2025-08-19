import {v4 as uuidv4} from "uuid";

export default function userRepository(db){
    return {
        async create({name, email, password}){
            const id = uuidv4();
            const { rows } = await db.query(
                "INSERT INTO users (id, username, email, password_hash) VALUES ($1, $2, $3, $4) RETURNING *",
                [id, name, email, password]
            )
            return rows[0];
        },

        async update(id, {username, email, password}){
            const { rows } = await db.query(
                "UPDATE users SET username = $1, email = $2, password_hash = $3 WHERE id = $4 RETURNING *",
                [ username, email, password, id]
            );
            return rows[0];
        },

        async findById(id){
            const { rows } = await db.query(
                'SELECT * FROM users WHERE id = $1',
                [id]
            );
            return rows[0] || null;
        },

        async findByEmail(email){
            const { rows } = await db.query(
                'SELECT * FROM users WHERE email = $1',
                [email]
            );
            return rows[0] || null;
        },

        async findAll(){
            const { rows } = await db.query(
                "SELECT * FROM users"
            );
            return rows;
        },

        async delete(id){
            const {rowCount} =  await db.query(
                "DELETE FROM users WHERE id = $1",
                [id]
            );
            return rowCount;
        }
    }
}