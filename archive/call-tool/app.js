{
const S=Script,$=i=>document.getElementById(i),el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e},J=JSON.stringify;
const N=()=>({t:[],a:null,k:'name',name:undefined,hold:null,pre:'',tone:1,done:0});
let s=N(),run=0; // t 오간 말, a 알아들은 것, k 방금 물어본 칸, pre 아직 못 알아들은 말, tone 말투
const pause=ms=>matchMedia('(prefers-reduced-motion:reduce)').matches?0:ms;
// 단계별로 한 번씩만 센다. 적은 내용은 보내지 않는다
const seen={},hit=(k,title,n=0)=>{if(seen[k]&&!n)return;seen[k]=1;const g=window.goatcounter;if(g?.count)g.count({path:'day1-'+k,title,event:true});else if(n<20)setTimeout(()=>hit(k,title,n+1),500)};
const topic=w=>{const c=w.charCodeAt(w.length-1)-0xAC00;return c>=0&&c%28?'은':'는'};

const NEW={order:'주문하는 전화네요.',decline:'거절하는 전화네요. 미안해도 말은 해야 하니까, 같이 준비해요.',noise:'소음 때문이네요. 많이 힘들었겠어요.',meet:'만날 약속을 잡는 전화네요.',raise:'시급을 올려달라는 전화네요. 충분히 할 수 있는 말이에요.',book:'예약하는 전화네요.',change:'날짜를 바꾸는 전화네요.',cancel:'취소하는 전화네요.',late:'늦는다고 말하는 전화네요.',ask:'물어보는 전화네요.',apply:'알바 지원하는 전화네요. 응원할게요.',quit:'그만둔다고 말하는 전화네요. 어려운 말이니까 같이 준비해요.',absent:'못 간다고 말하는 전화네요.',shift:'근무를 바꾸는 전화네요.',pay:'받을 돈이 있는 전화네요. 당당하게 말해도 돼요.',refund:'돈을 돌려받는 전화네요.',delivery:'택배 때문이네요.',wrong:'배달이 잘못 왔네요.',lost:'두고 온 물건을 찾는 전화네요.',doc:'서류를 부탁하는 전화네요.',repair:'고쳐달라고 말하는 전화네요.',unsub:'해지하는 전화네요.',custom:'무슨 말인지 알겠어요.'};
const ack=(k,v)=>v===null?({name:'이름은 빼고 쓸게요.',why:'이유는 빼고 쓸게요.'}[k]||'괜찮아요, 그건 빼고 쓸게요.'):({name:`반가워요, ${v}님.`,why:'네, 그렇게 말하면 돼요.',orig:`원래 ${v}였군요.`,when:`${v}, 좋아요.`,eta:`${v}이면 미리 말하는 게 좋죠.`,who:'네, 알겠어요.'}[k]||'');
// 다음에 할 말을 정한다
const named=f=>({...f,d:{...f.d,name:f.d.name||s.name||null}});
const step=pre=>{const m=S.missing(s.a),L=S.left(s.a).length;if(m){s.k=m[0];return{it:(L===1&&S.need(s.a).length>1?'거의 다 왔어요. ':pre?pre+' ':'')+m[1],ex:m[3]?'':'예: '+m[2],opts:m[3]}}s.k=null;s.done=1;return{it:s.a.d.name?`${s.a.d.name}님, 대본이 완성됐어요`:'대본이 완성됐어요',card:1,big:1}};
const FIX={decline:'when',meet:'when',order:'when',change:'when',book:'when',shift:'when',cancel:'orig',absent:'when',quit:'day',pay:'due',refund:'day',lost:'when',repair:'since',apply:'time'};
const revise=x=>{const a={...s.a,d:{...s.a.d}},c=[],D=S.dates(S.tidy(x)),no=/빼|없애|말하지|지워/.test(x);let tone=s.tone;
 if(/짧|간단|줄여/.test(x)){tone=0;c.push('짧게')}else if(/정중|공손|예의|부드럽|착하게/.test(x)){tone=2;c.push('더 정중하게')}else if(/보통|기본/.test(x)){tone=1;c.push('보통 말투로')}
 const n=x.match(/이름(?:은|을|이)?\s*(.*)$/);if(n){a.d.name=no?null:S.person(n[1].replace(/(으로|로)?\s*(바꿔|해줘|고쳐|넣어).*$/,''))||null;c.push('이름을')}
 else if(/이유/.test(x)){a.d.why=no?null:S.because(x.replace(/^.*이유(는|를|은)?\s*/,'').replace(/(으로|로)?\s*(바꿔|해줘|고쳐|넣어).*$/,''));c.push('이유를')}
 else{const w=S.whyOf(x);if(w){a.d.why=w;c.push('이유를')}
  if(D.length&&FIX[a.intent]){const k=/원래|예약은|면접은/.test(x)&&'orig'in a.d?'orig':FIX[a.intent];a.d[k]=D[D.length-1].v;c.push('날짜를')}
  const r=S.read(x,a.intent);for(const k of ['eta','people','unit'])if(r[k]&&k in a.d){a.d[k]=r[k];c.push('내용을')}}
 return c.length?{a,tone,c}:null};
