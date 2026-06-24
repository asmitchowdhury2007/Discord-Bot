const user = require("../models/users");

async function CreateUser(message) {
    const User_id = message.author.id;
    const globalname = message.author.globalName;
    const username = message.author.username;

    const User = await user.findOne({ User_id });
    if (!User) {
        User = await user.create({
            User_id,
            globalname,
            username,
        })
    };
    return User;
    
    
}
module.exports ={
    CreateUser,
}