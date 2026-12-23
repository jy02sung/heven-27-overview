// Grid positions stay aligned across competitions. Underscores leave a routing gap.
function graph(f, tab) {
  const grids = [
    ['pack fuse air meter link', f ? 'bms pre hvd dis inv' : 'bms _ _ dis inv',
      'lv ms pdm mp motor', 'stop bots ts sdc lamp',
      ...(f ? ['charge reset bsp imd lock'] : []),
      'gear sensors vcu can dash', 'apps start rtd sound brake'],
    ['pack fuse air meter link', f ? 'bms pre hvd dis mp' : 'bms _ _ dis mp',
      f ? 'imd lock ts sdc lamp' : 'stop bots ts sdc lamp', '_ _ _ inv motor'],
    ['lv ms stop bots ts', ...(f ? ['sense bsp bms imd lock'] : ['_ _ bms _ _']),
      f ? 'lamp air pre sdc reset' : 'lamp air _ sdc _',
      f ? 'start rtd sound dis charge' : 'start rtd sound dis _'],
    ['lv ms pdm brake _','gear sensors vcu can dash','apps _ inv motor bms','start rtd sound _ _']
  ]
  const nodes = {}, edges = []
  grids[tab].forEach((row,y) => row.split(' ').forEach((id,x) => {
    if (id !== '_') nodes[id] = [x,y]
  }))
  function wire(type, ...chains) {
    for (const chain of chains) {
      const ids = chain.split(' ')
      ids.slice(1).forEach((b,i) => edges.push([ids[i],b,type]))
    }
  }
  if (tab < 2) {
    wire(0, f && tab === 1 ? 'pack fuse air hvd meter link inv motor' : 'pack fuse air meter link inv motor',
      'link dis','link mp')
    wire(3, 'pack bms')
    wire(2, 'ts sdc air', 'bms sdc', f ? 'link lamp' : 'sdc lamp')
    if (f) wire(2,'hvd lock sdc','sdc pre','imd sdc')
    if (tab === 1 && !f) wire(2,'stop bots ts')
  }
  if (tab === 0 || tab === 2) {
    wire(1,'lv ms')
    wire(2,'ms stop bots ts','start rtd sound','sdc rtd')
    if (f) wire(2,'reset sdc','bsp sdc','bms charge','imd charge')
  }
  if (tab === 2) {
    wire(2,'sdc air','sdc dis','bms sdc')
    if (f) {
      wire(2,'ts lock sdc','sense bsp','imd sdc','sdc pre','air lamp','pre lamp')
      wire(1,'ms bsp')
    } else wire(2,'ts sdc','sdc lamp')
  }
  if (tab === 0 || tab === 3) {
    wire(1,'ms pdm brake','pdm dash')
    wire(3,'gear vcu can dash','sensors vcu','can inv',f ? 'apps inv' : 'apps vcu')
    if (tab === 3) {
      wire(0,'inv motor')
      wire(1,'lv ms','pdm vcu')
      wire(2,'start rtd sound','rtd vcu')
      wire(3,'bms can')
    }
  }
  return {nodes,edges,rows:grids[tab].length}
}
function source(f,t,model){
const {nodes,edges}=graph(f,t)
return ['flowchart LR',...Object.keys(nodes).map(k=>'  '+k+'["'+model[k][0]+' · '+model[k][1]+'"]'),...edges.map(([a,b,c])=>'  '+a+' -->|'+['구동','LV','안전','신호'][c]+'| '+b)].join('\n')
}
if(typeof module!=='undefined')module.exports={graph,source}
