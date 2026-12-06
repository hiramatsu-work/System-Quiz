'use strict';
const $=id=>document.getElementById(id);
// 表現、使う相手、ニュアンス。分類は練習用で重複を許す。
const groups=[
 ['傾聴・続きを促す','話を聞いていることを示す。話の区切りで短く。',[
 ['はい','丁寧・共通','基本の相づち。穏やかに。'],['ええ','丁寧・共通','自然な短い反応。'],['うんうん','親しい相手','社内の親しい相手向け。初対面の顧客には避ける。'],['そうなんですね','丁寧・共通','事実を受け止める。'],['それで、どうなったんですか？','丁寧・共通','続きを聞きたいとき。']]],
 ['理解・納得','説明を理解したと伝える。分からないときは無理に使わない。',[
 ['なるほど','共通','理由や仕組みが分かったとき。顧客には多用しない。'],['そういうことなんですね','丁寧・共通','話の意味がつながったとき。'],['よく分かりました','丁寧','説明が理解できたとき。'],['そういうことか','親しい相手','理由が腑に落ちたとき。'],['理解できました','丁寧・共通','内容を把握したことを伝える。']]],
 ['共感・気持ちの受容','不安や困り事に寄り添う。経験や気持ちを決めつけない。',[
 ['それは大変でしたね','丁寧・共通','苦労を聞いたとき。'],['それはご心配ですよね','丁寧','心配を打ち明けられたとき。'],['不安になりますよね','丁寧・共通','不安を本人が述べたとき。'],['それは困りますよね','丁寧・共通','困り事を聞いたとき。'],['そっか、大変だったね','親しい相手','社内の親しい相手の苦労に。']]],
 ['驚き・関心','新しい事実や意外な話への自然な反応。大げさにしない。',[
 ['そうだったんですね','丁寧・共通','知らなかった経緯を聞いたとき。'],['そうなんですか','丁寧・共通','意外な情報を知ったとき。'],['初めて知りました','丁寧・共通','本当に知らなかったとき。'],['それは意外ですね','共通','意外性を率直に伝える。'],['え、そうなの？','親しい相手','驚いたとき。疑うような口調に注意。']]],
 ['肯定・賛同','実際に賛成できる点に同意を示す。相づちだけで契約同意とはみなさない。',[
 ['確かに','共通','納得できる意見に。'],['おっしゃるとおりです','丁寧','相手の意見に明確に賛同するとき。'],['そうですよね','丁寧・共通','共感や賛同。無条件の同意に注意。'],['私もそう思います','丁寧・共通','自分も同じ意見のとき。'],['たしかにそうだね','親しい相手','身近な相手に賛同する。']]],
 ['喜び・承認','良い知らせや努力を受け止める。過剰な持ち上げは避ける。',[
 ['それはよかったですね','丁寧・共通','良い知らせを聞いたとき。'],['おめでとうございます','丁寧','達成や成功への祝意。'],['素晴らしいですね','丁寧・共通','成果や工夫を称える。'],['頑張りましたね','主に社内・指導','努力を知っている場合に。'],['やったね','親しい相手','達成を一緒に喜ぶ。']]],
 ['復唱・確認','重要な言葉を拾い、認識が合っているか確認する。',[
 ['〇〇なんですね','丁寧・共通','相手の言葉を自然に復唱する。'],['〇〇が気になるのですね','丁寧','懸念点を復唱する。'],['つまり、〇〇ということですね','丁寧・共通','要点を短く整理する。'],['〇〇という理解で合っていますか？','丁寧','誤解がないか確認する。'],['〇〇ってこと？','親しい相手','意味を確かめる。']]],
 ['受け入れ・了承','依頼や意思を受け止める。断りにも礼儀を保つ。',[
 ['承知しました','丁寧','相手の依頼や意思を受け止める。'],['かしこまりました','丁寧','接客での依頼への了承。'],['分かりました','丁寧・共通','理解や了承を伝える。'],['ありがとうございます','丁寧・共通','話してくれたことへの感謝。'],['了解、ありがとう','親しい相手','社内の親しい相手への了承。']]]
];
// scope, situation, utterance, group, examples, tip
const questions=[
 ['customer','利用状況を説明するお客様','今は別の会社のサービスを使っているんですよ。',0,['はい、そうなんですね。','ええ、現在は別の会社をご利用なんですね。'],'まず事実を受け止める。すぐに反論や提案を始めない。'],
 ['customer','仕組みを教えてくれるお客様','請求は本社でまとめて管理しているんです。',1,['そういうことなんですね。','なるほど、よく分かりました。','本社で一括管理されているんですね。'],'仕組みを理解したと伝える。顧客への「なるほど」は多用しない。'],
 ['customer','費用が不安なお客様','毎月の支払いが増えないか心配なんです。',2,['それはご心配ですよね。','毎月の支払いがご心配なんですね。'],'不安を否定しない。根拠のない安心を約束しない。'],
 ['customer','初めて聞く情報','実は先月、事務所を移転したばかりなんです。',3,['そうだったんですね。','そうなんですか、移転されたばかりなんですね。'],'意外な情報を自然に受け止める。'],
 ['customer','同意できる意見','契約の前に料金や条件をちゃんと確認したいですよね。',4,['おっしゃるとおりです。','確かに、確認は大切ですよね。'],'実際に賛同できる内容なので、肯定の言葉を使う。'],
 ['customer','良い知らせを聞く','先月、新しい店舗をオープンできたんです。',5,['おめでとうございます。','それはよかったですね。'],'良い知らせに合わせて明るく、過剰な反応は避ける。'],
 ['customer','条件を整理したいお客様','料金も大事なんですが、手続きの手間も気になります。',6,['料金と手続きの両方が気になるんですね。','つまり、費用と手間の両方が重要ということですね。'],'複数の懸念を短く整理する。勝手に優先順位を決めない。'],
 ['customer','今回は不要というお客様','説明は分かりましたが、今回は必要ありません。',7,['承知しました。ありがとうございます。','分かりました。お時間をいただきありがとうございました。'],'断る意思を尊重して終える。No Buy, Good Bye。'],
 ['team','話を続けている同僚','午前中はいつもより問い合わせが多くてね。',0,['うんうん。','そうなんですね。','それで、どうなったんですか？'],'話が続く場合は短い相づち。相手との関係に合わせる。'],
 ['team','工夫を説明する同僚','最初の説明を短くしたら、話を聞いてもらえることが増えたよ。',1,['なるほど、そういうことか。','そういうことなんですね。'],'理由が理解できたと伝える。'],
 ['team','落ち込んでいる新人','今日は何度も断られて、ちょっと自信がなくなりました。',2,['それは大変でしたね。','断られることが続いて、不安になったんですね。'],'まず気持ちを聞く。すぐに励ましや説教に切り替えない。'],
 ['team','予想外の報告','実は来月から別の案件を担当することになったんです。',3,['そうなんですか。','そうだったんですね。'],'驚きを自然に伝える。否定的に響く口調は避ける。'],
 ['team','チーム運営の提案','ミスがあったら早めに共有した方がいいと思います。',4,['確かに、そうですね。','私もそう思います。'],'賛同できる場合の返答。違う意見なら理解だけを示す。'],
 ['team','目標達成の報告','今日、初めて自分で目標を達成できました！',5,['おめでとうございます！','頑張りましたね。','やったね！'],'相手の喜びと努力を受け止める。'],
 ['team','改善点の相談','声のトーンより、まず説明の長さを改善したいです。',6,['まず説明の長さを改善したいんですね。','説明の長さが優先という理解で合っていますか？'],'要点を繰り返し、認識を確認する。'],
 ['team','依頼を受ける','この資料、明日のミーティングまでに確認してもらえますか？',7,['承知しました。','分かりました。','了解、ありがとう。'],'引き受けられる場合の了承。難しい場合は期限を相談する。']
];
const node=(tag,text,cls)=>{const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const KEY='systemQuiz.aizuchi.v1';let history=[],storageOK=true;try{const h=JSON.parse(localStorage.getItem(KEY)||'[]');if(Array.isArray(h))history=h.filter(r=>r&&typeof r.date==='string'&&Array.isArray(r.answers)).slice(0,100)}catch{storageOK=false}
let queue=[],pos=0,answers=[],phase='answer',usedHint=false,recognition=null,speaking=false,token=0,retryIds=[];
function renderHistory(){const root=$('history');root.replaceChildren();if(!storageOK)root.append(node('p','保存できない環境です。','small muted'));if(!history.length)root.append(node('p','まだ練習履歴はありません。','small muted'));for(const h of history.slice(0,10)){const d=node('details',undefined,'pac-item');d.append(node('summary',`${new Date(h.date).toLocaleString('ja-JP')}　${h.answers.filter(a=>a.ok).length}/${h.answers.length} できた`));for(const a of h.answers){if(!questions[a.id])continue;const q=questions[a.id];d.append(node('p',`${a.ok?'○':'×'} ${q[2]}\nあなたの返答：${a.reply||'未入力'}\n返答例：${q[4].join(' / ')}`))}root.append(d)}}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(history));storageOK=true}catch{storageOK=false}renderHistory()}
function status(t){$('status').textContent=t}
function sync(){const locked=phase!=='answer';$('mic').disabled=locked||speaking;$('listen').disabled=!!recognition||speaking;$('reveal').disabled=locked||!!recognition||speaking;$('reply').readOnly=locked||!!recognition;$('hint').disabled=locked||usedHint;$('mic').textContent=recognition?'音声入力を停止':'マイクで文字入力'}
function stopAudio(){token++;speaking=false;if(window.speechSynthesis)window.speechSynthesis.cancel();if(recognition){const r=recognition;recognition=null;try{r.abort()}catch{}}sync()}
function show(v){stopAudio();for(const id of ['home','library','quiz','results'])$(id).hidden=id!==v;window.scrollTo(0,0);if(v==='home')renderHistory()}
function speak(text){if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){if(!$('quiz').hidden)status('読み上げ非対応です。文章を読んで練習してください。');return}stopAudio();const t=token,u=new SpeechSynthesisUtterance(text);u.lang='ja-JP';u.rate=.95;const voice=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('ja'));if(voice)u.voice=voice;const end=()=>{if(t!==token)return;speaking=false;sync()};u.onend=end;u.onerror=()=>{end();if(t===token&&!$('quiz').hidden)status('読み上げを利用できません。')};speaking=true;sync();try{speechSynthesis.speak(u)}catch{u.onerror()}}
function renderLibrary(){const root=$('groups'),s=$('search').value.trim().normalize('NFKC').toLowerCase();root.replaceChildren();for(const [name,desc,words] of groups){const filtered=words.filter(w=>[name,desc,...w].join(' ').normalize('NFKC').toLowerCase().includes(s));if(!filtered.length)continue;const d=node('details',undefined,'az-group');d.open=true;d.append(node('summary',`${name}（${filtered.length}表現）`),node('p',desc,'small muted'));for(const w of filtered){const p=node('div',undefined,'az-phrase'),r=node('div',undefined,'az-example'),b=node('button','▶ 聞く','plain');b.type='button';b.onclick=()=>speak(w[0].replaceAll('〇〇','料金'));r.append(node('b',w[0]),b);p.append(r,node('span',w[1]+' ｜ '+w[2]));d.append(p)}root.append(d)}if(!root.children.length)root.append(node('p','該当する表現はありません。','small muted'))}
$('library-btn').onclick=()=>{show('library');renderLibrary()};$('search').oninput=renderLibrary;
function draw(){stopAudio();phase='answer';usedHint=false;const q=questions[queue[pos]];$('progress').textContent=`QUESTION ${pos+1} / ${queue.length}`;$('bar').style.width=`${pos/queue.length*100}%`;$('context').textContent=q[1];$('prompt').textContent=q[2];$('reply').value='';$('feedback').hidden=true;$('hint-text').hidden=true;$('reveal').hidden=false;status('声を聞く、または文章を読んで返答してください。');sync()}
function start(ids){if(!ids.length)return;queue=shuffle(ids);pos=0;answers=[];show('quiz');draw()}
$('start').onclick=()=>{const scope=$('scope').value,count=$('count').value;let ids=shuffle(questions.map((q,i)=>({q,i})).filter(({q})=>scope==='all'||q[0]===scope).map(({i})=>i));if(count!=='all')ids=ids.slice(0,+count);start(ids)};
$('hint').onclick=()=>{usedHint=true;$('hint-text').textContent='ヒント：'+groups[questions[queue[pos]][3]][0];$('hint-text').hidden=false;sync()};$('listen').onclick=()=>speak(questions[queue[pos]][2]);
$('mic').onclick=()=>{if(recognition){try{recognition.stop()}catch{}return}const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){status('音声認識に対応していません。手入力で練習できます。');return}const r=new SR(),t=token,base=$('reply').value;recognition=r;r.lang='ja-JP';r.interimResults=true;r.continuous=false;r.onresult=e=>{if(t!==token)return;let v='';for(let i=0;i<e.results.length;i++)v+=e.results[i][0].transcript;$('reply').value=base+(base?' ':'')+v};let failed=false;r.onerror=e=>{if(t!==token)return;failed=true;status('音声認識を利用できません（'+e.error+'）。手入力してください。')};r.onend=()=>{if(t!==token)return;recognition=null;sync();if(!failed)status('音声入力終了。認識された文を確認してください。')};try{r.start();status('音声認識中…（端末の認識サービスを使用）');sync()}catch{recognition=null;sync();status('音声認識を開始できません。')}};
$('reveal').onclick=()=>{if(phase!=='answer'||recognition||speaking)return;phase='review';const q=questions[queue[pos]];$('examples').replaceChildren();for(const ex of q[4]){const r=node('div',undefined,'az-example'),b=node('button','▶ 聞く','plain');b.type='button';b.onclick=()=>speak(ex);r.append(node('span',ex),b);$('examples').append(r)}$('tip').textContent=q[5];$('feedback').hidden=false;$('reveal').hidden=true;sync()};
function grade(ok){if(phase!=='review')return;phase='done';const reply=$('reply').value.trim();answers.push({id:queue[pos],reply,ok:ok&&!!reply,hint:usedHint});if(++pos<queue.length){draw();return}const correct=answers.filter(a=>a.ok).length;history.unshift({date:new Date().toISOString(),answers:[...answers]});history=history.slice(0,100);persist();$('score').textContent=`${correct} / ${answers.length} 問 できた`;$('result-note').textContent=`ヒント使用 ${answers.filter(a=>a.hint).length} 回（自己採点）`;$('review').replaceChildren();retryIds=answers.filter(a=>!a.ok).map(a=>a.id);for(const a of answers.filter(a=>!a.ok)){const q=questions[a.id],d=node('div',undefined,'pac-item');d.append(node('b',q[2]),node('p','あなたの返答：'+(a.reply||'未入力'),'bad'),node('p','返答例：'+q[4].join(' / '),'good'),node('p',q[5]));$('review').append(d)}if(!retryIds.length)$('review').append(node('p','全問できました。次は別の表現でも練習しましょう。'));$('retry').hidden=!retryIds.length;show('results')}
$('ok').onclick=()=>grade(true);$('ng').onclick=()=>grade(false);$('retry').onclick=()=>start(retryIds);document.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>{if(!$('quiz').hidden&&!confirm('途中の練習を終了しますか？ このセットは保存されません。'))return;show('home')});$('clear').onclick=()=>{if(confirm('相づち練習の履歴だけを削除しますか？')){history=[];persist()}};window.addEventListener('pagehide',stopAudio);renderHistory();sync();
