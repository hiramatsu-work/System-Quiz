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
  {id:'8-8',ja:'自己管理',en:'Take Control',jaAliases:[],enAliases:[],explanation:'できないことにフォーカスするのではなく、できることにフォーカスする。自分を責めるのではなく、自分で改善できる部分に矢印を向ける。',points:['管理できること：Attitude、ペースセット、報連相、挨拶、コール数など。','管理できないこと：天気、時間そのもの、税金、案件、単価など（現時点で直接変えられないもの）。','関心の輪と影響の輪を区別し、影響の輪を広げる。']},
  {"id":"5-1","ja":"イントロダクション","en":"Introduction","jaAliases":["イントロダクション序章","イントロダクション挨拶","イントロダクションあいさつ"],"enAliases":[],"explanation":"5 Stepsは、相手のインパルス（衝動・心がグッと動く瞬間）を上げるコミュニケーションツール。イントロダクションは序章・挨拶で、相手の警戒心を解き安心してもらう段階。","points":["スクリプトの初めの2行。","Smile：笑声。Excitement：熱意。Eye Contact：相手に集中する（ながら架電NG）。","アイスブレイク：仲良くなる・警戒を解く。ペーシング：相づち。"]},
  {"id":"5-2","ja":"ショートストーリー","en":"Short Story","jaAliases":["ショートストーリー概要と主旨","ショートストーリー概要と趣旨"],"enAliases":[],"explanation":"概要と主旨を伝え、安心を作る段階。自分が何者で、何の目的で話しているのかを短く簡潔に伝える。","points":["KISS：Keep It Short & Simple（短く簡潔に）。","自分は何者か、何の目的かを明確に伝える。"]},
  {"id":"5-3","ja":"ヒアリング","en":"Hearing","jaAliases":["ヒアリング武器集め"],"enAliases":["Listening"],"explanation":"ノートでは「武器集め」と表現する段階。相手に関心を持たせるための質問を学び、相手の状況や希望を理解する。","points":["Yesセット話法：目的に近い3つの質問 → 3回Yes（ノートの表現）。回答を強制せず、Noも受け止める。","Open Question：抽象的。相手に考えさせたいときに使う。","Closed Question：具体的。Yes or No。"]},
  {"id":"5-4","ja":"プレゼンテーション","en":"Presentation","jaAliases":[],"enAliases":[],"explanation":"相手に興味を持たせる段階。商材の理解から「いいね」「ほしいね」へと進むインパルスの流れを、メリットとベネフィットで説明する。","points":["価値証明：相手にとってどんな価値があるかを伝える。","インパルス：①商材の理解 → ②いいね → ③ほしいね。","メリット＝商材の特徴。ベネフィット＝利益・効果。","ノートの「関心があると錯覚させて」という表現は原文の考え方として確認し、実際には関心を決めつけず、事実に基づき説明する。"]},
  {"id":"5-5","ja":"クローズ","en":"Close","jaAliases":[],"enAliases":["Closing"],"explanation":"短くズバッと、相手が次の行動を選べるように確認する段階。ノートではノコギリ×・日本刀○、Double Bind（二者択一法）が挙げられている。","points":["相手に行動させる（ノートの表現）。","Double Bind（二者択一法）：Yes or Yes。例：明日かあさって、午前か午後。","ノートには「断るということを無くす」とあるが、実際には相手が希望している場合に選択肢を提示し、断る・保留する自由を必ず尊重する。"]},
  {id:'AVG',ja:'平均率の法則',en:'Law of Averages',jaAliases:[],enAliases:['Law of Average'],explanation:'より多くの人に会えば、より多くのYesに会える。Yesの現れ方は一定ではないため、Noが続いてもAttitudeを保ち、相手の意思を尊重しながら行動量と質を積み上げる。',points:['Yesの現れ方：A はじめに出る、B まばらに出る、C 最後一気に出る。100個に当たり3個のくじ引きが例。','1日50・80・120コールは、20稼働日で1,000・1,600・2,400コール。AとCの差は1,400コール。','Yes率を仮に10%とすれば、差は期待値で140 Yes。くじ引きの3%とは別の計算例であり、実際の成果は保証されない。','Noからも学び、次の行動を改善する。8-1、8-6、8-8につながる。']}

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
// グループ定義は14項目の番号とは別に管理する。
const DEFINITIONS=[
 {id:'8 Steps',answer:'良い経営者の習慣',aliases:['よい経営者の習慣','いい経営者の習慣','良い経営者の習慣です','良い経営者が持つ習慣','良い経営者が行っている習慣'],explanation:'8 Stepsは、良い経営者が自然に行っている習慣を8つにまとめたもの。',points:['良い経営者：売上を立てられる人（ノートの説明）。','考え方を日々の習慣にする。']},
 {id:'5 Steps',answer:'相手のインパルスを上げるコミュニケーションツール',aliases:['相手のインパルスを高めるコミュニケーションツール','相手のインパルスをあげるコミュニケーションツール','相手のインパルスを上げるコミュニケーションのツール'],explanation:'5 Stepsは、相手のインパルス（衝動・心がグッと動く瞬間）を上げるコミュニケーションツール。',points:['イントロダクション → ショートストーリー → ヒアリング → プレゼンテーション → クローズ。','実際の会話では相手の意思と同意を尊重する。']}
];
const isVocabMode=m=>typeof m==='string'&&/^vocab-(meaning|term)(?:-retry|-spaced)?$/.test(m);
const vocabFor=id=>VOCABULARY.find(v=>v.id===id);
const vocabDirection=m=>m.startsWith('vocab-term')?'term':'meaning';
const vocabBase=m=>'vocab-'+vocabDirection(m);
function vocabPrompt(r,m){const v=vocabFor(r.id);return vocabDirection(m)==='term'?v.answer:`${v.term} とは？`;}
function gradeVocabTerm(value,id){const v=vocabFor(id),n=x=>normalize(x,'ja').replace(/&/g,'and');return !!v&&!!n(value)&&[v.term,...v.aliases].some(a=>n(a)===n(value));}
const displayId=id=>vocabFor(id)?.term??id;
const isDefinitionMode=m=>m==='definition'||m==='definition-retry'||m==='definition-spaced';
const definitionFor=id=>DEFINITIONS.find(d=>d.id===id);
function normalizeDefinition(value){return normalize(value,'ja').replace(/(?:良い|よい|いい)(?=経営者)/g,'良い').replace(/(?:上げる|あげる|高める)/g,'上げる').replace(/コミュニケーションのツール/g,'コミュニケーションツール').replace(/(?:です|である|のこと)$/,'');}
function gradeDefinition(value,id){const d=definitionFor(id),v=normalizeDefinition(value);return !!d&&!!v&&[d.answer,...d.aliases].some(a=>normalizeDefinition(a)===v);}
// 学習範囲。AVGはこのサイト内で使う識別子（研修の番号ではない）。
const SCOPES={eight:()=>QUESTIONS.filter(q=>q.id.startsWith('8-')),five:()=>QUESTIONS.filter(q=>q.id.startsWith('5-')),average:()=>QUESTIONS.filter(q=>q.id==='AVG'),all:()=>QUESTIONS};
const SCOPE_LABELS={eight:'8 Steps',five:'5 Steps',average:'平均率の法則',all:'全14項目'};
function selectedScope(){const value=$('study-scope').value;return Object.hasOwn(SCOPES,value)?value:'eight';}
function selectedQuestions(){return SCOPES[selectedScope()]();}
function refreshScope(){const n=selectedQuestions().length;$('scope-summary').textContent=`${SCOPE_LABELS[selectedScope()]}：1セット${n}問（重複なし・ランダム）`;$('output-all').textContent=`${n}項目をランダムに練習 →`;}
function sameIds(results,qs){return results.length===qs.length&&qs.every(q=>results.some(r=>r?.id===q.id));}
const LEGACY_SCOPE=()=>QUESTIONS.filter(q=>q.id.startsWith('8-')||q.id==='AVG');
function sessionScope(s){if(isVocabMode(s.mode))return `${s.results.length}語`;if(isDefinitionMode(s.mode))return s.results.map(r=>r.id).sort((a,b)=>b.localeCompare(a)).join('・');for(const [key,scope] of Object.entries(SCOPES))if(sameIds(s.results,scope()))return SCOPE_LABELS[key];if(sameIds(s.results,LEGACY_SCOPE()))return '8 Steps＋平均率の法則（旧9項目）';return `${s.results.length}項目`;}
function sessionLabel(s){return `${modeLabel(s.mode)} / ${sessionScope(s)}`;}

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
function modeLabel(m){return ({'vocab-meaning':'単語学習・意味（自己採点）','vocab-term':'単語学習・用語','vocab-meaning-retry':'単語学習・意味（苦手）','vocab-term-retry':'単語学習・用語（苦手）','vocab-meaning-spaced':'単語学習・意味（間隔反復）','vocab-term-spaced':'単語学習・用語（間隔反復）',definition:'定義暗記','definition-retry':'定義暗記・苦手問題','definition-spaced':'定義暗記・間隔反復',normal:'タイトル暗記',retry:'タイトル暗記・苦手問題',reverse:'逆引き暗記',understanding:'内容理解（自己採点）','reverse-retry':'逆引き・苦手問題','understanding-retry':'内容理解・苦手問題（自己採点）',spaced:'タイトル暗記・間隔反復','reverse-spaced':'逆引き・間隔反復','understanding-spaced':'内容理解・間隔反復（自己採点）','output-spaced':'アウトプット・間隔反復（自己採点）',output:'アウトプット練習（自己採点）','output-retry':'アウトプット・苦手項目（自己採点）'})[m];}

