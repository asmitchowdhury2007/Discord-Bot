const express = require("express");
const app = express();

function CreateServer(port){
    app.listen(port, ()=> console.log("Server Running.."));
}
module.exports = {
    CreateServer,
}