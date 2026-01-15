import React, { useState } from 'react';
import { Terminal, X, Info, Search } from 'lucide-react';

const LogConsole = ({ logs }) => {
    const [selectedLog, setSelectedLog] = useState(null);

    return (
        <div className="col-span-3 fill-height pb-2">
            <div className="brutal-card bg-black text-white p-1 mb-2 text-center shrink-0">
                <h3 className="flex items-center justify-center gap-2 font-black uppercase text-[9px] tracking-widest leading-none py-0.5">
                    <Terminal size={10} /> Console Logs
                </h3>
            </div>

            {/* Scrollable Log List */}
            <div className="brutal-card bg-white flex-1 overflow-y-auto custom-scroll overflow-x-hidden mb-2 border-2">
                {logs.length === 0 ? (
                    <div className="p-4 text-center flex flex-col items-center justify-center h-full">
                        <Search size={20} className="mb-2 opacity-20" />
                        <p className="text-black font-black italic opacity-30 uppercase text-[7px]">Aguadando...</p>
                    </div>
                ) : (
                    logs.map(log => (
                        <button
                            key={log.id}
                            onClick={() => setSelectedLog(log)}
                            className={`log-item group border-b-2 text-[9px] ${selectedLog?.id === log.id ? 'bg-accent-yellow' : ''}`}
                        >
                            <div className="flex justify-between items-center mb-0.5">
                                <span className={`font-black uppercase text-[7px] ${log.status === 'SUCCESS' ? 'text-green-600' : 'text-red-600'}`}>
                                    {log.status === 'SUCCESS' ? '✓ OK' : '✗ FAIL'}
                                </span>
                                <span className="text-black font-black text-[6px] uppercase tracking-tighter italic">
                                    {log.timestamp}
                                </span>
                            </div>
                            <div className="flex items-center justify-between font-mono font-black">
                                <span className="truncate uppercase">{log.method} {log.endpoint}</span>
                                <span className="bg-black text-white px-1 leading-none py-0.5 ml-1">{log.code}</span>
                            </div>
                        </button>
                    ))
                )}
            </div>

            {/* Integrated Inspection Area - Remodeled for Harmony */}
            <div className="brutal-card bg-white overflow-hidden shrink-0 h-40 flex flex-col border-2">
                <div className="brutal-header bg-black text-white p-1 flex justify-between items-center shrink-0 border-b-2">
                    <div className="flex items-center gap-2">
                        <Info size={10} className="text-accent-cyan" />
                        <h2 className="font-black uppercase text-[8px] tracking-widest italic leading-none">Inspeção</h2>
                    </div>
                    {selectedLog && (
                        <button
                            onClick={() => setSelectedLog(null)}
                            className="bg-accent-pink p-0.5 text-white border-2 border-black"
                        >
                            <X size={8} />
                        </button>
                    )}
                </div>

                <div className="p-2 flex-1 flex flex-col justify-center gap-2">
                    {selectedLog ? (
                        <div className="animate-in zoom-in h-full flex flex-col justify-between">
                            <div className="flex items-center gap-2 shrink-0">
                                <div className={`brutal-card p-1.5 text-base font-black italic shadow-[2px_2px_0px_#000] border-2 ${selectedLog.code >= 200 && selectedLog.code < 300 ? 'bg-accent-green' : 'bg-accent-pink text-white'
                                    }`}>
                                    {selectedLog.code}
                                </div>
                                <div className="truncate flex-1">
                                    <p className="text-[6px] font-black uppercase opacity-60">Path</p>
                                    <p className="text-[8px] font-black uppercase truncate leading-none bg-slate-100 p-1 border border-black">{selectedLog.method} {selectedLog.endpoint}</p>
                                </div>
                            </div>

                            <div className="brutal-card bg-accent-yellow p-1.5 border-2 shadow-none flex-1 overflow-auto custom-scroll -rotate-1">
                                <p className="text-[8px] font-bold uppercase italic leading-tight text-center">
                                    {selectedLog.details}
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center opacity-40 py-2">
                            <Info size={16} className="mx-auto mb-1" />
                            <p className="font-black uppercase text-[7px]">Selecione um log</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LogConsole;
