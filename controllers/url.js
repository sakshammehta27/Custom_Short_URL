 const shortid = require('shortid');
 const URL = require('../models/url');

 async function handlegenerateShortUrl(req,res){
 const body = req.body;  
    if(!body.url){
        return res.status(400).json({error: 'URL is required'});
    }
const shortID = shortid();
await URL.create({
 shortid: shortID, 
 redirectURL: body.url,
 visitHistory:[],
 createdBy: req.user._id,
});
return res.render("home",{
    id: shortID
})
 } 

async function handleAnalytics(req,res){
    const shortid = req.params.shortid;
    const result = await URL.findOne({shortid}); 
    return res.json({totalClicks: result.visitHistory.length,analytics : result.visitHistory});
}

 module.exports ={
    handlegenerateShortUrl,
    handleAnalytics
 }; 