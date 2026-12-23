# FSK 2027 전장 구상도

화살표는 기능 연결이다. 전력은 에너지 흐름을, 안전은 감시와 차단 관계를 포함한다. 물리적인 직렬 순서와 극성은 별도 회로도에서 확정한다.

## 전체 구성

```mermaid
flowchart LR
  pack["구동 배터리 · TSAC · 48 V안"]
  fuse["주 퓨즈 · DC 보호"]
  air["AIR+ / AIR− · 양극·음극 격리"]
  meter["에너지미터 · 공통 음극 직렬"]
  link["DC 링크 · 인버터 측"]
  bms["BMS · 셀 감시"]
  pre["초기 충전 · 실전압 ≥ 95%"]
  hvd["HVD · 수동 분리"]
  dis["방전 회로 · SDC 개방 시"]
  inv["인버터 L / R · 좌우 독립 제어"]
  lv["LV 배터리 · 12 V 제안"]
  ms["LVMS · LV 주 스위치"]
  pdm["PDM · 분기별 보호"]
  mp["TSMP · 저항 · GND"]
  motor["모터 L / R · 후진 금지"]
  stop["정지 버튼 ×3 · 좌 · 우 · 운전석"]
  bots["BOTS · 페달 과행정"]
  ts["TSMS · 구동 주 스위치"]
  sdc["차단 회로 · SDC · 직접 공급"]
  lamp["TSAL · 적색 · 녹색"]
  charge["충전 SDC · 충전용 차단 회로"]
  reset["외부 리셋 · 보호 동작 복귀"]
  bsp["BSPD · 독립 PCB"]
  imd["IMD · 절연 감시"]
  lock["인터락 · HVD 등"]
  gear["기어 입력 · N / D"]
  sensors["차량 센서 · WSS · 조향 · IMU"]
  vcu["VCU · STM32 제안"]
  can["CAN · 차량 네트워크"]
  dash["클러스터 · 표시 · SD 기록"]
  apps["APPS ×2 · 전기적 분리"]
  start["시동 버튼 · 브레이크 필수"]
  rtd["RTD 로직 · 구동 허가"]
  sound["RTDS · 1–3 s · 80–90 dBA"]
  brake["제동등 · 독립 분기"]
  pack -->|구동| fuse
  fuse -->|구동| air
  air -->|구동| meter
  meter -->|구동| link
  link -->|구동| inv
  inv -->|구동| motor
  link -->|구동| dis
  link -->|구동| mp
  pack -->|신호| bms
  ts -->|안전| sdc
  sdc -->|안전| air
  bms -->|안전| sdc
  link -->|안전| lamp
  hvd -->|안전| lock
  lock -->|안전| sdc
  sdc -->|안전| pre
  imd -->|안전| sdc
  lv -->|LV| ms
  ms -->|안전| stop
  stop -->|안전| bots
  bots -->|안전| ts
  start -->|안전| rtd
  rtd -->|안전| sound
  sdc -->|안전| rtd
  reset -->|안전| sdc
  bsp -->|안전| sdc
  bms -->|안전| charge
  imd -->|안전| charge
  ms -->|LV| pdm
  pdm -->|LV| brake
  pdm -->|LV| dash
  gear -->|신호| vcu
  vcu -->|신호| can
  can -->|신호| dash
  sensors -->|신호| vcu
  can -->|신호| inv
  apps -->|신호| inv
```

## 구동 전력

