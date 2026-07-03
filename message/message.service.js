import axios from "axios";
import { configDotenv } from "dotenv";

configDotenv();

export class MessageService {
  constructor() {
    this.messages = [];
  }

  async newMessage(res, message) {
    try {
      if (!message || message.ext.toLowerCase().indexOf("marco") < 0) {
        console.log("Invalid message received:", message);
        return res.end();
      }

      console.log("New message received:", message);

      const response = await axios.post(
        `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          chat_id: message.chat_id,
          text: "Hello, this is a response from the Telegram bot!",
        },
      );
      console.log("Message sent to bot");

      res.end("ok");
    } catch (error) {
      console.log("Error:", error);
      res.status(500).send("Error sending message");
    }
  }
}
