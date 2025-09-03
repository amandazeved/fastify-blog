CREATE EXTENSION IF NOT EXISTS "uuid-ossp";


CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS posts (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL,
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    create_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS comments (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL,
    post_id UUID NOT NULL,
    content TEXT NOT NULL,
    create_at TIMESTAMP  DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (post_id) REFERENCES posts(id)
);

CREATE TABLE IF NOT EXISTS likes (
    user_id UUID NOT NULL,
    post_id UUID NOT NULL,
    UNIQUE(user_id, post_id), -- evita like duplicado do mesmo usuário no mesmo post
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE
);

INSERT INTO users(id, username, email, password_hash) VALUES 
('993736fe-f8d4-454a-8228-7777e8923432', 'amanda', 'amanda@gmail.com', '$2b$10$2tl5NDYhO9W30KVOQDNVWeprhCBJtKWiI3dYgjX5AnWbps3wVqspi'), -- senha: 1234
('fc0d7299-23bd-442a-a4be-df52c74f7c51', 'alice', 'alice@gmail.com', '$2b$10$2tl5NDYhO9W30KVOQDNVWeprhCBJtKWiI3dYgjX5AnWbps3wVqspi');

INSERT INTO posts (id, user_id, title, content) VALUES
('d4e5f6a7-b8c9-50d4-e567-abcdef123459', '993736fe-f8d4-454a-8228-7777e8923432', 'Meu primeiro post', 'Olá, este é o conteúdo do meu primeiro post!'),
('e5f6a7b8-c9d0-51e5-f678-abcdef123460', 'fc0d7299-23bd-442a-a4be-df52c74f7c51', 'Post sobre React', 'React é incrível para criar interfaces interativas.'),
('f6a7b8c9-d0e1-52f6-0789-abcdef123461', 'fc0d7299-23bd-442a-a4be-df52c74f7c51', 'Aprendendo PostgreSQL', 'Hoje vou aprender a criar tabelas e relacionamentos.');

INSERT INTO comments (id, user_id, post_id, content) VALUES
('a7b8c9d0-e1f2-43b7-d890-abcdef123462', 'fc0d7299-23bd-442a-a4be-df52c74f7c51', 'd4e5f6a7-b8c9-50d4-e567-abcdef123459', 'Muito bom, gostei do post!'),
('a8c9d0e1-f2a3-44b8-e901-abcdef123463', 'fc0d7299-23bd-442a-a4be-df52c74f7c51', 'd4e5f6a7-b8c9-50d4-e567-abcdef123459', 'Parabéns pelo conteúdo!'),
('b9d0e1f2-a3b4-45c9-f012-abcdef123464', '993736fe-f8d4-454a-8228-7777e8923432', 'e5f6a7b8-c9d0-51e5-f678-abcdef123460', 'Post muito útil, obrigado!');

INSERT INTO likes (user_id, post_id) VALUES
('fc0d7299-23bd-442a-a4be-df52c74f7c51', 'd4e5f6a7-b8c9-50d4-e567-abcdef123459'),
('993736fe-f8d4-454a-8228-7777e8923432', 'd4e5f6a7-b8c9-50d4-e567-abcdef123459'),
('993736fe-f8d4-454a-8228-7777e8923432', 'e5f6a7b8-c9d0-51e5-f678-abcdef123460');
