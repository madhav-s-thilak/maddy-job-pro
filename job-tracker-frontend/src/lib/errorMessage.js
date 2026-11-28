// FastAPI sends `detail` as a string, or for validation errors (422) as a list of
// objects. React cannot render objects, so a message must always be a string.
export function errorMessage(err, fallback) {
  const detail = err?.response?.data?.detail;
  if (typeof detail === 'string' && detail) return detail;
  if (Array.isArray(detail)) {
    const text = detail
      .map((d) => {
        const field = Array.isArray(d?.loc) ? d.loc.slice(1).join('.') : '';
        return d?.msg ? `${field ? `${field}: ` : ''}${d.msg}` : '';
      })
      .filter(Boolean)
      .join('; ');
    if (text) return `${fallback}: ${text}`;
  }
  return fallback;
}
