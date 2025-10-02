let socket = null;
try { socket = io(); } catch (e) { socket = null; }

const loginCard = document.getElementById('loginCard');
const nameInput = document.getElementById('nameInput');
const enterBtn = document.getElementById('enterBtn');
const chatWrap = document.getElementById('chatWrap');
const messagesEl = document.getElementById('messages');
const msgInput = document.getElementById('msgInput');
const sendBtn = document.getElementById('sendBtn');

let myName = null;

function appendMessage({ user, text, time }, opts = {}) {
  const div = document.createElement('div');
  if (opts.system) {
    div.className = 'system';
    div.textContent = text;
  } else {
    div.className = 'msg';
    const meta = document.createElement('div');
    meta.className = 'meta';
    meta.textContent = `${user} · ${time}`;
    const body = document.createElement('div');
    body.textContent = text;
    div.appendChild(meta);
    div.appendChild(body);
  }
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function showNoSocketNotice() {
  appendMessage({ user: '', text: 'Aviso: no hay servidor de sockets activo en esta página estática. Para chat en vivo ejecuta el servidor Node.js.', time: new Date().toLocaleTimeString() }, { system: true });
  nameInput.disabled = true; enterBtn.disabled = true;
}

enterBtn.addEventListener('click', () => {
  const name = nameInput.value.trim(); if(!name) { nameInput.focus(); return; }
  myName = name;
  if (socket && socket.connected) socket.emit('join', myName);
  loginCard.classList.add('hidden'); chatWrap.classList.remove('hidden'); msgInput.focus();
});

function sendMessage(){ const text = msgInput.value.trim(); if(!text) return; if(socket && socket.connected) socket.emit('chat message', text); else appendMessage({ user: myName||'Local', text: text + ' (local)', time: new Date().toLocaleTimeString() }); playNotification(); msgInput.value=''; msgInput.focus(); }
sendBtn.addEventListener('click', sendMessage);
msgInput.addEventListener('keydown', (e) => { if(e.key==='Enter') sendMessage(); });

if (!socket) showNoSocketNotice(); else {
  socket.on('connect', () => appendMessage({ user:'', text: 'Conectado al servidor de sockets', time:new Date().toLocaleTimeString() }, { system:true }));
  socket.on('chat message', (payload)=> appendMessage(payload));
  socket.on('system message', (txt)=> appendMessage({ user:'', text:txt, time:new Date().toLocaleTimeString() }, { system:true }));
}

// sonido de notificacion
function playNotification() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = 880;
    g.gain.value = 0.05;
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    setTimeout(() => { try { o.stop(); ctx.close(); } catch (e) {} }, 120);
  } catch (e) {}
}

