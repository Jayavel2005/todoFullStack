import {config} from "dotenv"
import express from "express"
import dotenv from "dotenv"
import connectDatabase from "./db.config.js";
import router from './auth.route.js'
import authMiddleware from "./auth.middleware.js";
import Users from "./auth.model.js";

dotenv.config();


const app = express();

app.use(express.json())
app.use('/auth', router);

app.get('/',(req, res)=>{
    res.status(200).json({message : "Hello from server"});
})

app.get("/profile", authMiddleware, async (req, res) => {
    const user = await Users.findById(req.user.userId,{_id : false,name : true, email : true});
    res.json(user);
});


app.listen(process.env.PORT, async ()=>{
    console.log(`Server started is running on http://localhost:${process.env.PORT}`);
    await connectDatabase();
});