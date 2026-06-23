const urls = require("../models/urls");
const user = require("../models/users");
const shortid = require('shortid');

async function CreateShortID(message){
    const User_id = message.author.id;
    const User = await user.findOne({ User_id });
    const url = message.content.toLowerCase().split("create")[1];
    await urls.create({
        short_id :shortid.generate(),
        redirect_url : url,
        createdBy : User._id,
    })

};
async function GenerateMessage(message){
    const User_id = message.author.id;
    const User = await user.findOne({ User_id });
    const url = await urls.findOne({createdBy:User._id}).sort({ createdAt: -1 });
    
    let reply = `Generated URL https://localhost:4001/${url.short_id}` ;

    return reply;
}
module.exports = {
    CreateShortID,
    GenerateMessage,
}