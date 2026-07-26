// Select the elements already in the HTML
const nameInput = document.querySelector('#nameInput');
const sendName = document.querySelector('#sendName');

const status = document.querySelector('#status')
const messagesContainer = document.querySelector('#messages');

const input = document.querySelector('#msgInput');
const sendBtn = document.querySelector('#sendBtn');

let username = "";


const ws = new WebSocket('ws://localhost:8080');

 // Connection opened
 ws.onopen = () => {
    status.textContent = 'Connected to server';
    status.style.color = 'green';
};

// Handle errors
ws.onerror = (error) => {
    status.textContent = 'Disconnected from server';
    status.style.color = 'red';
};


// Handle connection close
ws.onclose = () => {
    status.textContent = 'Disconnected from server';
    status.style.color = 'red';
};

// Listen for messages coming from the server (from OTHER clients)
ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    displayMessage(data.name, data.date, data.msg);
};

// Set username when Enter is pressed in the name field
nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const name = nameInput.value.trim();
        if (name === "") return;

        username = name;
        nameInput.disabled = true;
        console.log(`Username set to: ${username}`);
    }
});

// Send a chat message
function sendMessage() {
    const text = input.value.trim();

    if (text === "" || username === "") return;   // need both a name and a message

    const msgSend = {
        name: username,
        date: new Date().toLocaleTimeString('en-GB'),
        msg: text
    };

    ws.send(JSON.stringify(msgSend));

    // show it locally too — server only broadcasts to OTHER clients
    displayMessage(msgSend.name, msgSend.date, msgSend.msg);

    input.value = "";
}

sendBtn.addEventListener('click', sendMessage);

input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

function displayMessage(name, date, msg) {
    const div = document.createElement('div');
    div.className = 'message';
    div.textContent = `[${date}] ${name}: ${msg}`;
    messagesContainer.appendChild(div);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}
