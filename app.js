const $ = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const colors = ['#d27221','#01887e','#db5464','#386bd8']
const kinds = ['구동 전력','저전압','안전 회로','제어 신호']
const map = $('#map')
const [mode, tabId, initial] = location.hash.slice(1).split('-')
let f = mode==='fsk', diff = mode==='diff', t = [0,1,2,3].includes(+tabId) ? +tabId : 0
let key = initial, saved = '', model, g, width, height, scale=1, ox=0, oy=0, drag
const official = isFsk => 'https://www.ksae.org/jajak/bbs/?number='+(isFsk?71837:71838)+'&mode=view&code=J_rule'
const changes = new Map(items.filter(i=>['add','remove'].includes(i.kind)).map(i=>[i.blocks[1],i]))
const status = k => diff && changes.get(k)?.kind
const visibleChanges = () => [...changes.keys()].filter(k=>g.nodes[k])
function family(k) {
  if ('pack fuse air meter link inv motor hvd pre dis mp'.split(' ').includes(k)) return 0
  if (['lv','ms','pdm','brake'].includes(k)) return 1
  if (['apps','gear','sensors','vcu','can','dash'].includes(k)) return 3
  return 2
}
function label(k){
  if (diff && k==='hvd') return ['HVD','분리 · 인터락']
  if (diff && k==='bsp') return ['BSPD','독립 PCB · 센서']
  if (status(k)==='remove') return ['후진 기능','R 삭제 · N/D 유지']
  return model[k]
}
function drawNode(k) {
  const [x,y]=center(g.nodes[k]), [a,b]=label(k), change=status(k)
  const title=change ? categories[change][1]+' '+a : a
  const badge=change ? `<g transform="translate(${halfW-88} ${33-halfH})"><circle cx="79" cy="-28" r="12" fill="currentColor" stroke="white" stroke-width="2"/>
    <path d="M74 -28h10${change==='add'?'M79 -33v10':''}" fill="none" stroke="white" stroke-width="2.4" stroke-linecap="round"/></g>`:''
  return `<g transform="translate(${x} ${y})" role="button" aria-label="${title}" data-key="${k}" tabindex="0"
    class="node ${change||''}" style="--wire:${colors[family(k)]}">
    <rect class="face" x="${-halfW}" y="${-halfH}" width="${2*halfW}" height="${2*halfH}" rx="10"/>
    <rect class="tile" x="-77" y="-17" width="34" height="34" rx="8"/>
    ${icon(k).replace('<svg ','<svg x="-71" y="-11" width="22" height="22" ')}
    <text class="name" x="${mobile.matches?0:-33}" y="-3">${a}</text><text class="hint" x="${mobile.matches?0:-33}" y="18">${b}</text>${badge}</g>`
}
function draw() {
  layout(g)
  width=columns*col+8; height=g.rows*row+12
  $('#stage').style.aspectRatio=width+' / '+height
  const paths=routeWires(g)
  const markers=colors.map((c,i)=>`<marker id="m${i}" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="${c}"/></marker>`)
  const lines=g.edges.map(([a,b,i],j)=>`<path class="wire" data-ends="${a} ${b}" d="${paths[j]}" stroke="${colors[i]}" ${i===3?'stroke-dasharray="5 4"':''} marker-end="url(#m${i})"/>`)
  map.innerHTML='<defs>'+markers.join('')+'</defs>'+lines.join('')+Object.keys(g.nodes).map(drawNode).join('')
  map.classList.toggle('diff',diff)
  all('.node').forEach(el=>{
    el.onclick=()=>{if(!dragged) pick(el.dataset.key)}
    el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault(); pick(el.dataset.key)}}
  })
}
const sheet = $('#mobile-info')
function pick(k) {
  if (mobile.matches && !sheet.open) {
    sheet.append($('#detail'))
    sheet.showModal()
  }
  select(k)
}
sheet.onclose=()=>{
  $('aside').prepend($('#detail'))
  if (diff) select('')
}
mobile.onchange=()=>{
  sheet.close()
  render()
}
function peers(k){
  return g.edges.filter(([a,b])=>a===k||b===k).map(([a,b])=>a===k?b:a)
}
function summary() {
  const list=visibleChanges()
  const part = kind=>list.filter(k=>status(k)===kind).map(k=>
    `<button data-pick="${k}" class="pick ${kind}"><i>${icon(kind==='add'?'plus':'minus')}</i>${label(k)[0]}${icon('arrow')}</button>`).join('')
  return `<div class="caption">${icon('diff')} ESK → FSK</div>
    <h2>전장 변경점</h2>
    <p>이 화면에서 새로 추가되거나 빠지는 기능만 강조했습니다.</p>
    <div class="picks">${part('add')}${part('remove')}</div>
    <button class="all-rules" data-all>사양 변경까지 비교하기 ${icon('arrow')}</button>`
}
function review(k) {
  const item=changes.get(k), [name]=label(k)
  return `<button class="return" data-return>${icon('back')} 변경점 목록</button>
    <h2>${name}</h2><div class="before-after">
    <div><b>ESK</b>${item.before}</div>
    <div class="${item.kind}"><b>FSK</b>${item.after}</div></div>
    <p>${item.review}</p><div class="ref">${icon('book')} ${item.fsk}</div>`
}
function detail(k) {
  const [title,,ref,desc]=model[k], c=colors[family(k)]
  return `${diff?'<button class="return" data-return>'+icon('back')+' 변경점 목록</button>':'<div class="caption">'+icon('layers')+' 블록 상세</div>'}
    <div class="part" style="--wire:${c}"><i>${icon(k)}</i><div><small>${kinds[family(k)]}</small><h2>${title}</h2></div></div>
    <div class="ref">${icon('book')} ${ref}</div><p>${desc}</p>
    <div class="related"><h3>연결된 블록 <span>${peers(k).length}</span></h3>
    ${peers(k).map(p=>`<button class="pick" data-pick="${p}" style="--wire:${colors[family(p)]}">${icon(p)}${label(p)[0]}${icon('arrow')}</button>`).join('')}</div>`
}
function select(k, highlight=true) {
  key=k
  const links = k ? peers(k) : []
  map.classList.toggle('inspect',!!k && !diff && highlight)
  all('.wire').forEach(el=>el.classList.toggle('hit', !!k && el.dataset.ends.split(' ').includes(k)))
  all('.node').forEach(el=>{
    el.setAttribute('aria-pressed',el.dataset.key===k)
    el.classList.toggle('peer',links.includes(el.dataset.key))
  })
  $('#detail').innerHTML = !k ? summary() : status(k) ? review(k) : detail(k)
  $('#detail').scrollTop=0
  if (k && highlight && scale>1) {
    const [x,y]=center(g.nodes[k])
    ox=x-width/2; oy=y-height/2; place()
  }
}
function render() {
  const team=diff?'diff':f?'fsk':'esk'
  g=graph(diff||f,t); model=architecture(diff||f)
  if (!Object.hasOwn(g.nodes,key)) key=diff?'':['pack','pack','sdc','vcu'][t]
  history.replaceState(null,'','#'+team+'-'+t)
  all('.switches button').forEach(el=>el.setAttribute('aria-pressed',el.id===team))
  all('nav button').forEach((el,i)=>el.setAttribute('aria-pressed',t===i))
  $('#sub').textContent=diff?'ESK → FSK  ·  추가 및 제거 항목':f?'Formula Student Korea  ·  48 V 설계안  ·  80 kW 상한':'스마트 e-모빌리티  ·  48 V 설계안  ·  10 kW 상한'
  $('#official').href=official(diff||f)
  $('#official').firstChild.textContent=diff?'FSK 규정 ':'공식 규정 '
  $('#save').firstChild.textContent=diff?'FSK Mermaid ':'Mermaid '
  $('#legend').innerHTML=diff ? ['add','remove'].map(kind=>{
    const count=visibleChanges().filter(k=>status(k)===kind).length
    return `<span class="${kind}">${icon(kind==='add'?'plus':'minus')}${categories[kind][1]} ${count}</span>`
  }).join('') : kinds.map((s,i)=>`<span><b style="color:${colors[i]}"></b>${s}</span>`).join('')
  draw(); zoom(1); select(key,false)
}
$('#detail').onclick=e=>{
  const btn=e.target.closest('button')
  if (!btn) return
  if(btn.hasAttribute('data-all')) return $('#compare').click()
  if(btn.hasAttribute('data-return')) {sheet.close();zoom(1);return select('')}
  pick(btn.dataset.pick)
}
for (const id of ['esk','fsk']) $('#'+id).onclick=()=>{
  if(diff) key=saved
  diff=false; f=id==='fsk'; render()
}
$('#diff').onclick=()=>{
  if(diff) key=saved
  else {saved=key; key=''}
  diff=!diff; render()
}
all('nav button').forEach((el,i)=>el.onclick=()=>{t=i; saved=key=''; render()})
$('#expand').onclick=()=>{
  const wide=$('.workspace').classList.toggle('wide')
  $('#expand').innerHTML=icon(wide?'collapse':'expand')
  $('#expand').setAttribute('aria-label',wide?'정보 패널 복원':'구성도 넓게 보기')
  $('#expand').title=wide?'정보 패널 복원':'넓게 보기'
}

