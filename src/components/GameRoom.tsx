import React, { useState } from 'react';
import { Player } from '../types';
import PlayerList from './PlayerList';
import WordListModal from './WordListModal';
import { Socket } from 'socket.io-client';

interface GameRoomProps {
    players: Record<string, Player>;
    myId: string;
    gameStatus: 'waiting' | 'playing';
    onStartRound: () => void;
    socket: Socket | null;
}

const GameRoom: React.FC<GameRoomProps> = ({ players, myId, gameStatus, onStartRound, socket }) => {
    const playerList = Object.values(players);
    const isHost = true; // For simplicity, anyone can start the round
    const [isWordListOpen, setIsWordListOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50/50 pb-24 font-sans text-gray-900">
            {/* Background Decoration */}
            <div className="fixed inset-0 z-0 opacity-30 pointer-events-none overflow-hidden">
                <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full blur-3xl"></div>
                <div className="absolute top-[20%] -left-[10%] w-[40%] h-[40%] bg-gradient-to-tr from-pink-100 to-yellow-50 rounded-full blur-3xl"></div>
            </div>

            {/* Header */}
            <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100 shadow-sm transition-all duration-300">
                <div className="container mx-auto px-4 sm:px-6 py-4">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">

                        {/* Logo Area */}
                        <div className="flex items-center gap-4 self-start sm:self-auto">
                            <div className="w-12 h-12 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-indigo-200">
                                ?
                            </div>
                            <div>
                                <h1 className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700 tracking-tight">Who Am I?</h1>
                                <div className="flex items-center gap-2 mt-0.5">
                                    <div className={`w-2 h-2 rounded-full ${gameStatus === 'playing' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-amber-400'}`}></div>
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                                        {gameStatus === 'playing' ? 'Live Round' : 'Lobby'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-3 w-full sm:w-auto">
                            {/* <button
                                onClick={() => setIsWordListOpen(true)}
                                className="px-4 py-3.5 rounded-xl font-bold text-sm bg-white text-gray-600 border border-gray-200 shadow-sm hover:bg-gray-50 hover:text-indigo-600 transition-all flex items-center gap-2 whitespace-nowrap"
                            >
                                <span>📖</span> <span className="hidden sm:inline">View Words</span>
                            </button> */}

                            {isHost && (
                                <button
                                    onClick={onStartRound}
                                    className={`
                                        flex-1 sm:flex-none px-6 py-3.5 rounded-xl font-bold text-sm shadow-xl transition-all duration-300 transform active:scale-95 whitespace-nowrap
                                        ${gameStatus === 'playing'
                                            ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-orange-200 hover:shadow-orange-300 hover:-translate-y-0.5'
                                            : 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-indigo-200 hover:shadow-indigo-300 hover:-translate-y-0.5'
                                        }
                                    `}
                                >
                                    {gameStatus === 'playing' ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <span>🔄</span> Restart
                                        </span>
                                    ) : (
                                        <span className="flex items-center justify-center gap-2">
                                            <span>🚀</span> Start Round
                                        </span>
                                    )}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 py-8 relative z-10">
                <PlayerList players={playerList} myId={myId} />

                {playerList.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-32 text-center">
                        <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center text-6xl mb-6 animate-bounce text-gray-300">
                            👋
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Waiting for Players</h2>
                        <p className="text-gray-500 max-w-sm">Invite your friends to join using the link!</p>
                    </div>
                )}
            </div>

            {/* Modals */}
            <WordListModal
                isOpen={isWordListOpen}
                onClose={() => setIsWordListOpen(false)}
                socket={socket}
            />
        </div>
    );
};

export default GameRoom;
