const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const map=$('#map'), colors=['#c25b0c','#00836b','#ce3c4b','#2165bc'],types=['구동','LV','안전','신호']
const repo='https://github.com/jy02sung/heven-27-overview'
const url=f=>'https://www.ksae.org/jajak/bbs/?number='+(f?71837:71838)+'&mode=view&code=J_rule'
let f=location.hash.includes('fsk'),t=Number(location.hash.split('-')[1])||0,key=location.hash.split('-')[2]||'pack',z=1,x=0,y=0,model,g,W,H,drag
if(![0,1,2,3].includes(t))t=0
const code=()=>f?'FSK':'ESK'
function place(){
 map.setAttribute('viewBox',[W/2-W/2/z+x,H/2-H/2/z+y,W/z,H/z].join(' '))
 $('.zoom button:nth-child(2)').textContent=Math.round(z*100)+'%'
}
function zoom(v){
 z=Math.min(4,Math.max(1,v))
 if(z===1)x=y=0
 x=Math.max(-W/2,Math.min(W/2,x));y=Math.max(-H/2,Math.min(H/2,y))
 place()
}
function select(id,highlight=true){
 all('path[data-ends]').forEach(line=>{const hit=line.dataset.ends.split(' ').includes(id);line.style.opacity=highlight&&!hit?'.19':'1';line.style.strokeWidth=highlight&&hit?'3':'2.2'})
 key=id
 const [a,b,c,d]=model[id]
 const peers=g.edges.filter(e=>e.slice(0,2).includes(id)).map(([p,q])=>id===p?q:p)
 $('#detail').innerHTML='<small>'+code()+' / '+String(Object.keys(g.nodes).indexOf(id)+1).padStart(2,'0')+'　블록 상세</small><h2>'+a+'</h2><span>'+c+'</span><p>'+d+'</p><hr><small>연결된 블록</small>'+peers.map(k=>'<button data-id="'+k+'">'+model[k][0]+'</button>').join('')
 all('#detail button').forEach(el=>el.onclick=()=>{zoom(1);select(el.dataset.id)})
 all('g[role]').forEach(el=>{
 const on=el.id===id
 el.setAttribute('aria-pressed',on)
 el.firstChild.setAttribute('fill',on?'#162940':'white')
 el.firstChild.setAttribute('stroke',on?'#162940':el.dataset.color)
 el.querySelectorAll('text').forEach((v,i)=>v.setAttribute('fill',on?(i?'#c5dbef':'white'):(i?'#45576c':'#162940')))
 })
}
let initialHighlight=Boolean(location.hash.split('-')[2])
function render(){
 g=graph(f,t);model=architecture(f)
 if(!Object.hasOwn(g.nodes,key))key=['pack','pack','sdc','vcu'][t]
 history.replaceState(null,'','#'+code().toLowerCase()+'-'+t)
 $('#official').href=url(f)
 $('#sub').textContent=f?'Formula Student Korea · EF　 /　48 V 설계안 · 80 kW 상한':'스마트 e-모빌리티 · EV　 /　48 V 설계안 · 10 kW 상한'
 all('.toggle button').forEach((b,i)=>b.setAttribute('aria-pressed',i===+f))
 all('nav button').forEach((b,i)=>b.setAttribute('aria-pressed',i===t))
 W=1024; H=g.rows*112+16
 const pos=k=>[112+200*g.nodes[k][0],64+112*g.nodes[k][1]]
 let html='<defs>'+colors.map((c,i)=>'<marker id="m'+i+'" markerWidth="5" markerHeight="5" refX="4.6" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5Z" fill="'+c+'"/></marker>').join('')+'</defs>'
 g.edges.forEach(([a,b,i],j)=>{
 const [u,v]=pos(a),[r,s]=pos(b),dx=Math.sign(r-u),dy=Math.sign(s-v),off=((j%5)-2)*5
 let path
 if(a==='link'&&b==='lamp')path='M'+(u+79)+' '+v+'H1013V'+s+'H'+(r+81)
 else if(!dy&&Math.abs(r-u)===200)path='M'+(u+dx*79)+' '+v+'H'+(r-dx*81)
 else if(!dx&&Math.abs(s-v)===112)path='M'+u+' '+(v+dy*33)+'V'+(s-dy*35)
 else if(!dy)path='M'+u+' '+(v-33)+'V'+(v-56+off)+'H'+r+'V'+(s-35)
 else if(!dx)path='M'+(u+(u>800?-79:79))+' '+v+'H'+(u+(u>800?-100:100)+off)+'V'+s+'H'+(r+(u>800?-81:81))
 else path='M'+(u+off)+' '+(v+dy*33)+'V'+(v+dy*56+off)+'H'+(r-dx*100+off)+'V'+(s+off)+'H'+(r-dx*81)
 html+='<path data-ends="'+a+' '+b+'" d="'+path+'" fill="none" stroke="'+colors[i]+'" stroke-width="2.2" '+(i===3?'stroke-dasharray="6 3"':'')+' marker-end="url(#m'+i+')"/>'
 })
 for(const k of Object.keys(g.nodes)){
 const [u,v]=pos(k),[a,b]=model[k],c=colors['pack fuse air meter link inv motor hvd pre dis mp'.split(' ').includes(k)?0:['lv','ms','pdm','brake'].includes(k)?1:['apps','gear','sensors','vcu','can','dash'].includes(k)?3:2]
 html+='<g role="button" tabindex="0" aria-label="'+a+'" id="'+k+'" data-color="'+c+'" transform="translate('+u+' '+v+')" text-anchor="middle"><rect x="-79" y="-33" width="158" height="66" rx="9" stroke-width="1.7"/><text y="-3" font-weight="bold" font-size="17">'+a+'</text><text y="18" font-size="14">'+b+'</text></g>'
 }
 map.innerHTML=html
 all('g[role]').forEach(el=>{el.onclick=()=>select(el.id);el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();select(el.id)}}})
 select(key,initialHighlight);initialHighlight=false;zoom(1)
}
all('.toggle button').forEach((b,i)=>b.onclick=()=>{f=!!i;render()})
all('nav button').forEach((b,i)=>b.onclick=()=>{t=i;key='';render()})
all('.zoom button').forEach((b,i)=>b.onclick=()=>zoom([z-.25,1,z+.25][i]))
map.ondblclick=()=>{select(key,false);zoom(1)}
map.onpointerdown=e=>{drag=[e.clientX,e.clientY,x,y]}
map.onpointermove=e=>{
 if(!drag||z===1)return
 const k=Math.max(W/map.clientWidth,H/map.clientHeight)/z
 x=drag[2]+(drag[0]-e.clientX)*k;y=drag[3]+(drag[1]-e.clientY)*k;zoom(z)
}
window.onpointerup=window.onpointercancel=()=>drag=null
$('#legend').innerHTML=types.map((s,i)=>'<span><b style="background:'+colors[i]+'"></b>'+s+'</span>').join('')
$('#save').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([source(f,t,model)],{type:'text/plain;charset=utf-8'}))
 a.download=code()+'-2027-'+t+'.mmd';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
}
$('#compare').onclick=()=>{
 const e=architecture(false),h=architecture(true)
 $('#rules').innerHTML='<p>두 대회 모두 HEVEN이 새로 설계하는 48 V급 듀얼모터를 가정합니다. 12 V 전원, STM32, CAN 구성은 팀 제안입니다.</p><table><tr><th>항목</th><th><a href="'+url(0)+'" target="_blank">ESK 2027 ↗</a></th><th><a href="'+url(1)+'" target="_blank">FSK 2027 ↗</a></th></tr>'+['pack','motor','meter','air','sdc','bms','bsp','imd','apps','mp','dis','lamp','start','sound'].map(k=>'<tr><td>'+({pack:'구동 한도',lamp:'상태 표시',motor:'회전 방향',apps:'APPS',air:'AIR'}[k]||e[k][0])+'</td>'+[e,h].map(m=>'<td>'+(m===e&&['bsp','imd'].includes(k)?'ESK 차단 회로 필수 목록에 명시되지 않음<small>T 6.3.7</small>':m[k][3]+'<small>'+m[k][2]+'</small>')+'</td>').join('')+'</tr>').join('')+'</table><p><a href="'+repo+'#readme">설계 검토표와 시험 항목 ↗</a></p>'
 $('dialog').showModal()
}
render()
