const urls = require("../models/urls");
const user = require("../models/users");
const shortid = require('shortid');

async function CreateShortID(message,User){
    
    const url = message.content.toLowerCase().split("create")[1].trim();
    const newURL = await urls.create({
        short_id :shortid.generate(),
        redirect_url : url,
        createdBy : User._id,
    });
    return newURL;

};
async function GenerateMessage(url){
    
    let reply = `Generated URL https://localhost:8000/${url.short_id}` ;
    return reply;
}
module.exports = {
    CreateShortID,
    GenerateMessage,
}