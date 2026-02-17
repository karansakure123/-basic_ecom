const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors()) // Allow frontend to access backend

const PORT = 5000

app.get('/products', (req, res) => {
    res.json([
        { make: "Tesla", model: "Model Y", price: 64950, electric: true },
        { make: "Ford", model: "F-Series", price: 33850, electric: false },
        { make: "Toyota", model: "Corolla", price: 29600, electric: false }
    ])
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})
