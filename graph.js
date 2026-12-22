function graph(f,tab){
const grids=[
 [ 'pack fuse air meter link','bms '+(f?'pre':'_')+' dis mp inv', 'lv ms pdm dash motor','stop bots ts sdc lamp',f?'sense bsp imd lock start':'gear sensors _ _ start','apps vcu can rtd sound'],
 ['pack fuse air meter link',f?'bms pre hvd dis mp':'bms _ _ dis mp','_ _ _ inv motor',f?'imd lock ts sdc lamp':'stop bots ts sdc lamp'],
 ['lv ms stop bots ts',f?'sense bsp bms imd lock':'_ _ bms _ _',f?'lamp air pre sdc _':'lamp air _ sdc _','start rtd sound dis _'],
 ['lv ms pdm brake _','gear sensors vcu can dash','apps _ inv motor bms','start rtd sound _ _']
]
const wires=[
 ['pack fuse air meter link inv motor','lv ms pdm dash','ms stop bots ts sdc','vcu can','start rtd sound',f?'link lamp':'sdc lamp','pack bms','bms sdc','sdc air','link mp','link dis','can inv','can dash','sdc rtd',...(f?['sense bsp sdc','imd sdc','lock sdc','sdc pre','apps inv']:['gear vcu','apps vcu','sensors vcu'])],
 [f?'pack fuse air hvd meter link':'pack fuse air meter link','link inv motor','link dis','link mp','pack bms','ts sdc air','bms sdc',...(f?['hvd lock sdc','sdc pre','imd sdc','link lamp']:['stop bots ts','sdc lamp'])],
 ['lv ms','ms stop bots ts','sdc air','sdc dis','start rtd sound','sdc rtd',...(f?['ts lock sdc','sense bsp sdc','ms bsp','bms sdc','imd sdc','sdc pre','air lamp','pre lamp']:['ts sdc','sdc lamp','bms sdc'])],
 ['lv ms pdm brake','pdm vcu','pdm dash','gear vcu can dash','sensors vcu','can inv','inv motor','bms can','start rtd sound','rtd vcu',f?'apps inv':'apps vcu']
]
const nodes={}
grids[tab].forEach((row,y)=>row.split(' ').forEach((id,x)=>{if(id!=='_')nodes[id]=[x,y]}))
const edges=[]
for(const w of wires[tab]){
 const ids=w.split(' ')
 let type=/^(pack fuse|link (inv|mp|dis)|inv motor)/.test(w)?0:/^(lv|pdm|ms bsp)/.test(w)?1:/^(vcu|can|sensors|gear|apps|bms can|rtd vcu|pack bms)/.test(w)?3:2
 ids.slice(1).forEach((b,i)=>edges.push([ids[i],b,type]))
}
return {nodes,edges,rows:grids[tab].length}
}
function source(f,t,model){
const {nodes,edges}=graph(f,t)
return ['flowchart LR',...Object.keys(nodes).map(k=>'  '+k+'["'+model[k][0]+' · '+model[k][1]+'"]'),...edges.map(([a,b,c])=>'  '+a+' -->|'+['구동','LV','안전','신호'][c]+'| '+b)].join('\n')
}
if(typeof module!=='undefined')module.exports={graph,source}

