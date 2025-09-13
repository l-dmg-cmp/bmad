CREATE DATABASE "postgres-railsdevs";
\c "postgres-railsdevs"

CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    encrypted_password VARCHAR(255) NOT NULL,
    admin BOOLEAN DEFAULT FALSE,
    suspended BOOLEAN DEFAULT FALSE,
    referral_code VARCHAR(255)
);

CREATE TABLE developers (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id),
    name VARCHAR(255),
    hero VARCHAR(255),
    bio TEXT,
    search_status INTEGER
);

CREATE TABLE businesses (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id),
    name VARCHAR(255),
    location VARCHAR(255),
    profile_picture VARCHAR(255),
    bio TEXT
);

CREATE TABLE conversations (
    id BIGSERIAL PRIMARY KEY,
    developer_id BIGINT REFERENCES developers(id),
    business_id BIGINT REFERENCES businesses(id)
);

CREATE TABLE messages (
    id BIGSERIAL PRIMARY KEY,
    conversation_id BIGINT REFERENCES conversations(id),
    sender_type VARCHAR(255),
    sender_id BIGINT,
    body TEXT
);

CREATE TABLE hiring_agreements_terms (
    id BIGSERIAL PRIMARY KEY,
    body TEXT,
    active BOOLEAN DEFAULT FALSE
);

CREATE TABLE hiring_agreements_signatures (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id),
    hiring_agreements_term_id BIGINT REFERENCES hiring_agreements_terms(id)
);

CREATE TABLE locations (
    id BIGSERIAL PRIMARY KEY,
    developer_id BIGINT REFERENCES developers(id),
    city VARCHAR(255),
    country VARCHAR(255),
    latitude DECIMAL,
    longitude DECIMAL
);

CREATE TABLE specialties (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255)
);

CREATE TABLE specialty_tags (
    id BIGSERIAL PRIMARY KEY,
    specialty_id BIGINT REFERENCES specialties(id),
    developer_id BIGINT REFERENCES developers(id)
);

CREATE TABLE role_levels (
    id BIGSERIAL PRIMARY KEY,
    developer_id BIGINT REFERENCES developers(id),
    junior BOOLEAN DEFAULT FALSE,
    mid BOOLEAN DEFAULT FALSE,
    senior BOOLEAN DEFAULT FALSE
);

CREATE TABLE role_types (
    id BIGSERIAL PRIMARY KEY,
    developer_id BIGINT REFERENCES developers(id),
    part_time_contract BOOLEAN DEFAULT FALSE,
    full_time_contract BOOLEAN DEFAULT FALSE,
    full_time_employment BOOLEAN DEFAULT FALSE
);

CREATE TABLE pay_customers (
    id BIGSERIAL PRIMARY KEY,
    owner_type VARCHAR(255),
    owner_id BIGINT,
    processor VARCHAR(255),
    processor_id VARCHAR(255)
);

CREATE TABLE pay_subscriptions (
    id BIGSERIAL PRIMARY KEY,
    customer_id BIGINT REFERENCES pay_customers(id),
    name VARCHAR(255),
    status VARCHAR(255)
);

CREATE TABLE pay_charges (
    id BIGSERIAL PRIMARY KEY,
    customer_id BIGINT REFERENCES pay_customers(id),
    subscription_id BIGINT REFERENCES pay_subscriptions(id),
    amount INTEGER
);