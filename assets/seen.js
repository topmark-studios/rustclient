// tells our own server that a page was opened, and whether the visitor came from outside the site; nothing else
if(location.protocol==='https:')navigator.sendBeacon('/v1/seen',JSON.stringify({page:location.pathname.replace(/^\/index(\.html)?$|\.html$/,'')||'/',came:!document.referrer.startsWith(location.origin+'/')}));
