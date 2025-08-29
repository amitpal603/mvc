require('dotenv').config()
const express = require('express')
const connectDB = require('./config/db')
const TodoRouter = require('./routers/TodoRouter')

const app = express()
connectDB()

app.use(express.json())
app.use('/api/v1',TodoRouter)
app.use('/sign',TodoRouter)


const PORT = process.env.PORT
app.listen(PORT,() => {
    console.log(`Server on listen port no : ${PORT}`);
    
})