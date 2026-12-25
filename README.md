# chat-app

A small live chat: pick a username and talk with everyone connected.

The server is written in Node.js with the `ws` library. It sends each message to all the other clients. The front end is plain HTML, CSS and JavaScript.

## Run

Start the WebSocket server (port 8080):

```bash
npm install
npm start
```

In a second terminal, serve the page:

```bash
python3 -m http.server 3000
```

Open http://localhost:3000 in two tabs. In each one, type a name, press Enter and start chatting.

## Files

- `server.js`: WebSocket server
- `app.js`: connection and messages in the browser
- `index.html`, `styles.css`: the page
