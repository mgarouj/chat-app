// Select the elements already in the HTML
const nameInput = document.querySelector('#nameInput');
const status = document.querySelector('#status')
const sendName = document.querySelector('#sendName');
const messagesContainer = document.querySelector('#messages');
const input = document.querySelector('#msgInput');
const sendBtn = document.querySelector('#sendBtn');

let username = "";


const ws = new WebSocket('ws://localhost:8080');






sendName.addEventListener('click', () => {
    const name = nameInput.value.trim();
    if (name === "") return ;


    username = name;
    console.log(`username set to: ${username}`);

    nameInput.disabled = true;
    sendName.disabled = true;



});


ws.onmessage = (event) => {
    const message = document.createElement('div');
    message.className = 'message';
    const rcvMsg = JSON.parse(event.data);
    message.textContent = `[${rcvMsg.Date}] ${rcvMsg.name}: ${rcvMsg.msg}`;
    messagesContainer.appendChild(message);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}
function displayMessage(name, date, msg){
}

sendBtn.addEventListener('click', () => {
    const text = msgInput.value;
    if (text === "" || username === "") return;

    const div = document.createElement('div');
    div.textContent = `[${date}] ${name}: ${msg}`;
    msgInput.value = "";
});

function sendMessage() {
    const message = {};
     = messageInput.value.trim();
    if (message) {
      ws.send(message);
      messageInput.value = '';
    }
  }

msgInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage()
    }
})