import dotenv from 'dotenv'
import connectDB from './db/index.js'
import { app } from './app.js'
import { closeRedis, connectRedis } from '../Redis/index.js'

dotenv.config({ path: './.env' })

const startServer = async () => {
    try {
        await connectDB()

        if (process.env.REDIS_URL) {
            await connectRedis()
        }

        const port = process.env.PORT || 5000
        const server = app.listen(port, () => {
            console.log(`The server is up and running at http://localhost:${port}`)
        })

        const shutdown = () => {
            server.close(async () => {
                await closeRedis()
                process.exit(0)
            })
        }

        process.once('SIGINT', shutdown)
        process.once('SIGTERM', shutdown)
    } catch (error) {
        console.error('Failed to start the server:', error)
        process.exit(1)
    }
}

startServer()
