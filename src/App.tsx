import { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import Login from './components/Login';
import GameRoom from './components/GameRoom';
import { Player, GameState } from './types';

// For development, assume server is on port 3000
const SERVER_URL = `http://${window.location.hostname}:3000`;

function App() {
    const [socket, setSocket] = useState<Socket | null>(null);
    const [myId, setMyId] = useState<string>('');
    const [players, setPlayers] = useState<Record<string, Player>>({});
    const [gameStatus, setGameStatus] = useState<'waiting' | 'playing'>('waiting');
    const [isConnected, setIsConnected] = useState(false);
    const [hasJoined, setHasJoined] = useState(false);

    useEffect(() => {
        const newSocket = io(SERVER_URL);
        setSocket(newSocket);

        newSocket.on('connect', () => {
            console.log('Connected to server');
            setMyId(newSocket.id || '');
            setIsConnected(true);
        });

        newSocket.on('disconnect', () => {
            console.log('Disconnected from server');
            setIsConnected(false);
        });

        newSocket.on('game_state', (state: GameState) => {
            setPlayers(state.players);
            setGameStatus(state.gameStatus);
        });

        newSocket.on('player_update', (updatedPlayers: Record<string, Player>) => {
            setPlayers(updatedPlayers);
        });

        newSocket.on('round_started', (state: GameState) => {
            setPlayers(state.players);
            setGameStatus(state.gameStatus);
        });

        return () => {
            newSocket.disconnect();
        };
    }, []);

    const handleJoin = (nickname: string) => {
        if (socket && isConnected) {
            socket.emit('join_game', nickname);
            setHasJoined(true);
        }
    };

    const handleStartRound = () => {
        if (socket && isConnected) {
            socket.emit('start_round');
        }
    };

    if (!isConnected) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-100">
                <p className="text-xl text-gray-500">Connecting to server...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 font-sans text-gray-900">
            {!hasJoined ? (
                <Login onJoin={handleJoin} />
            ) : (
                <GameRoom
                    players={players}
                    myId={myId}
                    gameStatus={gameStatus}
                    onStartRound={handleStartRound}
                    socket={socket}
                />
            )}
        </div>
    );
}

export default App;
