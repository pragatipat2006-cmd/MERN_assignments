const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_APPDB,
    connectionLimit: 10,
    waitForConnections: true
})

async function getAllUsers() {
    try {
        const [rows] = await db.execute("select * from users")
        return rows
    }
    catch (err) {
        console.log("Error:", err)
    }
}

async function getUserById(userId) {
    try {
        const sql = "select * from users where id = ?"
        const [rows] = await db.execute(sql, [userId])
        return rows[0] || null
    }
    catch (err) {
        console.log("Error", err)
    }
}

async function getUserByEmail(emailId) {
    try {
        const sql = "select * from users where email = ?"
        const [rows] = await db.execute(sql, [emailId])
        return rows[0] || null
    }
    catch (err) {
        console.log("Error:", err)
    }
}

async function createUser(name, email, password, phone, designation, role) {
    try {
        const sql = "INSERT INTO users(name,email,passwd,mobile,address,role) VALUES(?,?,?,?,?,?)"

        const [result] = await db.execute(sql, [name, email, password, phone, designation, role])

        return result.affectedRows
    }
    catch (err) {
        console.log("Error:", err.message)
    }
}

async function updateUser(userId, name, phone, designation) {
    try {
        const sql = "update users set name = ? , mobile = ? , address = ? where id = ?"
        const [res] = await db.execute(sql, [name, phone, designation, userId])
        return res.affectedRows
    }
    catch (err) {
        console.log("Error:", err)
    }
}
async function deleteUser(userId) {
    const sql = "delete from users where id = ?"
    const [rows] = await db.execute(sql, [userId])
    return rows.affectedRows
}
async function main() {
    try {

        // getAllUsers()
        const users = await getAllUsers()
        console.log(users)

        //  getUserById(userId)
        const user1 = await getUserById(2)
        console.log(user1)

        // getUserByEmail(email)
        const user2 = await getUserByEmail("admin@gmail.com")
        console.log(user2)

        // createUser(name, email, password, phone,
        // designation, role)

        const count1 = await createUser(
            "Pragati",
            "pragati123@gmail.com",
            "ppp12",
            "1234567890",
            "Kolhapur",
            "customer"
        )

        console.log("Row inserted:", count1)

        // updateUser(userId, name, phone, designation)
        const count2 = await updateUser(6, "Saloni", "0987654321", "manager")
        console.log("user updated", count2)

        // deleteUser(userId)
        const count3 = await deleteUser(10)
        console.log("User deleted", count3)
    }
    catch (err) {
        console.log("Error", err)
    }
    finally {
        await db.end()
    }
}

main()