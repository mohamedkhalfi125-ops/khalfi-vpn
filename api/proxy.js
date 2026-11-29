export default async function handler(req, res) {
  const path = (req.url || '/').split('?')[0];
  if (path === '/' || path === '/favicon.ico') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Khalfi VPN Proxy is running');
    return;
  }
  let url = path.replace(/^\//, '');
  if (!url.startsWith('http')) url = 'https://' + url;
  try {
    const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' } });
    const buf = Buffer.from(await r.arrayBuffer());
    res.statusCode = r.status;
    res.setHeader('access-control-allow-origin', '*');
    res.end(buf);
  } catch (e) {
    res.statusCode = 500;
    res.end('Proxy error: ' + e.message);
  }
}