function progress(n){$('progress').setAttribute('aria-valuenow',String(n));$('progress-fill').style.width=`${n/order.length*100}%`;}
function start(items=selectedQuestions(),kind='normal'){
  if(!items.length)return;order=shuffle(items);mode=kind;index=0;results=[];home.hidden=true;quiz.hidden=false;
  $('progress').setAttribute('aria-valuemax',String(order.length));renderQuestion();
}
function renderQuestion(){
  graded=false;form.reset();
  $('progress-label').textContent=`${mode==='spaced'?'REVIEW':mode==='retry'?'RETRY':'QUESTION'} ${String(index+1).padStart(2,'0')} / ${String(order.length).padStart(2,'0')}`;
  $('question-number').textContent=order[index].id;$('title-prompt').textContent=order[index].id==='AVG'?'AVGの日本語・英語タイトルは？':'この番号のSystemは？';progress(index);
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
function showHome(){$('vocabulary').hidden=true;$('dashboard').hidden=true;renderDashSummary();quiz.hidden=true;$('extra-quiz').hidden=true;$('library').hidden=true;$('output').hidden=true;home.hidden=false;window.scrollTo(0,0);$('home-title').focus({preventScroll:true});}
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
  last.append(element('p','eyebrow','LAST RESULT / 今回の結果'),element('p','small muted',sessionLabel(session)),score,element('p','',`日本語 ${j}/${n}　英語 ${e}/${n}`),element('p','small muted',missed.length?`復習する番号：${missed.map(r=>r.id).join('、')}`:'全問正解です！'));
  if(missed.length){const retry=element('button','secondary retry-button',`苦手問題だけ再出題（${missed.length}問） →`);retry.type='button';retry.addEventListener('click',()=>start(QUESTIONS.filter(q=>missed.some(r=>r.id===q.id)),'retry'));last.append(retry,buildReview(missed));}
}
function renderHistory(){
  const list=$('history-list');list.replaceChildren();$('storage-notice').textContent=storageAvailable?'履歴はこのブラウザに最新100セットまで保存されます。':'履歴を読み込み・保存できませんでした。現在の履歴は画面内でのみ利用できます。';$('clear-history').hidden=!history.length;
  if(!history.length){list.append(element('p','small muted','まだ学習履歴はありません。クイズを1セット完了すると記録されます。'));return;}
  const normal=history.filter(s=>s.mode==='normal'),summary=element('div','history-summary');
  for(const [v,l] of [[normal.length+'回','タイトル暗記'],[history.filter(s=>s.mode==='retry').length+'回','タイトル苦手'],[normal.length?Math.round(normal.reduce((a,s)=>a+counts(s).both,0)/(normal.reduce((n,s)=>n+s.results.length,0))*100)+'%':'—','タイトル正答率']]){const item=element('div','');item.append(element('b','',v),element('span','',l));summary.append(item);}
  list.append(summary);const entries=element('div','history-entries');
  history.forEach(s=>{const {n,both,j,e}=counts(s),missed=missedOf(s),row=element('details','history-entry'),head=element('summary','history-row'),info=element('div','history-info');
    info.append(element('span','',sessionLabel(s)),element('small','',new Date(s.date).toLocaleString('ja-JP',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'})));head.append(info,element('b','',`${both} / ${n}`));row.append(head);
    row.addEventListener('toggle',()=>{if(row.open&&!row.querySelector('.history-body')){const body=element('div','history-body');body.append(element('p','small muted',isTitleMode(s.mode)?`日本語 ${j}/${n}　英語 ${e}/${n}`:isOutputMode(s.mode)?`${both}/${n}項目 すべてできた（自己採点）`:`${both}/${n}問 正解${s.mode.startsWith('understanding')?'（自己採点）':''}`));if(isOutputMode(s.mode))body.append(outputReview(s));else if(missed.length)body.append(isTitleMode(s.mode)?buildReview(missed):buildExtraReview(s));else body.append(element('p','small good','全問正解です！'));row.append(body);}});entries.append(row);
  });list.append(entries);
}
function finish(){recordSession({date:new Date().toISOString(),mode,results:results.map(r=>({...r}))});}
function recordSession(session){history=[session,...history].slice(0,MAX_HISTORY);saveHistory();renderLast(session);renderHistory();showHome();}
$('start').addEventListener('click',()=>start());$('study-scope').addEventListener('change',refreshScope);
$('clear-history').addEventListener('click',()=>{if(!window.confirm('このブラウザに保存した学習履歴をすべて削除しますか？'))return;history=[];saveHistory();renderLast(null);renderHistory();renderDashSummary();});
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
 ['circles','関心の輪と影響の輪の違いは？','関心の輪：関心はあるが、自分ではどうしようもできないもの。影響の輪：自分が相手に影響を与えられるもの。','管理できることを積み重ね、影響の輪を広げる。']],
 "5-1": [["purpose","イントロダクションの目的は？","相手に対して警戒心を解き、安心させる。挨拶・スクリプトの初めの2行。","最初の印象を整える。"],["see","Smile・Excitement・Eye Contactはそれぞれ何を意味する？","Smile＝笑声、Excitement＝熱意、Eye Contact＝相手に集中する。","ながら架電はNG。"],["rapport","アイスブレイクとペーシングの意味は？","アイスブレイク：仲良くなる、警戒を解く。ペーシング：相づち。","相手の話を聞き、安心して話せる状態を作る。"]],
 "5-2": [["purpose","ショートストーリーの目的は？","概要と主旨を伝え、安心を作る。","自分が何者で、何の目的で話すのかを伝える。"],["kiss","KISSの正式な英語と意味は？","Keep It Short & Simple（短く簡潔に）。","長く説明しすぎず、要点を伝える。"],["identity","ショートストーリーで伝える2つの基本情報は？","自分は何者か、何の目的で話しているのか。","相手に分かるよう、正確に簡潔に伝える。"]],
 "5-3": [["purpose","ヒアリングの別の表現と目的は？","武器集め。相手に関心を持たせる。","質問を通じて相手の状況を理解する。"],["yes","ノートで説明されているYesセット話法とは？","目的に近い3つの質問をして、3回Yesを得るという考え方。","相手の回答を強制せず、Noも尊重する。"],["question","Open QuestionとClosed Questionの違いは？","Open：抽象的、相手に考えさせたいとき。Closed：具体的、Yes or No。","質問の目的に合わせて使い分ける。"]],
 "5-4": [["purpose","プレゼンテーションの目的は？","相手に興味を持たせ、価値を証明する。","相手にとっての価値を事実に基づいて伝える。"],["impulse","インパルスの3段階は？","①商材の理解 → ②いいね → ③ほしいね。","相手の実際の反応を確認する。"],["benefit","メリットとベネフィットの違いは？","メリット＝商材の特徴。ベネフィット＝利益・効果。","商材の特徴だけでなく、相手にどのような利益・効果があるかを説明する。"]],
 "5-5": [["style","クローズの伝え方をノートでは何に例えている？","短くズバッと！ ノコギリ×、日本刀○。","長々と続けず、次の行動を簡潔に確認する。"],["action","クローズの目的は？","相手に行動させる（ノートの表現）。","実際には本人が希望する行動を確認し、同意を尊重する。"],["double","Double Bind（二者択一法）とは？ ノートの例は？","Yes or Yes。明日かあさって、午前か午後という2つの選択肢。","実際には了承済みの相手に選択肢を示し、断る・保留する選択も認める。"]],
 'AVG': [
 ['pattern','Yesの現れ方の3パターン（A・B・C）は？','A：はじめに出る。B：まばらに出る。C：最後一気に出る。','100個に当たり3個のくじを例に、順番は分からないことを説明する。'],
 ['volume','1日50コールと120コールの差は、20稼働日で何コール？ Yes率を仮に10%とすると期待されるYesの差は？','1,400コール、140 Yes（期待値）。','(120−50)×20＝1,400。1,400×0.10＝140。Yes率は仮定で、実際の成果は保証されない。'],
 ['attitude','Noが続いたとき、平均率の法則では何を意識する？','Attitudeを持ち、Attitudeを保つ。行動を続けながらNoから学ぶ。','Yesの順番を決めることはできない。自分で管理できる行動量と質を積み上げ、相手の断りは尊重する。']]

};
const isTitleMode=m=>m==='normal'||m==='retry'||m==='spaced';
const validId=id=>QUESTIONS.some(q=>q.id===id);
function validSession(s){
 if(s&&isVocabMode(s.mode))return typeof s.date==='string'&&Number.isFinite(Date.parse(s.date))&&Array.isArray(s.results)&&s.results.length>=1&&s.results.length<=VOCABULARY.length&&new Set(s.results.map(r=>r?.id)).size===s.results.length&&s.results.every(r=>r&&vocabFor(r.id)&&typeof r.ok==='boolean'&&typeof r.input==='string');
 if(s&&isDefinitionMode(s.mode))return typeof s.date==='string'&&Number.isFinite(Date.parse(s.date))&&Array.isArray(s.results)&&s.results.length>=1&&s.results.length<=DEFINITIONS.length&&(s.mode!=='definition'||s.results.length===DEFINITIONS.length)&&new Set(s.results.map(r=>r?.id)).size===s.results.length&&s.results.every(r=>r&&definitionFor(r.id)&&typeof r.ok==='boolean'&&typeof r.input==='string');
 if(!s||!['normal','retry','reverse','reverse-retry','understanding','understanding-retry','output','output-retry','spaced','reverse-spaced','understanding-spaced','output-spaced'].includes(s.mode)||typeof s.date!=='string'||!Number.isFinite(Date.parse(s.date))||!Array.isArray(s.results)||s.results.length<1||s.results.length>QUESTIONS.length||(['normal','reverse','understanding'].includes(s.mode)&&![...Object.values(SCOPES),LEGACY_SCOPE].some(scope=>sameIds(s.results,scope())))||new Set(s.results.map(r=>r?.id)).size!==s.results.length)return false;
 if(isOutputMode(s.mode))return s.results.every(validOutputResult);
 return s.results.every(r=>r&&validId(r.id)&&(isTitleMode(s.mode)?typeof r.ja==='boolean'&&typeof r.en==='boolean'&&typeof r.jaInput==='string'&&typeof r.enInput==='string':typeof r.ok==='boolean'&&typeof r.input==='string'&&(s.mode.startsWith('reverse')?['ja','en'].includes(r.language):CONTENT[r.id].some(c=>c[0]===r.key))));
}
const extra=$('extra-quiz'),library=$('library'),extraForm=$('extra-form');
let extraOrder=[],extraIndex=0,extraResults=[],extraMode='reverse',extraPhase='answer',pending=null;
const isReverse=()=>extraMode.startsWith('reverse');
function getContent(r){return CONTENT[r.id].find(c=>c[0]===r.key);}
function mixedNumberGroups(items){return items.some(r=>r.id.startsWith('8-'))&&items.some(r=>r.id.startsWith('5-'));}
function gradeNumber(value,id,allowShort=true){const v=String(value).normalize('NFKC').trim().replace(/[\s]/g,'').replace(/[‐‑‒–—―−ー]/g,'-');return id==='AVG'?['avg','平均率','平均率の法則'].includes(v.toLowerCase()):v===id||(allowShort&&v===id.slice(2));}
function startExtra(kind,missed){
 extraMode=kind;extraIndex=0;extraResults=[];$('vocabulary').hidden=true;
 extraOrder=shuffle(missed?missed.map(r=>({id:r.id,language:r.language,key:r.key})):isDefinitionMode(kind)?DEFINITIONS.map(d=>({id:d.id})):selectedQuestions().map(q=>kind==='reverse'?{id:q.id,language:Math.random()<.5?'ja':'en'}:{id:q.id,key:CONTENT[q.id][Math.floor(Math.random()*CONTENT[q.id].length)][0]}));
 if(!extraOrder.length)return;
 home.hidden=true;quiz.hidden=true;library.hidden=true;extra.hidden=false;$('extra-progress').setAttribute('aria-valuemax',extraOrder.length);renderExtraQuestion();
}
function extraProgress(n){$('extra-progress').setAttribute('aria-valuenow',n);$('extra-progress-fill').style.width=`${n/extraOrder.length*100}%`;}
// 表示専用。問題・正解データと採点処理には手を加えない。
function renderPromptTitle(text, meaningPrompt){
 const title=$('extra-title');
 title.classList.toggle('meaning-prompt',meaningPrompt);
 title.classList.toggle('long-prompt',Array.from(text).length>24);
 // 意味から用語を答えるときは、複数の文を句点で分けて読みやすくする。
 const sentences=meaningPrompt?text.split(/(?<=。)(?=.)/u):[text];
 title.replaceChildren(...sentences.map(sentence=>element('span','prompt-sentence',sentence)));
}
function renderExtraQuestion(){
 extraPhase='answer';pending=null;extraForm.reset();const r=extraOrder[extraIndex],q=QUESTIONS.find(x=>x.id===r.id),reverse=isReverse(),definition=isDefinitionMode(extraMode),vocab=isVocabMode(extraMode);
 $('extra-progress-label').textContent=`${extraMode.endsWith('spaced')?'REVIEW':extraMode.endsWith('retry')?'RETRY':'QUESTION'} ${String(extraIndex+1).padStart(2,'0')} / ${String(extraOrder.length).padStart(2,'0')}`;
 $('extra-mode-label').textContent=vocab?'VOCABULARY / 単語学習':definition?'DEFINITION RECALL / 定義暗記':reverse?'REVERSE RECALL / 逆引き暗記':'UNDERSTANDING / 内容理解';
 renderPromptTitle(vocab?vocabPrompt(r,extraMode):definition?`${r.id}とは何か？`:reverse?q[r.language]:getContent(r)[1],vocab&&vocabDirection(extraMode)==='term');$('extra-subtitle').textContent=vocab?(vocabDirection(extraMode)==='term'?'この意味に当てはまる用語は？（英語・日本語表記可）':'研修での意味を自分の言葉で答えてください。'):definition?'ノートに書く定義を日本語で答えてください。':reverse?'このタイトルのSystem番号・識別子は？':`${q.id}　${q.ja} / ${q.en}`;
 $('reverse-field').hidden=!reverse;$('reverse-input').placeholder=mixedNumberGroups(extraOrder)?'例：8-1 / 5-1 / AVG':extraOrder.some(r=>r.id.startsWith('5-'))?'例：5-1 または 1':'例：8-1 または 1 / AVG';$('understanding-field').hidden=reverse;
 for(const id of ['reverse-input','understanding-input']){$(id).readOnly=false;$(id).classList.remove('good','bad');}
 $('extra-submit').hidden=false;$('extra-submit').textContent=reverse||definition||(vocab&&vocabDirection(extraMode)==='term')?'解答する':'模範解答を確認';$('extra-feedback').hidden=true;$('extra-self-grade').hidden=true;$('extra-next').hidden=true;$('extra-answer').replaceChildren();extraProgress(extraIndex);window.scrollTo(0,0);$('extra-title').focus({preventScroll:true});
}
function extraExplanation(q){const block=element('div','review-explanation'),ul=element('ul','');for(const p of q.points)ul.append(element('li','',p));block.append(element('h4','','Systemの解説'),element('p','',q.explanation),ul);return block;}
function extraAnswerBlock(r,kind){
 if(isVocabMode(kind)){const v=vocabFor(r.id),term=vocabDirection(kind)==='term',wrap=element('div','extra-answer-block');if(term)wrap.append(reviewField('用語',r.input,v.term,gradeVocabTerm(r.input,r.id),'ja'));else{const pair=element('dl','extra-pair');pair.append(element('dt','','あなたの解答'),element('dd','',r.input.trim()||'（未入力）'),element('dt','','模範解答'),element('dd','review-correct',v.answer));wrap.append(pair);}wrap.append(element('p','extra-answer-title',v.term),element('p','',v.answer),extraExplanation(v));return wrap;}
 if(isDefinitionMode(kind)){const d=definitionFor(r.id),wrap=element('div','extra-answer-block');wrap.append(reviewField('定義',r.input,d.answer,gradeDefinition(r.input,r.id),'ja'),extraExplanation(d));return wrap;}
 const q=QUESTIONS.find(x=>x.id===r.id),reverse=kind.startsWith('reverse'),wrap=element('div','extra-answer-block'),pair=element('dl','extra-pair');
 pair.append(element('dt','','あなたの解答'),element('dd','',r.input.trim()?r.input:'（未入力）'),element('dt','',reverse?'正解':'模範解答'),element('dd','review-correct',reverse?q.id:getContent(r)[2]));
 wrap.append(pair);if(!reverse)wrap.append(element('p','content-tip',getContent(r)[3]));wrap.append(element('p','extra-answer-title',`${q.id}　${q.ja}`),element('p','english',q.en),extraExplanation(q));return wrap;
}
function extraFinalize(ok){
 if(!pending||extraPhase!=='reveal')return;
 pending.ok=ok;extraResults.push({...pending});extraPhase='graded';const v=$('extra-verdict');v.textContent=ok?'○ 正解！':'× 不正解・要復習';v.className='verdict '+(ok?'good':'bad');
 if(isReverse()||isDefinitionMode(extraMode)||isVocabMode(extraMode))$(isReverse()?'reverse-input':'understanding-input').classList.add(ok?'good':'bad');$('extra-self-grade').hidden=true;$('extra-next').hidden=false;$('extra-next').textContent=extraIndex+1===extraOrder.length?'トップに戻る':'次の問題へ →';extraProgress(extraIndex+1);
}
extraForm.addEventListener('submit',e=>{e.preventDefault();if(extra.hidden||extraPhase!=='answer')return;const r=extraOrder[extraIndex],input=$(isReverse()?'reverse-input':'understanding-input');pending={...r,input:input.value};extraPhase='reveal';input.readOnly=true;$('extra-submit').hidden=true;$('extra-feedback').hidden=false;$('extra-answer').replaceChildren(extraAnswerBlock(pending,extraMode));const verdict=$('extra-verdict');verdict.className='verdict';
 if(isReverse())extraFinalize(gradeNumber(pending.input,r.id,!mixedNumberGroups(extraOrder)));else if(isDefinitionMode(extraMode))extraFinalize(gradeDefinition(pending.input,r.id));else if(isVocabMode(extraMode)&&vocabDirection(extraMode)==='term')extraFinalize(gradeVocabTerm(pending.input,r.id));else if(!pending.input.trim())extraFinalize(false);else{verdict.textContent='模範解答を確認';$('extra-self-grade').hidden=false;}
 verdict.focus({preventScroll:true});verdict.scrollIntoView({block:'nearest'});
});
$('grade-correct').addEventListener('click',()=>extraFinalize(true));$('grade-wrong').addEventListener('click',()=>extraFinalize(false));
$('extra-next').addEventListener('click',()=>{if(extraPhase!=='graded')return;if(extraIndex+1===extraOrder.length){extraPhase='done';recordSession({date:new Date().toISOString(),mode:extraMode,results:extraResults.map(r=>({...r}))});}else{extraIndex++;renderExtraQuestion();}});
$('extra-quit').addEventListener('click',()=>{if(window.confirm('途中の解答を破棄してトップに戻りますか？')){extraPhase='done';showHome();}});
extraForm.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.isComposing||e.keyCode===229))e.preventDefault();});
function buildExtraReview(s){const missed=missedOf(s),wrap=element('section','review-section');wrap.append(element('p','eyebrow','REVIEW / 復習'),element('h2','review-title','間違えた問題の振り返り'));for(const r of missed){const q=QUESTIONS.find(x=>x.id===r.id),card=element('article','review-card');card.append(element('h3','review-number',displayId(r.id)),element('p','extra-review-question',isVocabMode(s.mode)?vocabPrompt(r,s.mode):isDefinitionMode(s.mode)?`${r.id}とは何か？`:s.mode.startsWith('reverse')?q[r.language]:getContent(r)[1]),extraAnswerBlock(r,s.mode));wrap.append(card);}return wrap;}
function renderExtraLast(s){const last=$('last'),{n,both}=counts(s),missed=missedOf(s);last.hidden=false;last.replaceChildren();const score=element('p','');score.append(element('strong','',`${both} / ${n}`),document.createTextNode(' 問 正解'));last.append(element('p','eyebrow','LAST RESULT / 今回の結果'),element('p','small muted',sessionLabel(s)),score,element('p','small muted',missed.length?`${isVocabMode(s.mode)?'復習する用語':'復習する番号'}：${missed.map(r=>displayId(r.id)).join('、')}`:'全問正解です！'));if(missed.length){const b=element('button','secondary retry-button',`苦手問題だけ再出題（${missed.length}問） →`);b.type='button';b.addEventListener('click',()=>startExtra(isVocabMode(s.mode)?vocabBase(s.mode)+'-retry':isDefinitionMode(s.mode)?'definition-retry':s.mode.startsWith('reverse')?'reverse-retry':'understanding-retry',missed));last.append(b,buildExtraReview(s));}}
function openLibrary(){
 const list=$('library-list');list.replaceChildren();
 for(const [key,label,definition,group] of [['eight','8 Steps',DEFINITIONS[0],SCOPES.eight()],['five','5 Steps',DEFINITIONS[1],SCOPES.five()],['average','平均率の法則',null,SCOPES.average()]]){
  const section=element('section','library-group library-group-'+key),header=element('div','library-group-head'),heading=element('h2','',label);
  header.append(heading,element('span','library-count',`${group.length}項目`));section.append(header);
  if(definition){const box=element('div','library-definition');box.append(element('span','library-definition-label',`${label}とは`),element('p','',definition.answer));section.append(box);}
  else section.append(element('p','library-definition-label','より多くの人に会えば、より多くのYesに会える'));
  for(const q of group){const d=element('details','library-entry'),head=element('summary','library-summary'),copy=element('div','library-copy');copy.append(element('b','',q.ja),element('span','',q.en));head.append(element('span','library-number',q.id),copy);d.append(head,extraExplanation(q));section.append(d);}
  list.append(section);
 }
 home.hidden=true;quiz.hidden=true;extra.hidden=true;library.hidden=false;window.scrollTo(0,0);$('library-title').focus({preventScroll:true});
}
$('start-definition').addEventListener('click',()=>startExtra('definition'));
$('library-definition-quiz').addEventListener('click',()=>startExtra('definition'));
$('start-reverse').addEventListener('click',()=>startExtra('reverse'));$('start-understanding').addEventListener('click',()=>startExtra('understanding'));$('open-library').addEventListener('click',openLibrary);$('library-back').addEventListener('click',showHome);


