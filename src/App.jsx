import React from 'react';
import { ChefHat, History, Activity, Trophy, ArrowRight, Timer } from 'lucide-react';
import Header from './components/Header';
import RequestClient from './components/RequestClient';
import ResponseControls from './components/ResponseControls';
import LogConsole from './components/LogConsole';
import { useGameLogic } from './hooks/useGameLogic';

const App = () => {
    const {
        score, uptime, level, logs, currentRequest, gameState, feedback, hasToken, dbStatus, progress, timeRemaining,
        startGame, handleResponse
    } = useGameLogic();

    const formatTime = (sec) => {
        if (sec <= 0) return "CONCLUINDO...";
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60);
        return `${m}m ${s}s`;
    };

    return (
        <div className="h-screen w-screen flex flex-col p-4 md:p-5 overflow-hidden">
            <Header score={score} uptime={uptime} level={level} />

            {/* Unified Status Strip */}
            {gameState === 'PLAYING' && (
                <div className="mb-4 animate-in zoom-in">
                    <div className="flex flex-wrap items-end justify-between gap-2 mb-1.5 px-1">
                        <div className="flex items-center gap-3">
                            <div className="flex flex-col">
                                <span className="text-[7px] font-black uppercase text-black leading-none mb-0.5">Status do Turno</span>
                                <span className="text-[10px] font-black uppercase italic leading-none text-black">
                                    Turno: {level} |
                                    Progresso: <span className="text-accent-green">{Math.round(progress)}%</span>
                                </span>
                            </div>

                            <div className="h-6 w-px bg-black opacity-10 mx-1" />

                            <div className="flex flex-col">
                                <span className="text-[7px] font-black uppercase text-black leading-none mb-0.5">Integridade do Core</span>
                                <div className="flex items-center gap-1.5">
                                    <div className={`w-2 h-2 rounded-full ${uptime > 40 ? 'bg-accent-green' : 'bg-accent-pink'} animate-pulse`} />
                                    <span className="text-[10px] font-black uppercase leading-none text-black">
                                        Uptime: {uptime}%
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 bg-black text-white px-2 py-1 brutal-card border-2 shadow-none scale-90 origin-right">
                            <Timer size={10} className="text-accent-cyan" />
                            <span className="text-[8px] font-mono font-black uppercase">
                                TEMPO EST: {formatTime(timeRemaining)}
                            </span>
                        </div>
                    </div>
                    <div className="progress-container border-2 shadow-[2px_2px_0px_#000]">
                        <div className="progress-fill" style={{ width: `${progress}%` }} />
                    </div>
                </div>
            )}

            <main className={`flex-1 min-h-0 flex flex-col ${gameState === 'PLAYING' ? '' : 'pt-1'}`}>
                {gameState === 'START' && (
                    <div className="flex-1 flex flex-col items-center justify-center animate-in zoom-in">
                        <div className="brutal-card bg-white p-8 md:p-10 text-center max-w-lg rotate-1">
                            <ChefHat size={80} className="mx-auto text-accent-pink mb-6" />
                            <h2 className="text-4xl font-black italic mb-4 tracking-tighter uppercase leading-none">BACKEND SIMULATOR</h2>
                            <p className="text-black font-bold text-base mb-8 max-w-sm mx-auto leading-tight italic uppercase">
                                PROCESSE AS REQUISIÇÕES. NÃO DEIXE O SISTEMA CAIR.
                            </p>
                            <button
                                onClick={startGame}
                                className="brutal-btn bg-accent-cyan text-xl py-3 px-10"
                            >
                                START SERVER
                            </button>
                        </div>
                    </div>
                )}

                {gameState === 'PLAYING' && (
                    <div className="flex-1 grid grid-cols-12 gap-4 min-h-0">
                        <RequestClient currentRequest={currentRequest} hasToken={hasToken} dbStatus={dbStatus} />
                        <ResponseControls feedback={feedback} handleResponse={handleResponse} />
                        <LogConsole logs={logs} />
                    </div>
                )}

                {gameState === 'WIN' && (
                    <div className="flex-1 flex flex-col items-center justify-center animate-in zoom-in duration-500">
                        <div className="brutal-card bg-accent-yellow p-1 md:p-1.5 rotate-1 shadow-[10px_10px_0px_#000]">
                            <div className="brutal-card bg-white p-8 md:p-12 text-center max-w-xl relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-2 bg-black animate-victory opacity-50" />
                                <Trophy size={100} className="mx-auto text-black mb-6 relative z-10 animate-bounce" />
                                <h2 className="text-6xl font-black italic mb-2 text-black relative z-10 uppercase tracking-tighter leading-none">SHIFT CLEAR!</h2>
                                <p className="text-black font-black text-sm mb-8 uppercase opacity-80 relative z-10 italic">O backend sobreviveu a mais um turno intenso.</p>

                                <div className="grid grid-cols-2 gap-4 mb-8 relative z-10">
                                    <div className="brutal-card bg-accent-green p-4 border-2 shadow-[4px_4px_0px_#000]">
                                        <p className="text-[10px] font-black uppercase opacity-60 mb-1 text-black">Uptime Final</p>
                                        <p className="text-4xl font-black text-black">{uptime}%</p>
                                    </div>
                                    <div className="brutal-card bg-black text-white p-4 border-2 shadow-[4px_4px_0px_#000]">
                                        <p className="text-[10px] font-black uppercase opacity-60 mb-1">Score</p>
                                        <p className="text-4xl font-black text-accent-yellow">{score}</p>
                                    </div>
                                </div>

                                <button onClick={startGame} className="brutal-btn bg-black text-white w-full text-2xl py-5 flex items-center justify-center gap-3 relative z-10 hover:bg-accent-cyan hover:text-black hover:-translate-y-1 active:translate-y-0 transition-all">
                                    START NEXT SHIFT <ArrowRight size={32} />
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {gameState === 'GAMEOVER' && (
                    <div className="flex-1 flex flex-col items-center justify-center animate-in zoom-in duration-500">
                        <div className="brutal-card bg-accent-pink p-1 md:p-1.5 -rotate-1 shadow-[10px_10px_0px_#000]">
                            <div className="brutal-card bg-white p-10 md:p-14 text-center max-w-lg relative">
                                <div className="absolute -top-6 -right-6 bg-red-600 text-white font-black px-4 py-2 rotate-12 border-4 border-black text-2xl z-20">
                                    404! 500! 401!
                                </div>
                                <History size={80} className="mx-auto text-red-600 mb-6 animate-pulse" />
                                <h2 className="text-5xl font-black italic mb-4 text-black text-red-600 leading-none uppercase tracking-tighter">SERVER CRASHED</h2>

                                <div className="brutal-card bg-black text-white p-6 mb-10 -rotate-1 shadow-[6px_6px_0px_#ff0000]">
                                    <p className="text-xs font-black uppercase mb-2 text-accent-pink tracking-widest">Logs de Falha Detectados</p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-4xl font-mono font-black italic text-accent-yellow">SCORE: {score}</span>
                                        <span className="text-sm font-black text-red-500">LVL: {level}</span>
                                    </div>
                                </div>

                                <button onClick={startGame} className="brutal-btn bg-accent-green w-full text-2xl py-6 hover:-translate-y-1 active:translate-y-0 transition-all shadow-[6px_6px_0px_#000]">
                                    HARD REBOOT
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            <footer className="mt-4 brutal-card bg-black text-white flex items-center justify-between px-4 py-1.5 shrink-0 border-2">
                <div className="flex items-center gap-4 text-[8px] font-black italic uppercase overflow-hidden whitespace-nowrap">
                    <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-accent-cyan" /> 200 OK</span>
                    <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-accent-green" /> 201 CREATED</span>
                    <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-accent-yellow" /> 401 AUTH</span>
                    <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-accent-pink" /> 404 N.FOUND</span>
                </div>
                <div className="flex items-center gap-2 text-[8px] font-black uppercase opacity-80">
                    <Activity size={12} className="text-accent-green" />
                    <span>V1.BRUTAL.REFINED</span>
                </div>
            </footer>
        </div>
    );
};

export default App;
