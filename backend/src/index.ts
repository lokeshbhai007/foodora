import express, { type Request, type Response } from "express"
import cors from "cors"
import "dotenv/config"

const app = express()
const PORT = 5000
app.use(express.json())
app.use(cors())

app.get('/hii', (req : Request, res : Response) =>{
    res.json({message : "Yes i am here"})
})

app.listen(PORT,() => {
    console.log(`Server running on ${PORT}`);
    
})
