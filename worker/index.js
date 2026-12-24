// Cloudflare uniquement : garde les mêmes adresses que Netlify (netlify.toml),
// c'est-à-dire des articles en « .html » et un domaine sans « www ».
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const start = url.href;
    if (url.hostname.startsWith('www.')) url.hostname = url.hostname.slice(4);
    if (url.pathname === '/index.html') url.pathname = '/';
    if (/^\/articles\/[a-z0-9-]+\/?$/.test(url.pathname)) url.pathname = url.pathname.replace(/\/$/, '') + '.html';
    if (url.href !== start) return Response.redirect(url.href, 301);
    if (url.pathname === '/') {
      url.pathname = '/index.html';
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  },
};
