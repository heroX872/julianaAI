const messagesEl = document.getElementById('messages');
const inputEl = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');

let history = [];

sendBtn.onclick = sendMessage;

async function sendMessage() {
  const text = inputEl.value.trim();
  if (!text) return;

  addMessage('user', text);
  history.push({ role: 'user', content: text });

  inputEl.value = '';

  const reply = await callOpenAI();
  addMessage('assistant', reply);

  history.push({ role: 'assistant', content: reply });
}

function addMessage(role, content) {
  const div = document.createElement('div');
  div.className = 'msg ' + role;

  const bubble = document.createElement('div');
  bubble.className = 'msg-content';
  bubble.textContent = content;

  div.appendChild(bubble);
  messagesEl.appendChild(div);

  messagesEl.scrollTop = messagesEl.scrollHeight;
}

async function callOpenAI() {
  const API_KEY = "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"; // não seja essa pessoa que comita isso no GitHub

  try {
    const res = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + API_KEY
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        input: history.map(m => ({
          role: m.role,
          content: m.content
        }))
      })
    });

    const data = await res.json();

    return data.output?.[0]?.content?.[0]?.text || "Sem resposta";
  } catch (err) {
    return "Erro: " + err.message;
  }
}