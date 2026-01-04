import { Router } from 'express';
import { pool } from '../db.js';

const router = Router();

// listar posts
router.get('/', async (req, res) => {
  const { rows } = await pool.query(
    'SELECT id, title, category, cover_url, created_at FROM posts ORDER BY created_at DESC'
  );
  res.json(rows);
});

// obtener un post
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  const { rows } = await pool.query('SELECT * FROM posts WHERE id=$1', [id]);
  if (!rows.length) return res.status(404).json({ error: 'Post no encontrado' });
  res.json(rows[0]);
});

// crear post
router.post('/', async (req, res) => {
  const { title, content, category, cover_url } = req.body;
  if (!title || !content || !category) {
    return res.status(400).json({ error: 'title, content y category son obligatorios' });
  }
  const { rows } = await pool.query(
    `INSERT INTO posts (title, content, category, cover_url)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [title, content, category, cover_url || null]
  );
  res.status(201).json(rows[0]);
});

// actualizar post
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { title, content, category, cover_url } = req.body;
  const { rows } = await pool.query(
    `UPDATE posts
     SET title=$1, content=$2, category=$3, cover_url=$4, updated_at=NOW()
     WHERE id=$5
     RETURNING *`,
    [title, content, category, cover_url || null, id]
  );
  if (!rows.length) return res.status(404).json({ error: 'Post no encontrado' });
  res.json(rows[0]);
});

// borrar post
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  const { rowCount } = await pool.query('DELETE FROM posts WHERE id=$1', [id]);
  if (!rowCount) return res.status(404).json({ error: 'Post no encontrado' });
  res.status(204).end();
});

export default router;
