import React from 'react';
import { Player } from '../types';

interface PlayerListProps {
    players: Player[];
    myId: string;
}

const PlayerList: React.FC<PlayerListProps> = ({ players, myId }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {players.map((player) => {
                const isMe = player.id === myId;
                return (
                    <div
                        key={player.id}
                        className={`
              relative overflow-hidden rounded-2xl transition-all duration-300
              ${isMe
                                ? 'bg-white ring-4 ring-purple-100 shadow-xl scale-[1.02] z-10'
                                : 'bg-white shadow-md hover:shadow-lg hover:-translate-y-1'
                            }
            `}
                    >
                        {isMe && (
                            <div className="absolute top-0 right-0 bg-purple-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                                YOU
                            </div>
                        )}

                        <div className="p-6 flex flex-col items-center">
                            <div className={`
                w-20 h-20 rounded-full flex items-center justify-center text-3xl mb-4 font-bold
                ${isMe ? 'bg-purple-100 text-purple-600' : 'bg-gray-100 text-gray-500'}
              `}>
                                {player.nickname.charAt(0).toUpperCase()}
                            </div>

                            <h3 className="text-xl font-bold text-gray-800 mb-1 truncate w-full text-center">
                                {player.nickname}
                            </h3>

                            <div className="w-full mt-4">
                                <div className="text-xs uppercase tracking-wider text-center text-gray-400 font-semibold mb-2">
                                    Assigned Word
                                </div>
                                <div className={`
                  font-bold text-2xl py-4 px-4 rounded-xl text-center transition-all
                  ${isMe
                                        ? 'bg-gray-100 text-gray-400 border-2 border-dashed border-gray-300'
                                        : 'bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-700 border border-emerald-100'
                                    }
                `}>
                                    {isMe ? (
                                        <span className="flex items-center justify-center gap-2 opacity-50">
                                            <span>🙈</span> Hidden
                                        </span>
                                    ) : (
                                        player.word || <span className="text-gray-400 text-lg font-normal italic">Waiting...</span>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Decorative bottom bar */}
                        <div className={`h-2 w-full ${isMe ? 'bg-purple-500' : 'bg-gray-200'}`}></div>
                    </div>
                );
            })}
        </div>
    );
};

export default PlayerList;
