console.log("Hello")
import express from 'express'
import router from './routes/routes.js'
import cors from 'cors'
import path from "path";
import { fileURLToPath } from 'url';


const app = express()

app.use(express.json())
app.use(cors())
app.use('/auth',router)


/*
    import.meta.url -> file:///opt/render/project/src/backend/server.js
    import.meta.url is the location of the current file, written as a 
    URL like file:///opt/render/project/src/backend/server.js.

    fileURLToPath(...) turns that into a normal path: /opt/render/project/src/backend/server.js.

    path.dirname(...) removes the file name and keeps the folder: /opt/render/project/src/backend.
*/

const __dirname = path.dirname(fileURLToPath(import.meta.url)); // 
console.log(import.meta.url)
console.log(__dirname)
app.use(express.static(path.join(__dirname,'../frontend')))

const PORT = process.env.PORT || 1000

app.listen(PORT,()=>console.log("Server is running on port "+PORT))