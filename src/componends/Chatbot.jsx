import React, { useState } from "react";

const hardcodedResponses = {
  "hi": "Hello! I can help you generate email templates. Try asking: 'Give me a welcome email template'.",
  "hello": "Hi there! Need a professional email template? Just ask me.",
  "give me a welcome email template": `
Subject: Welcome to Our Service!

Hello [First Name],

We're thrilled to have you on board! Here's everything you need to get started.

Best regards,
The Team
  `,
  "give me a newsletter template": `

Hello [First Name],

Here's our latest news and updates for this month. Stay tuned!

Cheers,
The Team
  `,
  "give me an ooo email template": `
Subject: Out of Office

Hi,

I am currently out of the office and will return on [Date]. I will respond to your email as soon as possible.

Best regards,
[Your Name]
  `,
};

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi! I am your email template assistant." },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = input.toLowerCase();
    const botReply = hardcodedResponses[userMsg] ||
      "Sorry, I don't have a template for that. Try asking for a 'welcome email template', 'newsletter template', or 'OOO email template'.";

    setMessages([...messages, { sender: "user", text: input }, { sender: "bot", text: botReply }]);
    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text)
      .then(() => alert("Copied to clipboard!"))
      .catch(() => alert("Failed to copy."));
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg flex flex-col h-[600px]">
        <div className="bg-blue-600 text-white p-4 text-center font-bold rounded-t-lg">
          Email Template Chatbot
        </div>
        <div className="flex-1 p-4 overflow-y-auto space-y-3">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`px-4 py-2 rounded-lg max-w-xs ${msg.sender === "user" ? "bg-blue-500 text-white" : "bg-gray-200 text-black"}`}>
                <pre className="whitespace-pre-wrap">{msg.text}</pre>
                {msg.sender === "bot" && (
                  <button
                    onClick={() => handleCopy(msg.text)}
                    className="mt-2 bg-green-500 text-white px-2 py-1 text-sm rounded hover:bg-green-600"
                  >
                    Copy
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="flex border-t p-2">
          <input
            type="text"
            className="flex-1 border rounded-lg px-3 py-2 mr-2 outline-none"
            placeholder="Ask for a template..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button onClick={sendMessage} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
