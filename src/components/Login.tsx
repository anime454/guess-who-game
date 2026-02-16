import React, { useState } from 'react';

interface LoginProps {
    onJoin: (nickname: string) => void;
}

const Login: React.FC<LoginProps> = ({ onJoin }) => {
    const [nickname, setNickname] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (nickname.trim()) {
            onJoin(nickname.trim());
        }
    };

    return (
        <div className="relative flex flex-col items-center justify-center min-h-screen bg-gray-50 overflow-hidden text-gray-800">
            {/* Animated Background Blobs */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
            </div>

            <div className="relative z-10 bg-white/60 backdrop-blur-xl border border-white/50 p-12 rounded-3xl shadow-2xl w-full max-w-lg mx-4">
                <div className="text-center mb-10">
                    <div className="inline-block p-4 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 mb-6 shadow-lg transform rotate-3">
                        <span className="text-4xl">🕵️</span>
                    </div>
                    <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 mb-3 tracking-tight">
                        Who Am I?
                    </h1>
                    <p className="bg-red text-lg text-gray-600 font-medium">The Party Game for Everyone</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="space-y-3">
                        <label htmlFor="nickname" className="block text-sm font-bold text-gray-600 uppercase tracking-wider ml-1">
                            Choose your Nickname
                        </label>
                        <div className="relative group">
                            <input
                                type="text"
                                id="nickname"
                                value={nickname}
                                onChange={(e) => setNickname(e.target.value)}
                                className="w-full px-6 py-5 bg-white/80 border-2 border-transparent focus:border-indigo-400 rounded-2xl shadow-sm focus:ring-0 focus:shadow-indigo-100/50 focus:shadow-lg transition-all text-xl font-bold placeholder-gray-300 text-gray-800 outline-none"
                                placeholder="e.g., Captain Mystery"
                                required
                            />
                            <div className="absolute inset-0 rounded-2xl ring-2 ring-indigo-500/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full py-5 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-black text-xl shadow-xl shadow-indigo-300/50 hover:shadow-2xl hover:shadow-indigo-400/50 hover:-translate-y-1 active:translate-y-0 transition-all duration-300 relative overflow-hidden group"
                    >
                        <span className="relative z-10">Enter Game Room</span>
                        <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                    </button>
                </form>

                <div className="mt-10 pt-6 border-t border-gray-200/50 text-center">
                    <p className="text-sm text-gray-400 font-medium">Ready to play with friends?</p>
                </div>
            </div>
        </div>
    );
};

export default Login;
