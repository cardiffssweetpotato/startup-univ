{
const S=Script,$=i=>document.getElementById(i),el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
const get=(k,d)=>{try{return JSON.parse(localStorage[k])??d}catch{return d}},put=(k,v)=>{try{localStorage[k]=JSON.stringify(v)}catch{}};
const CUSTOM='없어요, 적은 그대로 쓸래요',OTHER='다른 용건이에요',SKIP='이름은 뺄래요',KEEP='고칠 거 없어요, 대본 보기';
// st 지금까지의 답 {k,v,x 보이는 글,auto}, ed 직접 고친 문장, fix 고치는 중인 질문, old 전에 적은 답
let view='talk',st=[],ed={},fix=null,old={},doc=null,saved=get('call2',[]);

const at=k=>st.find(s=>s.k===k),val=k=>at(k)?.v,type=()=>{const p=val('place'),k=Object.keys(S.PLACES).find(k=>S.PLACES[k][0]===p);return k||S.guessPlace(p)},
slots=()=>S.INTENTS[val('intent')].slots(type()),asksName=()=>!S.nameless(val('intent'),type());
const LOOK={hospital:'#a9d8ff',hair:'#ffb9cf',food:'#ffdb70',work:'#b4e88f',apply:'#cdbbff',company:'#ffbe94',school:'#ffdb70',shop:'#ffbe94',home:'#cdbbff',cs:'#a9d8ff',etc:'#b4e88f'};
const Q={place:()=>({k:'place',q:'어디에 전화해요?',sub:'가게나 병원 이름을 적어도 돼요',ph:'한빛치과',chips:Object.values(S.PLACES).filter(p=>p[0]!=='다른 곳').map(p=>p[0])}),
 intent:()=>{const t=type(),f=val('free'),g=f&&S.guessIntent(f,t);return f?{k:'intent',q:'이 중에 맞는 게 있어요?',ph:'다르게 적기',chips:[...g.map(i=>S.label(i,t)),CUSTOM]}:{k:'intent',q:'무슨 일로 전화해요?',sub:'없으면 편하게 적어주세요',ph:'예약 시간 바꾸고 싶어요',chips:[...S.PLACES[t][1].map(i=>S.label(i,t)),OTHER]}},
 name:()=>({k:'name',q:'이름이 뭐예요?',ph:'김00',chips:[...new Set([get('call1name',''),SKIP].filter(Boolean))]})};
const find=k=>Q[k]?Q[k]():slots().find(s=>s.k===k);
const next=()=>fix==='?'?{k:'?',q:'어떤 답을 고칠까요?',sub:'위에서 고칠 답을 눌러주세요',chips:[KEEP]}:fix?find(fix):!val('place')?Q.place():!val('intent')?Q.intent():asksName()&&!val('name')?Q.name():slots().find(s=>!val(s.k))||null;
const left=()=>val('intent')?slots().filter(s=>!val(s.k)).length+(asksName()&&!val('name')?1:0):0;

// 화면을 바꿀 때마다 기록해서 뒤로 가기와 새로고침에도 답이 남는다
const snap=()=>({view,st,ed,fix,old}),keep=()=>history.replaceState(snap(),''),go=(v,f)=>{view=v;history.pushState(snap(),'');render(f)};
const set=(k,v,x,o)=>{const i=st.findIndex(s=>s.k===k),n={k,v,x,...o};st=i<0?[...st,n]:st.map((s,j)=>j===i?n:s)};
const clearIntent=all=>{for(const s of st)if(!['place','intent','free','name'].includes(s.k)&&!s.auto)old[s.k]=s.v;st=st.filter(s=>['place','name'].includes(s.k)||(!all&&s.k==='free'))};
const pick=(id,x,raw)=>{clearIntent();set('intent',id,x);if(!raw)return;
 if(id==='custom'||(id==='ask'&&S.question(raw).join()!=='하나 여쭤볼 게 있어서 전화드렸어요.'))set('what',raw,null,{auto:1});
 else if(['repair','wrong','delivery'].includes(id)&&S.trouble(raw))set('prob',raw,null,{auto:1})};
const answer=raw=>{const v=raw.trim(),q=next();if(!v||!q)return;keep();
 if(q.k==='?'){fix=null;return go('paper')}
 old={...old};
 if(q.k==='place'){const i=val('intent');set('place',v,v);if(i&&i!=='custom'&&!S.PLACES[type()][1].includes(i))clearIntent(1)}
 else if(q.k==='intent'){const t=type(),f=val('free'),id=Object.keys(S.INTENTS).find(i=>S.label(i,t)===v);
  if(v===OTHER)pick('custom',v);else if(v===CUSTOM)pick('custom',v,f);else if(id&&id!=='custom')pick(id,v,f);
  else{clearIntent(1);if(S.guessIntent(v,t).length){set('free',v,v);fix=null;return go('talk',1)}pick('custom',v,v)}}
 else{if(q.k==='name'&&v!==SKIP)put('call1name',S.person(v));set(q.k,v,v);old[q.k]=v}
 fix=null;go(next()?'talk':'paper',1)};
const edit=k=>{keep();if(k==='free'||(k==='intent'&&!val('free'))){clearIntent(1);fix=null}else fix=k;go('talk',1)};

const TITLE=k=>k==='free'?'무슨 일로 전화해요?':k==='intent'?Q.intent().q:find(k)?.q;
const ask=moved=>{const q=next(),L=$('lines');L.replaceChildren();$('log').classList.toggle('on',!!st.length);
 for(const s of st){if(s.auto||s.k===q.k||!TITLE(s.k))continue;const b=el('button',s.x,'a');b.setAttribute('aria-label',`${s.x}, 눌러서 고치기`);b.onclick=()=>edit(s.k);L.append(el('p',TITLE(s.k),'q old'),b)}
 const h=el('p',q.q,'q'+(moved?' in':'')),n=left(),sub=q.sub||(st.length&&n&&!fix?(n===1?'마지막 질문이에요':`질문 ${n}개 남았어요`):'');h.id='now';h.tabIndex=-1;if(sub)h.append(el('small',sub));L.append(h);
 $('form').hidden=q.k==='?';$('in').value='';$('in').placeholder=q.ph==='다르게 적기'?q.ph:'예: '+q.ph;
 const C=[...new Set([...(old[q.k]&&!Q[q.k]?[old[q.k]]:[]),...q.chips])];
 const big=q.k==='place'||(q.k==='intent'&&!val('free'));$('chips').className=big?'tiles':'';
 $('chips').replaceChildren(...C.map(c=>{const b=el('button',c,[OTHER,CUSTOM,SKIP].includes(c)?'lite':'');b.type='button';if(q.k==='place'){const i=Object.keys(S.PLACES).find(i=>S.PLACES[i][0]===c),v=document.createElementNS('http://www.w3.org/2000/svg','svg'),u=document.createElementNS(v.namespaceURI,'use');u.setAttribute('href','#i-'+i);v.setAttribute('aria-hidden','true');v.append(u);b.style.background=LOOK[i];b.className='pic';b.append(v)}b.onclick=()=>answer(c);return b}));
 if(!st.length)for(const d of [...saved].reverse()){const b=el('button','지난번: '+d.t,'lite');b.type='button';b.onclick=()=>{keep();st=d.st;ed=d.ed;fix=null;go('paper')};$('chips').prepend(b)}
 show('talk');if(moved){place();matchMedia('(pointer:fine)').matches&&!$('form').hidden?$('in').focus():h.focus({preventScroll:true})}else $('log').scrollTop=st.length?$('log').scrollHeight:0};
const place=()=>{const L=$('log'),h=$('now');if(h)L.scrollTop=Math.min(L.scrollHeight,h.offsetTop-(L.clientHeight<330?6:14))};
$('form').onsubmit=e=>{e.preventDefault();answer($('in').value)};
addEventListener('resize',()=>{if(view==='talk'&&(st.length||document.activeElement===$('in')))place();if(view==='call')fit()});

const show=v=>{for(const s of ['talk','paper','call','play'])$(s).hidden=s!==v;if(v==='call'||v==='play')$('paper').hidden=false;$('paper').inert=v==='call'||v==='play'};
const T=t=>ed[t]??t,text=(e,t)=>{T(t).split(S.BL).forEach((p,i)=>{if(i)e.append(el('span','내 이름','blank'));e.append(p)});return e};
const store=()=>{const t=`${doc.who}, ${doc.title}`;saved=[{t,st,ed},...saved.filter(d=>d.t!==t)].slice(0,3);put('call2',saved)};
const make=()=>{const d={};for(const s of st)if(!['place','intent','free'].includes(s.k))d[s.k]=s.v;if(d.name===SKIP)d.name='';doc=S.build({type:type(),place:val('place'),intent:val('intent'),d})};
const line=(tag,c,t)=>{const e=text(el(tag,'',c),t);e.dataset.t=t;return e};
const draw=()=>{const o=$('sheet'),f=el('div','','first'),top=el('div','','top'),n=el('button','새 전화'),e=el('button','답 고치기');o.replaceChildren();
 n.onclick=()=>{keep();st=[];ed={};old={};fix=null;go('talk')};e.onclick=()=>{keep();fix='?';go('talk',1)};top.append(e,n);f.append(top,el('h1',`${doc.who}, ${doc.title}. 이렇게 시작해요`));
 for(const t of doc.open)f.append(line('p','',t));o.append(f,el('h2','상대가 이렇게 말하면'));
 for(const [a,b] of doc.qa){const d=el('div','','pair');d.append(el('p',a,'o'),line('p','m',b));o.append(d)}
 const z=el('div','','pair');z.append(line('p','m',doc.end));o.append(el('h2','끊을 때는'),z);
 const A=el('div','','acts'),w=el('button','문장 고치기'),cp=el('button','복사하기'),hm=el('a','다른 아이템 보기');hm.href='../';let on=false;
 w.onclick=()=>{on=!on;if(!on)return draw();for(const x of o.querySelectorAll('[data-t]')){x.contentEditable='true';x.setAttribute('role','textbox');x.setAttribute('aria-label','고칠 문장');x.oninput=()=>{const v=x.innerText.replace(/\s+/g,' ').trim().replaceAll('내 이름',S.BL);ed={...ed};if(v&&v!==x.dataset.t)ed[x.dataset.t]=v;else delete ed[x.dataset.t];keep();store()}}w.textContent='다 고쳤어요';o.scrollTop=0;o.querySelector('[data-t]').focus()};
 cp.onclick=async()=>{const t=[...doc.open.map(T),'',...doc.qa.flatMap(([a,b])=>[`상대: ${a}`,`나: ${T(b)}`,'']),T(doc.end)].join('\n');let ok=true;try{await navigator.clipboard.writeText(t)}catch{const a=el('textarea',t);document.body.append(a);a.select();ok=document.execCommand('copy');a.remove()}cp.textContent=ok?'복사했어요':'복사가 안 돼요';setTimeout(()=>cp.textContent='복사하기',1600)};
 A.append(w,cp,hm);o.append(A,el('p','적은 내용은 이 폰에만 저장되고 어디에도 보내지 않아요. 상대가 하는 말은 곳마다 조금씩 달라요.','note'))};

// 통화 화면
let lock=null,w=0;const WAIT=['잠시만요, 확인하고 바로 말씀드릴게요.','죄송한데 한 번만 다시 말씀해 주시겠어요?','제가 알아보고 다시 전화드려도 될까요?'];
const awake=on=>{if(!on){lock?.release();lock=null;return}try{navigator.wakeLock?.request('screen').then(l=>{view==='call'||view==='play'?lock=l:l.release()},()=>{})}catch{}};
const fit=()=>{const y=$('cSay');y.style.setProperty('--f','');for(let z=1;y.scrollHeight>y.clientHeight+1&&z>.6;)y.style.setProperty('--f',z-=.05);y.scrollTop=0};
const call=()=>{w=0;$('cWho').textContent=doc.who;const K=$('cKeys');K.replaceChildren();
 const add=(n,h,f,c)=>{const b=el('button',n,c);b.onclick=()=>{for(const y of [...K.children,$('sos')]){y.classList.toggle('on',y===b);y.setAttribute('aria-pressed',y===b)}const d=el('div','','in');d.append(el('small',h),...f().map(t=>text(el('p'),t)));$('cSay').replaceChildren(d);fit()};return b};
 const f=add('처음 할 말','내가 먼저 말해요',()=>doc.open);K.append(f,...doc.qa.map(([a,b])=>add(a,'이렇게 대답해요',()=>[b])),add('끊을 때','이렇게 끊어요',()=>[doc.end]));
 const s=$('sos');s.onclick=add('','이렇게 말하고 시간을 벌어요',()=>[WAIT[w++%3]]).onclick;const go1=s.onclick;s.onclick=()=>{go1();s.classList.add('on');s.setAttribute('aria-pressed',true)};
 show('call');K.scrollLeft=0;f.click();awake(true);$('cEnd').focus({preventScroll:true})};
$('goCall').onclick=()=>{keep();go('call')};$('goPlay').onclick=()=>{keep();go('play')};$('cEnd').onclick=$('pEnd').onclick=()=>history.back();

// 연습
const synth='speechSynthesis'in window?speechSynthesis:null;let on=true,step=0,turns=[];
const ko=()=>synth?.getVoices().find(v=>/^ko/i.test(v.lang)),speak=t=>{const v=ko();if(!v||!on)return;synth.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.voice=v;synth.speak(u)};
const label=()=>{const h=!ko()||step>=turns.length;$('pVoice').hidden=h;$('pVoice').parentNode.classList.toggle('two',!h);$('pVoice').textContent=on?'소리 끄기':'소리 켜기';$('pVoice').setAttribute('aria-pressed',on)};
synth?.addEventListener?.('voiceschanged',()=>{if(view==='play')label()});
const turn=()=>{const L=$('pLog');for(const x of L.children){x.classList.add('past');x.classList.remove('now','in')}
 const add=(t,c)=>{const e=el('div','',c+' in');for(const x of [].concat(t))e.append(text(el('p'),x));L.append(e);return e};let e;
 if(step>=turns.length){synth?.cancel();e=add('끝까지 해냈어요. 이제 진짜로 걸어봐요','stage');$('pNext').textContent='한 번 더 하기'}
 else{const [a,b]=turns[step];add(a,'o');speak(a);e=add(b,'m now');$('pNext').textContent='말했어요'}
 label();L.scrollTop=Math.min(L.scrollHeight,e.offsetHeight>L.clientHeight-20?e.offsetTop-L.offsetTop-8:L.scrollHeight)};
const start=()=>{step=0;$('pLog').replaceChildren(el('p','큰 글씨를 소리 내서 읽어보세요','stage'));turns=[['여보세요?',doc.open],...doc.qa,['네, 알겠습니다',doc.end]];turn()};
$('pNext').onclick=()=>{if(step>=turns.length)return start();step++;turn()};$('pVoice').onclick=()=>{on=!on;if(!on)synth.cancel();label()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&(view==='call'||view==='play'))history.back()});

let was='';const render=f=>{document.body.style.setProperty('--c',val('place')?LOOK[type()]:'#b4e88f');const prev=was;was=view;synth?.cancel();if(view!=='call'&&view!=='play')awake(false);if(view==='talk')return ask(f);
 make();store();draw();if(view==='call')return call();if(view==='play'){$('pWho').textContent=doc.who+' 연습';show('play');awake(true);start();$('pNext').focus({preventScroll:true});return}
 show('paper');$('sheet').scrollTop=0;prev==='call'?$('goCall').focus({preventScroll:true}):prev==='play'?$('goPlay').focus({preventScroll:true}):$('sheet').focus({preventScroll:true})};
const load=h=>{({view,st,ed,fix,old}=h?.st?h:{view:'talk',st:[],ed:{},fix:null,old:{}})};
addEventListener('popstate',e=>{load(e.state);render()});load(history.state);keep();render();
}
