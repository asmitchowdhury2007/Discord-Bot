const { CreateShortID,GenerateMessage } = require("./controllers/urls");
const {CreateUser} = require("./controllers/users");
async function HandleURL(message){
    const User = await CreateUser(message);
    const newURL = await CreateShortID(message,User);
    return await GenerateMessage(newURL);

}
module.exports = {
    HandleURL,
}