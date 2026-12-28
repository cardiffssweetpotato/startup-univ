// 새 아이템은 맨 위에 한 줄 추가. 화면 이미지는 art. 첫 화면의 큰 그림은 index.html의 chrome.webp
// state: 'now' 물어보는 중, 'grow' 키우는 중, 'drop' 버림, 'next' 내일 올라올 것
const ITEMS = [
  { id: 'day2', day: 'DAY 2', name: '내일은 어떤<br>불편일까요?', about: '내일 올라와요', state: 'next' },
  { id: 'day1', day: 'DAY 1', name: '전화 걸기<br>전에 1분', about: '전화 내용을 설명하면, 할 말을 대본으로 써주는 서비스', state: 'now', url: 'call/', art: 'call/step3.webp' },
]
// Day 0에 버린 아이템
const OLD = ['못난이 채소 마켓', '티켓 양도', '자취 계약 AI']
