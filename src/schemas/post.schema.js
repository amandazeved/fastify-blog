export const createPostSchema = {
    tags: ['Post'],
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
    response:{
        200: {
            type: 'array',
            items: {
                type: 'object',
                properties: {
                    id: {type: 'string'},
                    user_id: {type: 'string'},
                    username: {type: 'string'},
                    title: {type: 'string'},
                    content: { type: 'string'}
                }
            }
        }
    }
}

export const deletePostSchema = {
    tags: ['Post'],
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
                content: { type: 'string'}
            }
        }
    }
}