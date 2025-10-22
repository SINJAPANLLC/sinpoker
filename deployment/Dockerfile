FROM node:18-alpine

WORKDIR /app

# 静的ファイルをコピー
COPY perfect_clone/ ./public/
COPY static_site/ ./

# 依存関係をインストール
RUN npm install

# ビルド
RUN npm run build

# ポート3000で公開
EXPOSE 3000

CMD ["npm", "run", "serve"]