```mermaid
flowchart LR
  pack["구동 배터리 · TSAC · 48 V안"]
  fuse["주 퓨즈 · DC 보호"]
  air["AIR+ / AIR− · 양극·음극 격리"]
  meter["에너지미터 · 공통 음극 직렬"]
  link["DC 링크 · 인버터 측"]
  bms["BMS · 셀 감시"]
  pre["초기 충전 · 실전압 ≥ 95%"]
  hvd["HVD · 수동 분리"]
  dis["방전 회로 · SDC 개방 시"]
  mp["TSMP · 저항 · GND"]
  imd["IMD · 절연 감시"]
  lock["인터락 · HVD 등"]
  ts["TSMS · 구동 주 스위치"]
  sdc["차단 회로 · SDC · 직접 공급"]
  lamp["TSAL · 적색 · 녹색"]
  inv["인버터 L / R · 좌우 독립 제어"]
  motor["모터 L / R · 후진 금지"]
  pack -->|구동| fuse
  fuse -->|구동| air
  air -->|구동| hvd
  hvd -->|구동| meter
  meter -->|구동| link
  link -->|구동| inv
  inv -->|구동| motor
  link -->|구동| dis
  link -->|구동| mp
  pack -->|신호| bms
  ts -->|안전| sdc
  sdc -->|안전| air
  bms -->|안전| sdc
  link -->|안전| lamp
  hvd -->|안전| lock
  lock -->|안전| sdc
  sdc -->|안전| pre
  imd -->|안전| sdc
```

## 안전 회로

```mermaid
flowchart LR
  lv["LV 배터리 · 12 V 제안"]
  ms["LVMS · LV 주 스위치"]
  stop["정지 버튼 ×3 · 좌 · 우 · 운전석"]
  bots["BOTS · 페달 과행정"]
  ts["TSMS · 구동 주 스위치"]
  sense["압력 · DC 전류 · BSPD 직결"]
  bsp["BSPD · 독립 PCB"]
  bms["BMS · 셀 감시"]
  imd["IMD · 절연 감시"]
  lock["인터락 · HVD 등"]
  lamp["TSAL · 적색 · 녹색"]
  air["AIR+ / AIR− · 양극·음극 격리"]
  pre["초기 충전 · 실전압 ≥ 95%"]
  sdc["차단 회로 · SDC · 직접 공급"]
  reset["외부 리셋 · 보호 동작 복귀"]
  start["시동 버튼 · 브레이크 필수"]
  rtd["RTD 로직 · 구동 허가"]
  sound["RTDS · 1–3 s · 80–90 dBA"]
  dis["방전 회로 · SDC 개방 시"]
  charge["충전 SDC · 충전용 차단 회로"]
  lv -->|LV| ms
  ms -->|안전| stop
  stop -->|안전| bots
  bots -->|안전| ts
  start -->|안전| rtd
  rtd -->|안전| sound
  sdc -->|안전| rtd
  reset -->|안전| sdc
  bsp -->|안전| sdc
  bms -->|안전| charge
  imd -->|안전| charge
  sdc -->|안전| air
  sdc -->|안전| dis
  bms -->|안전| sdc
  ts -->|안전| lock
  lock -->|안전| sdc
  sense -->|안전| bsp
  imd -->|안전| sdc
  sdc -->|안전| pre
  air -->|안전| lamp
  pre -->|안전| lamp
  ms -->|LV| bsp
```

## 제어 및 CAN

```mermaid
flowchart LR
  lv["LV 배터리 · 12 V 제안"]
  ms["LVMS · LV 주 스위치"]
  pdm["PDM · 분기별 보호"]
  brake["제동등 · 독립 분기"]
  gear["기어 입력 · N / D"]
  sensors["차량 센서 · WSS · 조향 · IMU"]
  vcu["VCU · STM32 제안"]
  can["CAN · 차량 네트워크"]
  dash["클러스터 · 표시 · SD 기록"]
  apps["APPS ×2 · 전기적 분리"]
  inv["인버터 L / R · 좌우 독립 제어"]
  motor["모터 L / R · 후진 금지"]
  bms["BMS · 셀 감시"]
  start["시동 버튼 · 브레이크 필수"]
  rtd["RTD 로직 · 구동 허가"]
  sound["RTDS · 1–3 s · 80–90 dBA"]
  ms -->|LV| pdm
  pdm -->|LV| brake
  pdm -->|LV| dash
  gear -->|신호| vcu
  vcu -->|신호| can
  can -->|신호| dash
  sensors -->|신호| vcu
  can -->|신호| inv
  apps -->|신호| inv
  inv -->|구동| motor
  lv -->|LV| ms
  pdm -->|LV| vcu
  start -->|안전| rtd
  rtd -->|안전| sound
  rtd -->|안전| vcu
  bms -->|신호| can
```

## 블록별 검토

