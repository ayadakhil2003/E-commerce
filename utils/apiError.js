//compounent a2dr a3mlo reuse f ay mkan
//@desc this class is responsible about operation errors that i can predict
class ApiError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.ststusCode = statusCode;
    this.status = `${statusCode}`.startsWith(4) ? "fail" : "Error";
    this.osOperational = true;
  }
}
module.exports = ApiError;
