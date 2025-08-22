require("dotenv").config()
const express = require("express");
const app = express();
app.use(express.json())

app.get("/", (req, res) => {
    res.send("home")
})

app.post("/stuff", (req, res) => {
    try {
        let nums = [];
        for (let i = 0; i < 100; i++) {
            nums.push(i)
        }
        res.send({ status: "true", nums: nums })
    }
    catch (e) {
        res.send({ status: "error", error: e })
    }
})

app.delete("/stuff", (req, res) => {
    res.send("delete current stuff")
})

// app.get("/about", (req, res) => {
//     res.sendFile(path.join(path.dirname, "a.html"))
// })


// =========== deal with req =============
// 1- path params
app.put("/sum/:num1/:num2", (req, res) => {
    // console.log(req.params);
    // res.send("hi you are in update: sum")
    let { num1, num2 } = req.params;
    res.send({ result: Number(num1) + Number(num2) })
});

// 2- body params
app.get("/signup", (req, res) => {
    // console.log(req.body)
    let { username, email, password } = req.body;
    res.send({
        username: username,
        email: email,
        password: password
    })
})

// 3- query params
app.post("/sum", (req, res) => {
    // console.log(req.query)
    let numbers = req.query;
    res.json({
        num1: numbers.num1,
        num2: numbers.num2,
        total: Number(numbers.num1) + Number(numbers.num2)
    })
})

// ============= ejs =============

// -1 res.sendFile()
app.get("/sendfile", (req, res) => {
    res.sendFile(__dirname + "/views/index.html")
    // res.sendFile(__dirname + "/views/index.ejs") // show as a download link not work => use render with ejs
})

// 2- res.render()
app.get("/render", (req, res) => {
    res.render("index.ejs", {
        title: "S T O R E",
        stuff: [{ name: "ahmed", age: 20 }, { name: "rami", age: 21 }]
    })
})

app.listen(process.env.PORT, () => {
    console.log("server work on port 3000")
})


/* the type of sending requests:
    1- path params:    "/sum/:number1/:number2"    =>    localhost:3000/sum/20/10
        - will show the data from : req.params   - its an objects have the params with the same names

    2 - body params:  "/signup"  => localhost:3000/signup
        - will send a body params in json to let node know it retrive json use
            - app.use(express.json())
        - the data will show like an object to : req.body
        - and the send from user like
            {
                "username": "ahmed",
                "email": "ahmed@example.com",
                "password": "example123" 
            }

    3- query params:    "/sum"      => localhost:3000/sum?num1=10&num2=20
        - work without app.use(express.json())
        - use req.body => return an object 


    ## you can send a json using this => res.json({num1: num1, num2: num2})
        - work without app.use(express.json())

    ##
*/ 