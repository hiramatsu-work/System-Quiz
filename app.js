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
    history=parsed.filter(validSession).slice(0,MAX_HISTORY).map(s=>({...s,results:s.results.map(r=>isTitleMode(s.mode)?({...r,jaInput:r.jaInput.slice(0,300),enInput:r.enInput.slice(0,300)}):({...r,input:r.input.slice(0,1500)}))}));
  }catch{storageAvailable=false;}
}
function saveHistory(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(history));storageAvailable=true;}catch{storageAvailable=false;}}
function missedOf(s){return s.results.filter(r=>isTitleMode(s.mode)?!r.ja||!r.en:!r.ok).sort((a,b)=>a.id.localeCompare(b.id));}
function counts(s){const r=s.results;if(!isTitleMode(s.mode))return {n:r.length,both:r.filter(x=>x.ok).length};return {n:r.length,both:r.filter(x=>x.ja&&x.en).length,j:r.filter(x=>x.ja).length,e:r.filter(x=>x.en).length};}
function modeLabel(m){return ({normal:'タイトル暗記',retry:'タイトル暗記・苦手問題',reverse:'逆引き暗記',understanding:'内容理解（自己採点）','reverse-retry':'逆引き・苦手問題','understanding-retry':'内容理解・苦手問題（自己採点）',output:'アウトプット練習（自己採点）','output-retry':'アウトプット・苦手項目（自己採点）'})[m];}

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
function showHome(){quiz.hidden=true;$('extra-quiz').hidden=true;$('library').hidden=true;$('output').hidden=true;home.hidden=false;window.scrollTo(0,0);$('home-title').focus({preventScroll:true});}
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
  if(session&&isOutputMode(session.mode)){renderOutputLast(session);return;}
  if(session&&!isTitleMode(session.mode)){renderExtraLast(session);return;}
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
  for(const [v,l] of [[normal.length+'回','タイトル暗記'],[history.filter(s=>s.mode==='retry').length+'回','タイトル苦手'],[normal.length?Math.round(normal.reduce((a,s)=>a+counts(s).both,0)/(normal.length*QUESTIONS.length)*100)+'%':'—','タイトル正答率']]){const item=element('div','');item.append(element('b','',v),element('span','',l));summary.append(item);}
  list.append(summary);const entries=element('div','history-entries');
  history.forEach(s=>{const {n,both,j,e}=counts(s),missed=missedOf(s),row=element('details','history-entry'),head=element('summary','history-row'),info=element('div','history-info');
    info.append(element('span','',modeLabel(s.mode)),element('small','',new Date(s.date).toLocaleString('ja-JP',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'})));head.append(info,element('b','',`${both} / ${n}`));row.append(head);
    row.addEventListener('toggle',()=>{if(row.open&&!row.querySelector('.history-body')){const body=element('div','history-body');body.append(element('p','small muted',isTitleMode(s.mode)?`日本語 ${j}/${n}　英語 ${e}/${n}`:isOutputMode(s.mode)?`${both}/${n}項目 すべてできた（自己採点）`:`${both}/${n}問 正解${s.mode.startsWith('understanding')?'（自己採点）':''}`));if(isOutputMode(s.mode))body.append(outputReview(s));else if(missed.length)body.append(isTitleMode(s.mode)?buildReview(missed):buildExtraReview(s));else body.append(element('p','small good','全問正解です！'));row.append(body);}});entries.append(row);
  });list.append(entries);
}
function finish(){recordSession({date:new Date().toISOString(),mode,results:results.map(r=>({...r}))});}
function recordSession(session){history=[session,...history].slice(0,MAX_HISTORY);saveHistory();renderLast(session);renderHistory();showHome();}
$('start').addEventListener('click',()=>start());
$('clear-history').addEventListener('click',()=>{if(!window.confirm('このブラウザに保存した学習履歴をすべて削除しますか？'))return;history=[];saveHistory();renderLast(null);renderHistory();});
// Initialization is at the end of this file.
$('next').addEventListener('click',()=>{if(!graded)return;if(index+1===order.length){graded=false;finish();}else{index++;renderQuestion();}});
$('quit').addEventListener('click',()=>{if(window.confirm('途中の解答を破棄してトップに戻りますか？')){graded=false;showHome();}});
// 日本語入力の変換確定時に誤って送信しないようにする。
form.addEventListener('keydown',event=>{if(event.key==='Enter'&&(event.isComposing||event.keyCode===229))event.preventDefault();});

// v1.2.0: 内容理解は研修ノート・8 Steps文字起こしをもとにした自己採点式。
const CONTENT = {
 '8-1': [
 ['attitude','SystemにおけるAttitudeの重要な意味は？','姿勢・態度に加えて、物事の「捉え方」。','同じ出来事にもポジティブとネガティブの側面がある。'],
 ['water','コップに水が半分ある例で伝えたいことは？','「まだ半分ある」と「もう半分しかない」。事実は同じでも捉え方は異なる。','捉え方が変われば判断や行動も変わる。'],
 ['no','Noを成長体験にするにはどう考える？','なぜNoだったか、次はどう改善するかを考える。','Noをそのまま失敗で終わらせず、学びに変える。']],
 '8-2': [
 ['trust','時間厳守は何につながる？','信用・信頼。','約束した時間を守ることは信頼の積み重ねになる。'],
 ['host','HostとGuestの違いは？','動き始める時間。Hostは開始時刻までに準備を済ませるため、前から動く。','開始時刻から逆算する。'],
 ['ownership','時間厳守から身につけたい意識は？','当事者意識。自分の成長や仕事のために自分から準備し、行動する。','Guest意識からHost意識へ。']],
 '8-3': [
 ['two','準備にはどのような2種類がある？','目に見える準備と目に見えない準備。','PC・スクリプトなどと、Attitude・目標・体調・案件知識など。'],
 ['confidence','準備を完璧にすることで何につながる？','自信につながり、ネガティブなことにもポジティブに対処しやすくなる。','道具と心構えの両方を整える。'],
 ['goodbye','No Buy, Good Byeとは？','買わない人にも良いさよならを。Noでも話を聞いてくれたことに感謝する。','YesだけでなくNoの準備もする。']],
 '8-4': [
 ['formula','結果を出すための方程式は？','結果＝集中＋目標設定。','数字・学び・成長を結果として持ち帰る。'],
 ['pace','ペースセットとは何か？','1日をフェーズごとに区切って目標設定をする方法。','各フェーズの目標に集中し、前の未達をそのまま上乗せしない。'],
 ['powers','ペースセットに必要な2つの力は？','逆算する力（目標をどうしたら達成できるか）と、あきらめない力（×を○に変える力）。','Ownerの日付からManager、Leader、今日の行動へ逆算する。']],
 '8-5': [
 ['bias','先入観を持つと何を失う？','チャンスを失う。','任された領域を先入観だけで選別しない。'],
 ['sales','セールスマンと経営者の考え方の違いは？','セールスマン：商品・リスト・Yesにこだわる。経営者：どうやったら売れるかを考え、喜んでもらえるお客様を探し、Noをもらってもトライする精神を持つ。','商品の特徴を理解し、必要とする相手へ正しく届ける。'],
 ['pioneer','このSystemでは経営者を何と表現する？','先駆者、パイオニア。','先入観を持たず、可能性を探して行動する。']],
 '8-6': [
 ['speed','ネガティブになったときに大事なことは？','ネガティブになるのはOK。ポジティブに切り替える早さが大事。','理性を保ち、自分のあり方を変えない。'],
 ['detox','デトックスとは何のために行う？','息抜きなどでネガティブを排出し、気持ちを切り替えるため。','自分に合った方法を持つ。'],
 ['spread','ネガティブを引きずると自分や周囲にどう影響する？','ネガティブはネガティブしか生まない（周りに対しても、自分に対しても）。','上の立場になるほど周囲への影響も考える。']],
 '8-7': [
 ['vision','人は何についてくる？','方向性（Vision）についてくる。','自分がどこに向かうのかを明確にする。'],
 ['dream','このSystemでの「夢」の定義は？','夢＝職業 × ／ なりたいイメージ ○。','5年後のなりたい自分・なりたくない自分を考える。'],
 ['owner','Ownerになることは何のための手段？','なりたい自分になるための手段、なりたくない自分にならないための手段。','お金・時間を得ることと自分のVisionをつなげて考える。']],
 '8-8': [
 ['focus','自己管理では何にフォーカスする？','できないことではなく、できることにフォーカスする。','Attitude・ペースセット・報連相・コール数など。'],
 ['arrow','「常に自分に矢印を向ける」とはどういう意味？','自責の念。自分を責めるのではなく、自分が管理・改善できることを考える。','外的要因だけに目を向けず、自分の次の行動へ戻る。'],
 ['circles','関心の輪と影響の輪の違いは？','関心の輪：関心はあるが、自分ではどうしようもできないもの。影響の輪：自分が相手に影響を与えられるもの。','管理できることを積み重ね、影響の輪を広げる。']]
};
const isTitleMode=m=>m==='normal'||m==='retry';
const validId=id=>QUESTIONS.some(q=>q.id===id);
function validSession(s){
 if(!s||!['normal','retry','reverse','reverse-retry','understanding','understanding-retry','output','output-retry'].includes(s.mode)||typeof s.date!=='string'||!Number.isFinite(Date.parse(s.date))||!Array.isArray(s.results)||s.results.length<1||s.results.length>8||(['normal','reverse','understanding'].includes(s.mode)&&s.results.length!==8)||new Set(s.results.map(r=>r?.id)).size!==s.results.length)return false;
 if(isOutputMode(s.mode))return s.results.every(validOutputResult);
 return s.results.every(r=>r&&validId(r.id)&&(isTitleMode(s.mode)?typeof r.ja==='boolean'&&typeof r.en==='boolean'&&typeof r.jaInput==='string'&&typeof r.enInput==='string':typeof r.ok==='boolean'&&typeof r.input==='string'&&(s.mode.startsWith('reverse')?['ja','en'].includes(r.language):CONTENT[r.id].some(c=>c[0]===r.key))));
}
const extra=$('extra-quiz'),library=$('library'),extraForm=$('extra-form');
let extraOrder=[],extraIndex=0,extraResults=[],extraMode='reverse',extraPhase='answer',pending=null;
const isReverse=()=>extraMode.startsWith('reverse');
function getContent(r){return CONTENT[r.id].find(c=>c[0]===r.key);}
function gradeNumber(value,id){const v=String(value).normalize('NFKC').trim().replace(/[\s]/g,'').replace(/[‐‑‒–—―−ー]/g,'-');return v===id||v===id.slice(2);}
function startExtra(kind,missed){
 extraMode=kind;extraIndex=0;extraResults=[];
 extraOrder=shuffle(missed?missed.map(r=>({id:r.id,language:r.language,key:r.key})):QUESTIONS.map(q=>kind==='reverse'?{id:q.id,language:Math.random()<.5?'ja':'en'}:{id:q.id,key:CONTENT[q.id][Math.floor(Math.random()*CONTENT[q.id].length)][0]}));
 if(!extraOrder.length)return;
 home.hidden=true;quiz.hidden=true;library.hidden=true;extra.hidden=false;$('extra-progress').setAttribute('aria-valuemax',extraOrder.length);renderExtraQuestion();
}
function extraProgress(n){$('extra-progress').setAttribute('aria-valuenow',n);$('extra-progress-fill').style.width=`${n/extraOrder.length*100}%`;}
function renderExtraQuestion(){
 extraPhase='answer';pending=null;extraForm.reset();const r=extraOrder[extraIndex],q=QUESTIONS.find(x=>x.id===r.id),reverse=isReverse();
 $('extra-progress-label').textContent=`${extraMode.endsWith('retry')?'RETRY':'QUESTION'} ${String(extraIndex+1).padStart(2,'0')} / ${String(extraOrder.length).padStart(2,'0')}`;
 $('extra-mode-label').textContent=reverse?'REVERSE RECALL / 逆引き暗記':'UNDERSTANDING / 内容理解';
 $('extra-title').textContent=reverse?q[r.language]:getContent(r)[1];$('extra-subtitle').textContent=reverse?'このタイトルのSystem番号は？':`${q.id}　${q.ja} / ${q.en}`;
 $('reverse-field').hidden=!reverse;$('understanding-field').hidden=reverse;
 for(const id of ['reverse-input','understanding-input']){$(id).readOnly=false;$(id).classList.remove('good','bad');}
 $('extra-submit').hidden=false;$('extra-submit').textContent=reverse?'解答する':'模範解答を確認';$('extra-feedback').hidden=true;$('extra-self-grade').hidden=true;$('extra-next').hidden=true;$('extra-answer').replaceChildren();extraProgress(extraIndex);window.scrollTo(0,0);$('extra-title').focus({preventScroll:true});
}
function extraExplanation(q){const block=element('div','review-explanation'),ul=element('ul','');for(const p of q.points)ul.append(element('li','',p));block.append(element('h4','','Systemの解説'),element('p','',q.explanation),ul);return block;}
function extraAnswerBlock(r,kind){
 const q=QUESTIONS.find(x=>x.id===r.id),reverse=kind.startsWith('reverse'),wrap=element('div','extra-answer-block'),pair=element('dl','extra-pair');
 pair.append(element('dt','','あなたの解答'),element('dd','',r.input.trim()?r.input:'（未入力）'),element('dt','',reverse?'正解':'模範解答'),element('dd','review-correct',reverse?q.id:getContent(r)[2]));
 wrap.append(pair);if(!reverse)wrap.append(element('p','content-tip',getContent(r)[3]));wrap.append(element('p','extra-answer-title',`${q.id}　${q.ja}`),element('p','english',q.en),extraExplanation(q));return wrap;
}
function extraFinalize(ok){
 if(!pending||extraPhase!=='reveal')return;
 pending.ok=ok;extraResults.push({...pending});extraPhase='graded';const v=$('extra-verdict');v.textContent=ok?'○ 正解！':'× 不正解・要復習';v.className='verdict '+(ok?'good':'bad');
 if(isReverse())$('reverse-input').classList.add(ok?'good':'bad');$('extra-self-grade').hidden=true;$('extra-next').hidden=false;$('extra-next').textContent=extraIndex+1===extraOrder.length?'トップに戻る':'次の問題へ →';extraProgress(extraIndex+1);
}
extraForm.addEventListener('submit',e=>{e.preventDefault();if(extra.hidden||extraPhase!=='answer')return;const r=extraOrder[extraIndex],input=$(isReverse()?'reverse-input':'understanding-input');pending={...r,input:input.value};extraPhase='reveal';input.readOnly=true;$('extra-submit').hidden=true;$('extra-feedback').hidden=false;$('extra-answer').replaceChildren(extraAnswerBlock(pending,extraMode));const verdict=$('extra-verdict');verdict.className='verdict';
 if(isReverse())extraFinalize(gradeNumber(pending.input,r.id));else if(!pending.input.trim())extraFinalize(false);else{verdict.textContent='模範解答を確認';$('extra-self-grade').hidden=false;}
 verdict.focus({preventScroll:true});verdict.scrollIntoView({block:'nearest'});
});
$('grade-correct').addEventListener('click',()=>extraFinalize(true));$('grade-wrong').addEventListener('click',()=>extraFinalize(false));
$('extra-next').addEventListener('click',()=>{if(extraPhase!=='graded')return;if(extraIndex+1===extraOrder.length){extraPhase='done';recordSession({date:new Date().toISOString(),mode:extraMode,results:extraResults.map(r=>({...r}))});}else{extraIndex++;renderExtraQuestion();}});
$('extra-quit').addEventListener('click',()=>{if(window.confirm('途中の解答を破棄してトップに戻りますか？')){extraPhase='done';showHome();}});
extraForm.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.isComposing||e.keyCode===229))e.preventDefault();});
function buildExtraReview(s){const missed=missedOf(s),wrap=element('section','review-section');wrap.append(element('p','eyebrow','REVIEW / 復習'),element('h2','review-title','間違えた問題の振り返り'));for(const r of missed){const q=QUESTIONS.find(x=>x.id===r.id),card=element('article','review-card');card.append(element('h3','review-number',r.id),element('p','extra-review-question',s.mode.startsWith('reverse')?q[r.language]:getContent(r)[1]),extraAnswerBlock(r,s.mode));wrap.append(card);}return wrap;}
function renderExtraLast(s){const last=$('last'),{n,both}=counts(s),missed=missedOf(s);last.hidden=false;last.replaceChildren();const score=element('p','');score.append(element('strong','',`${both} / ${n}`),document.createTextNode(' 問 正解'));last.append(element('p','eyebrow','LAST RESULT / 今回の結果'),element('p','small muted',modeLabel(s.mode)),score,element('p','small muted',missed.length?`復習する番号：${missed.map(r=>r.id).join('、')}`:'全問正解です！'));if(missed.length){const b=element('button','secondary retry-button',`苦手問題だけ再出題（${missed.length}問） →`);b.type='button';b.addEventListener('click',()=>startExtra(s.mode.startsWith('reverse')?'reverse-retry':'understanding-retry',missed));last.append(b,buildExtraReview(s));}}
function openLibrary(){const list=$('library-list');list.replaceChildren();for(const q of QUESTIONS){const d=element('details','library-entry'),head=element('summary','library-summary'),copy=element('div','library-copy');copy.append(element('b','',q.ja),element('span','',q.en));head.append(element('span','library-number',q.id),copy);d.append(head,extraExplanation(q));list.append(d);}home.hidden=true;quiz.hidden=true;extra.hidden=true;library.hidden=false;window.scrollTo(0,0);$('library-title').focus({preventScroll:true});}
$('start-reverse').addEventListener('click',()=>startExtra('reverse'));$('start-understanding').addEventListener('click',()=>startExtra('understanding'));$('open-library').addEventListener('click',openLibrary);$('library-back').addEventListener('click',showHome);


