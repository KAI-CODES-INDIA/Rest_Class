// const { log } = require("console");
const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const { v4: uuidv4 } = require('uuid');
const methodOverride = require("method-override");

app.use(express.urlencoded({extended: true}));

app.set("view engine",  "ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));
app.use(methodOverride("_method"));

let posts = [{
    id: uuidv4(),
    username: "Kai Codes",
    content: "This is our first programme"
},
{
     id: uuidv4(),
    username: "Mehan",
    content: "I Love coding"
},
{
    id: uuidv4(),
    username: "Kwina",
    content: "My father buy me a new cycle"
}]

// GET request
app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
})

//Create New Post Page
app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
})

// New Post 
app.post("/posts",(req,res)=>{
    let {username, content} = req.body;
    let id = uuidv4();
    posts.push({id, username,content})
      res.redirect("/posts")
    })

// See Post in detail
app.get("/posts/:id",(req,res)=>{
    let {id} = req.params;
    let post = posts.find((p)=> id === p.id);
    res.render("show.ejs",{post})
    })

    //Edit the post edit form/page
app.get("/posts/:id/edit",(req,res)=>{
    let {id} = req.params;
    let post = posts.find((p)=> id === p.id);
    res.render("edit.ejs",{post})
    })
//actual edit 
    app.patch("/posts/:id",(req,res)=>{
        let {id} = req.params;
        let {content} = req.body;
        let post = posts.find((p)=> id === p.id);
        post.content = content || post.content;
        // console.log(post);
        // res.send("patch request")
        res.redirect("/posts");
})

//Delete the Post
 app.delete("/posts/:id",(req,res)=>{
        let {id} = req.params;
       posts = posts.filter((p)=> id !== p.id);
    //    res.send("deleted")
        // console.log(post);
        // res.send("patch request")
        res.redirect("/posts");
})

app.listen(port,"0.0.0.0",()=>{
    console.log(`local host running on port ${port}`);
    
})