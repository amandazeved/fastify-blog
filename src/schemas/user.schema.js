export const loginUserSchema = {
    tags: ['User'],
    description: 'Fazer login com email e senha',
    body:{
        type: 'object',
        required: ['email', 'password'],
        properties: {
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
                token: { type: 'string'},
                refresh_token: { type: 'string'}
                
            }
        }
    }
}


export const refreshTokenSchema = {
    tags: ['User'],
    description: 'Refresh token',
    body:{
        type: 'object',
        required: ['refresh_token'],
        properties: {
            refresh_token: { type: 'string'},
        },
        additionalProperties: false 
    },
    response: {
        200: {
            type: 'object',
            properties: {
                token: { type: 'string'}
            }
        }
    }
}

export const createUserSchema = {
    tags: ['User'],
    description: 'Cadastrar um usuário',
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
    description: 'Editar um usuário',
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
    description: 'Listar todos os usuários',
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
    description: 'Deletar um usuário',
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
    description: 'Selecionar um usuário',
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