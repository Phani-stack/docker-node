import express from "express";
import "dotenv/config";

const app = express();

app.use(express.json());

const port = process.env.PORT || 8000;

app.get("/", (req, res) => {
    res.status(200).send("<h1>Server Running...</h1>");
})

app.listen(port, () => {
    console.log("Application Running on http://localhost:" + port)
});