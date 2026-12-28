{
// 미리 보여줄 대본. 한 줄씩 직접 다듬은 것만 넣는다
const D=[
{n:'알바 그만둔다고 말해야 돼',o:['사장님, 안녕하세요. 저 김00이에요.','드릴 말씀이 있는데, 지금 잠깐 통화 괜찮으세요?','제가 이번 달 말까지만 일하고 그만둬야 할 것 같아요.','그때까지는 지금처럼 나올게요.'],s:[
 ['조금만 더 해달라고 할 때','날짜는 바꾸지 말고, 그때까지 잘하겠다고만 하세요',['죄송해요. 그 뒤로는 일정이 정해져 있어서 어려워요.','대신 이번 달 말까지는 빠지지 않고 나올게요.']],
 ['사람을 구해놓고 가라고 할 때','후임을 구하는 건 사장님 일이에요. 돕겠다고만 하면 돼요',['주변에 물어는 볼게요. 그래도 못 구하면 그날까지만 할게요.','새로 오시는 분께 일은 제가 알려드리고 갈게요.']],
 ['서운해하거나 화를 낼 때','맞서지 말고, 같은 말을 한 번 더 차분히 하세요',['갑자기 말씀드려서 죄송해요. 저도 오래 고민했어요.','그동안 잘해주신 건 정말 감사하게 생각해요.']],
 ['갑자기 말이 막혔을 때','3초쯤 조용해도 이상하지 않아요. 숨 한 번 쉬고 말하세요',['잠시만요, 확인하고 말씀드릴게요.','제가 정리해서 바로 다시 전화드려도 될까요?']]]},
{n:'치과 예약을 금요일로 바꾸고 싶어',o:['안녕하세요. 예약 날짜를 바꾸려고 전화드렸어요.','내일 3시에 예약한 김00인데요.','시험이 있어서요. 금요일로 옮길 수 있을까요?'],s:[
 ['그때는 안 된다고 할 때','고르는 쪽이 되면 대화가 훨씬 쉬워져요',['그럼 그 주에 비는 시간이 언제예요?','되는 날을 두세 개 말씀해 주시면 고를게요.']],
 ['돈을 내야 한다고 할 때','금액부터 듣고 정하세요. 바로 답하지 않아도 돼요',['얼마인지 먼저 알 수 있을까요?','그럼 바꾸지 않고 그대로 갈게요.']],
 ['이름이나 번호를 물어볼 때','번호는 네 자리씩 끊어서 천천히 불러주세요',['김00입니다. 번호도 불러드릴까요?']],
 ['바꿔줬다고 할 때','날짜를 소리 내서 한 번 확인하세요',['감사합니다. 금요일 맞죠?','문자로도 받을 수 있을까요?']]]},
{n:'신발이 안 맞아서 환불받고 싶어',o:['안녕하세요. 환불 때문에 전화드렸어요.','지난주에 신발을 샀는데요.','사이즈가 안 맞아서요. 환불받을 수 있을까요?'],s:[
 ['안 된다고 할 때','"안 된다"는 말은 이유까지 듣고 끊으세요',['왜 안 되는지 알 수 있을까요?','그럼 교환이나 적립금으로는 될까요?']],
 ['주문 내역을 물어볼 때','전화하기 전에 주문 화면을 켜두세요',['주문번호 불러드릴게요. 잠시만요.']],
 ['배송비를 내라고 할 때','얼마를 돌려받는지까지 물어보세요',['얼마인지 먼저 알 수 있을까요?','그럼 돌려받는 돈은 총 얼마예요?']],
 ['확인하고 연락 준다고 할 때','언제까지인지 꼭 물어보고 끊으세요',['네, 오늘 안에 연락받을 수 있을까요?','감사합니다. 전화를 못 받으면 문자 남겨주세요.']]]}];
const $=i=>document.getElementById(i),el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
// 눌렀다는 것만 한 번씩 센다
const seen={},hit=(k,title,n=0)=>{if(seen[k]&&!n)return;seen[k]=1;const g=window.goatcounter;if(g?.count)g.count({path:'day1-'+k,title,event:true});else if(n<20)setTimeout(()=>hit(k,title,n+1),500)};
const show=k=>{const d=D[k],c=$('card'),o=el('div',null,'op'),s=el('div',null,'si');[...$('tabs').children].forEach((b,n)=>b.setAttribute('aria-selected',n===k));
 o.append(...d.o.map(x=>el('p',x)));s.append(el('h3','상대가 이렇게 나오면'));
 d.s.forEach(([h,tip,L],n)=>{const r=el('div',null,'r'),b=el('button',h),a=el('div',null,'an');b.type='button';a.append(el('small',tip),...L.map(x=>el('p',x)));r.set=v=>{b.setAttribute('aria-expanded',v);a.hidden=!v};r.set(!n);
  b.onclick=()=>{const v=a.hidden;for(const q of s.querySelectorAll('.r'))q.set(false);r.set(v);const t=b.getBoundingClientRect().top;if(t<10)scrollBy({top:t-20});hit('2-script','Day 1 대본 눌러봄')};r.append(b,a);s.append(r)});
 c.setAttribute('aria-label',d.n);c.replaceChildren(o,s)};
D.forEach((d,k)=>{const b=el('button',d.n);b.type='button';b.setAttribute('role','tab');b.onclick=()=>{show(k);hit('2-script','Day 1 대본 눌러봄')};$('tabs').append(b)});show(0);

for(let i=0;i<10;i++)$('ten').append(el('i',null,[1,3,5,8].includes(i)?'r':''));
const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){$('ten').classList.add('go');io.disconnect()}},{threshold:.6});io.observe($('ten'));
const io2=new IntersectionObserver(e=>{if(e[0].isIntersecting){hit('1-read','Day 1 대본까지 내려옴');io2.disconnect()}},{rootMargin:'0px 0px -40% 0px'});io2.observe($('card'));

const done=()=>{$('yes').hidden=true;$('ig').hidden=false;$('msg').textContent='고마워요! 나오면 인스타에서 제일 먼저 알려줄게요.'};
$('yes').onclick=()=>{hit('3-want','Day 1 나오면 쓸래요');try{localStorage.setItem('day1','1')}catch{}done();$('ig').focus({preventScroll:true})};
$('ig').onclick=()=>hit('4-follow','Day 1 인스타로 이동');
try{if(localStorage.getItem('day1'))done()}catch{}
}
