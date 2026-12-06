'use strict';
const $=id=>document.getElementById(id);
const types=[
 ['相づち','Backchannel','「はい」「なるほど」など、話を聞いていると伝える。','顧客：今は忙しくて。／返答：そうなんですね。','相手の話を遮らず、区切りで自然に返す。'],
 ['スピード','Speech rate','相手の話す速さに合わせ、聞き取りやすくする。','ゆっくり話す相手には、こちらも少しゆっくり説明する。','速さを完全に真似する必要はない。'],
 ['トーン・音量','Tone / volume','声の高低・調子・大きさを状況に合わせる。','落ち着いた声の相手には、穏やかで聞きやすい声で応じる。','怒鳴り声を真似する必要はない。'],
 ['間・リズム','Pauses / rhythm','話の区切りや返答のタイミングに配慮する。','相手が考えている間は、急かさず待つ。','沈黙を埋めるために話し続けない。'],
 ['復唱','Backtracking','相手が使った重要な言葉を繰り返して確認する。','顧客：費用が不安です。／返答：費用がご不安なんですね。','機械的に全て繰り返さない。'],
 ['言い換え・要約','Paraphrasing / summarizing','相手の話の要点を自分の言葉で整理し、理解が合っているか確認する。','返答：つまり、料金だけでなく手続きの手間も気になるのですね。','事実を足さず、認識が合っているか尋ねる。'],
 ['感情の受け止め','Reflection of feelings','相手の不安や喜びなどを言葉にして、気持ちを尊重する。','返答：それはご心配になりますよね。','気持ちを決めつけない。異なる意見にも配慮する。'],
 ['ミラーリング','Mirroring','対面で相手の姿勢やしぐさに自然に合わせる関連技法。','相手が穏やかにうなずく場面で、こちらも自然にうなずく。','電話では姿勢の一致は確認できない。露骨な模倣は避ける。']
];
const qs=[
 ['話を聞いていることを「はい」「なるほど」と短く伝える技法は？',0,[4,5,6]],
 ['ゆっくり話す顧客に、こちらも急がず同程度の速度で返す。何を調整している？',1,[0,2,3]],
 ['落ち着いた小さめの声の相手に、穏やかで聞きやすい声で応じる。何を調整している？',2,[1,3,7]],
 ['相手が考えて黙ったとき、言葉を重ねずに待つ。主に何を意識している？',3,[1,2,4]],
 ['「費用が不安です」に「費用がご不安なんですね」と重要な語を繰り返す技法は？',4,[0,5,7]],
 ['長い説明を聞き、要点を別の言葉でまとめて理解を確認する技法は？',5,[0,4,7]],
 ['「初めてで緊張します」に対して「緊張されているのですね」と気持ちを尊重する。特に何を目的とする？',6,[1,2,3]],
 ['対面で相手の姿勢やうなずきにさりげなく合わせる関連技法は？',7,[0,1,5]]
];
const scenarios=[
 ['忙しい顧客','今、ちょっと忙しくて、長い話は聞けないんですよ。',1.05,1,'相づち・時間の尊重','そうなんですね。お忙しいところ失礼しました。今お話ししてもよろしいですか。難しければここで失礼します。','短く受け止め、断る意思を尊重する。'],
 ['ゆっくり話す顧客','そうですね。料金の仕組みが、まだよく分からなくて。',.75,.95,'スピード・間','料金の仕組みが分かりにくいのですね。必要であれば、順番にゆっくりご説明します。','急がず話し、相手が理解したか確認する。'],
 ['費用が不安な顧客','興味はあるんですけど、毎月の費用がちょっと心配です。',.9,1,'復唱・感情の受け止め','毎月の費用がご心配なんですね。どのような点が気になりますか。','重要な言葉を拾い、懸念を否定せず聞く。'],
 ['早口の顧客','料金も気になるし、切り替えの手続きも面倒じゃないかと思っていて。',1.22,1.05,'スピード・要約','料金と切り替えの手間の両方が気になる、ということですね。認識は合っていますか。','少しテンポを合わせつつ明瞭に話す。'],
 ['不安を抱える新人','何回も断られて、自分に向いていないんじゃないかと思っています。',.82,.9,'共感・傾聴（8-1・8-6の指導場面）','断られることが続いて、不安になっているんですね。どんな場面が特につらかったですか。','無理に前向きにさせず、まず気持ちを聞く。'],
 ['説明に迷っている相手','うーん、どうしようかな。少し考えてもいいですか。',.76,1,'間・相手の意思の尊重','もちろんです。ゆっくりご検討ください。必要な情報があればお伝えします。','考える時間を奪わない。'],
 ['嬉しい報告をする新人','今日、初めて自分で目標を達成できたんです！',1.12,1.15,'トーン・感情の受け止め（8-4の指導場面）','目標を達成できたんですね！おめでとうございます。どんな工夫がうまくいきましたか。','喜びに自然に応え、本人の工夫に関心を向ける。'],
 ['今回は不要な顧客','説明は分かりましたが、今回は必要ありません。',.95,1,'相づち・意思の尊重（No Buy, Good Bye）','承知しました。お時間をいただき、ありがとうございました。','Noを受け入れ、押し付けずに終える。']
];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const node=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e};
const key='systemQuiz.pacing.v1';let history=[],storageOK=true;
try{const x=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(x))history=x.filter(r=>r&&typeof r.date==='string'&&['quiz','voice'].includes(r.kind)&&Number.isFinite(r.score)&&Number.isFinite(r.total)).slice(0,100)}catch{storageOK=false}
function persist(){try{localStorage.setItem(key,JSON.stringify(history));storageOK=true}catch{storageOK=false}}
function log(kind,score,total,label){history.unshift({kind,score,total,label,date:new Date().toISOString()});history=history.slice(0,100);persist();renderHistory()}
function renderHistory(){const root=$('history');root.replaceChildren();if(!storageOK)root.append(node('p','保存領域を利用できません。履歴はこのページ内のみです。','small muted'));if(!history.length)root.append(node('p','まだ練習履歴はありません。','small muted'));for(const h of history.slice(0,10)){root.append(node('p',`${new Date(h.date).toLocaleString('ja-JP')}　${h.kind==='quiz'?'クイズ':'音声・自己評価'}　${h.score}/${h.total}　${h.label||''}`,'small'))}}
let rec=null,recStream=null,recognition=null,audioUrl=null,recordStart=0,session=0,pending=false,speechOn=false;
function status(t){$('speech-status').textContent=t}
function controls(){const active=!!rec&&rec.state!=='inactive';$('record').disabled=pending||!!recognition||speechOn;$('recognize').disabled=pending||active||speechOn;$('listen').disabled=pending||active||!!recognition||speechOn;$('reveal').disabled=pending||active||!!recognition||speechOn;$('save').disabled=pending||active||!!recognition||speechOn;$('record').textContent=active?'録音停止':'録音開始';$('recognize').textContent=recognition?'音声入力を停止':'マイクで文字入力'}
function cleanup(){session++;pending=false;speechOn=false;if(window.speechSynthesis)window.speechSynthesis.cancel();if(recognition){const r=recognition;recognition=null;try{r.abort()}catch{}}if(rec&&rec.state!=='inactive'){try{rec.stop()}catch{}}rec=null;if(recStream)recStream.getTracks().forEach(t=>t.stop());recStream=null;if(audioUrl)URL.revokeObjectURL(audioUrl);audioUrl=null;$('playback').pause();$('playback').removeAttribute('src');$('playback').hidden=true;controls()}
function show(id){for(const v of ['home','library','quiz','results','voice'])$('pac-'+v).hidden=v!==id;window.scrollTo(0,0);if(id==='home')renderHistory()}
function back(){cleanup();show('home')}
document.querySelectorAll('[data-back]').forEach(b=>b.onclick=back);window.addEventListener('pagehide',cleanup);
$('clear').onclick=()=>{if(confirm('ペーシングの履歴だけを削除しますか？')){history=[];persist();renderHistory()}};
for(const [title,en,meaning,ex,tip] of types){const d=node('details',undefined,'pac-item');d.append(node('summary',`${title} / ${en}`),node('p',meaning),node('p','例：'+ex),node('p','ポイント：'+tip,'muted'));$('types').append(d)}
$('learn').onclick=()=>show('library');let queue=[],position=0,answers=[],locked=false;
function startQuiz(ids){queue=shuffle(ids);position=0;answers=[];show('quiz');draw()}
function draw(){locked=false;const [q,k,other]=qs[queue[position]];$('q-progress').textContent=`QUESTION ${position+1} / ${queue.length}`;$('q-bar').style.width=`${position/queue.length*100}%`;$('q-category').textContent='種類・場面別クイズ';$('q-text').textContent=q;$('choices').replaceChildren();$('q-feedback').hidden=true;$('q-next').hidden=true;for(const v of shuffle([k,...other])){const b=node('button',types[v][0],'pac-choice');b.type='button';b.dataset.choice=v;b.onclick=()=>grade(v);$('choices').append(b)}}
function grade(v){if(locked)return;locked=true;const id=queue[position],k=qs[id][1];answers.push({id,v,ok:v===k});for(const b of $('choices').children){b.disabled=true;if(+b.dataset.choice===k)b.classList.add('good');else if(+b.dataset.choice===v)b.classList.add('bad')}$('q-feedback').textContent=`${v===k?'○ 正解':'× 不正解'}　正解：${types[k][0]}。${types[k][2]} ${types[k][4]}`;$('q-feedback').hidden=false;$('q-bar').style.width=`${(position+1)/queue.length*100}%`;$('q-next').hidden=false;$('q-next').textContent=position+1===queue.length?'結果を確認する':'次の問題へ →'}
$('quiz-start').onclick=()=>startQuiz(qs.map((_,i)=>i));$('q-next').onclick=()=>{if(!locked)return;if(++position<queue.length){draw();return}const wrong=answers.filter(a=>!a.ok);log('quiz',answers.length-wrong.length,answers.length,'種類・場面別');$('score').textContent=`${answers.length-wrong.length} / ${answers.length} 問 正解`;$('mistakes').replaceChildren();for(const a of wrong){const k=qs[a.id][1];const d=node('div',undefined,'pac-item');d.append(node('b',qs[a.id][0]),node('p','あなたの回答：'+types[a.v][0],'bad'),node('p','正解：'+types[k][0],'good'),node('p',types[k][2]));$('mistakes').append(d)}if(!wrong.length)$('mistakes').append(node('p','全問正解です。'));$('retry').hidden=!wrong.length;$('retry').onclick=()=>startQuiz(wrong.map(a=>a.id));show('results')};
for(let i=0;i<scenarios.length;i++){const o=node('option',scenarios[i][0]);o.value=i;$('scenario').append(o)}
const criteria=['相手の言葉や気持ちを受け止めた','声の速さ・トーン・間を場面に合わせられた','話を遮らず、自然なタイミングで返答した','相手の意思を尊重し、押し付けなかった'];
function scenario(){return scenarios[+$('scenario').value]}
function setScenario(){cleanup();const s=scenario();$('goal').textContent='練習する技法：'+s[4];$('customer').textContent=s[1];$('pace').textContent='読み上げ速度の設定：'+s[2]+'倍（端末の音声によって変わります）';$('reply').value='';$('duration').textContent='';$('voice-feedback').hidden=true;$('checks').replaceChildren();for(const t of criteria){const l=node('label'),c=node('input');c.type='checkbox';l.append(c,document.createTextNode(t));$('checks').append(l)}status('音声なしでも練習できます。')}
$('voice-start').onclick=()=>{show('voice');setScenario()};$('scenario').onchange=setScenario;
$('listen').onclick=()=>{if(!('speechSynthesis'in window)){status('このブラウザは読み上げ非対応です。発言文を読んで練習してください。');return}const s=scenario(),token=session,u=new SpeechSynthesisUtterance(s[1]);u.lang='ja-JP';u.rate=s[2];u.pitch=s[3];const voice=window.speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('ja'));if(voice)u.voice=voice;u.onend=()=>{if(token===session){speechOn=false;controls();status('返答してください。')}};u.onerror=()=>{if(token===session){speechOn=false;controls();status('読み上げが利用できません。発言文を読んでください。')}};speechOn=true;controls();status('読み上げ中…');try{window.speechSynthesis.speak(u)}catch{u.onerror()}};
$('recognize').onclick=()=>{if(recognition){try{recognition.stop()}catch{}return}const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){status('音声認識非対応です。Chrome等の対応ブラウザ、または手入力を利用してください。');return}const r=new SR(),token=session,base=$('reply').value;recognition=r;r.lang='ja-JP';r.interimResults=true;r.continuous=false;r.onresult=e=>{if(token!==session)return;let t='';for(let i=0;i<e.results.length;i++)t+=e.results[i][0].transcript;$('reply').value=base+(base?' ':'')+t};let failed=false;r.onerror=e=>{if(token!==session)return;failed=true;status('音声認識を利用できません（'+e.error+'）。手入力でも練習できます。')};r.onend=()=>{if(token!==session)return;recognition=null;controls();if(!failed)status('音声入力終了。認識された文章を確認してください。')};try{r.start();status('音声認識中…（ブラウザの認識サービスを使用）');controls()}catch{recognition=null;controls();status('音声認識の開始に失敗しました。')}};
$('record').onclick=async()=>{if(rec&&rec.state!=='inactive'){rec.stop();return}if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){status('録音非対応、または安全な接続ではありません。HTTPSで開いてください。');return}const token=session;pending=true;controls();try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});if(token!==session){stream.getTracks().forEach(t=>t.stop());return}recStream=stream;const chunks=[];const r=new MediaRecorder(stream);rec=r;r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};r.onstop=()=>{stream.getTracks().forEach(t=>t.stop());if(token!==session)return;rec=null;recStream=null;if(audioUrl)URL.revokeObjectURL(audioUrl);if(chunks.length){audioUrl=URL.createObjectURL(new Blob(chunks,{type:r.mimeType||chunks[0].type}));$('playback').src=audioUrl;$('playback').hidden=false;$('duration').textContent=`録音時間：約${Math.max(0,Math.round((performance.now()-recordStart)/1000))}秒`;status('録音終了。聞き返して確認してください。')}else{status('録音データがありません。再度お試しください。')}controls()};r.onerror=()=>{if(token===session){cleanup();status('録音できませんでした。')}};recordStart=performance.now();r.start();status('録音中…');}catch{if(token===session){if(recStream)recStream.getTracks().forEach(t=>t.stop());recStream=null;rec=null;status('マイクを利用できません。権限を確認するか手入力してください。')}}finally{if(token===session){pending=false;controls()}}};
$('reveal').onclick=()=>{const s=scenario();$('model').textContent=s[5];$('advice').textContent=s[6];$('voice-feedback').hidden=false};$('save').onclick=()=>{const checked=[...$('checks').querySelectorAll('input')].filter(c=>c.checked).length;log('voice',checked,criteria.length,scenario()[0]);$('scenario').value=(+$('scenario').value+1)%scenarios.length;setScenario();status('自己評価を保存しました。次の場面です。')};
renderHistory();controls();
