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

-- CREATE TABLE IF NOT EXISTS comments (
--     id UUID PRIMARY KEY,
--     user_id UUID NOT NULL,
--     post_id UUID NOT NULL,
--     content TEXT NOT NULL,
--     create_at TIMESTAMP  DEFAULT CURRENT_TIMESTAMP,
--     FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
--     FOREIGN KEY (post_id) REFERENCES posts(id)
-- );

-- CREATE TABLE IF NOT EXISTS likes (
--     user_id UUID NOT NULL,
--     post_id UUID NOT NULL,
--     UNIQUE(user_id, post_id), -- evita like duplicado do mesmo usuário no mesmo post
--     FOREIGN KEY (user_id) REFERENCES users(id),
--     FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE
-- );