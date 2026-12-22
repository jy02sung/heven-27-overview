// 표시 순서와 해당 시스템 탭, 기존 구성도에서 강조할 ESK 및 FSK 블록
const categories = {
  add: ['＋', '추가'],
  change: ['→', '변경'],
  remove: ['−', '제거'],
  keep: ['＝', '유지']
}
const items = []
function entry(kind, tab, blocks, name, before, after, esk, fsk, review) {
  items.push({kind, tab, blocks: blocks.split(' '), name, before, after, esk, fsk, review})
}

const optional = 'ESK 기본안에 없음'
entry('add', 2, 'sdc bsp', 'BSPD · 제동 타당성 감시', optional, '독립 PCB와 압력·전류 센서',
  'T 6.3.7 · 차단 회로', 'T 11.5 · EF 6.1',
  'LVMS에서 직접 전원을 받는 전용 하드웨어를 둔다. 강한 제동과 전진 구동 전류가 0.5초 이상 겹치면 AIR를 연다. 제동 압력과 DC 전류 입력을 각각 분리해 시험할 수 있어야 한다.')
entry('add', 2, 'sdc imd', 'IMD · 절연 감시', optional, '절연 이상 시 즉시 SDC 개방',
  'T 6.3.7 · 차단 회로', 'EF 6.3',
  'AIR 차량 쪽에 IMD를 연결한다. 절연 파괴나 IMD 자체 오류가 발생하면 차단 회로가 즉시 열려야 한다. 48 V급 설계에서도 적용되는 요건이다.')
entry('add', 1, 'air hvd', 'HVD · 수동 분리', optional, '분리 장치 및 인터락',
  'T 6.2–6.3 · 주 스위치 및 차단', 'EF 4.8 · 6.1',
  '공구 없이 축전지의 한 극 이상을 분리할 수 있어야 한다. HVD를 뽑으면 인터락이 차단 회로를 열도록 한다. TSMS는 별도로 유지한다.')
entry('add', 1, 'air pre', '초기 충전 회로', '별도 의무 수치 없음', '두 번째 AIR 투입 전 95% 이상',
  'T 3.6.3 · AIR', 'EF 5.7 · 4.9.3',
  '기계식 상시 개방형 초기 충전 릴레이를 통해 차량 측을 실제 팩 전압의 95% 이상으로 충전한다. 초기 충전 회로에는 퓨즈를 넣지 않는다. 외부 충전기를 연결하는 충전 SDC와 구분한다.')
entry('add', 2, 'sdc sdc', '외부 리셋 버튼', '운전석 시동 조작으로 복귀', '보호장치 작동 후 외부 리셋',
  'T 6.3.8', 'EF 6.1.6 · T 11.5.1',
  'BMS·IMD·BSPD가 SDC를 열면 운전자가 조작할 수 없는 외부 버튼으로 리셋한다. BSPD만 작동하고 조건이 연속 10초 이상 해소된 경우에는 규정의 자동 재활성화 예외가 있다.')
entry('add', 2, 'sdc sdc', '충전용 차단 회로', optional, '충전기 정지 및 재시동 방지',
  'T 3.5.3 · 배터리 관리', 'EF 7.1–7.2',
  '최소한 충전기 비상 버튼, IMD, BMS 및 충전 리드 인터락을 포함한다. 개방 시 충전기를 끄고 수동 리셋까지 재가동을 막는다. 구성도 링크는 차량 SDC를 보여주며 충전기는 별도 설계 대상이다.')
entry('change', 1, 'pack pack', '구동 한도', '58 V · 10 kW', '600 V DC · 80 kW · 500 A',
  'T 3.5.2 · 3.6', 'EF 2.2 · 4.1 · 5.3.4',
  '모두 규정 상한이다. ESK 팩은 80 Ah 이하이고 FSK는 세그먼트별 질량·전압·에너지도 제한한다. 48 V에서 500 A라면 24 kW이므로 80 kW에 맞춰 전압을 올릴 필요는 없다.')
entry('change', 1, 'air air', '구동 릴레이', 'AIR', '양극·음극 AIR 2개 이상',
  'T 3.6.3 · 6.3', 'EF 5.6',
  'ESK는 AIR를 통한 구동 전원 공급을 요구한다. FSK에서는 각 TSAC 내부에 상시 개방형 AIR를 두 개 이상 두고 축전지의 양극과 음극을 모두 분리한다.')
entry('change', 1, 'mp mp', 'TSMP · 전압 측정점', '직결', '전류 제한 저항 + GND 잭',
  'T 6.5', 'EF 4.7',
  '두 대회 모두 측정점 퓨징은 금지한다. FSK는 최대 TS 전압에 따라 각 측정점에 저항을 적용한다. 200 V DC 이하는 5 kΩ이며 옆에 검은색 LVS 접지 측정점을 둔다.')
