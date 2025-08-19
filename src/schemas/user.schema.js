export const loginUserSchema = {
    tags: ['User'],
    body:{
        type: 'object',
        required: ['email', 'password'],
        properties: {
            // email: { type: 'string', format: 'email'},
            email: { type: 'string'},
            password: { type: 'string'}
        },
        additionalProperties: false // impede campos extras
    },
    response: {
        200: {
            type: 'object',
            properties: {
                user: {
                    type: 'object',
                    properties: {
                        id: {type: 'string'},
                        username: {type: 'string'},
                        email: { type: 'string'},
                    }
                },
                token: { type: 'string'}
                
            }
        }
    }
}

export const createUserSchema = {
    tags: ['User'],
    body:{
        type: 'object',
        required: ['name', 'email', 'password'],
        properties: {
            name: {type: 'string'},
            email: { type: 'string'},
            password: { type: 'string'}
        }
    },
    response: {
        201: {
            type: 'object',
            properties: {
                id: {type: 'string'},
                name: {type: 'string'},
                email: { type: 'string'}
            }
        }
    }
}

export const updateUserSchema = {
    tags: ['User'],
    params: {
        type: 'object',
        properties: { id: { type: 'string'}},
        required: ['id']
    },
    body:{
        type: 'object',
        properties: {
            name: {type: 'string'},
            email: { type: 'string'},
            password: { type: 'string'}
        }
    },
    response: {
        200: {
            type: 'object',
            properties: {
                id: {type: 'string'},
                name: {type: 'string'},
                email: { type: 'string'},
                password: { type: 'string'}
            }
        }
    }
}

export const listUserSchema = {
    tags: ['User'],
    response:{
        200: {
            type: 'array',
            items: {
                type: 'object',
                properties: {
                    id: {type: 'string'},
                    name: {type: 'string'},
                    email: { type: 'string'}
                }
            }
        }
    }
}

export const deleteUserSchema = {
    tags: ['User'],
    params: {
        type: 'object',
        properties: {id: {type: 'string'}},
        required: ['id']
    },
    response:{
        204: { type: 'null'}
    }
}

export const getUserSchema = {
    tags: ['User'],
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
                name: {type: 'string'},
                email: { type: 'string'},
                password: { type: 'string'}
            }
        }
    }
}