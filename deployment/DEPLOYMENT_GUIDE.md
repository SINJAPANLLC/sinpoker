# デプロイメントガイド

## 元サイト: https://www.kkpoker.net/play/index.html

## 1. ローカル実行

### 静的サイト
```bash
cd static_site
npm install
npm run serve
```

### APIモックサーバー
```bash
cd api_mocks
npm install
npm start
```

## 2. Docker実行

```bash
cd deployment
docker-compose up --build
```

## 3. クラウドデプロイ

### Vercel
```bash
cd static_site
vercel --prod
```

### Netlify
```bash
cd static_site
netlify deploy --prod --dir=dist
```

## 4. カスタマイズ

- `perfect_clone/` - 完全クローン
- `static_site/` - 静的サイト
- `api_mocks/` - APIモック
- `database_reconstruction/` - データベース

## 注意事項

- これは学習・研究目的のクローンです
- 商用利用は禁止されています
- 元サイトの著作権を尊重してください