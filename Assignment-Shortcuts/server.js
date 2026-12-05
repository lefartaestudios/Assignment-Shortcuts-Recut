const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const ROOT = path.join(__dirname, "public");
const PORT = Number(process.env.PORT) || 3000;
const TYPES = {".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".ico":"image/x-icon",".png":"image/png",".svg":"image/svg+xml",".json":"application/json; charset=utf-8"};
function reply(res,status,body,type="text/plain; charset=utf-8"){res.writeHead(status,{"Content-Type":type,"X-Content-Type-Options":"nosniff","Referrer-Policy":"strict-origin-when-cross-origin","X-Frame-Options":"SAMEORIGIN"});res.end(body);}
http.createServer((req,res)=>{
  if(!["GET","HEAD"].includes(req.method)) return reply(res,405,"Method Not Allowed");
  let pathname;try{pathname=decodeURIComponent(new URL(req.url,`http://${req.headers.host||"localhost"}`).pathname)}catch{return reply(res,400,"Bad Request")}
  if(pathname==="/health")return reply(res,200,JSON.stringify({status:"ok",app:"Assignment Shortcuts"}),"application/json; charset=utf-8");
  if(pathname==="/")pathname="/index.html";
  const file=path.resolve(ROOT,"."+pathname);
  if(!file.startsWith(ROOT+path.sep))return reply(res,403,"Forbidden");
  fs.stat(file,(err,stat)=>{if(err||!stat.isFile())return reply(res,404,"Not Found");res.writeHead(200,{"Content-Type":TYPES[path.extname(file).toLowerCase()]||"application/octet-stream","X-Content-Type-Options":"nosniff","Referrer-Policy":"strict-origin-when-cross-origin","Cache-Control":path.extname(file)===".html"?"no-cache":"public, max-age=3600"});if(req.method==="HEAD")return res.end();fs.createReadStream(file).pipe(res)});
}).listen(PORT,"0.0.0.0",()=>console.log(`Assignment Shortcuts listening on ${PORT}`));