const reply=x=>{const i=S.intentOf(x);
 if(s.done){if(/처음부터|새 전화|다른 전화|새로 (할|시작)/.test(x))return{reset:1};
  const f=S.first(x),r=revise(x);if(f&&f.intent!=='custom'&&f.intent!==s.a.intent&&x.length>7&&!(r&&x.length<16)){if(s.a.d.name)f.d.name=f.d.name||s.a.d.name;s.a=f;s.done=0;return step('이번엔 '+NEW[f.intent])}
  if(r){s.a=r.a;s.tone=r.tone;const w=[...new Set(r.c)].join(', ');return{it:/(를|을)$/.test(w)?w+' 고쳤어요.':w+' 바꿨어요.',card:1}}
  return{it:'그건 잘 못 알아들었어요. 날짜, 이유, 이름, 말투를 고칠 수 있어요.',card:1}}
 if(s.k==='name'&&!s.a){if(i&&x.length>5&&s.name===undefined&&!s.hold){s.hold=S.first(x);if(s.hold.d.name){s.name=s.hold.d.name;s.a=s.hold;return step(NEW[s.a.intent])}return{it:NEW[s.hold.intent]+' 이름부터 알려줄래요?',ex:'예: 김00, 이름은 빼줘'}}
  const no=S.NO.test(x)||/빼|안 넣|안 말/.test(x);s.name=no?null:S.person(x)||null;s.k=null;const hi=s.name?`반가워요, ${s.name}님.`:'이름은 빼고 쓸게요.';
  if(s.hold){s.a=named(s.hold);s.hold=null;return step(hi)}
  return{it:hi+' 무슨 일로 전화해요?',ex:'예: 내일 3시 한빛치과 예약을 금요일로 바꾸고 싶어'}}
 if(s.k){if(s.k!=='first'&&/^(아니|그게 아니|잘못)/.test(x)&&i){const f=S.first(x);f.d={...(s.a.d.who?{who:s.a.d.who}:{}),...f.d};f.type=f.type||s.a.type;s.a=named(f);return step(NEW[f.intent])}
  const k=s.k;s.a=S.fill(s.a,k,x);return step(ack(k,s.a.d[k]))}
 const all=(s.pre+' '+x).trim(),f=S.first(all);
 if(f&&(f.intent!=='custom'||!s.pre||all.length>9)){s.a=named(f);s.pre='';return step(NEW[f.intent])}
 if(s.pre){s.a=named({intent:'custom',type:S.typeOf(all),d:{what:all}});s.pre='';return step(NEW.custom)}
 s.pre=S.whoOf(x)||S.typeOf(x)?x:'';const w=S.whoOf(x);return{it:w?`${w}에 무슨 일로 전화해요?`:'누구한테 무슨 일로 거는 전화인지 편하게 말해주세요.',ex:w?'예: 예약을 금요일로 바꾸고 싶어':'예: 사장님한테 이번 달까지만 한다고 말하려고'}};

