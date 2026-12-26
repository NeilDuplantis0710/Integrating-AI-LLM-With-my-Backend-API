import express from 'express'
import cookieParser from 'cookie-parser'

const app = express()

app.use(express.json({ limit: '16kb' }))
app.use(express.urlencoded({ extended: true, limit: '16kb' }))
app.use(express.static('Public'))
app.use(cookieParser())


//routes import
import routes from './routes/user.routes.js'

//routes declaration
app.use("/api/v1/movies", routes)
app.use("/api/v1/chatToLLM", routes)
app.use("/api/v1/users", routes) 


//https://localhost:8000/api/v1/users/registerUser
export { app }