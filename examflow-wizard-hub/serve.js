// Node alternative: `node serve.js` then open http://localhost:8000
const http=require('http'),fs=require('fs'),path=require('path');
const root=__dirname,port=8000;
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.ico':'image/x-icon','.woff2':'font/woff2'};
http.createServer((req,res)=>{
  let p=decodeURIComponent(req.url.split('?')[0]);
  let f=path.join(root,p);
  if(!fs.existsSync(f)||fs.statSync(f).isDirectory()) f=path.join(root,'index.html');
  res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});
  fs.createReadStream(f).pipe(res);
}).listen(port,()=>console.log(`http://localhost:${port}`));
