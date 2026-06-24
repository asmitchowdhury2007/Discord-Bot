const user = require("../models/users");

async function CreateUser(interaction) {
    const User_id = interaction.user.id;
    const globalname = interaction.user.globalName;
    const username = interaction.user.username;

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