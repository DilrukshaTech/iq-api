const db = require('../config/db');

const createUser = async (username, email, hashPassword) => {
    const [result] = await db.query(
        `INSERT INTO users (username,email,password) VALUES (?,?,?)`,
        [username, email, hashPassword]
    )
    return result[0];
}

const findUserByEmail = async (email) => {
    const [result] = await db.query(
        `SELECT * FROM users WHERE email = ?`,
        [email]
    )

    return result[0];
}

const findUserById = async (id) => {

    const [result] = await db.query(
        `SELECT 
       id,
       email,
       username,
       avatar,
       total_points,
       current_level
       
       FROM users WHERE id =?`,
        [id]
    )
    return result[0];
}

module.exports = {
    createUser,
    findUserByEmail,
    findUserById
}