import express from "express";
import { MessageService } from "./message.service.js";

const messageService = new MessageService();
const messageController = express.Router();

messageController.post("/new", async (req, res) => {
  const { message } = req.body;
  await messageService.newMessage(res, message);
});

messageController.get("/", (req, res) => {
  res.send("Message sent");
});

export default messageController;