// v1.3.0: 段階的なアウトプット練習。結果は既存の履歴に混ぜずモード別に記録する。
const isOutputMode=m=>m==='output'||m==='output-retry'||m==='output-spaced';
const output=$('output');
let outputOrder=[], outputIndex=0, stageIndex=0, outputResults=[], stageResults=[], outputMode='output', outputPhase='menu', hintUsed=false;
function validOutputResult(r){return !!r&&validId(r.id)&&typeof r.input==='string'&&typeof r.ok==='boolean'&&Array.isArray(r.stages)&&r.stages.length===OUTPUT[r.id].length&&r.stages.every((t,i)=>t&&t.index===i&&typeof t.ok==='boolean'&&typeof t.hint==='boolean'&&typeof t.memo==='string'&&t.memo.length<=1500)&&r.ok===r.stages.every(t=>t.ok);}
function openOutput(){
 home.hidden=true;quiz.hidden=true;extra.hidden=true;library.hidden=true;output.hidden=false;outputPhase='menu';$('output-menu').hidden=false;$('output-run').hidden=true;
 const choices=$('output-choices');choices.replaceChildren();
 for(const q of selectedQuestions()){const b=element('button','mode-card'),num=element('span','mode-icon',q.id),copy=element('span','mode-copy');b.type='button';copy.append(element('b','',q.ja),element('span','',q.en),element('small','',`${OUTPUT[q.id].length}段階`));b.append(num,copy,element('span','mode-arrow','→'));b.addEventListener('click',()=>startOutput([q.id]));choices.append(b);}
 window.scrollTo(0,0);$('output-title').focus({preventScroll:true});
}
function startOutput(ids,kind='output'){
 if(!ids.length)return;outputOrder=shuffle([...new Set(ids)].filter(validId));if(!outputOrder.length)return;
 outputMode=kind;outputIndex=0;stageIndex=0;stageResults=[];outputResults=[];home.hidden=true;quiz.hidden=true;extra.hidden=true;library.hidden=true;output.hidden=false;$('output-menu').hidden=true;$('output-run').hidden=false;renderOutputStage();
}
function outputModel(stage){const wrap=element('div','');for(const [label,cls,value] of [['ノートに書く内容','output-note',stage[2]],['口頭で話す内容・質問','output-talk',stage[3]]]){const box=element('div',cls);box.append(element('h4','',label),element('p','',value));wrap.append(box);}return wrap;}
function renderOutputStage(){
 const id=outputOrder[outputIndex],q=QUESTIONS.find(x=>x.id===id),stages=OUTPUT[id],stage=stages[stageIndex];outputPhase='recall';hintUsed=false;
 $('output-count').textContent=`${outputMode==='output-spaced'?'REVIEW':outputMode==='output-retry'?'RETRY':'SYSTEM'} ${outputIndex+1} / ${outputOrder.length}`;$('output-topic').textContent=`${id}　${q.ja}`;$('output-en').textContent=q.en;
 $('output-stage-count').textContent=`STEP ${stageIndex+1} / ${stages.length}`;$('output-stage-title').textContent=stageIndex===0?'最初に何を話す？':'次に何を話す？';$('output-progress').setAttribute('aria-valuemax',stages.length);$('output-progress').setAttribute('aria-valuenow',stageIndex);$('output-fill').style.width=`${100*stageIndex/stages.length}%`;
 $('output-memo').value='';$('output-memo').readOnly=false;$('output-clue').hidden=true;$('output-clue').textContent='';$('output-hint').disabled=false;$('output-hint').textContent='ヒントを表示';$('output-reveal').disabled=false;$('output-answer').hidden=true;$('output-model').replaceChildren();window.scrollTo(0,0);$('output-stage-title').focus({preventScroll:true});
}
$('start-output').addEventListener('click',openOutput);
$('output-all').addEventListener('click',()=>startOutput(selectedQuestions().map(q=>q.id)));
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
 last.append(element('p','eyebrow','LAST RESULT / 今回の結果'),element('p','small muted',sessionLabel(s)),score,element('p','small muted',`段階別：${stages.filter(t=>t.ok).length}/${stages.length} できた　ヒント使用 ${stages.filter(t=>t.hint).length} 回`));
 if(missed.length){const retry=element('button','secondary retry-button',`要復習の項目をもう一度練習（${missed.length}項目） →`);retry.type='button';retry.addEventListener('click',()=>startOutput(missed.map(r=>r.id),'output-retry'));last.append(retry);}else last.append(element('p','small good','すべての段階ができました！'));
 last.append(outputReview(s));
}