function place() {
  const ratio = Math.max(width/map.clientWidth,height/map.clientHeight)/scale
  const clamp = (n,limit) => Math.sign(n)*Math.min(Math.abs(n), Math.max(0,limit))
  ox=clamp(ox,(width-map.clientWidth*ratio)/2)
  oy=clamp(oy,(height-map.clientHeight*ratio)/2)
  map.setAttribute('viewBox',[(width-width/scale)/2+ox,(height-height/scale)/2+oy,width/scale,height/scale].join(' '))
  map.style.touchAction=scale===1?'pan-y':'none'
  $('.zoom button:nth-child(2)').textContent=Math.round(scale*100)+'%'
  $('.zoom button:first-child').disabled=scale===1
  $('.zoom button:last-child').disabled=scale===4
}
function zoom(value) {
  scale=Math.min(4,Math.max(1,value)); place()
}
let dragged=false
all('.zoom button').forEach((b,i)=>b.onclick=()=>zoom([scale-.5,1,scale+.5][i]))
map.onpointerdown=e=>{
  dragged=false
  if (scale>1) drag=[e.clientX,e.clientY,ox,oy]
}
map.onpointermove=e=>{
  if (!drag) return
  const dx=drag[0]-e.clientX, dy=drag[1]-e.clientY
  if (Math.abs(dx)+Math.abs(dy)<4) return
  dragged=true; map.setPointerCapture(e.pointerId)
  const ratio=Math.max(width/map.clientWidth,height/map.clientHeight)/scale
  ox=drag[2]+dx*ratio; oy=drag[3]+dy*ratio; place()
}
window.onpointerup=window.onpointercancel=()=>drag=null
map.ondblclick=()=>{zoom(1);select(diff?'':key,false)}
map.onclick=e=>{
  if(!dragged && !e.target.closest('.node')) select(diff?'':key,false)
}
new ResizeObserver(place).observe(map)
$('#save').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([source(f||diff,t,model)],{type:'text/plain;charset=utf-8'}))
  a.download=(f||diff?'FSK':'ESK')+'-2027-'+t+'.mmd'
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
}
$('#compare').onclick=()=>{
  const entries = ['add','remove','change','keep'].flatMap(kind=>items.filter(i=>i.kind===kind))
  $('#rules').innerHTML=`<p>HEVEN 48 V 듀얼모터 설계안 기준 · 항목을 열면 검토 사항이 표시됩니다.</p>
    <div class="sources"><a href="${official(false)}" target="_blank" rel="noopener">ESK 2027 규정 ↗</a>
    <a href="${official(true)}" target="_blank" rel="noopener">FSK 2027 규정 ↗</a></div>`+
    entries.map(i=>`<details><summary><span class="${i.kind}">${categories[i.kind][1]}</span>${i.name}</summary>
    <div class="before-after"><div><b>ESK</b>${i.before}<small>${i.esk}</small></div>
    <div><b>FSK</b>${i.after}<small>${i.fsk}</small></div></div><p>${i.review}</p></details>`).join('')
  $('dialog').showModal()
  $('dialog').scrollTop=0
}
all('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
render()
if(initial && Object.hasOwn(g.nodes,initial)) select(initial)
