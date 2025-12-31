import express from 'express';
import path from 'path';
import bodyParser from 'body-parser';
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

app.set("view engine","ejs");

app.set("views",path.join(__dirname,"views"));

app.use(bodyParser.urlencoded({extended:true}));

app.get("/",(req,res) => {
    res.render("home");
});

app.get("/search", (req,res) => {
    res.render("search", {username:req.query.username || ""});
});

app.post("/register", (req,res) => {
    const formData = {
        username: req.body.username || "",
        pass: req.body.pass || "",
        grade: req.body.grade || "",
        verification: req.body.verification || "",
        terms: req.body.terms || ""
    };
    res.render("register",formData);
});




