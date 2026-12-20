import { request as httpRequest } from 'node:http';
import { request as httpsRequest } from 'node:https';
import { isIP } from 'node:net';
import { fileURLToPath } from 'node:url';
import express from 'express';
import helmet from 'helmet';

const production = process.env.NODE_ENV === 'production';
const onRender = process.env.RENDER === 'true';
const backend = new URL(process.env.BACKEND_URL || (process.env.BACKEND_HOSTPORT
  ? `http://${process.env.BACKEND_HOSTPORT}`
  : 'http://127.0.0.1:4175'));
const gatewayToken = process.env.GATEWAY_TOKEN;
const configuredOrigin = process.env.PUBLIC_ORIGIN || (process.env.RENDER_EXTERNAL_HOSTNAME
  ? `https://${process.env.RENDER_EXTERNAL_HOSTNAME}`
  : null);
const siteOrigin = configuredOrigin ? new URL(configuredOrigin).origin : null;
const staticPath = fileURLToPath(new URL('../dist', import.meta.url));
const indexPath = fileURLToPath(new URL('../dist/index.html', import.meta.url));

if (!['http:', 'https:'].includes(backend.protocol) || backend.username || backend.password || backend.href !== `${backend.origin}/`) {
  throw new Error('BACKEND_URL must be an HTTP or HTTPS origin.');
}
if (production && (!siteOrigin?.startsWith('https://') || !gatewayToken || gatewayToken.length < 32)) {
  throw new Error('Configure the public HTTPS origin and GATEWAY_TOKEN for the production gateway.');
}

const app = express();
app.disable('x-powered-by');
app.use(helmet({
  contentSecurityPolicy: { directives: {
    frameSrc: ['https://www.google.com'],
    upgradeInsecureRequests: production ? [] : null,
  } },
  strictTransportSecurity: production ? undefined : false,
}));
app.get('/healthz', (_req, res) => res.sendStatus(200));

const requestHeaders = ['content-type', 'content-length', 'origin', 'sec-fetch-site', 'cookie'];
const responseHeaders = ['cache-control', 'content-type', 'content-length', 'set-cookie', 'ratelimit', 'ratelimit-policy', 'retry-after'];
const send = backend.protocol === 'https:' ? httpsRequest : httpRequest;

app.use('/api', (req, res) => {
  const origin = siteOrigin || `http://${req.get('host')}`;
  const ingressIp = onRender ? req.get('cf-connecting-ip') || '' : '';
  const headers = Object.fromEntries(requestHeaders.map((name) => [name, req.get(name)]).filter(([, value]) => value !== undefined));
  headers.host = gatewayToken ? backend.host : new URL(origin).host;
  if (gatewayToken) {
    headers['x-hikka-client-ip'] = isIP(ingressIp) ? ingressIp : req.socket.remoteAddress;
    headers['x-hikka-gateway-token'] = gatewayToken;
    headers['x-hikka-public-origin'] = origin;
  }
  const upstream = send(backend, { path: req.originalUrl, method: req.method, headers }, (reply) => {
    res.status(reply.statusCode || 502);
    for (const name of responseHeaders) {
      if (reply.headers[name] !== undefined) res.setHeader(name, reply.headers[name]);
    }
    reply.on('error', () => res.destroy());
    reply.pipe(res);
  });

  upstream.setTimeout(onRender ? 90_000 : 15_000, () => upstream.destroy(new Error('API response timed out')));
  upstream.on('error', () => {
    if (res.headersSent) res.destroy();
    else res.set('Cache-Control', 'no-store').status(502).json({ error: 'Could not connect. Please try again.' });
  });
  req.on('error', () => upstream.destroy());
  res.on('close', () => {
    if (!res.writableFinished) upstream.destroy();
  });
  req.pipe(upstream);
});

app.use(express.static(staticPath, { index: false }));
app.get(['/', '/about', '/contact', '/booking', '/admin', '/packages', '/prices', '/locations'], (_req, res) => res.sendFile(indexPath));
app.get(/.*/, (req, res) => {
  if (req.accepts('html') && !req.path.split('/').at(-1).includes('.')) return res.status(404).sendFile(indexPath);
  res.sendStatus(404);
});

const port = Number(process.env.PORT || 4174);
const host = process.env.HOST || '127.0.0.1';
app.listen(port, host, () => console.log(`Hikka Divers frontend listening on port ${port}`));
