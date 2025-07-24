-- Create the database
CREATE DATABASE "grace-ai";


-- Connect to the ai-agents database
\c "grace-ai"

-- Create the tables

CREATE TABLE files (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    size BIGINT NOT NULL,
    type VARCHAR(100),
    status VARCHAR(50),
    filepath VARCHAR(512) NOT NULL,
    last_updated TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    role VARCHAR(100),
    department VARCHAR(100),
    status VARCHAR(50) DEFAULT 'pending',
    invited_by VARCHAR(255),
    invited_at DATE DEFAULT CURRENT_DATE
);