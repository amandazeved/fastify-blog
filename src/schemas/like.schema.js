export const createLikeSchema = {
    tags: ['Like'],
    description: 'Deixar um like em um post',
    params: {
        type: 'object',
        properties: { post_id: { type: 'string'}},
        required: ['post_id']
    },
    response: {
        201: {
            type: 'object',
            properties: {
                user_id: {type: 'string'},
                post_id: {type: 'string'},
            }
        }
    }
}


export const listLikeSchema = {
    tags: ['Like'],
    description: 'Listar os likes de um post',
    params: {
        type: 'object',
        properties: { post_id: { type: 'string'}},
        required: ['post_id']
    },
    response:{
        200: {
            type: 'array',
            items: {
                type: 'object',
                properties: {
                    user_id: {type: 'string'},
                    username: {type: 'string'}
                }
            }
        }
    }
}

export const deleteLikeSchema = {
    tags: ['Like'],
    description: 'Deletar um like de um post',
    params: {
        type: 'object',
        properties: {post_id: {type: 'string'}},
        required: ['post_id']
    },
    response:{
        204: { type: 'null'}
    }
}
