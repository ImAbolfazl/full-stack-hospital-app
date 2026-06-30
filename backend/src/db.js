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

export async function addAppointment(doctor, title, place, date, time){
    const [result] = await pool.query(
        "INSERT INTO appointments (doctor, title, place, date, time) VALUE (?, ?, ?, ?, ?)",
        [doctor, title, place, date, time]
    )
}

export async function getAllAppointments() {
    const [result] = await pool.query("SELECT * FROM appointments")
    
    return result
}

export async function getAppointmentsByUserID(userId) {
    const [result] = await pool.query(
        "SELECT * FROM appointments WHERE userId = ?",
        [userId]
    )

    return result
}

export async function reserveAppointment(userId, id) {
    await pool.query(
        "UPDATE appointments SET userId = ?, reserved = 1 WHERE id = ? AND reserved = 0",
        [userId, id]
    )
}

export async function unreserveAppointment(id, userId) {
    await pool.query(
        "UPDATE appointments SET userId = NULL, reserved = 0 WHERE id = ? AND userId = ?",
        [id, userId]
    )
}

export async function deleteAppintmentByID(id) {
    await pool.query(
        "DELETE FROM appointments WHERE id = ?",
        [id]
    )
}