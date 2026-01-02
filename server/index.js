import express from 'express';
import cors from 'cors';


const app = express()

app.use(express.json())
app.use(cors(
    {
    origin: [
        "http://localhost:5713",
        "http://localhost:5714",
        "http://localhost:5714",
         "http://localhost:3000"
    ],
    credentials: true,
  
}
))




// API route 
app.get("/api/message", (_, res) => {
    res.json({message: "hello from chai and code server"});
})


const PORT =  process.env.PORT || 4000
app.listen(PORT,"0.0.0.0", () => console.log(`server is running at http://localhost:${PORT}`));