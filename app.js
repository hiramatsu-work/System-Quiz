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
let order=[],index=0,results=[],graded=false;
function progress(n){$('progress').setAttribute('aria-valuenow',String(n));$('progress-fill').style.width=`${n/QUESTIONS.length*100}%`;}
function start(){order=shuffle(QUESTIONS);index=0;results=[];home.hidden=true;quiz.hidden=false;renderQuestion();}
function renderQuestion(){
  graded=false;form.reset();
  $('progress-label').textContent=`QUESTION ${String(index+1).padStart(2,'0')} / ${String(order.length).padStart(2,'0')}`;
  $('question-number').textContent=order[index].id;progress(index);
  for(const input of [ja,en]){input.readOnly=false;input.classList.remove('good','bad');const mark=$(input.id+'-mark');mark.hidden=true;mark.textContent='';mark.className='mark';}
  $('feedback').hidden=true;$('submit').hidden=false;$('submit').disabled=false;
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
function reviewField(label,value,correct,ok){
  const field=element('div','review-field');
  const heading=element('div','review-field-heading');
  heading.append(element('span','',label),element('span','review-mark '+(ok?'good':'bad'),ok?'○ 正解':(value.trim()?'× 不正解':'× 未解答')));
  const pair=element('dl','review-pair');
  pair.append(element('dt','','あなたの解答'),element('dd',ok?'good':'bad',value.trim()?value:'（未入力）'),element('dt','','正解'),element('dd','review-correct',correct));
  field.append(heading,pair);return field;
}
function buildReview(missed){
  const section=element('section','review-section');
  const title=element('h2','review-title','間違えた問題の振り返り');
  title.id='review-title';section.setAttribute('aria-labelledby',title.id);
  section.append(element('p','eyebrow','REVIEW / 復習'),title,element('p','small muted',`${missed.length}問を復習しましょう。入力した解答と正解を見比べて、解説を確認できます。`));
  for(const r of missed){
    const q=QUESTIONS.find(item=>item.id===r.id);
    const card=element('article','review-card');
    const header=element('div','review-card-header');
    header.append(element('h3','review-number',r.id),element('span','review-status',r.ja||r.en?'片方正解':'両方不正解'));
    card.append(header,reviewField('日本語タイトル',r.jaInput,q.ja,r.ja),reviewField('英語タイトル',r.enInput,q.en,r.en));
    const explanation=element('div','review-explanation');
    const list=element('ul','');
    for(const point of q.points)list.append(element('li','',point));
    explanation.append(element('h4','','Systemの解説'),element('p','',q.explanation),list);
    card.append(explanation);section.append(card);
  }
  return section;
}
function finish(){
  const complete=results.filter(r=>r.ja&&r.en).length,j=results.filter(r=>r.ja).length,e=results.filter(r=>r.en).length;
  const last=$('last');last.replaceChildren();
  const label=document.createElement('p');label.className='eyebrow';label.textContent='LAST RESULT / 今回の結果';
  const score=document.createElement('p');const strong=document.createElement('strong');strong.textContent=`${complete} / 8`;score.append(strong,document.createTextNode(' 問 両方正解'));
  const details=document.createElement('p');details.textContent=`日本語 ${j}/8　英語 ${e}/8`;
  const review=document.createElement('p');review.className='small muted';const missed=results.filter(r=>!r.ja||!r.en).sort((a,b)=>a.id.localeCompare(b.id));review.textContent=missed.length?`復習する番号：${missed.map(r=>r.id).join('、')}`:'全問正解です！';
  last.append(label,score,details,review);if(missed.length)last.append(buildReview(missed));last.hidden=false;showHome();
}
$('start').addEventListener('click',start);
$('next').addEventListener('click',()=>{if(!graded)return;if(index+1===order.length){graded=false;finish();}else{index++;renderQuestion();}});
$('quit').addEventListener('click',()=>{if(window.confirm('途中の解答を破棄してトップに戻りますか？')){graded=false;showHome();}});
// 日本語入力の変換確定時に誤って送信しないようにする。
form.addEventListener('keydown',event=>{if(event.key==='Enter'&&(event.isComposing||event.keyCode===229))event.preventDefault();});
