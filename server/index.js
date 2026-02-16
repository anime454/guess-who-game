import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import words from './data/words.js';

const app = express();
app.use(cors());

const server = createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*", // Allow all origins for simplicity in this demo
        methods: ["GET", "POST"]
    }
});

let players = {};
// Game status: 'waiting', 'playing'
let gameStatus = 'waiting';

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('join_game', (nickname) => {
        players[socket.id] = {
            id: socket.id,
            nickname,
            word: null
        };

        // Send current game state to the new player
        socket.emit('game_state', { players, gameStatus });

        // Broadcast new player to everyone else
        io.emit('player_update', players);
    });

    socket.on('start_round', () => {
        const playerIds = Object.keys(players);
        if (playerIds.length < 1) {
            console.log("Not enough players to start.");
            // For testing, even 1 player is allowed to see the mechanics
        }

        gameStatus = 'playing';

        // Flatten words object into a single array
        const allWords = Object.values(words).flat();

        // Shuffle words
        const shuffledWords = [...allWords].sort(() => 0.5 - Math.random());

        playerIds.forEach((id, index) => {
            // Assign unique word
            players[id].word = shuffledWords[index % shuffledWords.length];
        });

        io.emit('round_started', { players, gameStatus });
    });

    socket.on('get_words', () => {
        socket.emit('all_words', words);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
        delete players[socket.id];
        io.emit('player_update', players);

        // If no players left, reset game status
        if (Object.keys(players).length === 0) {
            gameStatus = 'waiting';
        }
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