// v1.3.0: 段階的なアウトプット練習。結果は既存の履歴に混ぜずモード別に記録する。
const isOutputMode=m=>m==='output'||m==='output-retry';
const output=$('output');
let outputOrder=[], outputIndex=0, stageIndex=0, outputResults=[], stageResults=[], outputMode='output', outputPhase='menu', hintUsed=false;
function validOutputResult(r){return !!r&&validId(r.id)&&typeof r.input==='string'&&typeof r.ok==='boolean'&&Array.isArray(r.stages)&&r.stages.length===OUTPUT[r.id].length&&r.stages.every((t,i)=>t&&t.index===i&&typeof t.ok==='boolean'&&typeof t.hint==='boolean'&&typeof t.memo==='string'&&t.memo.length<=1500)&&r.ok===r.stages.every(t=>t.ok);}
function openOutput(){
 home.hidden=true;quiz.hidden=true;extra.hidden=true;library.hidden=true;output.hidden=false;outputPhase='menu';$('output-menu').hidden=false;$('output-run').hidden=true;
 const choices=$('output-choices');choices.replaceChildren();
 for(const q of QUESTIONS){const b=element('button','mode-card'),num=element('span','mode-icon',q.id),copy=element('span','mode-copy');b.type='button';copy.append(element('b','',q.ja),element('span','',q.en),element('small','',`${OUTPUT[q.id].length}段階`));b.append(num,copy,element('span','mode-arrow','→'));b.addEventListener('click',()=>startOutput([q.id]));choices.append(b);}
 window.scrollTo(0,0);$('output-title').focus({preventScroll:true});
}
function startOutput(ids,kind='output'){
 if(!ids.length)return;outputOrder=shuffle([...new Set(ids)].filter(validId));if(!outputOrder.length)return;
 outputMode=kind;outputIndex=0;stageIndex=0;stageResults=[];outputResults=[];home.hidden=true;quiz.hidden=true;extra.hidden=true;library.hidden=true;output.hidden=false;$('output-menu').hidden=true;$('output-run').hidden=false;renderOutputStage();
}
function outputModel(stage){const wrap=element('div','');for(const [label,cls,value] of [['ノートに書く内容','output-note',stage[2]],['口頭で話す内容・質問','output-talk',stage[3]]]){const box=element('div',cls);box.append(element('h4','',label),element('p','',value));wrap.append(box);}return wrap;}
function renderOutputStage(){
 const id=outputOrder[outputIndex],q=QUESTIONS.find(x=>x.id===id),stages=OUTPUT[id],stage=stages[stageIndex];outputPhase='recall';hintUsed=false;
 $('output-count').textContent=`${outputMode==='output-retry'?'RETRY':'SYSTEM'} ${outputIndex+1} / ${outputOrder.length}`;$('output-topic').textContent=`${id}　${q.ja}`;$('output-en').textContent=q.en;
 $('output-stage-count').textContent=`STEP ${stageIndex+1} / ${stages.length}`;$('output-stage-title').textContent=stageIndex===0?'最初に何を話す？':'次に何を話す？';$('output-progress').setAttribute('aria-valuemax',stages.length);$('output-progress').setAttribute('aria-valuenow',stageIndex);$('output-fill').style.width=`${100*stageIndex/stages.length}%`;
 $('output-memo').value='';$('output-memo').readOnly=false;$('output-clue').hidden=true;$('output-clue').textContent='';$('output-hint').disabled=false;$('output-hint').textContent='ヒントを表示';$('output-reveal').disabled=false;$('output-answer').hidden=true;$('output-model').replaceChildren();window.scrollTo(0,0);$('output-stage-title').focus({preventScroll:true});
}
$('start-output').addEventListener('click',openOutput);
$('output-all').addEventListener('click',()=>startOutput(QUESTIONS.map(q=>q.id)));
$('output-back').addEventListener('click',()=>{if(outputPhase==='menu'||window.confirm('途中の練習を破棄してトップに戻りますか？')){outputPhase='menu';showHome();}});
$('output-hint').addEventListener('click',()=>{if(outputPhase!=='recall')return;hintUsed=true;$('output-hint').disabled=true;$('output-hint').textContent='ヒント表示済み';$('output-clue').textContent=OUTPUT[outputOrder[outputIndex]][stageIndex][0]+'：'+OUTPUT[outputOrder[outputIndex]][stageIndex][1];$('output-clue').hidden=false;});
$('output-reveal').addEventListener('click',()=>{if(outputPhase!=='recall')return;outputPhase='revealed';$('output-stage-title').textContent=OUTPUT[outputOrder[outputIndex]][stageIndex][0];$('output-memo').readOnly=true;$('output-hint').disabled=true;$('output-reveal').disabled=true;$('output-model').replaceChildren(outputModel(OUTPUT[outputOrder[outputIndex]][stageIndex]));$('output-answer').hidden=false;$('output-answer').scrollIntoView({block:'nearest'});});
function outputGrade(ok){
 if(outputPhase!=='revealed')return;outputPhase='advance';const id=outputOrder[outputIndex];stageResults.push({index:stageIndex,ok,hint:hintUsed,memo:$('output-memo').value.slice(0,1500)});
 if(++stageIndex<OUTPUT[id].length){renderOutputStage();return;}
 outputResults.push({id,input:'',ok:stageResults.every(t=>t.ok),stages:stageResults.slice()});
 if(++outputIndex<outputOrder.length){stageIndex=0;stageResults=[];renderOutputStage();return;}
 outputPhase='done';recordSession({date:new Date().toISOString(),mode:outputMode,results:outputResults.slice()});
}
$('output-ok').addEventListener('click',()=>outputGrade(true));$('output-ng').addEventListener('click',()=>outputGrade(false));
function outputReview(s){
 const section=element('section','review-section');section.append(element('p','eyebrow','OUTPUT REVIEW / 振り返り'),element('h2','review-title','話した内容の振り返り'));
 for(const r of [...s.results].sort((a,b)=>a.id.localeCompare(b.id))){const q=QUESTIONS.find(x=>x.id===r.id),card=element('article','review-card');card.append(element('h3','review-number',`${r.id}　${q.ja}`),element('p','small muted',`できた ${r.stages.filter(t=>t.ok).length} / ${r.stages.length} 段階・ヒント ${r.stages.filter(t=>t.hint).length} 回`));
 for(const t of r.stages){const stage=OUTPUT[r.id][t.index],d=element('details','output-stage-review'),label=element('summary',t.ok?'good':'bad',`${t.ok?'○':'×'} ${t.index+1}. ${stage[0]}${t.hint?'（ヒント使用）':''}`);d.open=!t.ok;d.append(label);if(t.memo)d.append(element('p','small muted','練習メモ：'+t.memo));d.append(outputModel(stage));card.append(d);}section.append(card);}
 return section;
}
function renderOutputLast(s){
 const last=$('last'),{n,both}=counts(s),missed=missedOf(s),stages=s.results.flatMap(r=>r.stages);last.hidden=false;last.replaceChildren();const score=element('p','');score.append(element('strong','',`${both} / ${n}`),document.createTextNode(' 項目 すべてできた'));
 last.append(element('p','eyebrow','LAST RESULT / 今回の結果'),element('p','small muted',modeLabel(s.mode)),score,element('p','small muted',`段階別：${stages.filter(t=>t.ok).length}/${stages.length} できた　ヒント使用 ${stages.filter(t=>t.hint).length} 回`));
 if(missed.length){const retry=element('button','secondary retry-button',`要復習の項目をもう一度練習（${missed.length}項目） →`);retry.type='button';retry.addEventListener('click',()=>startOutput(missed.map(r=>r.id),'output-retry'));last.append(retry);}else last.append(element('p','small good','すべての段階ができました！'));
 last.append(outputReview(s));
}
loadHistory();renderLast(history[0]);renderHistory();
