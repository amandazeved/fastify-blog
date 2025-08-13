import {v4 as uuidv4} from "uuid";


export async function createPost(fastify, {title, content}) {
    const id = uuidv4();
    const client = await fastify.pg.connect();
    try {
        const { rows } = await client.query(
            "INSERT INTO posts (id, title, content) VALUES ($1, $2, $3) RETURNING *",
            [id, title, content]
        );
        return rows[0];
    } catch( err){ //TODO: Fazer mais tratamento de erros
        throw new Error("Erro ao criar um post: " + err.message);
    } finally {
        client.release();
    }
}

export async function getAllPosts(fastify) {
    const client = await fastify.pg.connect();
    try {
        const { rows } = await client.query(
            "SELECT * FROM posts"
        );
        return rows;
    } catch (err) {
        throw new Error("Erro ao listar todos os posts: " + err.message);
    } finally{
        client.release();
    }
}

export async function updatePost(fastify, id, {title, content}) {
    const client = await fastify.pg.connect();
    try {
        const { rows } = await client.query(
            "UPDATE posts SET title = $1, content = $2 WHERE id = $3 RETURNING *",
            [title, content, id]
        );
        return rows[0];
    } catch (err) {
        throw new Error("Erro ao editar post: " + err.message);
    } finally {
        client.release();
    }
}

export async function deletePost(fastify, id) {
    const client = await fastify.pg.connect();
    try {
        const {rowCount} =  await client.query(
            "DELETE FROM posts WHERE id = $1",
            [id]
        );
        return rowCount;
    } catch (err) {
        throw new Error("Erro ao deletar post: " + err.message);
    } finally {
        client.release();
    }
}