|블록|근거|검토 사항|
|---|---|---|
|구동 배터리|EF 2.2 · 4.1 · 5.3|동일한 48 V급 플랫폼을 가정한다. TSAC 출력단 80 kW·500 A, 일반 TS 접속점 간 600 V DC는 각각 상한이다. 48 V × 500 A는 24 kW로, 실제 전압과 부품 허용치로 다시 제한한다.|
|주 퓨즈|EF 3.2 · 5|최대 전압, 예상 단락전류, 하니스 허용전류 및 릴레이 차단 정격을 대조한다. 신규 팩과 인버터에 맞춰 정격을 선정한다.|
|AIR+ / AIR−|EF 5.6 · 5.7|TSAC마다 상시 개방형 AIR 최소 2개로 양쪽 극을 분리한다. 두 번째 AIR 투입 전에 차량 측 전압을 실제 팩 전압의 95% 이상으로 초기 충전한다.|
|에너지미터|EF 4.6|팩 외부에서 음극을 한 점으로 모아 미터를 거친 뒤 좌우로 분기한다. 15분 내 교환 가능하게 배치한다. 출력·전압·전류 초과는 100 ms 연속 또는 500 ms 이동평균으로 판정한다.|
|DC 링크|EF 4.7–4.10|측정과 잔류 에너지 방전의 기준점이다. 좌우 인버터의 실제 커패시턴스와 분리 가능한 커넥터 위치를 확인한다.|
|BMS|EF 5.8 · 6.1|TS 활성 또는 충전기 연결 중 감시한다. TSAC 내부 전용 SDC 출력과 외부 리셋, 고장 표시를 검토한다.|
|초기 충전|EF 5.7 · 4.9.3|기계식 상시 개방 릴레이를 사용한다. 초기 충전과 방전 회로에는 퓨즈를 넣지 않는다.|
|HVD|EF 4.8|공구나 차체 탈거 없이 최소 한 극을 분리한다. 분리 시 인터락으로 SDC를 개방한다.|
|방전 회로|EF 4.9 · 6.1.5|SDC 개방 시 축전지 전류를 즉시 끊고 5초 전에 60 V DC 및 50 V AC RMS 미만으로 낮춘다. HVD 제거 후에도 필요한 DC 링크 방전 경로를 유지한다.|
|인버터 L / R|T 11.7 · EF 2.2|APPS 직접 수신과 고장 시 양쪽 출력 차단을 지원하는지 확인한다. 역회전을 금지하고 감속 제어가 운전자 요구 토크를 높이지 않게 한다.|
|LV 배터리|T 11.1|LVS 접속점 간 상한은 60 V DC 또는 50 V AC RMS. TS와의 갈바닉 절연 및 접지를 검토한다.|
|LVMS|T 11.3|저전압 전원 분기와 비상정지 기능을 검토한다. BSPD 전원은 LVMS에서 직접 공급한다.|
|PDM|HEVEN 설계 제안|VCU, 계기판, 센서 전원을 분리한다. 기동 돌입전류와 각 분기 퓨즈의 보호 협조를 확인한다.|
|TSMP|EF 4.7|각 측정점은 최대 TS 전압 200 V 이하 5 kΩ, 200 V 초과 400 V 이하 10 kΩ, 그 이상 600 V 이하 15 kΩ. 퓨징은 금지한다. 옆에 검은색 GND 잭을 둔다.|
|모터 L / R|EF 2.2.4|휠 역회전 금지. 후진 명령과 고장 시 기본값을 인버터에서도 검증한다.|
|정지 버튼 ×3|T 11.4 · EF 6.1|어느 하나만 눌러도 차단되어야 한다. 각 위치에서 단독 작동과 복귀 후 자동 재시동 방지를 시험한다.|
|BOTS|EF 6.1.2|제동 페달 과행정 시 차단 경로를 연다. 제동 압력 센서와 별도 기능이다.|
|TSMS|EF 6.1.3–4|인터락과 초기 충전 회로를 제외하면 AIR 앞 마지막 스위치다. TSMS와 AIR 사이 인터락은 코일 +측에 둔다.|
|차단 회로|EF 6.1|AIR와 초기 충전 구동 전력을 직접 전달한다. BMS·IMD·BSPD 트립 후 외부 수동 리셋을 기본으로 한다. BSPD 단독 예외는 T 11.5.1을 확인한다.|
|TSAL|EF 4.10|외부 전압이 규정 AC/DC 기준과 TS 정격의 절반 중 낮은 값을 넘으면 적색 2–5 Hz, 듀티 50%. 녹색은 모든 AIR와 초기 충전 릴레이 실제 개방 및 차량 측 전압 기준 충족 시 점등한다. 소프트웨어 제어 금지.|
|충전 SDC|EF 7.1–7.2|충전기 비상 버튼, IMD, BMS 및 충전 리드 인터락을 포함한다. 개방 시 충전기를 끄고 수동 리셋 전까지 재가동을 막는다.|
|외부 리셋|EF 6.1.6 · T 11.5.1|BMS·IMD·BSPD 작동 후 운전자가 조작할 수 없는 외부 버튼으로 리셋한다. BSPD 단독 자동 재활성화 예외를 별도로 확인한다.|
|BSPD|T 11.5|강한 제동과 전진 구동 전류가 0.5초 이상 겹치면 AIR를 개방한다. 다른 기능과 PCB를 공유하거나 소프트웨어로 제어할 수 없다. 표시등과 리셋도 검증한다.|
|IMD|EF 6.3|AIR 차량 측에서 절연을 감시하고 절연 파괴 또는 장치 오류 시 즉시 SDC를 연다. 승인 모델과 동작 전압 범위를 확인한다.|
|인터락|EF 4.8 · 6.1|필요한 모든 인터락을 포함한다. 커넥터별 분리 시 차단과 재결합 시 비의도 재투입 방지를 검증한다.|
|기어 입력|HEVEN 설계 제안|정지 상태와 운전자 조작을 확인해 모드를 변경한다. 후진 선택을 제거한다.|
|차량 센서|HEVEN 설계 제안|네 바퀴 속도, 조향각, 관성 센서의 영점·극성·시간 기준을 맞춘다. 센서 오류 시 토크 벡터링을 해제한다.|
|VCU|HEVEN 설계 제안|센서 수집과 좌우 토크 제한을 담당한다. 통신 타임아웃, 재부팅, 한쪽 인버터 고장 시 양쪽 출력을 안전 상태로 보낸다.|
|CAN|HEVEN 설계 제안|비트율은 신규 인버터와 BMS 사양에 맞춘다. DBC에 ID·주기·배율·타임아웃을 기록하고 절연 경계와 양 끝 종단을 확인한다.|
|클러스터|HEVEN 설계 제안|전용 표시·기록 보드를 설계한다. 고장 직전 APPS, 휠속, 토크 명령, BMS 제한값을 함께 기록한다. 규정상 표시 기능은 별도로 검토한다.|
|APPS ×2|T 11.7 · 11.8|전원·신호선을 공유하지 않고 모터 컨트롤러로 직접 보낸다. 차이 10%p 초과 또는 SCS 고장에 따른 비타당성이 100 ms를 넘으면 모터 공급 전력을 즉시 완전히 끊는다.|
|시동 버튼|EF 4.11|구동계 활성화 후 브레이크를 밟고 운전 준비 버튼을 누른다. 차단 회로 복구만으로 RTD가 되면 안 된다.|
|RTD 로직|HEVEN 설계 제안|구동 활성과 운전 준비를 구분한다. 차단 시 운전 준비 상태를 지우고 새 조작을 요구한다.|
|RTDS|EF 4.12|RTD 진입 시 음원 높이에서 반경 2 m 전 방향 음압을 측정한다. 듀티는 50% 이상이다.|
|제동등|HEVEN 설계 제안|브레이크 입력과 전원을 확인하고 차단 시험 중 제동등 동작도 기록한다.|
|압력 · DC 전류|T 11.5|센서는 TSAC 외부에 둔다. 휠 잠김 전 30 bar 미만, 최대 TS 전압에서 5 kW 이하에 해당하는 전류 임계값을 선정한다. 개별 신호 분리 시험을 준비한다.|
