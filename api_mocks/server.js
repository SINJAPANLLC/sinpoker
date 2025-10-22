const express = require('express');
const cors = require('cors');
const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// サンプルデータ
const users = [
    { id: 1, name: 'ユーザー1', email: 'user1@example.com' },
    { id: 2, name: 'ユーザー2', email: 'user2@example.com' }
];

const content = [
    { id: 1, title: 'コンテンツ1', description: '説明1' },
    { id: 2, title: 'コンテンツ2', description: '説明2' }
];

// API エンドポイント
app.get('/api/users', (req, res) => {
    res.json(users);
});

app.get('/api/content', (req, res) => {
    res.json(content);
});

app.get('/api/data', (req, res) => {
    res.json({ 
        message: 'APIモックサーバーが動作中です',
        timestamp: new Date().toISOString(),
        original_site: 'https://www.kkpoker.net/play/index.html'
    });
});

app.listen(port, () => {
    console.log(`APIモックサーバーが http://localhost:${port} で起動しました`);
});