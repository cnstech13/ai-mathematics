const API_KEY = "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";

async function sendMessage(){

  const input = document.getElementById("userInput");
  const chatBox = document.getElementById("chatBox");

  const userText = input.value.trim();

  if(userText === ""){
    return;
  }

  // Create user message
  const userMessage = document.createElement("div");

  userMessage.classList.add("message");
  userMessage.classList.add("user");

  userMessage.innerHTML = userText;

  chatBox.appendChild(userMessage);

  // Clear input
  input.value = "";

  // Create bot message
  const botMessage = document.createElement("div");

  botMessage.classList.add("message");
  botMessage.classList.add("bot");

  botMessage.innerHTML = "Thinking...";

  chatBox.appendChild(botMessage);

  // Scroll down
  chatBox.scrollTop = chatBox.scrollHeight;

  try{

    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {

        method:"POST",

        headers:{
          "Content-Type":"application/json",
          "Authorization":"Bearer " + API_KEY
        },

        body: JSON.stringify({

          model:"gpt-4.1-mini",

          messages:[

            {
              role:"system",
              content:
              "You are a professional Mathematics tutor. Explain mathematics concepts clearly with examples and step-by-step solutions."
            },

            {
              role:"user",
              content:userText
            }

          ],

          temperature:0.7

        })

      }
    );

    const data = await response.json();

    const reply =
      data.choices[0].message.content;

    botMessage.innerHTML =
      reply.replace(/\n/g,"<br>");

    // Scroll to bottom
    chatBox.scrollTop = chatBox.scrollHeight;

  }catch(error){

    botMessage.innerHTML =
      "Error loading response.";

  }

}