// クローン用最適化JavaScript
class WebAppClone {
    constructor() {
        this.apiBase = '/api';
        this.database = new DatabaseMock();
        this.init();
    }
    
    init() {
        console.log('WebAppClone 初期化中...');
        this.setupEventListeners();
        this.loadInitialData();
        this.setupRouting();
    }
    
    setupEventListeners() {
        // グローバルイベントリスナーを設定
        document.addEventListener('DOMContentLoaded', () => {
            this.hideLoading();
            this.initializeComponents();
        });
        
        // エラーハンドリング
        window.addEventListener('error', (e) => {
            console.error('JavaScript エラー:', e.error);
            this.showError('予期しないエラーが発生しました');
        });
    }
    
    setupRouting() {
        // シンプルなルーティング
        window.addEventListener('popstate', () => {
            this.handleRouteChange();
        });
        
        // 初期ルート処理
        this.handleRouteChange();
    }
    
    handleRouteChange() {
        const path = window.location.pathname;
        console.log('ルート変更:', path);
        
        // ルートに応じてコンテンツを更新
        this.updateContent(path);
    }
    
    updateContent(path) {
        const app = document.getElementById('app');
        if (!app) return;
        
        // パスに応じてコンテンツを動的に生成
        switch(path) {
            case '/':
                app.innerHTML = this.generateHomePage();
                break;
            case '/about':
                app.innerHTML = this.generateAboutPage();
                break;
            default:
                app.innerHTML = this.generate404Page();
        }
        
        // アニメーション効果
        app.classList.add('fade-in');
    }
    
    generateHomePage() {
        return `
            <div class="container">
                <header class="hero">
                    <h1>ウェブアプリクローン</h1>
                    <p>元サイト: www.kkpoker.net</p>
                    <button class="btn" onclick="app.loadData()">データを読み込み</button>
                </header>
                
                <main class="main-content">
                    <div class="grid grid-3" id="content-grid">
                        <div class="card">
                            <h3>機能1</h3>
                            <p>抽出された機能の説明</p>
                        </div>
                        <div class="card">
                            <h3>機能2</h3>
                            <p>抽出された機能の説明</p>
                        </div>
                        <div class="card">
                            <h3>機能3</h3>
                            <p>抽出された機能の説明</p>
                        </div>
                    </div>
                </main>
            </div>
        `;
    }
    
    generateAboutPage() {
        return `
            <div class="container">
                <h1>このサイトについて</h1>
                <p>これは www.kkpoker.net の完全クローンです。</p>
                <a href="/" class="btn">ホームに戻る</a>
            </div>
        `;
    }
    
    generate404Page() {
        return `
            <div class="container">
                <h1>404 - ページが見つかりません</h1>
                <p>このページは存在しません。</p>
                <a href="/" class="btn">ホームに戻る</a>
            </div>
        `;
    }
    
    async loadData() {
        try {
            this.showLoading();
            const data = await this.database.getData();
            this.displayData(data);
        } catch (error) {
            this.showError('データの読み込みに失敗しました');
        } finally {
            this.hideLoading();
        }
    }
    
    displayData(data) {
        const grid = document.getElementById('content-grid');
        if (grid) {
            grid.innerHTML = data.map(item => `
                <div class="card">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </div>
            `).join('');
        }
    }
    
    showLoading() {
        const app = document.getElementById('app');
        if (app) {
            app.innerHTML = '<div class="loading"><div class="spinner"></div>読み込み中...</div>';
        }
    }
    
    hideLoading() {
        // ローディング状態をクリア
    }
    
    showError(message) {
        const app = document.getElementById('app');
        if (app) {
            app.innerHTML = `
                <div class="container">
                    <div class="card">
                        <h2>エラー</h2>
                        <p>${message}</p>
                        <button class="btn" onclick="location.reload()">再読み込み</button>
                    </div>
                </div>
            `;
        }
    }
    
    initializeComponents() {
        // コンポーネントの初期化
        console.log('コンポーネント初期化完了');
    }
}

// データベースモッククラス
class DatabaseMock {
    constructor() {
        this.data = [
            { title: 'サンプル1', description: 'これはサンプルデータです' },
            { title: 'サンプル2', description: '抽出されたデータです' },
            { title: 'サンプル3', description: 'クローン用データです' }
        ];
    }
    
    async getData() {
        // 実際のAPIコールをシミュレート
        return new Promise((resolve) => {
            setTimeout(() => resolve(this.data), 1000);
        });
    }
}

// アプリケーション初期化
const app = new WebAppClone();
window.app = app; // グローバルアクセス用