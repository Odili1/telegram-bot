import express from "express";
import messageController from "./message/message.controller.js";
import bodyParser from "body-parser";

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/new-message", messageController);

const port = 3050;
app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
