// 새 아이템은 맨 위에 한 줄 추가. 손글씨 그림은 아이디.webp, 큰 그림은 art
// state: 'now' 물어보는 중, 'grow' 키우는 중, 'drop' 버림, 'next' 내일 올라올 것
const ITEMS = [
  { id: 'day1', day: 'DAY 1', name: '전화 걸기<br>전에 1분', about: '전화 내용을 설명하면, 할 말을 대본으로 써주는 서비스', state: 'now', url: 'call/', art: 'call/phone-day.webp' },
  { id: 'day2', day: 'DAY 2', name: '내일은<br>어떤 불편일까요?', state: 'next' },
]
// Day 0에 버린 아이템. [이름, 왼쪽 %, 위 %, 기울기]
const OLD = [['못난이 채소 마켓', 48, 3, -6], ['티켓 양도', 76, 30, 7], ['자취 계약 AI', 70, 56, -8]]
