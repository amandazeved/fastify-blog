export const createCommentSchema = {
    tags: ['Post'],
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
    tags: ['Post'],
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
    tags: ['Post'],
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

export const getCommentSchema = {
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
                username: {type: 'string'},
                post_id: {type: 'string'},
                content: { type: 'string'}
            }
        }
    }
}