// v1.4.0: dashboard and calendar-day spaced repetition, derived from existing history.
const DASH_MODES=['normal','reverse','understanding','output','definition','vocab-meaning','vocab-term'];
const DASH_NAMES={'vocab-meaning':'単語・意味','vocab-term':'単語・用語',definition:'定義暗記',normal:'タイトル暗記',reverse:'逆引き暗記',understanding:'内容理解',output:'アウトプット'};
const INTERVALS=[1,3,7,14,30];
const DAY_MS=86400000;
function dayNumber(value=new Date()) {const d=new Date(value);return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY_MS);}
function formatDay(day){const d=new Date(day*DAY_MS);return `${d.getUTCFullYear()}/${String(d.getUTCMonth()+1).padStart(2,'0')}/${String(d.getUTCDate()).padStart(2,'0')}`;}
function baseMode(m){return isVocabMode(m)?vocabBase(m):isDefinitionMode(m)?'definition':isTitleMode(m)?'normal':isOutputMode(m)?'output':m.startsWith('reverse')?'reverse':'understanding';}
function unitKey(m,r){return [m,r.id,m==='reverse'?r.language:m==='understanding'?r.key:''].join(':');}
function allUnits(m){if(isVocabMode(m))return VOCABULARY.map(v=>({id:v.id}));if(m==='definition')return DEFINITIONS.map(d=>({id:d.id}));return QUESTIONS.flatMap(q=>m==='reverse'?['ja','en'].map(language=>({id:q.id,language})):m==='understanding'?CONTENT[q.id].map(c=>({id:q.id,key:c[0]})):[{id:q.id}]);}
function unitLabel(m,r){return isVocabMode(m)?(vocabDirection(m)==='term'?'用語':'意味'):m==='definition'?'定義':m==='reverse'?(r.language==='ja'?'日本語タイトル':'英語タイトル'):m==='understanding'?getContent(r)[1]:m==='output'?'全段階のアウトプット':'日本語・英語タイトル';}
function reviewSuccess(m,r){return m==='normal'?r.ja&&r.en:m==='output'?r.ok&&!r.stages.some(t=>t.hint):r.ok;}
function makeSchedule(sessions){
 const map=new Map();
 // History is newest-first. Reverse before stable sort to preserve same-time order.
 for(const s of [...sessions].reverse().sort((a,b)=>Date.parse(a.date)-Date.parse(b.date))){
  const m=baseMode(s.mode),day=dayNumber(s.date);
  for(const r of s.results){const key=unitKey(m,r),prev=map.get(key),ok=reviewSuccess(m,r);let level;
   if(!ok)level=-1;
   else if(!prev||prev.level<0)level=0;
   else if(day>=prev.due)level=Math.min(prev.level+1,INTERVALS.length-1);
   else level=prev.level;
   // Early correct answers do not move the due date or speed up the interval.
   const due=!ok?day:prev&&prev.level>=0&&day<prev.due?prev.due:day+INTERVALS[level];
   map.set(key,{mode:m,id:r.id,language:r.language,key:r.key,level,due,day,ok});
  }
 }
 return map;
}
function dueUnits(m,schedule,today=dayNumber()) {return [...schedule.values()].filter(r=>r.mode===m&&r.due<=today).sort((a,b)=>a.due-b.due||a.id.localeCompare(b.id)||unitKey(m,a).localeCompare(unitKey(m,b)));}
function dueBatch(m,schedule,today=dayNumber()) {const seen=new Set();return dueUnits(m,schedule,today).filter(r=>{if(seen.has(r.id))return false;seen.add(r.id);return true;});}
function streaks(sessions,today=dayNumber()){
 const days=[...new Set(sessions.map(s=>dayNumber(s.date)).filter(d=>d<=today))].sort((a,b)=>a-b),set=new Set(days);let current=0,longest=0,run=0,last=-Infinity;
 for(const d of days){run=d===last+1?run+1:1;longest=Math.max(longest,run);last=d;}
 for(let d=set.has(today)?today:today-1;set.has(d);d--)current++;
 return {current,longest,days:days.length};
}
function scoreParts(m,r){return m==='output'?[r.stages.filter(t=>t.ok).length,r.stages.length]:[Number(m==='normal'?r.ja&&r.en:r.ok),1];}
function pct(n,d){return d?Math.round(100*n/d):null;}
function aggregate(m,rs){return rs.reduce((a,r)=>{const [n,d]=scoreParts(m,r);return [a[0]+n,a[1]+d];},[0,0]);}
function renderDashSummary(){const schedule=makeSchedule(history),due=DASH_MODES.reduce((sum,m)=>sum+dueUnits(m,schedule).length,0);$('dashboard-summary').textContent=due?`今日の復習：${due}件・習熟度と学習記録`:'習熟度・正答率・復習予定を確認';}
function dashMetric(value,label){const d=element('div','dash-metric');d.append(element('b','',value),element('span','',label));return d;}
function openDashboard(){home.hidden=true;quiz.hidden=true;extra.hidden=true;library.hidden=true;output.hidden=true;$('dashboard').hidden=false;renderDashboard();window.scrollTo(0,0);$('dashboard-title').focus({preventScroll:true});}
function startDue(m){const batch=dueBatch(m,makeSchedule(history));if(!batch.length){renderDashboard();return;}$('dashboard').hidden=true;
 if(m==='normal')start(QUESTIONS.filter(q=>batch.some(r=>r.id===q.id)),'spaced');
 else if(m==='output')startOutput(batch.map(r=>r.id),'output-spaced');
 else startExtra(m+'-spaced',batch);
}
function renderDashboard(){
 const schedule=makeSchedule(history),today=dayNumber(),s=streaks(history,today);$('dash-kpis').replaceChildren(dashMetric(history.length+'回','保存済み学習'),dashMetric(s.current+'日','連続学習'),dashMetric(s.longest+'日','最長連続'),dashMetric(s.days+'日','学習日数'));
 const due=$('dash-due');due.replaceChildren();
 for(const m of DASH_MODES){const items=dueUnits(m,schedule,today),batch=dueBatch(m,schedule,today),total=allUnits(m).length,seen=[...schedule.values()].filter(r=>r.mode===m).length,box=element('div','due-row'),info=element('div','due-copy');info.append(element('b','',DASH_NAMES[m]),element('span','small muted',`復習 ${items.length}件 / 未学習 ${total-seen}件`));const b=element('button','secondary',batch.length?`${batch.length}件 練習 →`:'復習なし');b.type='button';b.disabled=!batch.length;b.addEventListener('click',()=>startDue(m));box.append(info,b);due.append(box);}
 renderDashDetail(schedule,today);
}
function renderDashDetail(schedule=makeSchedule(history),today=dayNumber()){
 $('mastery-title').textContent=isVocabMode($('dash-mode').value)?'用語別の習熟度':'System別の習熟度';
 const m=$('dash-mode').value,regular=history.filter(s=>s.mode===m),trend=$('dash-trend'),mastery=$('dash-mastery'),plan=$('dash-plan');trend.replaceChildren();mastery.replaceChildren();plan.replaceChildren();
 const records=regular.slice(0,12).reverse(),all=aggregate(m,regular.flatMap(s=>s.results)),rate=pct(...all);const metric=element('div','dash-average');metric.append(element('strong','',rate===null?'—':rate+'%'),element('span','small muted',`通常学習 ${regular.length}回の平均${m==='output'?'（段階別）':''}`));trend.append(metric);
 if(records.length){const graph=element('div','trend-chart');graph.setAttribute('role','list');graph.setAttribute('aria-label','通常学習の直近12回の正答率');for(const s of records){const [n,d]=aggregate(m,s.results),v=pct(n,d),col=element('div','trend-col');col.setAttribute('role','listitem');col.setAttribute('aria-label',`${formatDay(dayNumber(s.date))} ${v}% ${n}/${d}`);const track=element('div','trend-track'),bar=element('div','trend-bar');bar.style.height=v+'%';track.append(bar);col.append(element('span','trend-value',v+'%'),track,element('span','trend-date',formatDay(dayNumber(s.date)).slice(5)));graph.append(col);}trend.append(graph,element('p','small muted','直近12回（左から古い順）。苦手問題・間隔反復は平均と推移に含めません。'));}else trend.append(element('p','small muted','このモードの通常学習はまだありません。'));
 const ranked=[];
 for(const q of (isVocabMode(m)?VOCABULARY.map(v=>({id:v.id,ja:v.ref})):m==='definition'?DEFINITIONS.map(d=>({id:d.id,ja:'定義'})):QUESTIONS)){const rs=regular.flatMap(s=>s.results.filter(r=>r.id===q.id)),row=element('div','mastery-row'),heading=element('div','mastery-head');heading.append(element('b','',displayId(q.id)),element('span','',q.ja));row.append(heading);
 const metrics=m==='normal'?[['日本語',rs.filter(r=>r.ja).length,rs.length],['英語',rs.filter(r=>r.en).length,rs.length]]:[[m==='output'?'段階別':'正答率',...aggregate(m,rs)]];
 for(const [label,n,d] of metrics){const v=pct(n,d),line=element('div','mastery-line'),track=element('div','mastery-track'),fill=element('div','mastery-fill');fill.style.width=(v??0)+'%';if(v!==null&&v<60)fill.classList.add('low');track.append(fill);line.append(element('span','small muted',label),track,element('span','mastery-rate',v===null?'—':v+'%'),element('span','small muted',`${n}/${d}`));row.append(line);if(d)ranked.push({id:q.id,label,v,n,d});}mastery.append(row);}
 const weakest=ranked.filter(r=>r.v<100).sort((a,b)=>a.v-b.v||b.d-a.d).slice(0,3);const weak=element('div','content-tip',weakest.length?'重点復習：'+weakest.map(r=>`${displayId(r.id)} ${r.label} ${r.v}%（${r.n}/${r.d}）`).join('、'):ranked.length?'記録済みの通常学習はすべて正解です。':'通常学習の記録ができると苦手項目を表示します。');plan.append(weak);
 const units=allUnits(m).map(r=>({r,state:schedule.get(unitKey(m,r))})).sort((a,b)=>(a.state?.due??Infinity)-(b.state?.due??Infinity)||a.r.id.localeCompare(b.r.id));
 for(const {r,state} of units){const row=element('div','plan-row'),copy=element('div','plan-copy');copy.append(element('b','',displayId(r.id)+' '+unitLabel(m,r)));const status=state?state.due<=today?'復習対象':formatDay(state.due):'未学習';copy.append(element('span','small muted',state?`直近：${state.ok?(m==='output'?'正解（ヒントなし）':'正解'):'要復習'} / ${formatDay(state.day)}${state.due<=today?'・予定 '+formatDay(state.due):''}`:'通常学習で出題されます'));row.append(copy,element('span','plan-status '+(state&&state.due<=today?'due-now':''),status));plan.append(row);}
}
$('open-dashboard').addEventListener('click',openDashboard);$('dashboard-back').addEventListener('click',showHome);$('dash-mode').addEventListener('change',()=>renderDashDetail());
// Refresh the due count when returning to the tab, including after midnight.
document.addEventListener('visibilitychange',()=>{if(!document.hidden){renderDashSummary();if(!$('dashboard').hidden)renderDashboard();}});
function vocabItems(){const group=$('vocab-scope').value;return VOCABULARY.filter(v=>group==='all'||v.group===group);}
function renderVocabulary(){const items=vocabItems(),list=$('vocab-list');$('vocab-count').textContent=`${items.length}語 / 1セット（重複なし・ランダム）`;list.replaceChildren();
 for(const [group,label] of [['eight','8 Steps'],['five','5 Steps'],['average','平均率の法則']]){const selected=items.filter(v=>v.group===group);if(!selected.length)continue;const section=element('section','library-group library-group-'+group),head=element('div','library-group-head');head.append(element('h2','',label),element('span','library-count',`${selected.length}語`));section.append(head);for(const v of selected){const d=element('details','library-entry'),sum=element('summary','library-summary'),copy=element('div','library-copy');copy.append(element('b','',v.term),element('span','',v.ref));sum.append(copy);const box=element('div','review-explanation');box.append(element('h4','','意味'),element('p','',v.answer),element('p','small muted',v.explanation));d.append(sum,box);section.append(d);}list.append(section);}}
function openVocabulary(){home.hidden=true;quiz.hidden=true;extra.hidden=true;library.hidden=true;output.hidden=true;$('dashboard').hidden=true;$('vocabulary').hidden=false;renderVocabulary();window.scrollTo(0,0);$('vocab-title').focus({preventScroll:true});}
$('open-vocabulary').addEventListener('click',openVocabulary);$('library-vocab').addEventListener('click',openVocabulary);$('vocab-back').addEventListener('click',showHome);$('vocab-scope').addEventListener('change',renderVocabulary);
$('vocab-meaning').addEventListener('click',()=>startExtra('vocab-meaning',vocabItems()));$('vocab-term').addEventListener('click',()=>startExtra('vocab-term',vocabItems()));
loadHistory();refreshScope();renderLast(history[0]);renderHistory();renderDashSummary();
