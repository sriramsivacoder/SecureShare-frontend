/**
 * Extract a user-friendly error message from an Axios error.
 * @param {unknown} error
 * @param {string} [fallback]
 */
export function getErrorMessage(error, fallback = "Something went wrong") {
  if (!error) return fallback;
  if (typeof error === "string") return error;

  // Axios error with response body
  const msg = error?.response?.data?.message;
  if (msg) return msg;

  // Validation errors array
  const details = error?.response?.data?.details;
  if (Array.isArray(details) && details.length > 0) {
    return details[0].message || fallback;
  }

  // Network error
  if (error?.message) return error.message;

  return fallback;
}
