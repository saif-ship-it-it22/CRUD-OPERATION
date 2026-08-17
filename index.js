const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js")
const methodOverride = require("method-override");
const ExpressError = require("./ExpressErrors.js");

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));

main()
    .then((res)=>{
        console.log("connecton Successfull");
    })
    .catch((err)=>{
        console.log(err);
    })

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/fakewhatsapp")
}

// let chat1 = new Chat({
//     from:"Saif",
//     to:"Imam",
//     msg:"Hey how are you",
//     created_at:new Date()
// });

// chat1.save().then((res)=>{console.log(res)});

// SHOW ROUTE
app.get("/chats/:id",async (req,res)=>{
    let {id} = req.body;
    let chats = await Chat.findById(id);
    res.render("edit.ejs",{chats});
});
//index route
app.get("/chats",async(req,res)=>{
    let chats = await Chat.find();
    //console.log(chats);
    res.render("index.ejs",{chats});
});

app.get("/",(req,res)=>{
    res.send("root is Working")
})

app.get("/chats/new",(req,res)=>{
    throw new ExpressError(404,"Page not found");
    res.render("new.ejs");
    // console.log(req)
});

app.post("/chats",(req,res)=>{
    let {from,msg,to} = req.body;
    let newChat = new Chat({
        from: from,
        msg: msg, 
        to: to,
        created_at: new Date()
    })
    newChat.save()
        .then(()=>{console.log("chat was saved")})
        .catch((err)=>{console.log(err)});
    res.redirect("/chats");
});

//edit route
app.get("/chats/:id/edit",async(req,res)=>{
    let {id} = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs",{chat});
})

//Update route
app.put("/chats/:id",async(req,res)=>{
    let {id} = req.params;
    let {msg: newMsg} = req.body;
    let Updatedchat = await Chat.findByIdAndUpdate(
        id,
        {msg:newMsg},
        {returnDocument: 'after'},
        {runValidators:true}
    ).then(()=>console.log("updated"))
    .catch((err)=>{console.log(err)});
    res.redirect("/chats");
});

//delete route
app.delete("/chats/:id",async(req,res)=>{
    let {id} = req.params;
    let chat_del = await Chat.findByIdAndDelete(id);
    console.log(chat_del);
    res.redirect("/chats");
});

// Error handling middleware
app.use((err,req,res,next)=>{
    let {status=500,message="Some Error Occured"} = err;
    res.status(status).send(message);
})

app.listen(8080,()=>{
    console.log("server is listening on port 8080");
});