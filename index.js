require('dotenv').config()
const express = require('express')
const connectDB = require('./config/db')
const TodoRouter = require('./routers/TodoRouter')
const userRouterAutho = require('./routers/userRouterAutho')
const adminRouet = require('./routers/adminRouet')

const app = express()
connectDB()

app.use(express.json())
app.use('/api/v1',TodoRouter)
app.use('/student',userRouterAutho)
app.use('/admin',adminRouet)

app.get('/',(req,res) => {
   
   res.send("Hello World")

})

const PORT = process.env.PORT
app.listen(PORT,() => {
    console.log(`Server on listen port no : ${PORT}`);
    
})