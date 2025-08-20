const globalErrorHandler = (err, req, res, next) => {

  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({
      success: false,
      error: "Invalid JSON in request body"
    });
  }

  res.status(500).json({
    success: false,
    error: "Internal Server Error"
  });
};

export default globalErrorHandler;