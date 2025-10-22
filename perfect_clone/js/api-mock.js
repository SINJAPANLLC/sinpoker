// APIモックシステム
class APIMock {
    constructor() {
        this.baseURL = 'https://www.kkpoker.net/play/index.html';
        this.endpoints = new Map();
        this.setupMockEndpoints();
    }
    
    setupMockEndpoints() {
        // 発見されたAPIエンドポイントをモック
        this.endpoints.set('/api/users', {
            method: 'GET',
            response: () => this.getUsers()
        });
        
        this.endpoints.set('/api/data', {
            method: 'GET',
            response: () => this.getData()
        });
    }
    
    async request(url, options = {}) {
        const endpoint = this.endpoints.get(url);
        if (endpoint) {
            return {
                ok: true,
                status: 200,
                json: async () => endpoint.response()
            };
        }
        
        // 実際のAPIにフォールバック
        return fetch(this.baseURL + url, options);
    }
    
    getUsers() {
        return [
            { id: 1, name: 'ユーザー1', email: 'user1@example.com' },
            { id: 2, name: 'ユーザー2', email: 'user2@example.com' }
        ];
    }
    
    getData() {
        return {
            items: [
                { id: 1, title: 'アイテム1', description: '説明1' },
                { id: 2, title: 'アイテム2', description: '説明2' }
            ],
            total: 2
        };
    }
}

// グローバルAPIモック
window.apiMock = new APIMock();