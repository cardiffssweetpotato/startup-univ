# 창업하는 대학생

하루에 하나씩 올린 아이템을 모아두는 사이트.

- 새 아이템: `public/items.js` 맨 위에 추가하고, 시험판은 `public/p/`에 넣는다.
- 집계: `functions/api/hit.js`. D1 데이터베이스를 `DB`라는 이름으로 연결해야 한다. 결과는 `/api/hit`에서 본다.
- 배포: Cloudflare Pages, 빌드 명령 없음, 출력 폴더 `public`.
