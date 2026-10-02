import Echo from "laravel-echo";
import Pusher from "pusher-js";
import React, { useState } from "react";

const config = {
  broadcaster: "reverb",
  key: "uhhn97ispchryierebri",
  wsHost: "localhost",
  wsPort: "9090",
  enabledTransports: ["ws"],
  forceTLS: false,
};

function renderMessage(message) {
    const container = document.getElementById("messages");

    const card = document.createElement("div");

    card.className = `
        max-w-md
        p-4
        bg-black
        border
        border-gray-200
        rounded-lg
        shadow-sm
    `;

    card.textContent = message;

    container.appendChild(card);
}

const echo = new Echo(config);

echo.channel("test-channel").listen("SessionCompleted", (e) => {
  
  // Usage
  console.log(e.session);
  renderMessage(e.session);
});

export default function Chat() {
    return <div id="messages" class="space-y-3"></div>;
}
