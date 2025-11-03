import { useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";

const messages = [
  "John started Development of Homepage UI",
  "Mary kicked off the API Integration task",
  "Alex is working on the Dashboard module",
  "Sarah started fixing bugs in Authentication",
];

export default function TaskTest() {
  const [loading, setLoading] = useState(false);

  const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
  console.log(BOT_TOKEN);
  const CHAT_ID = "-4968088362"; // Replace with your chat ID (negative number for groups)

  const sendMessage = async (action: "start" | "end") => {
    try {
      setLoading(true);
      const randomMessage =
        messages[Math.floor(Math.random() * messages.length)];
      const text =
        action === "start"
          ? `▶️ ${randomMessage}`
          : `⏹ Task ended: ${randomMessage}`;

      await axios.post(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        chat_id: CHAT_ID,
        text,
      });

      alert("Message sent!");
    } catch (err) {
      console.error("Error sending message:", err);
      alert("Failed to send message, check console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <Button
        color="primary"
        onClick={() => sendMessage("start")}
        disabled={loading}
      >
        Start Task
      </Button>
      <Button
        variant="destructive"
        onClick={() => sendMessage("end")}
        disabled={loading}
      >
        End Task
      </Button>
    </div>
  );
}
