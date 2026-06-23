const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    User_id : {
        type:String,
        unique:true,
    },
    globalname:{
        type:String,
        required:true,
    },
    username:{
        type:String,
        required:true,
    },
    
    
});
const user = mongoose.model("users",userSchema);
module.exports = user;