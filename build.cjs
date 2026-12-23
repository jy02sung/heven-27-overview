const fs=require('node:fs'),assert=require('node:assert/strict'),architecture=require('./model'),{graph,source}=require('./graph')
fs.mkdirSync('diagrams',{recursive:true})
for(const f of [false,true]){
 const m=architecture(f),team=f?'FSK':'ESK'
 let doc='# '+team+' 2027 전장 구상도\n\n화살표는 기능 연결이다. 전력은 에너지 흐름을, 안전은 감시와 차단 관계를 포함한다. 물리적인 직렬 순서와 극성은 별도 회로도에서 확정한다.\n'
 const keys=new Set()
 for(let t=0;t<4;t++){
 const {nodes,edges}=graph(f,t)
 for(const k of Object.keys(nodes)){
 assert(m[k]&&edges.some(([a,b])=>a===k||b===k),k)
 keys.add(k)
 }
 for(const [a,b] of edges)assert(nodes[a]&&nodes[b],a+' '+b)
 const s=source(f,t,m)
 assert(s.includes('apps -->|신호| '+(f?'inv':'vcu')) || !nodes.apps)
 fs.writeFileSync('diagrams/'+team+'-'+t+'.mmd',s+'\n')
 doc+='\n## '+['전체 구성','구동 전력','안전 회로','제어 및 CAN'][t]+'\n\n```mermaid\n'+s+'\n```\n'
 }
 doc+='\n## 블록별 검토\n\n|블록|근거|검토 사항|\n|---|---|---|\n'
 for(const k of keys){const [a,b,c,d]=m[k];doc+='|'+a+'|'+c+'|'+d+'|\n'}
 fs.writeFileSync(team+'.md',doc)
}

// A comparison must refer to a real block on both sides, including deep links.
const comparisons=require('./comparison')
const overlay=new Set()
for (const {blocks,tab,name,kind} of comparisons) {
  const target=blocks[0]==='lamp'?0:tab
  blocks.forEach((id,i)=>assert(graph(Boolean(i),target).nodes[id],name+' '+id))
  if(kind==='add'||kind==='remove') {
    assert(graph(true,0).nodes[blocks[1]],name)
    assert(!overlay.has(blocks[1]),name)
    overlay.add(blocks[1])
  }
}
