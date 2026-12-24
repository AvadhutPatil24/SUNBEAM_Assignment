const mysql = require('mysql2/promise')
const dotenv = require('dotenv')

dotenv.config()

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_APPDB,
    connectionLimit: 10,
    waitForConnections: true
})

// Users Management
// Display all users from the database

async function getAllUsers() {
    try {
        const [rows] = await db.execute(
            "SELECT * FROM users"
        )
        return rows
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

// Display one user using their ID
async function getUserById(userId) {
    try {
        const sql = "SELECT * FROM users WHERE user_id = ?"
        const [rows] = await db.execute(sql, [userId])

        return rows[0] || null
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

// Display one user using email
async function getUserByEmail(email) {
    try {
        const sql = "SELECT * FROM users WHERE email = ?"
        const [rows] = await db.execute(sql, [email])

        return rows[0] || null
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

// insert a new user
async function createUser(name, email, password, phone, designation, role) {
    try {
        const sql = `INSERT INTO users
        (name, email, password, phone, designation, role)
        VALUES (?, ?, ?, ?, ?, ?)`

        const values = [name, email, password, phone, designation, role]

        const [result] = await db.execute(sql, values)

        return result.insertId
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

// Update user details 
async function updateUser(userId, name, phone, designation) {
    try {
        const sql = `UPDATE users
        SET name=?, phone=?, designation=?
        WHERE user_id=?`

        const [result] = await db.execute(
            sql, [name, phone, designation, userId]
        )

        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

//Update user status
async function updateUserStatus(userId, status) {
    try {
        const sql = "UPDATE users SET status=? WHERE user_id=?"

        const [result] = await db.execute(sql, [status, userId])

        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

// Delete a user
async function deleteUser(userId) {
    try {
        const sql = "DELETE FROM users WHERE user_id=?"

        const [result] = await db.execute(sql, [userId])

        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

// Courses Management
//getAllCourses()
async function getAllCourses() {
    try {
        const [rows] = await db.execute(
            "SELECT * FROM courses"
        )
        return rows
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

//getCourseById(courseId)
async function getCourseById(courseId) {
    try {
        const sql = "SELECT * FROM courses WHERE course_id=?"

        const [rows] = await db.execute(sql, [courseId])

        return rows[0] || null
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

// createCourse()
async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = `INSERT INTO courses
        (course_name, description, start_date, end_date, total_planned_hours)
        VALUES (?, ?, ?, ?, ?)`

        const values = [
            courseName, description, startDate, endDate, totalPlannedHours
        ]

        const [result] = await db.execute(sql, values)

        return result.insertId
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

// updateCourse()
async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = `UPDATE courses
        SET course_name=?, description=?, start_date=?,
        end_date=?, total_planned_hours=?
        WHERE course_id=?`

        const values = [
            courseName, description, startDate,
            endDate, totalPlannedHours, courseId
        ]

        const [result] = await db.execute(sql, values)

        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}


// updateCourseStatus()
async function updateCourseStatus(courseId, status) {
    try {
        const sql = "UPDATE courses SET status=? WHERE course_id=?"

        const [result] = await db.execute(sql, [status, courseId])

        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

// deleteCourse()
async function deleteCourse(courseId) {
    try {
        const sql = "DELETE FROM courses WHERE course_id=?"

        const [result] = await db.execute(sql, [courseId])

        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

// getCoursesByStatus()
async function getCoursesByStatus(status) {
    try {
        const sql = "SELECT * FROM courses WHERE status=?"

        const [rows] = await db.execute(sql, [status])

        return rows
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

// Modules Management
// getAllModules()
async function getAllModules() {
    try {
        const [rows] = await db.execute(
            "SELECT * FROM modules"
        )
        return rows
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

// getModuleById(moduleId)
async function getModuleById(moduleId) {
    try {
        const sql = "SELECT * FROM modules WHERE module_id=?"

        const [rows] = await db.execute(sql, [moduleId])

        return rows[0] || null
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

// getModulesByCourse(courseId)
async function getModulesByCourse(courseId) {
    try {
        const sql = "SELECT * FROM modules WHERE course_id=?"

        const [rows] = await db.execute(sql, [courseId])

        return rows
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

// createModule()
async function createModule(courseId, moduleName, description, plannedHours) {
    try {
        const sql = `INSERT INTO modules
        (course_id, module_name, description, planned_hours)
        VALUES (?, ?, ?, ?)`

        const values = [
            courseId, moduleName, description, plannedHours
        ]

        const [result] = await db.execute(sql, values)

        return result.insertId
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

// updateModule()
async function updateModule(moduleId, moduleName, description, plannedHours) {
    try {
        const sql = `UPDATE modules
        SET module_name=?, description=?, planned_hours=?
        WHERE module_id=?`

        const values = [
            moduleName, description, plannedHours, moduleId
        ]

        const [result] = await db.execute(sql, values)

        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

//updateModuleStatus()
async function updateModuleStatus(moduleId, status) {
    try {
        const sql = "UPDATE modules SET status=? WHERE module_id=?"

        const [result] = await db.execute(sql, [status, moduleId])

        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

// deleteModule()
async function deleteModule(moduleId) {
    try {
        const sql = "DELETE FROM modules WHERE module_id=?"

        const [result] = await db.execute(sql, [moduleId])

        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
        throw err
    }
}

async function main() {
    try {
      const userId = await createUser(
    "Test User",
    "testuser@gmail.com",
    "test123",
    "9876543213",
    "Developer",
    "staff"
)

console.log("New User ID:", userId)

    }
    catch(err) {
        console.log("ERROR:", err.message)
    }
}

main()
