async function missing(request, env) {
  const url = new URL(request.url); url.pathname = '/404.html'; url.search = '';
  const asset = await env.ASSETS.fetch(new Request(url));
  const headers = new Headers(asset.headers); headers.set('X-Robots-Tag','noindex, follow'); headers.set('Cache-Control','no-store');
  return new Response(request.method === 'HEAD' ? null : asset.body, {status:404,headers});
}
export default {async fetch(request, env) {
  const url = new URL(request.url);
  // Preserve the requested path/query when correcting known HTTP apex entrances.
  if (url.hostname === 'raghadanforest.com' && url.protocol !== 'https:') {url.protocol='https:';return Response.redirect(url.href,301);}
  if (!['GET','HEAD'].includes(request.method)) return new Response('Method not allowed',{status:405,headers:{Allow:'GET, HEAD'}});
  if (['/404','/404/','/404.html','/404.html/'].includes(url.pathname)) return missing(request,env);
  if (url.pathname === '/api/weather') return new Response(request.method === 'HEAD' ? null : 'Weather endpoint retired', {status:410,headers:{'Cache-Control':'no-store'}});
  const response=await env.ASSETS.fetch(request);
  return response.status===404?missing(request,env):response;
}};
