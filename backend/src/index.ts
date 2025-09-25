// index.ts
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
 
// 環境変数の読み込み
dotenv.config();
 
const app = express();
const PORT = process.env.PORT || 3001;
 
// ミドルウェアの設定
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
 
// ルートの設定
app.get('/', (req, res) => {
  res.json({
    message: 'Express + TypeScript Backend API',
    version: '1.0.0',
    status: 'running'
  });
});
 
// APIルートの設定
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  });
});
 
// サーバーの起動
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`�� API URL: http://localhost:${PORT}/api`);
});
 
export default app;