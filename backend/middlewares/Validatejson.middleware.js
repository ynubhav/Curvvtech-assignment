const requireJsonBody = (req, res, next) => {
  if (["POST", "PUT", "PATCH"].includes(req.method)) {
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        success: false,
        error: "Request body cannot be empty"
      });
    }
  }
  next();
};

export default requireJsonBody;