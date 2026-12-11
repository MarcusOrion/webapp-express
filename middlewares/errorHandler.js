function errorHandler(err, req, res, next) {
  if (err.message === 401) {
    return res.status(401).json({
      error: "The request is unauthorized",
    });
  }
  res.status(500).json({
    error: err.message,
  });
}

export default errorHandler;
