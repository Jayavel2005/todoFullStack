import mongoose, {mongo} from "mongoose";


const  TodoSchema = new mongoose.Schema(
    {
        task : {
            type : String,
            required : true,
            trim : true
        },
        completionStatus : {
            type : Boolean,
            default : false
        }
    },
{timeStamp : Number}
)

const Todo = mongoose.model("Todo", TodoSchema)

export default Todo;