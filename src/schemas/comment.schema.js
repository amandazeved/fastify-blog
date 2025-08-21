
export const createCommentSchema = {
    tags: ['Comment'],
    description: 'Criação de um novo comentário em um post',
    body:{
        type: 'object',
        required: ['content'],
        properties: {
            content: { type: 'string'}
        }
    },
    response: {
        201: {
            type: 'object',
            properties: {
                id: {type: 'string'},
                user_id: {type: 'string'},
                post_id: {type: 'string'},
                content: { type: 'string'}
            }
        }
    }
}

export const updateCommentSchema = {
    tags: ['Comment'],
    description: 'Editar um comentário em um post',
    params: {
        type: 'object',
        properties: { id: { type: 'string'}},
        required: ['id']
    },
    body:{
        type: 'object',
        required: ['content'],
        properties: {
            content: { type: 'string'}
        }
    },
    response: {
        200: {
            type: 'object',
            properties: {
                id: {type: 'string'},
                user_id: {type: 'string'},
                post_id: {type: 'string'},
                content: { type: 'string'}
            }
        }
    }
}

export const listCommentSchema = {
    tags: ['Comment'],
    description: 'Listar os comentários em um post',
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
                    id: {type: 'string'},
                    username: {type: 'string'},
                    content: { type: 'string'}
                }
            }
        }
    }
}

export const deleteCommentSchema = {
    tags: ['Comment'],
    description: 'Deletar um comentário em um post',
    params: {
        type: 'object',
        properties: {id: {type: 'string'}},
        required: ['id']
    },
    response:{
        204: { type: 'null'}
    }
}

export const getCommentSchema = {
    tags: ['Comment'],
    description: 'Pegar um comentário em um post',
    params: {
        type: 'object',
        properties: {id: {type: 'string'}},
        required: ['id']
    },
    response: {
        200: {
            type: 'object',
            properties: {
                id: {type: 'string'},
                username: {type: 'string'},
                post_id: {type: 'string'},
                content: { type: 'string'}
            }
        }
    }
}