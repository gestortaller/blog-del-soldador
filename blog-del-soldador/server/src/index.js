import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import postsRouter from './routes/posts.js';
import { testDB } from './db.js';

dotenv.config();
const app = express();

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

app.get('/', (req, res) => res.send('SoldaCode API running'));
app.use('/posts', postsRouter);

const port = process.env.PORT || 4000;
app.listen(port, async () => {
  console.log(`API en http://localhost:${port}`);
  await testDB();
});
