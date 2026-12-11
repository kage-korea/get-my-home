// 아파트 찾기 결과 데이터 (실행일 2026-12-11 · 매매 8억·전세 5억)
window.RUN = {
 "date": "2026-12-11",
 "params": {
  "maxPrice": 8,
  "base": "충무로역(3·4호선)",
  "commuteMax": 70,
  "area": "전용 84㎡ 이상",
  "age": "준공 15년 이내",
  "households": 500,
  "walkMax": 850,
  "walkEdge": 1000,
  "schoolMax": 10,
  "sale": "84㎡↑ 매매 8억 이하·전세 5억 이하 매물 있는 단지만",
  "priority": "초·중학교 도보 10분 이내 우선"
 },
 "chungmuro": {
  "lat": 37.561243,
  "lng": 126.994157
 },
 "transfers": {
  "서울역": {
   "lat": 37.55465,
   "lng": 126.9706
  }
 },
 "lineColor": {
  "3호선": "#EF7C1C",
  "4호선": "#00A5DE",
  "GTX-A": "#9A6292",
  "경의중앙선": "#77C4A3"
 },
 "notes": [
  "매물: 호갱노노 매물 목록 화면 기준 전용 84㎡ 이상 매매 8억 이하·전세 보증금 5억 이하(2026-12-11 조회, 13개 지역 재스캔). 상단 버튼으로 매매/전세 전환.",
  "전세 5억 이하는 한울마을1단지 3.72억 1건뿐(시세보다 낮아 조건부 매물 가능성, 확인 필요). 의정부역브라운스톤리버뷰(4.0·4.7억)는 역 도보 1km 초과(이전 실측)로 제외.",
  "매매 조건은 맞지만 역 도보 1km 초과로 제외: 초롱꽃마을8단지·13단지, 안산파크푸르지오(이전 실측), 한빛마을4단지(1.2km).",
  "화면 스크롤로 센 숫자라 실제 매물보다 적을 수 있음. 호갱노노 전세 매물은 실제 시장보다 적을 수 있음.",
  "신규: 야당역(경의중앙선) 한빛마을 2개 단지는 2026-12-03 카카오맵 실측(도보·학교·야당→충무로 대중교통 55분, 조회 시각 기준).",
  "기존 단지의 도보·학교·역→충무로 시간은 이전 실행(2026-11-25~26) 카카오맵 측정값 재사용. 일산은 추정.",
  "중학교는 학군 내 배정이라 가까운 학교 배정은 미확인. 통학구역은 호갱노노 표기이며 실제 배정은 교육청 확인 필요.",
  "경로선은 개략도(단지→역 도보 + 역→환승역→충무로 직선 연결)로 실제 선로 모양과 다름.",
  "도보는 카카오맵 최단 경로 기준. 일부 단지는 지번 주소로 측정(단지 출입구 기준과 다를 수 있음)."
 ],
 "modes": [
  "sale",
  "jeonse"
 ],
 "limits": {
  "sale": 8,
  "jeonse": 5
 }
};
window.APTS = [
 {"id":"dCN4b","cat":"추천","region":"일산","name":"e편한세상일산어반스카이","built":"2022-12","hh":552,"lat":37.683663,"lng":126.769819,"station":"일산역","line":"경의중앙선","stLat":37.682229,"stLng":126.769508,"walkMin":3,"walkM":204,"rideMin":57,"rideEstimated":true,"commute":60,"school":"일산초","schoolMin":9,"schoolM":568,"schoolDistrict":"일산초","memo":"역→충무로 57분은 추정(환승 경로 미확인).","mid":"일산중학교","midMin":14,"midM":855,"deals":{"sale":{"n":3,"min":7,"max":7.45}}},
 {"id":"6oKf3","cat":"추천","region":"운정(야당)","name":"한빛마을5단지 캐슬앤칸타빌","built":"2012-07","hh":2190,"lat":37.715704,"lng":126.756899,"station":"야당역","line":"경의중앙선","stLat":37.712611,"stLng":126.761454,"via":"서울역","transferLine":"4호선","walkMin":12,"walkM":716,"rideMin":55,"commute":67,"school":"한빛초","schoolMin":14,"schoolM":886,"schoolDistrict":"한빛초","memo":"역→충무로 55분은 경의중앙선 급행 서울역 환승 경로(급행 운행 시각에 따라 1시간 2분 이상 가능).","mid":"한빛중학교","midMin":8,"midM":557,"deals":{"sale":{"n":11,"min":5.1,"max":8,"area":"84~133㎡"}}},
 {"id":"aFue4","cat":"추천","region":"운정(야당)","name":"한빛마을9단지 롯데캐슬파크타운1차","built":"2017-10","hh":1076,"lat":37.71143,"lng":126.757505,"station":"야당역","line":"경의중앙선","stLat":37.712611,"stLng":126.761454,"via":"서울역","transferLine":"4호선","walkMin":10,"walkM":607,"rideMin":55,"commute":65,"school":"운정초","schoolMin":12,"schoolM":724,"schoolDistrict":"와석초(14분 900m)","memo":"가장 가까운 초교는 운정초, 통학구역은 와석초. 역→충무로 55분은 급행 서울역 환승 경로(시각에 따라 1시간 2분 이상 가능).","mid":"한빛중학교","midMin":12,"midM":805,"deals":{"sale":{"n":1,"min":6.7,"max":6.7}}},
 {"id":"cO02f","cat":"추천","region":"운정","name":"한울마을1단지 운정신도시아이파크","built":"2020-07","hh":3042,"lat":37.715024,"lng":126.734476,"station":"운정중앙역","line":"GTX-A","stLat":37.716127,"stLng":126.728145,"via":"서울역","transferLine":"4호선","walkMin":13,"walkM":764,"rideMin":35,"commute":48,"school":"동패초","schoolMin":11,"schoolM":774,"schoolDistrict":"동패초","memo":"매물설명 '초품아' 있음. 대단지라 동별 차이 큼. 전세 3.72억(84㎡)은 시세보다 낮아 조건부(대출·세안고 등) 매물일 수 있음, 확인 필요.","mid":"동패중학교","midMin":17,"midM":1100,"deals":{"sale":{"n":2,"min":8,"max":8,"area":"84~109㎡"},"jeonse":{"n":1,"min":3.72,"max":3.72}}},
 {"id":"aQ0e2","cat":"추천","region":"운정","name":"산내마을10단지 운정센트럴푸르지오","built":"2018-07","hh":1956,"lat":37.71935,"lng":126.734519,"station":"운정중앙역","line":"GTX-A","stLat":37.716127,"stLng":126.728145,"via":"서울역","transferLine":"4호선","walkMin":13,"walkM":808,"rideMin":35,"commute":48,"school":"산내초","schoolMin":11,"schoolM":759,"schoolDistrict":"산내초","memo":"30평 1개월 실거래 평균 6억.","mid":"산내중학교","midMin":17,"midM":1000,"deals":{"sale":{"n":6,"min":6.7,"max":7.5}}},
 {"id":"5Lb14","cat":"경계","region":"원흥","name":"삼송리슈빌센트럴파크","built":"2012-12","hh":1024,"lat":37.65224,"lng":126.880841,"station":"원흥역","line":"3호선","stLat":37.650692,"stLng":126.873025,"walkMin":14,"walkM":866,"rideMin":34,"commute":48,"school":"삼송초","schoolMin":7,"schoolM":396,"schoolDistrict":"삼송초","memo":"매물설명 '삼송초 인접/초품아'. 삼송역은 24분 1.5km.","mid":"고양중학교","midMin":9,"midM":550,"deals":{"sale":{"n":9,"min":7.8,"max":8}}},
 {"id":"5LLef","cat":"경계","region":"삼송","name":"삼송마을동원로얄듀크","built":"2012-09","hh":598,"lat":37.653145,"lng":126.8861,"station":"삼송역","line":"3호선","stLat":37.653265,"stLng":126.895734,"walkMin":16,"walkM":1000,"rideMin":32,"commute":48,"school":"삼송초","schoolMin":8,"schoolM":493,"schoolDistrict":"삼송초","memo":"역 도보 약 1.0km.","mid":"고양중학교","midMin":14,"midM":903,"deals":{"sale":{"n":6,"min":7.4,"max":8,"area":"84~110㎡"}}},
 {"id":"5LK1e","cat":"경계","region":"원흥","name":"삼송마을19단지 스타클래스","built":"2014-12","hh":627,"lat":37.649253,"lng":126.882496,"station":"원흥역","line":"3호선","stLat":37.650692,"stLng":126.873025,"walkMin":16,"walkM":1000,"rideMin":34,"commute":50,"school":"고양동산초","schoolMin":13,"schoolM":776,"schoolDistrict":"고양동산초·원흥초 공동","memo":"역 도보 약 1.0km.","mid":"고양중학교","midMin":7,"midM":410,"deals":{"sale":{"n":1,"min":7.9,"max":7.9}}}
];
