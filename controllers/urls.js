const urls = require("../models/urls");
const user = require("../models/users");
const shortid = require('shortid');

async function CreateShortID(interaction,User){
    console.log(interaction.options.getString("url"));
    const url = interaction.options.getString("url");
    const newURL = await urls.create({
        short_id :shortid.generate(),
        redirect_url : url,
        createdBy : User._id,
    });
    return newURL;

};
async function GenerateMessage(url){
    
    let reply = `Generated URL http://localhost:8000/${url.short_id}` ;
    return reply;
};
async function redirectURL(req,res){
    const shorturl = req.params.id;
    if(shorturl){
        const url = await urls.findOneAndUpdate(
            {short_id : shorturl},
            {
                $push: {
                    history: {
                        _id : false,
                        timeStamp: Date.now()
                    } 
                }  

            },
            {returnDocument:"after"}
        )
        if(url){
            return res.redirect(url.redirect_url);
        }
        else{
            return res.status(404).send({message:"Invalid URL"});
        }
    }
    else{
        return res.status(404).send({message:"Invalid URL"});
    }
}
module.exports = {
    CreateShortID,
    GenerateMessage,
    redirectURL,
}