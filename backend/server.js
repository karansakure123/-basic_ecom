const express = require('express')
const cors = require('cors')
const { pool, testConnection } = require('./config/db')
const initDatabase = require('./config/initDb')
const authRoutes = require('./module/auth/user.route')
const dotenv = require("dotenv");

dotenv.config()
const app = express()

app.use(cors()) // Allow frontend to access backend
app.use(express.json())

const PORT = 5000

// Test database connection and initialize tables
testConnection();
initDatabase();

// Auth routes
app.use('/api/auth', authRoutes)

app.get('/products', (req, res) => {
    res.json([
        { make: "Tesla", model: "Model Y", price: 64950, electric: true },
        { make: "Ford", model: "F-Series", price: 33850, electric: false },
        { make: "Toyota", model: "Corolla", price: 29600, electric: false }
    ])
})

app.get('/orders', (req, res) => {
    res.json([
        { orderNo: "1234", customer: "Doremon", deliveryDate: "12-3-2026"},
        { orderNo: "1337", customer: "Nobita", deliveryDate: "26-4-2026" }
    ])
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})
