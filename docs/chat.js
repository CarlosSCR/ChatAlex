// Intentar conectar al servidor socket; si falla, indicar que el chat no está disponible
let socket = null;
try {
  socket = io();
} catch (e) {
  // io no está definido o falla al crear socket
  socket = null;
}

// elementos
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

// Si no hay socket, mostrar aviso
function showNoSocketNotice() {
  appendMessage({ user: '', text: 'Aviso: en esta versión pública (GitHub Pages) no hay servidor de sockets activo. El chat en vivo requiere ejecutar el servidor Node.js en un host que soporte sockets.', time: new Date().toLocaleTimeString() }, { system: true });
  // Deshabilitar inputs
  nameInput.disabled = true;
  enterBtn.disabled = true;
}

// Entrar al chat
enterBtn.addEventListener('click', () => {
  const name = nameInput.value.trim();
  if (!name) {
    nameInput.focus();
    return;
  }
  myName = name;
  if (socket && socket.connected) {
    socket.emit('join', myName);
  }

  // cambiar vista
  loginCard.classList.add('hidden');
  chatWrap.classList.remove('hidden');
  msgInput.focus();
});

function sendMessage() {
  const text = msgInput.value.trim();
  if (!text) return;
  if (socket && socket.connected) {
    socket.emit('chat message', text);
  } else {
    appendMessage({ user: myName || 'Local', text: text + ' (local)', time: new Date().toLocaleTimeString() });
  }
  msgInput.value = '';
  msgInput.focus();
}
sendBtn.addEventListener('click', sendMessage);
msgInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') sendMessage();
});

if (!socket) {
  showNoSocketNotice();
} else {
  socket.on('connect', () => {
    appendMessage({ user: '', text: 'Conectado al servidor de sockets', time: new Date().toLocaleTimeString() }, { system: true });
  });

  socket.on('chat message', (payload) => {
    appendMessage(payload);
  });

  socket.on('system message', (txt) => {
    appendMessage({ user: '', text: txt, time: new Date().toLocaleTimeString() }, { system: true });
  });

  socket.on('disconnect', () => {
    appendMessage({ user: '', text: 'Desconectado del servidor de sockets', time: new Date().toLocaleTimeString() }, { system: true });
  });
}
