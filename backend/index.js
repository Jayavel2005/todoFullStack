import express from "express"
import  router from "./routes/todo.route.js"
import connectDatabase from "./model/db.config.js";
import cors from "cors"


const app = express()
app.use(cors())
app.use(express.json());

app.use('/todos', router);


app.get('/', (req, res)=>{
    res.status(200).json({name : "server stared"});
})

app.listen(3000, async ()=>{
    console.log(`Server is running on http://localhost:3000`);
   await connectDatabase();
})