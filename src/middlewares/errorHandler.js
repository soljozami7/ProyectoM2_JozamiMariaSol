const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${req.method} ${req.path}:`, err.message);

  if (err.code === '22P02') {
    return res.status(400).json({ error: 'Formato de ID invalido' });
  }

  if (err.code === '23505') {
    return res.status(409).json({ error: 'Recurso duplicado' });
  }

  const status = err.status || 500;
  const message = status === 500 ? 'Error interno del servidor' : err.message;

  res.status(status).json({ error: message });
};

export default errorHandler;