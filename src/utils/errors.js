// Your backend's GlobalExceptionHandler returns errors as { status, error, timestamp }
// or, for validation failures, { status, error: "Validation failed", fields: {...} }.
// This reads whichever shape is present instead of assuming a `.message` field.
export function extractErrorMessage(err, fallback = 'Something went wrong. Please try again.') {
  const data = err?.response?.data;
  if (!data) return fallback;
  if (data.fields && typeof data.fields === 'object') {
    const first = Object.values(data.fields)[0];
    if (first) return first;
  }
  return data.error || data.message || fallback;
}
