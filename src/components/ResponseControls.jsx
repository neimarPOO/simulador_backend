import React from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

const ResponseControls = ({ feedback, handleResponse }) => {
    return (
        <div className="col-span-5 fill-height pb-2">
            <div className="brutal-card bg-black text-white p-1 mb-2 text-center shrink-0">
                <h3 className="font-black uppercase text-[9px] tracking-widest leading-none py-1">Processamento (Lógica)</h3>
            </div>

            <div className="flex-1 flex flex-col justify-center min-h-0">
                <div className="h-full flex flex-col justify-center py-2 h-full">
                    {feedback ? (
                        <div className={`brutal-card p-4 border-2 animate-in zoom-in h-fit ${feedback.type === 'success' ? 'bg-accent-green' : 'bg-accent-pink text-white'
                            }`}>
                            <div className="flex items-start gap-4">
                                <div className="brutal-card bg-white p-1.5 shrink-0 border-2 shadow-[2px_2px_0px_#000]">
                                    {feedback.type === 'success' ? <CheckCircle2 className="text-black" size={32} /> : <AlertCircle className="text-black" size={32} />}
                                </div>
                                <div>
                                    <p className="text-xl font-black italic mb-0.5 uppercase leading-none tracking-tighter">
                                        {feedback.type === 'success' ? 'Boa!' : 'Falha!'}
                                    </p>
                                    <p className="font-black text-[9px] leading-tight uppercase">{feedback.message}</p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 gap-3 h-full max-h-[300px] mx-auto w-full">
                            {[
                                { code: 200, label: 'OK (GET)', color: 'bg-accent-cyan' },
                                { code: 201, label: 'CREATED (POST)', color: 'bg-accent-green' },
                                { code: 401, label: 'AUTH ERROR', color: 'bg-accent-yellow' },
                                { code: 404, label: 'NOT FOUND', color: 'bg-accent-pink', textColor: 'text-white' },
                                { code: 500, label: 'SERVER ERROR', color: 'bg-red-600', textColor: 'text-white' },
                            ].map((btn) => (
                                <button
                                    key={btn.code}
                                    onClick={() => handleResponse(btn.code)}
                                    className={`brutal-btn border-2 ${btn.color} ${btn.textColor || 'text-black'} flex flex-col items-center justify-center p-2.5 ${btn.code === 500 ? 'col-span-2' : ''}`}
                                >
                                    <p className="text-2xl font-black italic leading-none mb-0.5 tracking-tighter">{btn.code}</p>
                                    <p className="text-[8px] font-black uppercase tracking-widest opacity-80">{btn.label}</p>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className="brutal-card bg-white p-1.5 mt-2 text-center shrink-0 border-2">
                <p className="text-[8px] font-black uppercase italic tracking-wider">
                    TP: <span className="bg-accent-pink text-white px-1">201</span> POST | <span className="bg-accent-cyan px-1">200</span> GET
                </p>
            </div>
        </div>
    );
};

export default ResponseControls;
