export const createPostSchema = {
    tags: ['Post'],
    description: 'Criação de um novo post',
    body:{
        type: 'object',
        required: ['title', 'content'],
        properties: {
            title: {type: 'string'},
            content: { type: 'string'}
        }
    },
    response: {
        201: {
            type: 'object',
            properties: {
                id: {type: 'string'},
                user_id: {type: 'string'},
                title: {type: 'string'},
                content: { type: 'string'}
            }
        }
    }
}

export const updatePostSchema = {
    tags: ['Post'],
    description: 'Editar um post',
    params: {
        type: 'object',
        properties: { id: { type: 'string'}},
        required: ['id']
    },
    body:{
        type: 'object',
        required: ['title', 'content'],
        properties: {
            title: {type: 'string'},
            content: { type: 'string'}
        }
    },
    response: {
        200: {
            type: 'object',
            properties: {
                id: {type: 'string'},
                title: {type: 'string'},
                content: { type: 'string'}
            }
        }
    }
}

export const listPostSchema = {
    tags: ['Post'],
    description: 'Listar todos os post',
    querystring:{
        type: 'object',
        properties: {
            page: { type: 'integer', minimum: 1, default: 1},
            limit: { type: 'integer', minimum: 1, maximum: 100, default: 15}
        }
    },
    response:{
        200: {
            type: 'object',
            properties: {
                data: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: {type: 'string'},
                            user_id: {type: 'string'},
                            username: {type: 'string'},
                            title: {type: 'string'},
                            content: { type: 'string'},
                            create_at: {type: "string", format: "date-time"}
                        }
                    }
                },
                pagination: {
                    type: 'object',
                    properties: {
                        total: {type: 'integer'},
                        page: { type: 'integer' },
                        limit: { type: 'integer' },
                        totalPages: { type: 'integer' }
                    }
                }
            }
        }
    }
}

export const deletePostSchema = {
    tags: ['Post'],
    description: 'Deletar um post',
    params: {
        type: 'object',
        properties: {id: {type: 'string'}},
        required: ['id']
    },
    response:{
        204: { type: 'null'}
    }
}

export const getPostSchema = {
    tags: ['Post'],
    description: 'Pegar um post',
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
                user_id: {type: 'string'},
                username: {type: 'string'},
                title: {type: 'string'},
                content: { type: 'string'},
                create_at: {type: "string", format: "date-time"}
            }
        }
    }
}