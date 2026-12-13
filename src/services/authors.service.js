import pool from '../db/conection.js';

const getAllAuthors = async () => {
  const { rows } = await pool.query(
    'SELECT id, name, bio, created_at FORM authors ORDER BY created_at DESC',
  );
     return rows;
}

const getAuthorById = async (id) => {
  const { rows } = await pool.query(
    'SELECT id, name, email, bio FROM authors WHERE id = $1',
    [id],
  );
  return rows[0] || null;
}


const createAuthor = async ({name, email, bio, created_at}) => {
  const { rows } = await pool.query(
  'INSERT INTO authors (name, email, bio) VALUES ($1, $2, $3,) RETURNING *',
  [name, email, bio || null],
  );
  return rows [0];
}


const deleteAuthor = async (id) => {
  const { rowCount } = await pool.query('DELETE FROM authors WHERE id = $1', [
    id,
  ]);
  return rowCount > 0;
};


const updateAuthor = async (id, {name, email, bio}) => {
  const {rows} = await pool.query(
    `UPDATE authors
    SET name = COALESCE($1, name), 
        email = COALESCE($2, email),
        bio = COALESCE($3, bio)
    WHERE id = $4
    RETURNING *`
    [name, email, bio, id],
  );
  return rows[0] || null;
};

export {
   getAllAuthors,
   getAuthorById,
   createAuthor,
   updateAuthor,
   deleteAuthor, 
  };    
