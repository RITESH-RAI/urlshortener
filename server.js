import express from 'express'
import mongoose from 'mongoose';
import {shortUrl,getOriginalUrl} from'./Controllers/url.js';


const app= express();


app.use(express.urlencoded({extended:true}))

mongoose.connect(
    "mongodb+srv://skids063:KbvxzllItebnfrSy@cluster0.dokwgrm.mongodb.net/",{
        dbName:'Nodejs'
    }
).then(()=> console.log("Mongodb connected ..!")).catch((err)=> console.log(err))
 //rendering ejs ffile below
app.get('/',(req,res)=>{
    res.render('index.ejs',{shortUrl :null})
})



//shorting url logix below

app.post('/short',shortUrl)

// redirect to original url usisng short code ;dynamic routing

app.get('/:shortCode',getOriginalUrl);

const port =1000;
app.listen(port,()=> console.log(`server is running on port ${port}`))
