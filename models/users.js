const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    globalname:{
        type:String,
        required:true,
    },
    username:{
        type:String,
        required:true,
    },
    
    
});
const user = new mongoose.model("users",userSchema);