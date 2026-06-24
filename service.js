const { CreateShortID,GenerateMessage } = require("./controllers/urls");
const {CreateUser} = require("./controllers/users");
async function HandleURL(interaction){
    const User = await CreateUser(interaction);
    const newURL = await CreateShortID(interaction,User);
    return await GenerateMessage(newURL);

}
module.exports = {
    HandleURL,
}