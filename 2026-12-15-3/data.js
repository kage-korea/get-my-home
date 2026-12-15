// 아파트 찾기 결과 데이터 (실행일 2026-12-15, 3차 · 매매 8억·전세 5억 · 남양주·인천 역 추가)
window.RUN = {
 "date": "2026-12-15",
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
  },
  "동대문": {
   "lat": 37.5714,
   "lng": 127.011
  }
 },
 "lineColor": {
  "3호선": "#EF7C1C",
  "4호선": "#00A5DE",
  "GTX-A": "#9A6292",
  "경의중앙선": "#77C4A3",
  "경춘선": "#0C8E72",
  "1호선": "#0052A4"
 },
 "notes": [
  "매물: 호갱노노 매물 목록 화면 기준 전용 84㎡ 이상 매매 8억 이하·전세 보증금 5억 이하(2026-12-15 조회, 13개 지역 재스캔). 상단 버튼으로 매매/전세 전환.",
  "2차: 남양주 역 6곳(다산·별내·오남·도농·퇴계원·평내호평) 추가 조회. 새로 들어온 단지 3곳은 2026-12-15 카카오맵 실측(도보·학교·대중교통).",
  "3차: 인천 역 6곳(계양·검암·청라국제도시·부평·부개·아라) 추가 조회. 부평·부개 단지 4곳은 2026-12-15 카카오맵 실측. 청라는 역에서 1.5km 이상, 계양·검암·아라는 연식·세대수 조건 통과 단지 없음. 부평센트럴포레스트(매매 4.7억~)는 역 도보 1.4km로 제외.",
  "다산역 주변 10개 단지는 84㎡ 매매 최저 10.3억·전세 최저 6.6억으로 조건 초과. 두산알프하임(호평, 매매 5.7억~·전세 4.6억)은 역 도보 1.3km로 제외.",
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
 {"id":"61j35","cat":"추천","region":"남양주 퇴계원","name":"퇴계원힐스테이트","built":"2014-04","hh":1076,"lat":37.645548,"lng":127.146234,"station":"퇴계원역","line":"경춘선","stLat":37.648266,"stLng":127.143537,"via":"동대문","transferLine":"4호선","walkMin":8,"walkM":564,"rideMin":40,"commute":48,"school":"도제원초","schoolMin":2,"schoolM":106,"schoolDistrict":"도제원초","mid":"퇴계원중학교","midMin":18,"midM":1100,"memo":"도제원초 바로 옆(초품아). 역→충무로는 경춘선→회기(1호선)→동대문(4호선) 2회 환승 경로(2026-12-15 카카오맵 조회 시각 기준). 지도 경로선은 동대문 경유로 단순화. 전세 최저 5.3억.","deals":{"sale":{"n":8,"min":6.4,"max":8,"area":"84~99㎡"}}},
 {"id":"dCN4b","cat":"추천","region":"일산","name":"e편한세상일산어반스카이","built":"2022-12","hh":552,"lat":37.683663,"lng":126.769819,"station":"일산역","line":"경의중앙선","stLat":37.682229,"stLng":126.769508,"walkMin":3,"walkM":204,"rideMin":57,"rideEstimated":true,"commute":60,"school":"일산초","schoolMin":9,"schoolM":568,"schoolDistrict":"일산초","memo":"역→충무로 57분은 추정(환승 경로 미확인).","mid":"일산중학교","midMin":14,"midM":855,"deals":{"sale":{"n":5,"min":7,"max":7.5}}},
 {"id":"6oKf3","cat":"추천","region":"운정(야당)","name":"한빛마을5단지 캐슬앤칸타빌","built":"2012-07","hh":2190,"lat":37.715704,"lng":126.756899,"station":"야당역","line":"경의중앙선","stLat":37.712611,"stLng":126.761454,"via":"서울역","transferLine":"4호선","walkMin":12,"walkM":716,"rideMin":55,"commute":67,"school":"한빛초","schoolMin":14,"schoolM":886,"schoolDistrict":"한빛초","memo":"역→충무로 55분은 경의중앙선 급행 서울역 환승 경로(급행 운행 시각에 따라 1시간 2분 이상 가능).","mid":"한빛중학교","midMin":8,"midM":557,"deals":{"sale":{"n":12,"min":5.1,"max":8,"area":"84~133㎡"}}},
 {"id":"aFue4","cat":"추천","region":"운정(야당)","name":"한빛마을9단지 롯데캐슬파크타운1차","built":"2017-10","hh":1076,"lat":37.71143,"lng":126.757505,"station":"야당역","line":"경의중앙선","stLat":37.712611,"stLng":126.761454,"via":"서울역","transferLine":"4호선","walkMin":10,"walkM":607,"rideMin":55,"commute":65,"school":"운정초","schoolMin":12,"schoolM":724,"schoolDistrict":"와석초(14분 900m)","memo":"가장 가까운 초교는 운정초, 통학구역은 와석초. 역→충무로 55분은 급행 서울역 환승 경로(시각에 따라 1시간 2분 이상 가능).","mid":"한빛중학교","midMin":12,"midM":805,"deals":{"sale":{"n":1,"min":6.7,"max":6.7}}},
 {"id":"aYhd1","cat":"추천","region":"구리 갈매","name":"갈매 한라비발디","built":"2016-05","hh":1075,"lat":37.63616,"lng":127.119111,"station":"갈매역","line":"경춘선","stLat":37.634069,"stLng":127.114761,"via":"동대문","transferLine":"4호선","walkMin":12,"walkM":791,"rideMin":35,"commute":47,"school":"산마루초","schoolMin":12,"schoolM":707,"schoolDistrict":"산마루초","mid":"갈매중학교","midMin":13,"midM":779,"memo":"남양주 별내 인접(구리시 갈매동). 역→충무로는 경춘선→회기(1호선)→동대문(4호선) 2회 환승 경로(2026-12-15 카카오맵 조회 시각 기준). 지도 경로선은 동대문 경유로 단순화. 학교 도보는 관리사무소 기준 최단.","deals":{"sale":{"n":3,"min":7.5,"max":8}}},
 {"id":"cO02f","cat":"추천","region":"운정","name":"한울마을1단지 운정신도시아이파크","built":"2020-07","hh":3042,"lat":37.715024,"lng":126.734476,"station":"운정중앙역","line":"GTX-A","stLat":37.716127,"stLng":126.728145,"via":"서울역","transferLine":"4호선","walkMin":13,"walkM":764,"rideMin":35,"commute":48,"school":"동패초","schoolMin":11,"schoolM":774,"schoolDistrict":"동패초","memo":"매물설명 '초품아' 있음. 대단지라 동별 차이 큼. 전세 3.72억(84㎡)은 시세보다 낮아 조건부(대출·세안고 등) 매물일 수 있음, 확인 필요.","mid":"동패중학교","midMin":17,"midM":1100,"deals":{"sale":{"n":2,"min":8,"max":8,"area":"84~109㎡"},"jeonse":{"n":1,"min":3.72,"max":3.72}}},
 {"id":"aQ0e2","cat":"추천","region":"운정","name":"산내마을10단지 운정센트럴푸르지오","built":"2018-07","hh":1956,"lat":37.71935,"lng":126.734519,"station":"운정중앙역","line":"GTX-A","stLat":37.716127,"stLng":126.728145,"via":"서울역","transferLine":"4호선","walkMin":13,"walkM":808,"rideMin":35,"commute":48,"school":"산내초","schoolMin":11,"schoolM":759,"schoolDistrict":"산내초","memo":"30평 1개월 실거래 평균 6억.","mid":"산내중학교","midMin":17,"midM":1000,"deals":{"sale":{"n":6,"min":6.7,"max":7.5}}},
 {"line":"1호선","via":"서울역","transferLine":"4호선","id":"dyrc9","cat":"추천","region":"인천 부평","name":"부개역코오롱하늘채","built":"2021-08","hh":526,"lat":37.492654,"lng":126.739858,"station":"부개역","stLat":37.488477,"stLng":126.74073,"walkMin":11,"walkM":681,"rideMin":56,"commute":67,"school":"인천부개서초","schoolMin":12,"schoolM":788,"schoolDistrict":"인천부개서초","mid":"부광중학교","midMin":23,"midM":1500,"memo":"역→충무로 56분(1호선 일반급행·서울역 환승). 가장 가까운 남녀공학 중학교는 확인 범위에서 부광중(미확인 부분 있음).","deals":{"sale":{"n":5,"min":6.4,"max":7.3}}},
 {"id":"dtn0c","cat":"경계","region":"남양주 평내","name":"e편한세상평내메트로원","built":"2022-06","hh":1108,"lat":37.648212,"lng":127.240495,"station":"평내호평역","line":"경춘선","stLat":37.653214,"stLng":127.244439,"via":"동대문","transferLine":"4호선","walkMin":16,"walkM":992,"rideMin":52,"commute":68,"school":"평내초","schoolMin":7,"schoolM":470,"schoolDistrict":"평내초","mid":"평내중학교","midMin":7,"midM":470,"memo":"역 도보 약 1km(최단 992m). 평내초·평내중이 붙어 있어 도보값 동일. 역→충무로 52분은 경춘선 급행 기준(일반 열차는 더 걸림).","deals":{"sale":{"n":2,"min":6.8,"max":6.8}}},
 {"id":"5Lb14","cat":"경계","region":"원흥","name":"삼송리슈빌센트럴파크","built":"2012-12","hh":1024,"lat":37.65224,"lng":126.880841,"station":"원흥역","line":"3호선","stLat":37.650692,"stLng":126.873025,"walkMin":14,"walkM":866,"rideMin":34,"commute":48,"school":"삼송초","schoolMin":7,"schoolM":396,"schoolDistrict":"삼송초","memo":"매물설명 '삼송초 인접/초품아'. 삼송역은 24분 1.5km.","mid":"고양중학교","midMin":9,"midM":550,"deals":{"sale":{"n":15,"min":7.5,"max":8}}},
 {"id":"5LLef","cat":"경계","region":"삼송","name":"삼송마을동원로얄듀크","built":"2012-09","hh":598,"lat":37.653145,"lng":126.8861,"station":"삼송역","line":"3호선","stLat":37.653265,"stLng":126.895734,"walkMin":16,"walkM":1000,"rideMin":32,"commute":48,"school":"삼송초","schoolMin":8,"schoolM":493,"schoolDistrict":"삼송초","memo":"역 도보 약 1.0km.","mid":"고양중학교","midMin":14,"midM":903,"deals":{"sale":{"n":6,"min":7.4,"max":8,"area":"84~110㎡"}}},
 {"line":"1호선","via":"서울역","transferLine":"4호선","id":"f8G41","cat":"경계","region":"인천 부평","name":"e편한세상부평역센트럴파크","built":"2024-12","hh":1500,"lat":37.486633,"lng":126.7164,"station":"부평역","stLat":37.489449,"stLng":126.724331,"walkMin":16,"walkM":955,"rideMin":54,"commute":70,"school":"인천부평남초","schoolMin":9,"schoolM":496,"schoolDistrict":"인천부평남초","mid":"인천동수중학교","midMin":13,"midM":686,"memo":"역 도보 955m(경계). 인천1호선 동수역 362m. 역→충무로는 1호선 급행·서울역(4호선) 환승 기준(2026-12-15 카카오맵 조회 시각 기준, 급행 시간이 안 맞으면 5~10분 더 걸림). 카카오맵 단지 출발 기준으로는 71~75분.","deals":{"sale":{"n":1,"min":8,"max":8},"jeonse":{"n":1,"min":4.5,"max":4.5}}},
 {"line":"1호선","via":"서울역","transferLine":"4호선","id":"dvreb","cat":"경계","region":"인천 부평","name":"부평역화성파크드림","built":"2020-11","hh":541,"lat":37.48496,"lng":126.727476,"station":"부평역","stLat":37.489449,"stLng":126.724331,"walkMin":15,"walkM":944,"rideMin":54,"commute":69,"school":"인천동수초","schoolMin":9,"schoolM":489,"schoolDistrict":"인천동수초","mid":"인천동수중학교","midMin":15,"midM":902,"memo":"역 도보 944m(경계). 역→충무로는 1호선 급행·서울역(4호선) 환승 기준(2026-12-15 카카오맵 조회 시각 기준, 급행 시간이 안 맞으면 5~10분 더 걸림). 카카오맵 단지 출발 기준으로는 70~75분.","deals":{"sale":{"n":5,"min":6.3,"max":6.4},"jeonse":{"n":1,"min":4.3,"max":4.3}}},
 {"id":"5LK1e","cat":"경계","region":"원흥","name":"삼송마을19단지 스타클래스","built":"2014-12","hh":627,"lat":37.649253,"lng":126.882496,"station":"원흥역","line":"3호선","stLat":37.650692,"stLng":126.873025,"walkMin":16,"walkM":1000,"rideMin":34,"commute":50,"school":"고양동산초","schoolMin":13,"schoolM":776,"schoolDistrict":"고양동산초·원흥초 공동","memo":"역 도보 약 1.0km.","mid":"고양중학교","midMin":7,"midM":410,"deals":{"sale":{"n":2,"min":7.9,"max":8}}},
 {"line":"1호선","via":"서울역","transferLine":"4호선","id":"e7sed","cat":"초과","region":"인천 부평","name":"부평역해링턴플레이스","built":"2024-11","hh":1909,"lat":37.484052,"lng":126.721995,"station":"부평역","stLat":37.489449,"stLng":126.724331,"walkMin":17,"walkM":1000,"rideMin":54,"commute":71,"school":"인천부평남초","schoolMin":13,"schoolM":793,"schoolDistrict":"인천부평남초·동수초 공동","mid":"인천동수중학교","midMin":8,"midM":487,"memo":"통근 70분 근소 초과, 역 도보 약 1.0km. 인천1호선 동수역 384m. 역→충무로는 1호선 급행·서울역(4호선) 환승 기준(2026-12-15 카카오맵 조회 시각 기준, 급행 시간이 안 맞으면 5~10분 더 걸림).","deals":{"sale":{"n":3,"min":7.3,"max":7.8}}}
];