const text=(e,t)=>(e.textContent=t,e);
const card=()=>{const b=S.build(s.a),A=el('article','','sc'),o=el('div','','op'),t=el('div','','tone'),q=el('div'),i=el('div','','si'),g=el('div','','go');
 o.append(el('h2',[b.who,b.title].filter(Boolean).join(', ')),t,q);const say=()=>{q.replaceChildren(...b.opens[s.tone].map(x=>el('p',x)));[...t.children].forEach((c,n)=>c.setAttribute('aria-pressed',n===s.tone))};
 ['짧게','보통','정중하게'].forEach((n,k)=>{const c=el('button',n);c.onclick=()=>{s.tone=k;save();say()};t.append(c)});say();
 i.append(el('h3','상대가 이렇게 나오면'));const all=[...b.sits.slice(0,-1),['전화를 끊을 때',b.ends],b.sits[b.sits.length-1]];all.forEach(([h,L,tip],n)=>{const x=el('section'),k=el('button',h),z=el('div','','an');k.type='button';if(tip)z.append(el('small',tip));z.append(...L.map(l=>el('p',l)));const set=v=>{k.setAttribute('aria-expanded',v);z.hidden=!v};set(n===0);k.onclick=()=>{const v=z.hidden;for(const q of i.querySelectorAll('section'))q.set(false);set(v);if(v){const r=x.getBoundingClientRect(),g=$('log').getBoundingClientRect();if(r.top<g.top+8)$('log').scrollBy({top:r.top-g.top-12});else if(r.bottom>g.bottom-10)$('log').scrollBy({top:Math.min(r.bottom-g.bottom+18,r.top-g.top-8),behavior:'smooth'})}};x.set=set;x.append(k,z);i.append(x)});
 const c1=el('button','통화할 때 크게 보기'),c2=el('button','복사');c1.onclick=()=>{hit('3-use','Day 1 대본 사용');save();history.pushState({s,call:1},'');call()};
 c2.onclick=async()=>{hit('3-use','Day 1 대본 사용');const v=[...b.opens[s.tone],'',...[...b.sits,['전화를 끊을 때',b.ends]].flatMap(([h,L])=>[`[${h}]`,...L,''])].join('\n');let ok=true;try{await navigator.clipboard.writeText(v)}catch{const a=el('textarea',v);document.body.append(a);a.select();ok=document.execCommand('copy');a.remove()}c2.textContent=ok?'복사했어요':'안 돼요';setTimeout(()=>c2.textContent='복사',1500)};
 g.append(c1,c2);A.append(o,i,g);return A};
