console.log("Hello")
import express from 'express'
import router from './routes/routes.js'
import cors from 'cors'

const app = express()

app.use(express.json())
app.use(cors())
app.use('/auth',router)


app.listen(1000,()=>console.log("Server is running on port 1000"))