const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 8080, host: '0.0.0.0' });
const clients = [];
let nextId = 1;

wss.on('connection', (ws) => {
    console.log("client connected");
    ws.id = nextId++;
    clients.push(ws);

    ws.on('message', (message) => {
        const data = JSON.parse(message.toString());

        const {name, date, msg } = data;

        console.log(`[${date} ${name}: ${msg}]`);
        broadCastAllclient(clients, data, ws)
    });

    ws.on('close', () => {
        console.log(`clients ${ws.id} disconected!`);
        const index = clients.indexOf(ws);
        if (index != -1) clients.splice(index, 1);
    });
});


function broadCastAllclient(clients, data, sender){
    clients.forEach((client) => {
        if (client.id !== sender.id && client.readyState == WebSocket.OPEN){
            client.send(JSON.stringify(data));
        }
    });
}