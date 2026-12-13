import pool from '../db/conection.js';

const getAllposts = async () => {
  const {rows} = await pool.query(
    `SELECT p.id, p.title, p.content, p.published, p.created_at, p.author_id, 
    a.name AS author_name, a.email AS author_email    
    FROM posts p
    JOIN authors a ON p.author_id = a.id)
    ORDER BY p.createad_at DESC`
  );
  return rows;
  
}

const getPostById = async (id) => {
  const { rows } = await pool.query(
    `SELECT p.id, p.title, p.content, p.published, p.created_at, p.author_id, 
    a.name AS author_name, a.email AS author_email    
    FROM posts p
    JOIN authors a ON p.author_id = a.id)
    WHERE p.id = $1`,
     [id]);
  return rows[0]|| null;
};

const getPostByAuthorId = async (author_id) => {
  const { rows } = await pool.query(
    `SELECT p.id, p.title, p.content, p.published, p.created_at, p.author_id, 
    a.name AS author_name, a.email AS author_email    
    FROM posts p
    JOIN authors a ON p.author_id = a.id)
    WHERE p.author_id = $1
    ORDER BY p.created_at DESC`,
    [author_id]);
  return rows[0]|| null;
};


const createPost = async ({title, content, author_id, published}) => {
  const { rows } = await pool.query(
`INSERT INTO posts (title, content, author_id, published)
VALUES ($1, $2, $3, $4) 
RETURNING *`,
  [title, content, author_id, published|| null],
  );
  return rows [0];
}


const updatePost = async (id,{ title, content, author_id, published}) => {
  const { rows } = await pool.query(
    `UPDATE posts
     SET title     = COALESCE($1, title),
         content   = COALESCE($2, content),
         author_id = COALESCE($3, author_id),
         published = COALESCE($4, published)
     WHERE id = $5
     RETURNING *`,
    [title, content, author_id, published, id],
  );
  return rows[0] || null;
};


const deletePost = async (id) => {
  const { rowCount } = await pool.query(
`DELETE FROM posts WHERE id = $1`
[id]);
  return rowCount > 0;
};

export { getAllposts, getPostById, getPostByAuthorId, updatePost, createPost, deletePost };    
