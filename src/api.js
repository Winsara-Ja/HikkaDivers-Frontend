export async function api(path, { method = 'GET', data, signal } = {}) {
  const response = await fetch(`/api/${path}`, {
    method, signal,
    headers: data === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: data === undefined ? undefined : JSON.stringify(data),
  });
  if (response.status === 204) return;
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    throw new Error('Could not connect. Please try again.');
  }
  const body = await response.json();
  if (!response.ok) {
    throw Object.assign(new Error(body.error || 'Could not connect. Please try again.'), {
      status: response.status, fields: body.fields,
    });
  }
  return body;
}
