import React, { useState, useEffect } from 'react';
import { Socket } from 'socket.io-client';

interface WordListModalProps {
    isOpen: boolean;
    onClose: () => void;
    socket: Socket | null;
}

const WordListModal: React.FC<WordListModalProps> = ({ isOpen, onClose, socket }) => {
    const [wordsByCategory, setWordsByCategory] = useState<Record<string, string[]>>({});
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        if (isOpen && socket) {
            socket.emit('get_words');

            const handleWords = (data: Record<string, string[]>) => {
                setWordsByCategory(data);
            };

            socket.on('all_words', handleWords);

            return () => {
                socket.off('all_words', handleWords);
            };
        }
    }, [isOpen, socket]);

    if (!isOpen) return null;

    // Filter categories and words based on search
    const filteredCategories = Object.entries(wordsByCategory).reduce((acc, [category, words]) => {
        const matchingWords = words.filter(word =>
            word.toLowerCase().includes(searchTerm.toLowerCase())
        );

        if (matchingWords.length > 0) {
            acc[category] = matchingWords;
        }
        return acc;
    }, {} as Record<string, string[]>);

    const totalWords = Object.values(wordsByCategory).flat().length;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden animate-scale-in">
                {/* Header */}
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                    <div>
                        <h2 className="text-xl font-black text-gray-800">All Possible Words</h2>
                        <p className="text-sm text-gray-500">Browsing {totalWords} words across {Object.keys(wordsByCategory).length} categories</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-gray-700"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Search */}
                <div className="p-4 border-b border-gray-100 bg-white sticky top-0 z-10">
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                            🔍
                        </span>
                        <input
                            type="text"
                            placeholder="Search for a specific word..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 focus:outline-none transition-all"
                        />
                    </div>
                </div>

                {/* List */}
                <div className="overflow-y-auto p-6 bg-gray-50/30 flex-1 space-y-8">
                    {Object.entries(filteredCategories).map(([category, words]) => (
                        <div key={category}>
                            <h3 className="text-lg font-bold text-indigo-900 mb-3 flex items-center gap-2">
                                <span className="w-1.5 h-6 bg-indigo-500 rounded-full"></span>
                                {category}
                            </h3>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                                {words.map((word, index) => (
                                    <div
                                        key={index}
                                        className="bg-white px-4 py-3 rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all text-gray-700 font-medium text-center"
                                    >
                                        {word}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}

                    {Object.keys(filteredCategories).length === 0 && (
                        <div className="text-center py-20 text-gray-400">
                            No words found matching "{searchTerm}"
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default WordListModal;
