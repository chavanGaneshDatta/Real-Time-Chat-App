# Realtime Chat Application

A modern realtime group chat application built using React, Express, and Socket.IO. Users can join the chat with a username and exchange messages instantly in a responsive chat interface.

## Features

* Real-time messaging using Socket.IO
* Username-based chat participation
* Clean and responsive UI
* WhatsApp-inspired chat design
* Message timestamps
* Multi-user support
* Fast frontend powered by Vite
* Cross-origin communication with Express backend

## Tech Stack

### Frontend

* React
* Vite
* Tailwind CSS
* Socket.IO Client

### Backend

* Node.js
* Express.js
* Socket.IO
* CORS

## Project Structure

```text
project-root/
│
├── frontend/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## How It Works

1. User enters a username.
2. Client connects to the Socket.IO server.
3. Messages are sent and received in real time.
4. Connected users see messages instantly without refreshing the page.
5. Typing indicators
6. Online users list

## Future Improvements

* Private messaging
* Message persistence with MongoDB
* Authentication and authorization
* Image and file sharing
* Emoji support
* Read receipts

## Author

Ganesh Datta

## License

This project is open source and available under the MIT License.