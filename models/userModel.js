import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    task:String
});

export default mongoose.model("User",userSchema)