entry('change', 1, 'dis dis', '방전 회로', '15초 이상 전류 내구', '5초 내 전압 기준 확인',
  'T 6.3.10–11', 'EF 4.9 · 6.1.5',
  '서로 다른 시험이다. ESK는 최대 방전 전류를 15초 이상 견디도록 한다. FSK는 SDC 개방 후 5초가 지나기 전에 60 V DC 및 50 V AC RMS 미만을 요구한다. 48 V급도 실제 최대 전압으로 판단한다.')
entry('change', 2, 'sdc sdc', '차단 회로 · SDC', '스위치·BOTS', 'BMS·IMD·BSPD·인터락 포함',
  'T 6.2–6.3', 'EF 6.1 · 6.2',
  '비상 스위치와 BOTS는 유지한다. ESK 설계에서 제안한 BMS 연동은 FSK에서 필수다. SDC가 AIR와 초기 충전 회로의 구동 전력을 직접 공급해야 한다.')
entry('change', 2, 'bms bms', '배터리 관리 · BMS', '비납산 팩 감시', 'TSAC 내부 전용 차단 출력',
  'T 3.5.3', 'EF 5.8 · 6.1',
  'TS가 활성화되거나 충전기에 연결된 동안 모든 TS 축전지를 감시한다. TSAC마다 BMS 전용 SDC 출력과 고장 표시를 검토한다.')
entry('change', 3, 'apps apps', 'APPS · 페달 입력', 'VCU 경유', '모터 제어기로 직접 전달',
  'T 3.8 · 경로는 팀 제안', 'T 11.7 · 11.8',
  'ESK에서 제안한 이중화를 유지한다. FSK는 전원과 신호를 공유하지 않는 센서 두 개 이상이 필요하다. 모터 제어기로 직접 보내고 VCU의 토크 보정은 운전자 요구를 초과하지 않도록 한다.')
entry('change', 3, 'start start', '운전 준비 · RTD', '시동 버튼', '브레이크 + 준비 버튼',
  'T 3.8', 'EF 4.11',
  '구동 시스템 활성화 후 FSK에서는 운전자가 브레이크를 밟고 준비 버튼을 눌러야 한다. 두 대회 모두 차단 회로 복구만으로 운전 준비 상태에 진입할 수 없다.')
entry('change', 3, 'lamp lamp', '구동 상태 표시', '적색등', '적·녹색 TSAL + TS OFF',
  'T 6.3.9', 'EF 4.10',
  'ESK는 주 스위치와 차단 회로가 닫힌 상태를 표시한다. FSK는 실제 전압과 릴레이의 기계적 상태를 감시한다. 적색과 녹색은 독립 회로이며 동시에 켜질 수 있다.')
entry('remove', 3, 'gear gear', '후진 기능', 'R / N / D', 'N / D',
  'T 2.1.1', 'EF 2.2.4',
  'ESK는 전진과 후진이 모두 가능해야 한다. FSK에서는 휠 역회전이 금지된다. 기어 입력은 유지하고 R 선택과 역회전 명령을 제거한다. 회생 제동은 허용된다.')
entry('keep', 2, 'bots bots', '비상 버튼 3개 · BOTS', '차단 입력', '좌우·운전석 버튼과 과행정 감지',
  'T 6.3', 'T 11.4 · EF 6.1',
  'BSPD가 추가되어도 페달 과행정을 감지하는 BOTS가 필요하다. 각 버튼 및 BOTS가 독립적으로 차단 회로를 여는지 확인한다.')
entry('keep', 1, 'meter meter', '에너지미터', '팩 외부 음극 직렬', '공통 음극 직렬 · 팩 외부 배치',
  'T 3.6.5', 'EF 4.6',
  '팩 외부 음극을 모아서 미터를 거친 뒤 좌우로 분기한다. 두 대회 모두 15분 안에 교체할 수 있어야 한다. FSK는 전압과 출력에 더해 전류 상한도 확인한다.')
entry('keep', 3, 'sound sound', '운전 준비음 · RTDS', '1–3초 · 80–90 dBA', '1–3초 · 80–90 dBA',
  'T 3.8.3', 'EF 4.12',
  '두 대회 모두 음원과 같은 높이에서 반경 2 m 전 방향으로 음압을 확인한다. FSK는 듀티 50% 이상도 요구한다.')
entry('keep', 3, 'vcu vcu', 'VCU · 센서 · CAN', 'HEVEN 설계안', '휠속·조향·IMU와 데이터 기록',
  '팀 설계 선택', '팀 설계 선택 · T 11.7–8 검토',
  '차량 센서와 CAN 기록 기능은 두 설계에 공통이다. FSK에서도 VCU를 유지하되 APPS 직접 경로와 독립 안전회로를 침범하지 않도록 한다.')
entry('keep', 1, 'motor motor', '48 V급 듀얼모터', '좌우 독립 구동', '좌우 독립 구동 · 팀 설계안',
  '팀 설계 선택 · T 3.7.2', '팀 설계 선택 · EF 2.1–2.2',
  '두 대회 모두 같은 구동 개념을 가정한다. 실제 부품과 정격은 신규 선정 대상이며 48 V는 공칭 설계값이다. FSK에서도 TS와 LVS의 갈바닉 절연을 확인한다.')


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
