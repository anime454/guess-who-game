export interface Player {
    id: string;
    nickname: string;
    word: string | null;
}

export interface GameState {
    players: Record<string, Player>;
    gameStatus: 'waiting' | 'playing';
}
