// 아이템마다 따로 만든 사이트로 연결한다. 새 아이템은 맨 위에 한 줄만 추가
// state: 'now' 검증 중, 'drop' 버림, 'grow' 키우는 중 / url: 아이템 주소(없으면 비움)
const ITEMS = [
  { id: 'day2', day: 'DAY 2', name: '외국 구독 해지, 여기 누르세요', about: '영어, 일본어 해지 화면에서 진짜 해지 버튼을 짚어줘요', state: 'now', url: 'p/day2.html' },
  { id: 'day1', day: 'DAY 1', name: '전화 걸기 전에 1분', about: '몇 가지만 답하면, 전화해서 할 말이 대본으로 나와요', state: 'now', url: 'call/' },
]
