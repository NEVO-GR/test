require("dotenv").config()
const mongoose = require("mongoose")
const express = require("express");
const app = express();
const Article = require("./models/Article");
app.use(express.json());

db_user = process.env.DB_USER;
db_pass = process.env.DB_PASS;

const uri = `mongodb+srv://${db_user}:${db_pass}@cluster0.ujin0vp.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`
mongoose.connect(uri)
.then(() => {
    console.log("connect successfully with mongo. ✅")
})
.catch((e) => {
    console.log({status: "err", err: e})  // e.errorResponse => send error but smaller 
})

app.get("/", (req, res) => {
    res.send("hi")
})

app.post("/articles", async (req, res) => {
    const titleOfArticle = req.body.titleOfArticle;
    const bodyOfArticle  = req.body.bodyOfArticle;

    const newArticle = new Article({
        title: titleOfArticle,
        body: bodyOfArticle,
        numberOfLikes: 0 
    })
    await newArticle.save();
    res.json({message: "article is added successfully", data: newArticle});
})

app.get("/articles", async (req, res) => {
    const Articles = await Article.find();
    res.json(Articles);
})

app.get("/articles/:articleId", async (req, res) => {
    const articleId = req.params["articleId"];
    const Articles = await Article.findById(articleId);
    res.json(Articles);
})

app.delete("/articles/:articleId", async (req, res) => {
    const articleId = req.params.articleId;
    // const theArticle = await Article.findById(articleId)
    // const showDelete = await Article.deleteOne(theArticle);
    const showDelete = await Article.findByIdAndDelete(articleId)
    res.json(showDelete)
})

app.listen(process.env.PORT, () => {
    console.log("Server Start Successfuly ✅")
})