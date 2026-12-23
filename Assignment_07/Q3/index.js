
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

// 1. Get all modules

async function getAllModules() {
    try {
        const [rows] = await db.execute("select * from modules")
        return rows
    }
    catch (err) {
        console.log("Error:", err)
    }
}

// 2. Get module by ID

async function getModuleById(moduleId) {
    try {
        const sql = "select * from modules where id = ?"
        const [rows] = await db.execute(sql, [moduleId])
        return rows[0] || null
    }
    catch (err) {
        console.log("Error:", err)
    }
}

// 3. Get modules by course

async function getModulesByCourse(courseId) {
    try {
        const sql = "select * from modules where course_id = ?"
        const [rows] = await db.execute(sql, [courseId])
        return rows
    }
    catch (err) {
        console.log("Error:", err)
    }
}

// 4. Create module

async function createModule(courseId, moduleName, description, plannedHours) {
    try {
        const sql = `INSERT INTO modules
        (course_id, module_name, description, planned_hours)
        VALUES (?, ?, ?, ?)`

        const [result] = await db.execute(sql, [
            courseId,
            moduleName,
            description,
            plannedHours
        ])

        return result.insertId
    }
    catch (err) {
        console.log("Error:", err)
    }
}

// 5. Update module

async function updateModule(moduleId, moduleName, description, plannedHours) {
    try {
        const sql = `UPDATE modules SET
        module_name = ?,
        description = ?,
        planned_hours = ?
        WHERE id = ?`

        const [result] = await db.execute(sql, [
            moduleName,
            description,
            plannedHours,
            moduleId
        ])

        return result.affectedRows
    }
    catch (err) {
        console.log("Error:", err)
    }
}

// 6. Update module status

async function updateModuleStatus(moduleId, status) {
    try {
        const sql = "UPDATE modules SET status = ? WHERE id = ?"
        const [result] = await db.execute(sql, [status, moduleId])
        return result.affectedRows
    }
    catch (err) {
        console.log("Error:", err)
    }
}

// 7. Delete module

async function deleteModule(moduleId) {
    try {
        const sql = "DELETE FROM modules WHERE id = ?"
        const [result] = await db.execute(sql, [moduleId])
        return result.affectedRows
    }
    catch (err) {
        console.log("Error:", err)
    }
}

// Main function

async function main() {
    try {

        // getAllModules()

        const modules = await getAllModules()
        console.log("All Modules:", modules)

        // getModuleById(moduleId)

        const module1 = await getModuleById(2)
        console.log("Module by ID:", module1)

        // getModulesByCourse(courseId)

        const modules1 = await getModulesByCourse(1)
        console.log("Modules by Course:", modules1)

        // createModule()

        const count1 = await createModule(
            1,
            "Advanced Java",
            "Advanced Java Programming",
            15
        )

        console.log("New Module ID:", count1)

        // updateModule()

        const count2 = await updateModule(
            2,
            "Advanced OOP",
            "Advanced Object Oriented Programming",
            15
        )

        console.log("Module updated:", count2)

        // updateModuleStatus()

        const count3 = await updateModuleStatus(3, "INACTIVE")
        console.log("Status updated:", count3)

        // deleteModule()

        const count4 = await deleteModule(12)
        console.log("Module deleted:", count4)

    }
    catch (err) {
        console.log("Error:", err)
    }
    finally {
        await db.end()
    }
}

main()
