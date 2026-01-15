import React from 'react';
import { Server, Activity } from 'lucide-react';

const Header = ({ score, uptime, level }) => {
    return (
        <div className="brutal-header p-2 mb-2 flex items-center justify-between shrink-0 h-16">
            <div className="flex items-center gap-3">
                <div className="brutal-card bg-accent-cyan p-1.5 border-2 shadow-[2px_2px_0px_#000]">
                    <Server className="text-black" size={24} />
                </div>
                <div>
                    <h1 className="text-xl font-black italic tracking-tighter leading-none">API KITCHEN <span className="text-accent-pink">OS</span></h1>
                    <div className="flex items-center gap-2 text-[9px] font-black uppercase mt-0.5">
                        <Activity size={10} className="text-accent-green" />
                        <span>Sistema Operacional Brutalista</span>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-2 h-full py-1">
                <div className="brutal-card bg-white text-black h-full px-4 flex flex-col justify-center text-center border-2 shadow-[3px_3px_0px_#000]">
                    <p className="text-[8px] uppercase font-black text-black leading-none mb-0.5">Score</p>
                    <p className="text-lg font-mono font-black leading-none">{score}</p>
                </div>
                <div className="brutal-card bg-white text-black h-full px-4 flex flex-col justify-center text-center border-2 shadow-[3px_3px_0px_#000]">
                    <p className="text-[8px] uppercase font-black text-black leading-none mb-0.5">Uptime</p>
                    <p className="text-lg font-mono font-black leading-none">{uptime}%</p>
                </div>
                <div className="brutal-card bg-white text-black h-full px-4 flex flex-col justify-center text-center border-2 shadow-[3px_3px_0px_#000]">
                    <p className="text-[8px] uppercase font-black text-black leading-none mb-0.5">Level</p>
                    <p className="text-lg font-mono font-black leading-none">{level}</p>
                </div>
            </div>
        </div>
    );
};

export default Header;