const node=(m,last)=>{if(m.me)return[el('p',m.me,'me')];const p=el('p',m.it,'it'+(m.big?' big':''));if(m.ex&&last)p.append(el('small',m.ex));if(m.opts&&last){const o=el('div','','opts');for(const x of m.opts){const b=el('button',x);b.type='button';b.onclick=()=>send(x);o.append(b)}return[p,o]}return m.card&&last?[p,card(),Object.assign(el('p','고치고 싶은 게 있으면 말해주세요.','it'),{id:'tail'})]:[p]};
const lastIt=()=>s.t.length-1;
const draw=()=>{document.body.classList.toggle('on',!!s.t.length);const T=$('talk');T.replaceChildren(...s.t.flatMap((m,n)=>node(m,n===lastIt())));if($('tail'))$('tail').append(el('small','예: 토요일로 바꿔줘, 더 정중하게, 이유는 빼줘'));hint();aim();const a=s.a;$('prog').style.setProperty('--p',(s.done?100:a?30+65*(1-S.left(a).length/(S.need(a).length+1)):s.name!==undefined?20:s.hold?12:6)/100)};
const aim=()=>{const L=$('log'),T=$('talk'),c=T.querySelector('.sc'),q=[...T.querySelectorAll('.it')].filter(e=>e.id!=='tail').pop();L.scrollTop=c&&q?q.offsetTop-8:L.scrollHeight};
const hint=()=>{$('in').placeholder=s.done?'고칠 점 말하기':s.t.length?'편하게 답하기':'이름이 뭐예요?'};
const save=()=>history.replaceState({s},'');
const send=x=>{x=x.trim();if(!x)return;const r=++run;hit('1-start','Day 1 시작');save();s={...s,t:[...s.t,{me:x}]};$('in').value='';size();draw();$('talk').lastChild.classList.add('in');const d=el('div','','dots');const near=s.a&&S.left(s.a).length<2&&!s.done;d.append(el('i'),el('i'),el('i'));if(near)d.append(el('span','대본 쓰는 중'));$('talk').append(d);$('log').scrollTop=1e6;
 setTimeout(()=>{if(r!==run)return;const m=reply(x);if(m.reset){s=N();history.pushState({s},'');return draw()}if(m.card)hit('2-done','Day 1 대본 완성');s={...s,t:[...s.t,m]};history.pushState({s},'');draw();for(const e of [...$('talk').children].slice(m.card?-3:-1))e.classList.add('in')},pause(near?1500:650))};
const size=()=>{const i=$('in');i.style.height='auto';i.style.height=Math.min(i.scrollHeight,132)+'px'};
$('in').oninput=size;$('in').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send($('in').value)}};
$('form').onsubmit=e=>{e.preventDefault();send($('in').value)};
$('again').onclick=()=>{run++;save();s=N();history.pushState({s},'');draw();$('in').focus()};
addEventListener('resize',()=>{if(s.t.length&&!s.done)$('log').scrollTop=1e6;if(!$('call').hidden)fit()});

let lock=null;const awake=on=>{if(!on){lock?.release();lock=null;return}try{navigator.wakeLock?.request('screen').then(l=>{$('call').hidden?l.release():lock=l},()=>{})}catch{}};
const fit=()=>{const y=$('say');y.style.setProperty('--f','');for(let z=1;y.scrollHeight>y.clientHeight+1&&z>.62;)y.style.setProperty('--f',z-=.04);y.scrollTop=0};
const call=()=>{const b=S.build(s.a),K=$('keys');$('who').textContent=[b.who,b.title].filter(Boolean).join(', ');K.replaceChildren();
 const add=(n,h,L,c)=>{const k=el('button',n,c);k.onclick=()=>{for(const z of K.children)z.setAttribute('aria-pressed',z===k);const d=el('div','','in'+(h?' alt':''));d.append(el('small',h||'이렇게 시작해요'),...L.map(x=>el('p',x)));$('say').replaceChildren(d);fit()};K.append(k);return k};
 const f=add('첫마디','',b.opens[s.tone]);const L=[...b.sits];const st=L.pop();for(const [h,x] of L)add(h.replace(/ 때$/,' 때'),h,x);add('끊을 때','전화를 끊을 때',b.ends);add('말이 막혔을 때',st[0],st[1],'sos');
 $('call').hidden=false;$('app').inert=true;f.click();awake(true);$('close').focus({preventScroll:true})};
const hide=()=>{$('call').hidden=true;$('app').inert=false;awake(false)};
$('close').onclick=()=>history.back();addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('call').hidden)history.back()});
addEventListener('popstate',e=>{run++;const was=!$('call').hidden;hide();const p=$('log').scrollTop;s=e.state?.s||N();draw();if(was)$('log').scrollTop=p;if(e.state?.call)call()});

s=history.state?.s||N();save();draw();if(matchMedia('(pointer:fine)').matches)$('in').focus();
}
