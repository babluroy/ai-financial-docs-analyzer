import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import analyser from "./routes/analyzer.js"

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors())

// routes
app.use("/api", analyser)

const PORT = 8000 || process.env.port;

app.listen(PORT, () => {
    console.log(`Sever is running on ${PORT}`)
})