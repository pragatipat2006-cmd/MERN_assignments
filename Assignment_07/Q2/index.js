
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

// 1. Get all courses

async function getAllCourses() {
    try {
        const [rows] = await db.execute("select * from courses")
        return rows
    }
    catch (err) {
        console.log("Error:", err)
    }
}

// 2. Get course by ID

async function getCourseById(courseId) {
    try {
        const sql = "select * from courses where id = ?"
        const [rows] = await db.execute(sql, [courseId])
        return rows[0] || null
    }
    catch (err) {
        console.log("Error:", err)
    }
}

// 3. Create a new course

async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = `INSERT INTO courses
        (course_name, description, start_date, end_date, total_planned_hours)
        VALUES (?, ?, ?, ?, ?)`

        const [result] = await db.execute(sql, [
            courseName,
            description,
            startDate,
            endDate,
            totalPlannedHours
        ])

        return result.insertId
    }
    catch (err) {
        console.log("Error:", err)
    }
}

// 4. Update course details

async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = `UPDATE courses SET
        course_name = ?,
        description = ?,
        start_date = ?,
        end_date = ?,
        total_planned_hours = ?
        WHERE id = ?`

        const [result] = await db.execute(sql, [
            courseName,
            description,
            startDate,
            endDate,
            totalPlannedHours,
            courseId
        ])

        return result.affectedRows
    }
    catch (err) {
        console.log("Error:", err)
    }
}

// 5. Update course status

async function updateCourseStatus(courseId, status) {
    try {
        const sql = "UPDATE courses SET status = ? WHERE id = ?"

        const [result] = await db.execute(sql, [status, courseId])

        return result.affectedRows
    }
    catch (err) {
        console.log("Error:", err)
    }
}

// 6. Delete course

async function deleteCourse(courseId) {
    try {
        const sql = "DELETE FROM courses WHERE id = ?"

        const [result] = await db.execute(sql, [courseId])

        return result.affectedRows
    }
    catch (err) {
        console.log("Error:", err)
    }
}

// 7. Get courses by status

async function getCoursesByStatus(status) {
    try {
        const sql = "SELECT * FROM courses WHERE status = ?"

        const [rows] = await db.execute(sql, [status])

        return rows
    }
    catch (err) {
        console.log("Error:", err)
    }
}

// Main function

async function main() {
    try {

        // 1. getAllCourses()

        const courses = await getAllCourses()
        console.log("All Courses:", courses)

        // 2. getCourseById(courseId)

        const course1 = await getCourseById(2)
        console.log("Course by ID:", course1)

        // 3. createCourse()

        const count1 = await createCourse(
            "Angular JS",
            "Learn Angular Framework",
            "2026-06-01",
            "2026-07-01",
            40
        )

        console.log("New Course ID:", count1)

        // 4. updateCourse()

        const count2 = await updateCourse(
            2,
            "Advanced Python",
            "Learn Advanced Python",
            "2026-01-10",
            "2026-02-15",
            50
        )

        console.log("Course updated:", count2)

        // 5. updateCourseStatus()

        const count3 = await updateCourseStatus(3, "INACTIVE")
        console.log("Status updated:", count3)

        // 6. deleteCourse()

        const count4 = await deleteCourse(10)
        console.log("Course deleted:", count4)

        // 7. getCoursesByStatus()

        const activeCourses = await getCoursesByStatus("ACTIVE")
        console.log("Active Courses:", activeCourses)

    }
    catch (err) {
        console.log("Error:", err)
    }
    finally {
        await db.end()
    }
}

main()
