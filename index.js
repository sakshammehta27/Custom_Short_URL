        const express = require('express');
        const app = express();
        const URL = require('./models/url');
        const port =  8001;
        const{ connectDB } = require('./connect');
        const urlRoute= require('./routes/url');
        const staticRoute = require('./routes/staticrouter');
        const UserRoute = require('./routes/user');
        const path = require('path');
        const { connect } = require('mongoose');
        const cookieParser = require('cookie-parser');
        const {restricttologinuseronly,checkauth }=require('./middlewares/auth')
        app.use(express.json());
        app.use(express.urlencoded({extended:false}));
        app.use(cookieParser());
       
       

        app.use('/url',restricttologinuseronly, urlRoute);
        app.use('/',checkauth, staticRoute);
         app.use('/user', UserRoute);

        app.get('/:shortid', async (req,res) => { 
        const shortid = req.params.shortid;
        const entry = await URL.findOneAndUpdate(
            { shortid },
            {  $push:{
                visitHistory:{
                  timestamp: Date.now()
                }
              } 
            },
          );
          if(!entry){
            return res.status(404).send("Short URL not found");
          }
          res.redirect(entry.redirectURL);
          });

        app.set("view engine","ejs");
        app.set("views",path.resolve("./views"));

        
        connectDB('mongodb://127.0.0.1:27017/short-url').then(() => {
            console.log('Connected to MongoDB');
        }).catch((err) => {
            console.error('Error connecting to MongoDB',err);
        });

        app.listen(port,() => {
        console.log(`Server is running on port ${port}`);
        })