// Routes run along the gutters of a fixed grid. Offset shared runs and
// penalize overlaps with earlier wires so separate circuits remain traceable.
const mobile = matchMedia('(max-width:650px)')
let col, row, halfW, halfH, columns
function layout(g) {
  columns=mobile.matches ? 3 : 5
  col=mobile.matches ? 154 : 218
  row=mobile.matches ? 86 : 100
  halfW=mobile.matches ? 60 : 88
  halfH=mobile.matches ? 27 : 33
  if (mobile.matches) {
    const blocks=Object.keys(g.nodes)
    blocks.forEach((id,i)=>g.nodes[id]=[i%columns, Math.floor(i/columns)])
    g.rows=Math.ceil(blocks.length/columns)
  }
}
function center([i,j]) { return [col*(i+.5)+4, row*(j+.5)+6] }
function rounded(points) {
  let d = 'M'+points[0]
  for (let i=1; i<points.length-1; i++) {
    const [x,y] = points[i]
    const step = ([u,v]) => [x+Math.sign(u-x)*5,y+Math.sign(v-y)*5]
    d += ' L'+step(points[i-1])+' Q'+points[i]+' '+step(points[i+1])
  }
  return d+' L'+points.at(-1)
}
function routeWires(g) {
  const used = []
  function price(points) {
    let cost=0
    for (let i=1; i<points.length; i++) {
      const [x,y]=points[i-1], [u,v]=points[i]
      cost+=Math.abs(x-u)+Math.abs(y-v)
      for (const [a,b,c,d] of used) {
        const gapX=Math.max(Math.min(x,u),Math.min(a,c))-Math.min(Math.max(x,u),Math.max(a,c))
        const gapY=Math.max(Math.min(y,v),Math.min(b,d))-Math.min(Math.max(y,v),Math.max(b,d))
        if (gapX<4 && gapY<4) cost += (u===x)===(a===c) ? 800 : 44
      }
    }
    return cost
  }
  return g.edges.map(([a,b])=>{
    const [x,y]=center(g.nodes[a]), [u,v]=center(g.nodes[b])
    const dx=Math.sign(u-x),dy=Math.sign(v-y), options=[]
    if (!dy && Math.abs(x-u)===col) options.push([[x+dx*halfW,y],[u-dx*(halfW+2),v]])
    else if (!dx && Math.abs(y-v)===row) options.push([[x,y+dy*halfH],[u,v-dy*(halfH+2)]])
    else for (const k of [0,6,-6,10,-10]) {
      if (dx && dy) {
        const X=x+dx*col/2+k, Y=v-dy*row/2+k, U=u-dx*col/2+k, V=y+dy*row/2+k
        options.push([[x+dx*halfW,y+k],[X,y+k],[X,Y],[u+k,Y],[u+k,v-dy*(halfH+2)]],
          [[x+k,y+dy*halfH],[x+k,V],[U,V],[U,v+k],[u-dx*(halfW+2),v+k]])
      } else for (const side of [-1,1]) {
        if (dx) {
          const line=y+side*row/2+k
          if (line>2 && line<g.rows*row+10) options.push([[x+k,y+side*halfH],[x+k,line],[u+k,line],[u+k,y+side*(halfH+2)]])
        } else {
          const line=x+side*col/2+k
          if (line>2 && line<columns*col+6) options.push([[x+side*halfW,y+k],[line,y+k],[line,v+k],[u+side*(halfW+2),v+k]])
        }
      }
    }
    const best=options.map(path=>({path,cost:price(path)})).sort((a,b)=>a.cost-b.cost)[0].path
    best.slice(1).forEach((p,i)=>used.push([...best[i],...p]))
    return rounded(best)
  })
}
