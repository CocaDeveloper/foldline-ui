import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve, extname, sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../docs/',import.meta.url));
const types = {'.css':'text/css','.js':'text/javascript','.html':'text/html','.svg':'image/svg+xml','.webp':'image/webp','.woff':'font/woff','.txt':'text/plain'};
const port = Number(process.env.PORT || 4173);
createServer(async(req,res)=>{
  try {
    const path = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const file = resolve(root,'.'+(path==='/'?'/index.html':path));
    if (!file.startsWith(resolve(root)+sep)) throw Error();
    const bytes = await readFile(file);
    res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff'});
    res.end(bytes);
  } catch {
    res.writeHead(404); res.end('Not found');
  }
}).listen(port,'127.0.0.1',()=>console.log('Foldline UI at http://127.0.0.1:'+port));
