const express = require("express");
const path = require("path");
const app = express();

const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.render("home", { pageTitle: "Home", currentPage: "home" });
});

app.get("/about", (req, res) => {
    res.render("about", { pageTitle: "About", currentPage: "about" });
});

app.get("/calculator", (req, res) => {
    res.render("calculator", { pageTitle: "Calculator", currentPage: "calculator" });
});

app.get("/add", (req, res) => {
    res.render("add", { pageTitle: "Addition",
        currentPage: "add",
        num1: null,
        num2: null,
        result: null
    });
});

app.post("/add", (req, res) => {
    const num1 = Number(req.body.num1);
    const num2 = Number(req.body.num2);
    const result = num1 + num2;
    res.render("add", {
        pageTitle: "Addition",
        currentPage: "add",
        result,
        num1,
        num2
    });
});

app.get("/subtract", (req, res) => {
    res.render("subtract", { pageTitle: "Subtraction",
        currentPage: "subtract",
        num1: null,
        num2: null,
        result: null
    });
});

app.post("/subtract", (req, res) => {
    const num1 = Number(req.body.num1);
    const num2 = Number(req.body.num2);
    const result = num1 - num2;
    res.render("subtract", {
        pageTitle: "Subtraction",
        currentPage: "subtract",
        result,
        num1,
        num2
    });
});

app.get("/multiply", (req, res) => {
    res.render("multiply", { pageTitle: "Multiplication",
        currentPage: "multiply",
        num1: null,
        num2: null,
        result: null
    });
});

app.post("/multiply", (req, res) => {
    const num1 = Number(req.body.num1);
    const num2 = Number(req.body.num2);
    const result = num1 * num2;
    res.render("multiply", {
        pageTitle: "Multiplication",
        currentPage: "multiply",
        result,
        num1,
        num2
    });
});

app.get("/divide", (req, res) => {
    res.render("divide", { pageTitle: "Division",
        currentPage: "divide",
        num1: null,
        num2: null,
        result: null
    });
});

app.post("/divide", (req, res) => {
    const num1 = Number(req.body.num1);
    const num2 = Number(req.body.num2);
    let result;
    if (num2 === 0) {result = "Cannot divide by zero."} 
    else {result = num1 / num2}
    res.render("divide", {
        pageTitle: "Division",
        currentPage: "divide",
        result,
        num1,
        num2
    });
});

app.get("/squareroot", (req, res) => {
    res.render("squareroot", { pageTitle: "Square Root",
        currentPage: "squareroot",
        num: null,
        result: null
    });
});

app.post("/squareroot", (req, res) => {
    const num = Number(req.body.num);
    let result;
    if (num < 0) {result = "Cannot take the square root of a negative number."}
    else {result = Math.sqrt(num)}
    res.render("squareroot", {
        pageTitle: "Square Root",
        currentPage: "squareroot",
        result,
        num
    });
});

app.get("/exponentiate", (req, res) => {
    res.render("exponentiate", { pageTitle: "Exponentiation",
        currentPage: "exponentiate",
        base: null,
        exponent: null,
        result: null
    });
});

app.post("/exponentiate", (req, res) => {
    const base = Number(req.body.base);
    const exponent = Number(req.body.exponent);
    const result = Math.pow(base, exponent);
    res.render("exponentiate", {
        pageTitle: "Exponentiation",
        currentPage: "exponentiate",
        result,
        base,
        exponent
    });
});

app.use((req, res) => {
    res.status(404).render("404", { pageTitle: "Not Found", url: req.originalUrl, currentPage: null });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render("500", { pageTitle: "Server Error", currentPage: null });
});


app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});