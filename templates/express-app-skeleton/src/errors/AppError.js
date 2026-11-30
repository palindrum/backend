export class AppError extends Error {
  /**
   * @param {string} message
   * @param {number} [status=400]
   * @param {string} [code="APP_ERROR"]
   */
  constructor(message, status = 400, code = "APP_ERROR") {
    super(message);
    this.status = status;
    this.code = code;
    this.isOperational = true;
  }
}
