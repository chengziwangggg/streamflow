const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'public'),entryFiles=new Set(['index.html','style.css','app.js']);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.mp4':'video/mp4'};
http.createServer((req,res)=>{
 let file;try{const url=new URL(req.url,'http://localhost');const name=decodeURIComponent(url.pathname).replace(/^\//,'')||'index.html';file=path.resolve(__dirname,name);if(!entryFiles.has(name)&&!file.startsWith(root+path.sep)){res.writeHead(403).end();return}}catch{res.writeHead(400).end();return}
 fs.stat(file,(error,stat)=>{if(error||!stat.isFile()){res.writeHead(404).end('Not found');return}const headers={'Content-Type':mime[path.extname(file)]||'application/octet-stream','Accept-Ranges':'bytes'};let start=0,end=stat.size-1;
 if(req.headers.range){const match=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);if(!match||(!match[1]&&!match[2])){res.writeHead(416,{'Content-Range':`bytes */${stat.size}`}).end();return}if(!match[1])start=Math.max(0,stat.size-Number(match[2]));else{start=Number(match[1]);if(match[2])end=Math.min(end,Number(match[2]))}if(start>end||start>=stat.size){res.writeHead(416,{'Content-Range':`bytes */${stat.size}`}).end();return}headers['Content-Range']=`bytes ${start}-${end}/${stat.size}`}
 headers['Content-Length']=end-start+1;res.writeHead(req.headers.range?206:200,headers);if(req.method==='HEAD'){res.end();return}const stream=fs.createReadStream(file,{start,end});stream.on('error',()=>res.destroy());res.on('close',()=>stream.destroy());stream.pipe(res)});
}).listen(4173,'127.0.0.1',()=>console.log('Stream Flow: http://127.0.0.1:4173'));
