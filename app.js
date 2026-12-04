'use strict';
// 問題・解答・解説はここで編集できます。
const QUESTIONS = [
  {id:'8-1',ja:'最高のAttitudeを持つ',en:'Have a Great Attitude',jaAliases:['最高のアティチュードを持つ','最高のアティチュード','最高のAttitude'],enAliases:[],explanation:'Attitudeとは姿勢・態度・捉え方。物事にはポジティブな側面とネガティブな側面があり、捉え方が変わると判断・行動・結果も変わる。',points:['物事には必ず2つの捉え方がある。','物事の捉え方で人生は変わる。','Yesは成功体験。Noも、原因を考え改善すれば成長体験になる。']},
  {id:'8-2',ja:'時間厳守',en:'Be on Time',jaAliases:[],enAliases:[],explanation:'時間を守ることは信用・信頼につながる。Host（主催者）とGuest（招待客）では動き始める時間が違う。開始時刻から逆算して準備し、自分から学び行動する当事者意識を持つ。',points:['時間厳守は信用・信頼につながる。','HostとGuestの違いは動き始める時間。','当事者意識を持つ。']},
  {id:'8-3',ja:'準備完璧',en:'Be Prepared',jaAliases:['準備を完璧にする'],enAliases:[],explanation:'準備は自信につながり、ネガティブな出来事にもポジティブに対処しやすくなる。目に見える準備と目に見えない準備の両方を整える。',points:['目に見える準備：PC・ヘッドセット・スクリプト・メモなど。','目に見えない準備：Attitude・目標・体調・案件知識・YesとNoの準備。','No Buy, Good Bye：買わない人にも良いさよならを。']},
  {id:'8-4',ja:'8時間集中',en:'Work Full 8 Hours',jaAliases:['8時間集中する','八時間集中','八時間集中する'],enAliases:['Work Full Eight Hours'],explanation:'8時間を対価とした結果（数字・学び・成長）を得るため、集中と目標設定の質を高める。Pace Setで1日をフェーズに区切り、各フェーズの目標に集中する。',points:['結果＝集中＋目標設定。','ペースセット：1日をフェーズごとに区切って目標設定をする方法。','逆算する力（目標をどうしたら達成できるか）と、あきらめない力（×を○に変える力）。']},
  {id:'8-5',ja:'テリトリーをくまなく回る',en:'Walk Your Territory Correctly',jaAliases:['テリトリーをくまなくまわる'],enAliases:['Walk Your Terrirory Correctly'],explanation:'テリトリーとは領域。先入観で売れそう・売れなさそうと決めつけず、任された範囲を適切に回り、喜んでもらえる相手を探す。',points:['先入観を持つとチャンスを失う。','セールスマン：商品・リスト・Yesにこだわる。','経営者：どうやったら売れるかを考え、喜んでもらえるお客様を探し、Noをもらってもトライする精神を持つ。','経営者＝先駆者、パイオニア。']},
  {id:'8-6',ja:'Attitudeを保つ',en:'Protect Your Own Attitude',jaAliases:['アティチュードを保つ'],enAliases:[],explanation:'自分のあり方を変えないこと。ネガティブになること自体は問題ではなく、理性を保ち、ポジティブに切り替える早さが大事。',points:['ネガティブはネガティブしか生まない（周りに対しても、自分に対しても）。','デトックス（息抜き）でネガティブを排出する。','感情を否定せず、自分に合った切り替え方を持つ。']},
  {id:'8-7',ja:'なぜ今ここにいて、どこに向かっているか理解する',en:"Know Why You're Here and Where You're Going",jaAliases:['なぜ今ここにいてどこに向かっているのかを理解する','なぜ今ここにいてどこに向かっているかを理解する','なぜ今ここにいてどこに向かっているのか理解する','なぜ今ここにいてどこへ向かっているのかを理解する','なぜ今ここにいてどこへ向かっているか理解する','なぜ今ここにいてどこへ向かっているかを理解する','なぜ今ここにいてどこへ向かっているのか理解する','なぜ今ここにいてどこに向かってるか理解する','なぜ今ここにいてどこに向かってるかを理解する'],enAliases:["Know Why You Are Here and Where You Are Going","Know Why You're Here and Where You Are Going","Know Why You Are Here and Where You're Going"],explanation:'自分がなぜ今の仕事をしているのか、どんな未来に向かっているのかを理解する。夢は職業名だけではなく、なりたい自分のイメージ。OwnerになることはVisionに近づくための手段と捉える。',points:['人は方向性（Vision）についてくる。','夢＝職業 × ／ なりたいイメージ ○。','5年後のなりたい自分・なりたくない自分を具体化する。','方向性を見失いそうになったら、始めた理由に戻る。']},
  {id:'8-8',ja:'自己管理',en:'Take Control',jaAliases:[],enAliases:[],explanation:'できないことにフォーカスするのではなく、できることにフォーカスする。自分を責めるのではなく、自分で改善できる部分に矢印を向ける。',points:['管理できること：Attitude、ペースセット、報連相、挨拶、コール数など。','管理できないこと：天気、時間そのもの、税金、案件、単価など（現時点で直接変えられないもの）。','関心の輪と影響の輪を区別し、影響の輪を広げる。']}
];
// 表記ゆれを吸収する。意味の異なる英単語は同一視しない。
function normalize(value, language) {
  let s = String(value).normalize('NFKC').toLowerCase();
  // アポストロフィの形や入力時の不可視文字を統一する。
  s = s.replace(/[’‘ʼ`´]/g, "'").replace(/[\u200B-\u200D\uFEFF]/g, '');
  if (language === 'en') {
    // you're / youre / you are を統一。句読点は単語の区切りとして扱う。
    s = s.replace(/'/g, '').replace(/[\p{P}\s]+/gu, ' ').trim();
    s = s.replace(/\byoure\b/g, 'you are');
    return s;
  }
  // 日本語タイトルは句読点・空白・括弧を無視し、主要な表記差も統一。
  return s.replace(/[\p{P}\s]+/gu, '')
    .replace(/アティチュード/g, 'attitude')
    .replace(/八時間/g, '8時間')
    .replace(/くまなくまわる/g, 'くまなく回る')
    .replace(/どこへ向かって/g, 'どこに向かって')
    .replace(/向かってる/g, '向かっている')
    .replace(/向かっているの?かを?理解する/g, '向かっているか理解する');
}
function isCorrect(value,question,language){
  const v=normalize(value,language);
  return v !== '' && [question[language],...question[language+'Aliases']].some(a=>normalize(a,language)===v);
}
function shuffle(items){
  const out=[...items];
  for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}
  return out;
}
const $ = id => document.getElementById(id);
const home=$('home'), quiz=$('quiz'), form=$('answer-form'), ja=$('ja'), en=$('en');
let order=[],index=0,results=[],graded=false,mode='normal';
const STORAGE_KEY='system-quiz.history.v1', MAX_HISTORY=100;
let history=[], storageAvailable=true;
function loadHistory(){
  try{
    const raw=localStorage.getItem(STORAGE_KEY);if(!raw)return;
    const parsed=JSON.parse(raw);if(!Array.isArray(parsed))throw new Error('Invalid history');
    history=parsed.filter(s=>s && ['normal','retry'].includes(s.mode) && typeof s.date==='string' && Number.isFinite(Date.parse(s.date)) && Array.isArray(s.results) && s.results.length>=1 && s.results.length<=QUESTIONS.length && (s.mode!=='normal'||s.results.length===QUESTIONS.length) && new Set(s.results.map(r=>r?.id)).size===s.results.length && s.results.every(r=>r&&QUESTIONS.some(q=>q.id===r.id)&&typeof r.ja==='boolean'&&typeof r.en==='boolean'&&typeof r.jaInput==='string'&&typeof r.enInput==='string')).slice(0,MAX_HISTORY).map(s=>({...s,results:s.results.map(r=>({...r,jaInput:r.jaInput.slice(0,300),enInput:r.enInput.slice(0,300)}))}));
  }catch{storageAvailable=false;}
}
function saveHistory(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(history));storageAvailable=true;}catch{storageAvailable=false;}}
function missedOf(s){return s.results.filter(r=>!r.ja||!r.en).sort((a,b)=>a.id.localeCompare(b.id));}
function counts(s){const r=s.results;return {n:r.length,both:r.filter(x=>x.ja&&x.en).length,j:r.filter(x=>x.ja).length,e:r.filter(x=>x.en).length};}
function modeLabel(m){return m==='retry'?'苦手問題':'通常クイズ';}

function progress(n){$('progress').setAttribute('aria-valuenow',String(n));$('progress-fill').style.width=`${n/order.length*100}%`;}
function start(items=QUESTIONS,kind='normal'){
  if(!items.length)return;order=shuffle(items);mode=kind;index=0;results=[];home.hidden=true;quiz.hidden=false;
  $('progress').setAttribute('aria-valuemax',String(order.length));renderQuestion();
}
function renderQuestion(){
  graded=false;form.reset();
  $('progress-label').textContent=`${mode==='retry'?'RETRY':'QUESTION'} ${String(index+1).padStart(2,'0')} / ${String(order.length).padStart(2,'0')}`;
  $('question-number').textContent=order[index].id;progress(index);
  for(const input of [ja,en]){input.readOnly=false;input.classList.remove('good','bad');const mark=$(input.id+'-mark');mark.hidden=true;mark.textContent='';mark.className='mark';}
  $('answer-diff').hidden=true;$('answer-diff').replaceChildren();$('feedback').hidden=true;$('submit').hidden=false;$('submit').disabled=false;
  window.scrollTo(0,0);$('question-number').focus({preventScroll:true});
}
function showMark(input,ok){input.readOnly=true;input.classList.add(ok?'good':'bad');const mark=$(input.id+'-mark');mark.classList.add(ok?'good':'bad');mark.textContent=ok?'○ 正解':(input.value.trim()?'× 不正解':'× 未解答');mark.hidden=false;}
form.addEventListener('submit',event=>{
  event.preventDefault();if(graded||quiz.hidden||!order[index])return;
  graded=true;const q=order[index];const j=isCorrect(ja.value,q,'ja'),e=isCorrect(en.value,q,'en');
  results.push({id:q.id,ja:j,en:e,jaInput:ja.value,enInput:en.value});showMark(ja,j);showMark(en,e);
  const verdict=$('verdict');verdict.textContent=j&&e?'○ 正解！':j||e?'× 不正解（片方正解）':'× 不正解';verdict.className='verdict '+(j&&e?'good':'bad');
  $('correct-ja').textContent=q.ja;$('correct-en').textContent=q.en;$('explanation').textContent=q.explanation;
  $('points').replaceChildren(...q.points.map(p=>{const li=document.createElement('li');li.textContent=p;return li;}));
  const diff=$('answer-diff');diff.replaceChildren();
  if(!j)diff.append(reviewField('日本語タイトル',ja.value,q.ja,false,'ja'));
  if(!e)diff.append(reviewField('英語タイトル',en.value,q.en,false,'en'));
  diff.hidden=j&&e;
  $('submit').disabled=true;$('submit').hidden=true;progress(index+1);$('feedback').hidden=false;
  $('next').textContent=index===order.length-1?'トップに戻る':'次の問題へ →';
  verdict.focus({preventScroll:true});verdict.scrollIntoView({block:'nearest'});
});
function showHome(){quiz.hidden=true;home.hidden=false;window.scrollTo(0,0);$('home-title').focus({preventScroll:true});}
// 直近セットの間違えた問題を、入力した内容と正解の対比で振り返る。
function element(tag,className,text){
  const node=document.createElement(tag);
  if(className)node.className=className;
  if(text!==undefined)node.textContent=text;
  return node;
}
// 単語・文字単位で標準表記との差を比較（採点には影響しない）。
function diffTokens(value,language){
  const re=language==='en'?/you\s+are\b|[\p{L}\p{N}]+(?:['’‘ʼ`´][\p{L}\p{N}]+)*/giu:/[\s\p{P}]+|[\p{Script=Latin}\p{N}]+|./gu;
  const tokens=[];let end=0;
  for(const m of value.matchAll(re)){
    if(m.index>end)tokens.push({raw:value.slice(end,m.index),key:''});
    tokens.push({raw:m[0],key:normalize(m[0],language)});end=m.index+m[0].length;
  }
  if(end<value.length)tokens.push({raw:value.slice(end),key:''});return tokens;
}
function diffMatches(left,right,language){
  const a=diffTokens(left,language),b=diffTokens(right,language),aa=a.filter(t=>t.key),bb=b.filter(t=>t.key);
  const dp=Array.from({length:aa.length+1},()=>new Uint16Array(bb.length+1));
  for(let i=aa.length-1;i>=0;i--)for(let j=bb.length-1;j>=0;j--)dp[i][j]=aa[i].key===bb[j].key?1+dp[i+1][j+1]:Math.max(dp[i+1][j],dp[i][j+1]);
  let i=0,j=0;while(i<aa.length&&j<bb.length){if(aa[i].key===bb[j].key){aa[i++].same=true;bb[j++].same=true;}else if(dp[i+1][j]>=dp[i][j+1])i++;else j++;}return [a,b];
}
function appendDiff(node,tokens,kind){for(const t of tokens){if(t.key&&!t.same)node.append(element('mark','diff-'+kind,t.raw));else node.append(document.createTextNode(t.raw));}}
function reviewField(label,value,correct,ok,language){
  const field=element('div','review-field'),heading=element('div','review-field-heading');
  heading.append(element('span','',label),element('span','review-mark '+(ok?'good':'bad'),ok?'○ 正解':(value.trim()?'× 不正解':'× 未解答')));
  const pair=element('dl','review-pair'),given=element('dd',ok?'good':'diff-answer'),expected=element('dd','review-correct');
  if(ok){given.textContent=value;expected.textContent=correct;}
  else if(!value.trim()){given.textContent='（未入力）';given.className='bad';expected.textContent=correct;}
  else{const [a,b]=diffMatches(value,correct,language);appendDiff(given,a,'wrong');appendDiff(expected,b,'right');}
  pair.append(element('dt','','あなたの解答'),given,element('dt','','正解'),expected);field.append(heading,pair);return field;
}
function buildReview(missed){
  const section=element('section','review-section');
  const title=element('h2','review-title','間違えた問題の振り返り');
  section.setAttribute('aria-label','間違えた問題の振り返り');
  section.append(element('p','eyebrow','REVIEW / 復習'),title,element('p','small muted',`${missed.length}問を復習しましょう。入力した解答と正解を見比べて、解説を確認できます。`));
  for(const r of missed){
    const q=QUESTIONS.find(item=>item.id===r.id);
    const card=element('article','review-card');
    const header=element('div','review-card-header');
    header.append(element('h3','review-number',r.id),element('span','review-status',r.ja||r.en?'片方正解':'両方不正解'));
    card.append(header,reviewField('日本語タイトル',r.jaInput,q.ja,r.ja,'ja'),reviewField('英語タイトル',r.enInput,q.en,r.en,'en'));
    const explanation=element('div','review-explanation');
    const list=element('ul','');
    for(const point of q.points)list.append(element('li','',point));
    explanation.append(element('h4','','Systemの解説'),element('p','',q.explanation),list);
    card.append(explanation);section.append(card);
  }
  return section;
}
function renderLast(session){
  const last=$('last');last.replaceChildren();last.hidden=!session;if(!session)return;
  const {n,both,j,e}=counts(session),missed=missedOf(session);
  const score=element('p','');score.append(element('strong','',`${both} / ${n}`),document.createTextNode(' 問 両方正解'));
  last.append(element('p','eyebrow','LAST RESULT / 今回の結果'),element('p','small muted',modeLabel(session.mode)),score,element('p','',`日本語 ${j}/${n}　英語 ${e}/${n}`),element('p','small muted',missed.length?`復習する番号：${missed.map(r=>r.id).join('、')}`:'全問正解です！'));
  if(missed.length){const retry=element('button','secondary retry-button',`苦手問題だけ再出題（${missed.length}問） →`);retry.type='button';retry.addEventListener('click',()=>start(QUESTIONS.filter(q=>missed.some(r=>r.id===q.id)),'retry'));last.append(retry,buildReview(missed));}
}
function renderHistory(){
  const list=$('history-list');list.replaceChildren();$('storage-notice').textContent=storageAvailable?'履歴はこのブラウザに最新100セットまで保存されます。':'履歴を読み込み・保存できませんでした。現在の履歴は画面内でのみ利用できます。';$('clear-history').hidden=!history.length;
  if(!history.length){list.append(element('p','small muted','まだ学習履歴はありません。クイズを1セット完了すると記録されます。'));return;}
  const normal=history.filter(s=>s.mode==='normal'),summary=element('div','history-summary');
  for(const [v,l] of [[normal.length+'回','通常クイズ'],[(history.length-normal.length)+'回','苦手問題'],[normal.length?Math.round(normal.reduce((a,s)=>a+counts(s).both,0)/(normal.length*QUESTIONS.length)*100)+'%':'—','通常の正答率']]){const item=element('div','');item.append(element('b','',v),element('span','',l));summary.append(item);}
  list.append(summary);const entries=element('div','history-entries');
  history.forEach(s=>{const {n,both,j,e}=counts(s),missed=missedOf(s),row=element('details','history-entry'),head=element('summary','history-row'),info=element('div','history-info');
    info.append(element('span','',modeLabel(s.mode)),element('small','',new Date(s.date).toLocaleString('ja-JP',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'})));head.append(info,element('b','',`${both} / ${n}`));row.append(head);
    row.addEventListener('toggle',()=>{if(row.open&&!row.querySelector('.history-body')){const body=element('div','history-body');body.append(element('p','small muted',`日本語 ${j}/${n}　英語 ${e}/${n}`));if(missed.length)body.append(buildReview(missed));else body.append(element('p','small good','全問正解です！'));row.append(body);}});entries.append(row);
  });list.append(entries);
}
function finish(){const session={date:new Date().toISOString(),mode,results:results.map(r=>({...r}))};history=[session,...history].slice(0,MAX_HISTORY);saveHistory();renderLast(session);renderHistory();showHome();}
$('start').addEventListener('click',()=>start());
$('clear-history').addEventListener('click',()=>{if(!window.confirm('このブラウザに保存した学習履歴をすべて削除しますか？'))return;history=[];saveHistory();renderLast(null);renderHistory();});
loadHistory();renderLast(history[0]);renderHistory();
$('next').addEventListener('click',()=>{if(!graded)return;if(index+1===order.length){graded=false;finish();}else{index++;renderQuestion();}});
$('quit').addEventListener('click',()=>{if(window.confirm('途中の解答を破棄してトップに戻りますか？')){graded=false;showHome();}});
// 日本語入力の変換確定時に誤って送信しないようにする。
form.addEventListener('keydown',event=>{if(event.key==='Enter'&&(event.isComposing||event.keyCode===229))event.preventDefault();});
