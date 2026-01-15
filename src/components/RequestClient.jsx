import React, { useEffect, useState } from 'react';
import { User, Send, ShieldCheck, ShieldAlert, Database } from 'lucide-react';

const RequestClient = ({ currentRequest, hasToken, dbStatus }) => {
    const [pulse, setPulse] = useState(false);

    useEffect(() => {
        if (currentRequest) {
            setPulse(true);
            const timer = setTimeout(() => setPulse(false), 500);
            return () => clearTimeout(timer);
        }
    }, [currentRequest?.id, currentRequest?.timestamp]);

    return (
        <div className="col-span-4 fill-height pb-2">
            <div className="brutal-card bg-black text-white p-1 mb-2 text-center shrink-0">
                <h3 className="flex items-center justify-center gap-2 font-black uppercase text-[9px] tracking-widest leading-none py-0.5">
                    <User size={10} /> Cliente (Frontend)
                </h3>
            </div>

            <div className={`brutal-card bg-white p-4 flex-1 flex flex-col justify-center relative overflow-hidden transition-all ${pulse ? 'animate-pulse-brutal' : ''}`}>
                <div className="absolute top-2 right-2 text-black opacity-10">
                    <Send size={60} />
                </div>

                <div className="relative z-10">
                    <div className="mb-4 flex items-center gap-2">
                        <span className={`status-badge px-2 py-0.5 border-2 ${currentRequest?.method === 'GET' ? 'bg-accent-cyan' :
                            currentRequest?.method === 'POST' ? 'bg-accent-green' : 'bg-accent-pink text-white'
                            }`}>
                            {currentRequest?.method}
                        </span>
                        <span className="font-mono text-[10px] font-black tracking-tight">{currentRequest?.endpoint}</span>
                    </div>

                    <h4 className="text-xl font-black italic leading-none mb-6 uppercase tracking-tighter">
                        {currentRequest?.label}
                    </h4>

                    <div className="pt-4 border-t-2 border-black">
                        <div className="flex items-center justify-between font-black uppercase text-[9px]">
                            <span className="opacity-60">Autenticação:</span>
                            <span className={`flex items-center gap-1 border-2 border-black px-2 py-0.5 shadow-[2px_2px_0px_#000] transition-colors ${hasToken ? 'bg-accent-green text-black' : 'bg-accent-pink text-white'}`}>
                                {hasToken ? <ShieldCheck size={12} /> : <ShieldAlert size={12} />}
                                {hasToken ? 'TOKEN OK' : 'SEM TOKEN'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className={`brutal-card mt-2 p-3 flex items-center gap-3 shrink-0 transition-colors ${dbStatus === 'ONLINE' ? 'bg-accent-green text-black' : 'bg-accent-pink text-white'
                }`}>
                <div className={`p-1 brutal-card border-2 shadow-none bg-white`}>
                    <Database size={16} className="text-black" />
                </div>
                <div className="flex-1">
                    <p className="text-[7px] font-black uppercase leading-none opacity-80 mb-0.5">ESTADO DA DATABASE</p>
                    <p className="text-sm font-black italic uppercase leading-none">{dbStatus}</p>
                </div>
            </div>
        </div>
    );
};

export default RequestClient;
