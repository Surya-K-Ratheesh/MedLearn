import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const js=readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(js)
const {guide,esr,index,retrieve}=new Function(js.split('let imported=')[0]+'return {guide,esr,index,retrieve}')()
const lookup=q=>retrieve(index([guide,esr]),q)
assert.equal(lookup('What is the impression?')[0].page,2)
assert.equal(lookup('What does unremarkable mean?')[0].page,1)
assert.equal(lookup('What is the Dice coefficient?')[0].name,esr.name)
assert.equal(lookup('Explain renal filtration').length,0)
assert.equal(retrieve(index([{pages:['abc','word '.repeat(300)+'nephron']}]),'nephron')[0].page,2)
console.log('Retrieval checks passed')
const elements={}
function element(){return {value:'',children:[],append(el){this.children.push(el)},replaceChildren(){this.children=[]},remove(){}}}
const document={getElementById:id=>elements[id]??=element(),createElement:element,querySelector:()=>elements.form??=element()}
const run=new Function('document','localStorage','fetch',js+';return name=>model=name')

const claim={text:'The impression summarizes key findings.',id:1,quote:'The impression summarizes the most important findings'}
let queue=[]
const setModel=run(document,{},async()=>({json:async()=>({message:{content:JSON.stringify(queue.shift())}})}))
setModel('mock')
async function ask(c,verdict){
 queue=[{claims:[c]},{verdict}]
 document.getElementById('question').value='impression'
 await elements.form.onsubmit({preventDefault(){}})
 return elements.chat.children.at(-1).children.slice(0,2).map(e=>e.textContent).join(' ')
}
assert.match(await ask(claim,'supported'),/key findings. .1./)
assert.match(await ask({...claim,id:99},'supported'),/1 unsupported/)
assert.match(await ask({...claim,quote:'invented quotation'},'supported'),/1 unsupported/)
assert.match(await ask(claim,'contradicted'),/1 flagged as conflicting/)
assert.match(await ask(claim,'insufficient'),/No generated claims/)
assert.doesNotMatch(await ask(claim,'contradicted'),/key findings/)
console.log('Mock evidence checks passed')

import {chapters,download,extract} from './import.mjs'
assert.equal(new Set(chapters.map(x=>x[1])).size,31)
for(const [,url] of chapters)assert.match(url,/^https:\/\/www\.myesr\.org\/app\/uploads\/\d{4}\/\d{2}\/ESR_Modern_eBook_\d+(_v\d+)?\.pdf$/)
await assert.rejects(download('mock',async()=>new Response('<html>')),/No PDF/)
await assert.rejects(download('mock',async()=>new Response('',{status:404})),/404/)
const bytes=await download('mock',async()=>new Response('%PDF-1.7'))
let destroyed=false
const pages=await extract(bytes,{getDocument:()=>({promise:Promise.resolve({
 numPages:2,getPage:async n=>({getTextContent:async()=>({items:[{str:n===1?'':'educational material '.repeat(8)+'modality'}]}),cleanup(){}}),
 destroy(){destroyed=true}
})})})
assert.ok(destroyed)
assert.equal(retrieve(index([{pages}]),'modality')[0].page,2)
console.log('ESR catalog, simulated downloads and page numbering passed')
