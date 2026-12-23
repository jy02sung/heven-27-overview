const $ = selector => document.querySelector(selector)
const filters = [...document.querySelectorAll('.filters button')]
const groups = Object.keys(categories)
function gear(text) {
  return '<span class="gear">' + text.split(' / ').map(mode =>
    '<b class="' + (mode === 'R' ? 'reverse' : '') + '">' + mode + '</b>').join('') + '</span>'
}
function card(item) {
  const {kind, name, before, after} = item
  let result = after
  if (kind === 'change') result = '<span>' + before + '</span> → <b>' + after + '</b>'
  if (kind === 'remove') result = gear(before) + ' → ' + gear(after)
  return '<button class="row" aria-haspopup="dialog" data-i="' + items.indexOf(item) + '">' +
    '<span class="line">' + name + '</span><span class="result">' + result + '</span>' +
    (kind === 'remove' ? '<span class="summary">R 선택과 휠 역회전 명령을 없앱니다.</span>' : '') + '</button>'
}
function showBoard(tab) {
  filters.forEach((button, i) => button.setAttribute('aria-pressed', i === tab))
  const visible = items.filter(item => !tab || item.tab === tab)
  const jump = []
  const lanes = groups.map(kind => {
    const [symbol, label] = categories[kind]
    const rows = visible.filter(item => item.kind === kind)
    if (rows.length) jump.push('<a class="' + kind + '" href="#' + kind + '">' + label + ' ' + rows.length + '</a>')
    return '<div class="lane ' + kind + '" id="' + kind + '"><h2><b aria-hidden="true">' + symbol +
      '</b>' + label + '<span>' + rows.length + '</span></h2>' +
      (rows.map(card).join('') || '<div class="empty">이 영역에서 ' + label + '되는 항목이 없습니다.</div>') + '</div>'
  })
  $('.board').innerHTML = lanes[0] + lanes[1] + '<div class="stack">' + lanes[2] + lanes[3] + '</div>'
  $('.status').innerHTML = jump.join('')
}
function openItem(item) {
  const {kind, name, before, after, esk, fsk, review, blocks, tab} = item
  const [symbol, label] = categories[kind]
  const dest = blocks[0] === 'lamp' ? 0 : tab
  const side = (team, text, ref) => '<div><small>' + team + ' 2027</small><b>' + text + '</b><span>' + ref + '</span></div>'
  $('#comparison').className = kind
  $('#comparison').innerHTML = '<div class="tag"><b>' + symbol + '</b>' + label + '</div><h2 id="title">' +
    name + '</h2><div class="pair">' + side('ESK',before,esk) + '<span class="arr">→</span>' +
    side('FSK',after,fsk) + '</div><p>' + review + '</p><div class="jump">' +
    ['ESK','FSK'].map((team,i) => '<a href="./#' + team.toLowerCase() + '-' + dest + '-' + blocks[i] +
      '">' + team + ' 구성도 ↗</a>').join('') + '</div>'
  $('dialog').showModal()
  $('dialog').scrollTop = 0
}
filters.forEach((button,i) => button.onclick = () => {
  history.replaceState(null, '', location.pathname)
  showBoard(i)
})
$('.board').onclick = event => {
  const button = event.target.closest('.row')
  if (button) openItem(items[button.dataset.i])
}
showBoard(0)
