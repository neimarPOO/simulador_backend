import { useState, useCallback, useEffect } from 'react';
import { REQUEST_TEMPLATES } from '../constants/requests';

export const useGameLogic = () => {
    const [score, setScore] = useState(0);
    const [uptime, setUptime] = useState(100);
    const [level, setLevel] = useState(1);
    const [logs, setLogs] = useState([]);
    const [currentRequest, setCurrentRequest] = useState(null);
    const [gameState, setGameState] = useState('START');
    const [feedback, setFeedback] = useState(null);
    const [hasToken, setHasToken] = useState(false);
    const [dbStatus, setDbStatus] = useState('ONLINE');
    const [timeRemaining, setTimeRemaining] = useState(0);

    // Constants
    const TARGET_SCORE = 300;
    const progress = Math.min((score / TARGET_SCORE) * 100, 100);

    // Real-time Countdown Timer
    useEffect(() => {
        let interval = null;
        if (gameState === 'PLAYING' && timeRemaining > 0) {
            interval = setInterval(() => {
                setTimeRemaining(prev => Math.max(0, prev - 1));
            }, 1000);
        } else if (timeRemaining === 0 && gameState === 'PLAYING') {
            // If time runs out but goal not reached, optional penalty or end
            // For now, we'll just let it stay at 0 but keep the game going
        }
        return () => clearInterval(interval);
    }, [gameState, timeRemaining]);

    const generateRequest = useCallback(() => {
        const randomReq = REQUEST_TEMPLATES[Math.floor(Math.random() * REQUEST_TEMPLATES.length)];
        setHasToken(Math.random() > 0.4);

        // Dynamic DB Status Probability (increases with level)
        // Level 1: 0%, Level 2: 10%, Level 3: 25%, Level 4+: 40%
        const dbFailChance = level === 1 ? 0 : Math.min(0.4, (level - 1) * 0.15);
        setDbStatus(Math.random() > dbFailChance ? 'ONLINE' : 'OFFLINE');

        setCurrentRequest({ ...randomReq, timestamp: new Date().toLocaleTimeString(), id: Date.now() });
        setFeedback(null);

        // Sync estimation with current progress on each new request
        const requestsToGoal = Math.max(0, (TARGET_SCORE - score) / 10);
        setTimeRemaining(Math.round(requestsToGoal * 8));
    }, [level, score]);

    const startGame = () => {
        setScore(0);
        setUptime(100);
        setLevel(1);
        setLogs([]);
        setGameState('PLAYING');
        generateRequest();
    };

    const addLog = (method, endpoint, code, status, details) => {
        const newLog = {
            method,
            endpoint,
            code,
            status,
            details,
            timestamp: new Date().toLocaleTimeString(),
            id: Date.now()
        };
        setLogs(prev => [newLog, ...prev].slice(0, 15));
    };

    const handleResponse = (selectedCode) => {
        if (!currentRequest) return;

        let correctCode = 200;
        let reason = "";

        if (dbStatus === 'OFFLINE') {
            correctCode = 500;
            reason = "O Banco de Dados está fora de ar! O servidor não conseguiu buscar os dados.";
        }
        else if (currentRequest.needsAuth && !hasToken) {
            correctCode = 401;
            reason = "Falha na Autenticação. O cliente não enviou um Token de acesso válido.";
        }
        else if (currentRequest.endpoint === '/foto-secreta') {
            correctCode = 404;
            reason = "Recurso não encontrado. O endpoint solicitado não existe no mapeamento do servidor.";
        }
        else {
            correctCode = currentRequest.method === 'POST' ? 201 : 200;
            reason = currentRequest.method === 'POST'
                ? "Recurso criado com sucesso. O servidor confirmou a gravação do novo dado."
                : "Requisição bem-sucedida. Os dados foram processados e retornados corretamente.";
        }

        const isCorrect = selectedCode === correctCode;

        if (isCorrect) {
            const newScore = score + 10;
            setScore(newScore);
            setFeedback({ type: 'success', message: `Boa! ${reason}` });
            if (newScore > 0 && newScore % 50 === 0) setLevel(prev => prev + 1);

            if (newScore >= TARGET_SCORE) {
                setTimeout(() => setGameState('WIN'), 1500);
            }
        } else {
            setUptime(prev => Math.max(0, prev - 20));
            setFeedback({ type: 'error', message: `Incorreto! O código esperado era ${correctCode}.` });
        }

        addLog(
            currentRequest.method,
            currentRequest.endpoint,
            selectedCode,
            isCorrect ? 'SUCCESS' : 'WRONG',
            isCorrect ? reason : `Resposta incorreta do desenvolvedor. O servidor deveria ter retornado ${correctCode}. Motivo: ${reason}`
        );

        if (!isCorrect && uptime <= 20) {
            setTimeout(() => setGameState('GAMEOVER'), 2000);
        } else if (isCorrect && score + 10 >= TARGET_SCORE) {
            // Win state handled
        } else {
            setTimeout(() => generateRequest(), 2500);
        }
    };

    return {
        score, uptime, level, logs, currentRequest, gameState, feedback, hasToken, dbStatus, progress, timeRemaining,
        startGame, handleResponse
    };
};
