import {readFile,writeFile,mkdir,rename} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
export const chapters=JSON.parse(await readFile(new URL('chapters.json',import.meta.url),'utf8'))
const cache=new URL('.esr/',import.meta.url)
const target=url=>new URL(url.split('/').pop()+'.json',cache)

export async function download(url,get=fetch){
 const res=await get(url,{signal:AbortSignal.timeout(90000),redirect:'error'})
 if(!res.ok)throw Error('HTTP '+res.status)
 const data=new Uint8Array(await res.arrayBuffer())
 if(new TextDecoder().decode(data.slice(0,5))!=='%PDF-')throw Error('No PDF returned. Use manual upload.')
 return data
}
export async function extract(data,pdf){
 const book=await pdf.getDocument({data,isEvalSupported:false,useSystemFonts:true}).promise
 const pages=[]
 try{
 for(let i=1;i<=book.numPages;i++){
 const page=await book.getPage(i)
 const content=await page.getTextContent()
 pages.push(content.items.map(x=>x.str||'').join(' ').replace(/\s+/g,' ').trim())
 page.cleanup()
 }
 }finally{await book.destroy()}
 if(!pages.some(x=>x.length>80))throw Error('No usable text')
 return pages
}
export async function library(){
 const docs=[]
 for(const [name,url] of chapters){
 try{
 const pages=JSON.parse(await readFile(target(url),'utf8'))
 if(Array.isArray(pages)&&pages.every(p=>typeof p==='string'))docs.push({name:'ESR - '+name,url,pages,kind:'Page'})
 }catch(e){if(e.code!=='ENOENT')console.warn(name,e.message)}
 }
 return docs
}
async function sync(){
 const pdf=await import('pdfjs-dist/legacy/build/pdf.mjs').catch(()=>null)
 if(!pdf){console.error('PDF reader unavailable. Run npm install with Node 22.13 or newer.');process.exitCode=1;return}
 await mkdir(cache,{recursive:true})
 const existing=new Set((await library()).map(d=>d.url))
 for(const [name,url] of chapters){
 if(existing.has(url))continue
 try{
 const pages=await extract(await download(url),pdf)
 const file=target(url),tmp=new URL(file.href+'.part')
 await writeFile(tmp,JSON.stringify(pages))
 await rename(tmp,file)
 console.log(name,pages.length,'pages')
 }catch(e){
 console.error(name,e.cause?.message||e.message,url)
 process.exitCode=1
 if(e.cause?.code==='ENOTFOUND'||e.message==='HTTP 429')break
 }
 }
 console.log((await library()).length,'of',chapters.length,'chapters indexed')
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))await sync()
