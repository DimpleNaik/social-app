/**
 * Extracts a user-friendly error message from an API response/error object.
 * 
 * Handles:
 * 1. Network connectivity issues.
 * 2. String error details (e.g. FastAPI HTTPException detail).
 * 3. Array error details (e.g. FastAPI/Pydantic validation errors).
 * 4. Fallback to generic message or error message property.
 * 
 * @param {any} error The error object caught in a try/catch block.
 * @param {string} defaultMessage The fallback message if no specific error can be parsed.
 * @returns {string} The formatted error message.
 */
export const extractErrorMessage = (error, defaultMessage = 'Something went wrong.') => {
  if (!error) return defaultMessage;

  // Handle network/connection errors
  if (error.message === 'Network Error') {
    return 'Network connection error. Please check your internet connection and verify if the backend server is running.';
  }

  const detail = error?.response?.data?.detail;

  if (typeof detail === 'string') {
    return detail;
  }

  if (Array.isArray(detail)) {
    // Detail is a list of Pydantic validation errors
    // e.g. [{"loc":["body","email"],"msg":"value is not a valid email address","type":"value_error.email"}]
    return detail
      .map(err => {
        const field = err.loc && err.loc.length > 1 ? err.loc.slice(1).join('.') : '';
        return field ? `${field}: ${err.msg}` : err.msg;
      })
      .join('\n');
  }

  return error?.response?.data?.message || error.message || defaultMessage;
};
