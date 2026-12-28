// 새 아이템은 맨 위에 한 덩어리만 추가하면 목록과 화면이 같이 생긴다
// state: 'now' 검증 중, 'drop' 버림, 'grow' 키우는 중 / page: 써볼 수 있는 파일(없으면 비움)
const ITEMS = [
  { id: 'day2', day: 'DAY 2', name: '외국 구독 해지, 여기 누르세요', about: '영어, 일본어 해지 화면에서 진짜 해지 버튼을 짚어줘요', state: 'now', page: 'p/day2.html?v=1' },
  { id: 'day1', day: 'DAY 1', name: '전화 걸기 전에 1분', about: '전화 종류를 누르면 첫마디랑 할 대답이 나와요', state: 'now', page: 'p/day1.html?v=5' },
]
