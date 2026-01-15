export const REQUEST_TEMPLATES = [
    { id: 1, method: 'GET', endpoint: '/perfil', needsAuth: false, dbItem: 'user_data', label: 'Ver Perfil Público' },
    { id: 2, method: 'POST', endpoint: '/comentario', needsAuth: true, dbItem: null, label: 'Postar Comentário' },
    { id: 3, method: 'GET', endpoint: '/mensagens', needsAuth: true, dbItem: 'messages', label: 'Ler DMs' },
    { id: 4, method: 'DELETE', endpoint: '/conta', needsAuth: true, dbItem: 'user_account', label: 'Apagar Conta' },
    { id: 5, method: 'GET', endpoint: '/foto-secreta', needsAuth: false, dbItem: 'secret_photo', label: 'Ver Foto Privada (Ops!)' },
    { id: 6, method: 'POST', endpoint: '/novo-post', needsAuth: true, dbItem: null, label: 'Criar Novo Post' },
    { id: 7, method: 'GET', endpoint: '/relatorio-vendas', needsAuth: true, dbItem: 'vendas_db', label: 'Gerar Relatório de Vendas' },
    { id: 8, method: 'POST', endpoint: '/sincronizar-db', needsAuth: true, dbItem: 'sync_job', label: 'Sincronizar Banco de Dados' }
];
