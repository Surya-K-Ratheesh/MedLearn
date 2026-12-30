import {library} from './import.mjs'
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
const routes=new Map([['/','index.html'],['/demo.html','demo.html'],...['pdf','pdf.worker'].map(name=>{
 const file='node_modules/pdfjs-dist/build/'+name+'.mjs'
 return ['/'+file,file]
})])
createServer(async(req,res)=>{
 const file=routes.get(req.url)
 if(req.headers.host!=='127.0.0.1:4173')return res.writeHead(404).end()
 try{
 if(req.url==='/library')return res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'}).end(JSON.stringify(await library()))
 if(!file)return res.writeHead(404).end()
 const body=await readFile(new URL(file,import.meta.url))
 res.writeHead(200,{'Content-Type':file.endsWith('html')?'text/html; charset=utf-8':'text/javascript','Cache-Control':'no-store'}).end(body)
 }catch{res.writeHead(404).end()}
}).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173'))
