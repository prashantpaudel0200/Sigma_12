const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const  {v4 : uuidv4} = require("uuid");
const methodOverride = require("method-override");
const session = require("express-session");
const flash = require("connect-flash");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

app.use(express.urlencoded({ extended: true })); //PARSE URL ENCODED DATA
app.use(express.json());//PARSE JSON DATA
app.use(methodOverride("_method"));


const sessionOptions = {
    secret: "mysupersecretcode", 
    resave: false,
    saveUninitialized: true,
};

app.use(session(sessionOptions));
app.use(flash());

app.use((req, res, next)=>{
    res.locals.msg = req.flash("success");
    next();
});

app.get("/register", (req, res)=>{
    let { name="anonymous" } = req.query;
    req.session.name = name;
    req.flash("success", "user registered successfully!");
    res.redirect("/hello");
});

app.get("/hello", (req, res)=>{
    res.render("page.ejs", {name: req.session.name});
});














// app.get("/test", (req, res)=>{
//     res.send("Test is successfull");
// });
// app.get("/reqcount",(req, res) =>{
//     if(req.session.count){
//         req.session.count++;
//     } else{
//         req.session.count = 1;
//     }
//     res.send(`You send a request ${req.session.count} times`);
// });

let posts = [
    {
        id: uuidv4(),
        username: "prashantpdl",
        content: "I love coding"
    },
    {
        id: uuidv4(), 
        username: "nishanshrestha",
        content: "I need my migration certificate"
    },
    {
        id: uuidv4(),
        username: "bidurlamichhane",
        content: "Need more focus in life"
    },
    {
        id: uuidv4(),
        username: "sushant",
        content: "I love riding bike"
    }
]

app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
})

app.get("/post/new", (req, res)=>{
    res.render("newPost.ejs");
})

app.post("/posts", (req, res)=>{
    let { username, content} = req.body;
    let id = uuidv4();
    posts.unshift({id, username, content});
    res.redirect("/posts");
})

app.get("/posts/:id", (req, res)=>{
    let {id} = req.params;
    let post = posts.find((p)=> id === p.id);
    res.render("show.ejs", {post});
})

app.patch("/posts/:id", (req, res)=>{
    let {id} = req.params;
    let newContent = req.body.content;
    let post = posts.find((p)=> id === p.id);
    post.content = newContent;
    res.redirect("/posts");
})

app.get("/posts/:id/edit", (req, res)=>{
    let {id} = req.params;
    let post = posts.find((p)=> id === p.id);
    res.render("edit.ejs", {post});
})

app.delete("/post/:id", (req, res)=>{
    let {id} = req.params;
    posts = posts.filter((p)=> id !== p.id);
    res.redirect("/posts");
})

app.listen(port, () => {
    console.log(`Listening on PORT: ${port}`);
});