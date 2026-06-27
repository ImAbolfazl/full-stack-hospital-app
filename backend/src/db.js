import mysql from "mysql2"

const pool = mysql.createPool({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE
}).promise()

export async function getUserByID(id) {
    const [result] = await pool.query("SELECT * FROM users WHERE id = ?", [id])
    return result[0]
}

export async function getUserByUsername(username) {
    const [result] = await pool.query("SELECT * FROM users WHERE username = ?", [username])
    return result[0]
}

export async function createUser(firstname, lastname, username, email, number, password) {
    const [result] = await pool.query(
        "INSERT INTO users (firstname, lastname, username, email, number, password) VALUES (?, ?, ?, ?, ?, ?)",
        [firstname, lastname, username, email, number, password]
    )
    const id = result.insertId
    return getUserByID(id)
}

export async function getAllUsers() {
    const [result] = await pool.query("SELECT * FROM users")
    return result
}

export async function deleteUserById(id) {
    const [result] = pool.query("")
}
