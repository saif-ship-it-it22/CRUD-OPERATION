const mongoose = require("mongoose");
const Chat = require("./models/chat.js");


main()
    .then((res)=>{
        console.log("connecton Successfull");
    })
    .catch((err)=>{
        console.log(err);
    })

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/fakewhatsapp");
}


const allchats = [
  {
    from: "neha",
    to: "preeti",
    msg: "Can you send me the notes for tomorrow's exam?",
    created_at: new Date(),
  },
  {
    from: "rohit",
    to: "mohit",
    msg: "I learned about JS callbacks today.",
    created_at: new Date(),
  },
  {
    from: "amit",
    to: "sumit",
    msg: "Congratulations on completing the project!",
    created_at: new Date(),
  },
  {
    from: "rahul",
    to: "vijay",
    msg: "Please share the meeting details with me.",
    created_at: new Date(),
  },
  {
    from: "priya",
    to: "anita",
    msg: "Your presentation was really impressive.",
    created_at: new Date(),
  },
  {
    from: "karan",
    to: "arjun",
    msg: "Let's discuss the new application idea.",
    created_at: new Date(),
  },
  {
    from: "sahil",
    to: "deepak",
    msg: "I have uploaded the files to the drive.",
    created_at: new Date(),
  },
  {
    from: "simran",
    to: "pooja",
    msg: "Are you joining the workshop today?",
    created_at: new Date(),
  },
  {
    from: "manish",
    to: "varun",
    msg: "The server configuration has been updated.",
    created_at: new Date(),
  },
  {
    from: "tanya",
    to: "rakesh",
    msg: "Don't forget about the client call.",
    created_at: new Date(),
  },
  {
    from: "akash",
    to: "nisha",
    msg: "I will review your code in the evening.",
    created_at: new Date(),
  },
  {
    from: "rohan",
    to: "divya",
    msg: "The new design looks amazing.",
    created_at: new Date(),
  },
  {
    from: "meena",
    to: "alok",
    msg: "Can you explain this concept again?",
    created_at: new Date(),
  },
  {
    from: "varsha",
    to: "kunal",
    msg: "Your feedback helped me improve.",
    created_at: new Date(),
  },
  {
    from: "naveen",
    to: "ishita",
    msg: "The assignment deadline is extended.",
    created_at: new Date(),
  },
  {
    from: "raj",
    to: "sakshi",
    msg: "Let's plan the trip next weekend.",
    created_at: new Date(),
  },
  {
    from: "harsh",
    to: "komal",
    msg: "The bug has been fixed successfully.",
    created_at: new Date(),
  },
  {
    from: "yash",
    to: "manya",
    msg: "I shared the resources you requested.",
    created_at: new Date(),
  },
  {
    from: "dev",
    to: "ritika",
    msg: "The latest update is now available.",
    created_at: new Date(),
  },
  {
    from: "ayush",
    to: "shreya",
    msg: "Thanks for your quick response.",
    created_at: new Date(),
  },
];

Chat.insertMany(allchats);