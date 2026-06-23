const mongoose = require("mongoose");

const urlSchema = new mongoose.Schema({
    short_id :{
        type:String,
        required:true,
    },
    redirect_url :{
        type:String,
        required:true,
    },
    history:[{
        _id: false,
        timeStamp :{
            type:Number,
        },
    }],
    createdBy:{
        type : mongoose.Schema.Types.ObjectId,
        ref : "users",
    }
    
},
    {
        timeStamp:true
    }
)
const urls = mongoose.model("urls",urlSchema);
module.exports = urls;