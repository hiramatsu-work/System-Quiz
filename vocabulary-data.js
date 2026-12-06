// 研修ノートの用語。意味は研修内の使い方を基準にする。
const VOCABULARY = [
  {
    "id": "word-attitude",
    "ref": "8-1",
    "term": "Attitude（アティチュード）",
    "answer": "姿勢・態度・捉え方。",
    "aliases": [
      "Attitude",
      "アティチュード"
    ],
    "explanation": "特に捉え方を重視する。同じ出来事でも判断・行動が変わる。",
    "points": [
      "関連項目：8-1"
    ],
    "group": "eight"
  },
  {
    "id": "word-positive",
    "ref": "8-1",
    "term": "Positive（ポジティブ）",
    "answer": "物事の良い側面を捉えること。",
    "aliases": [
      "Positive",
      "ポジティブ"
    ],
    "explanation": "水が半分入ったコップを「まだ半分ある」と捉える例。",
    "points": [
      "関連項目：8-1"
    ],
    "group": "eight"
  },
  {
    "id": "word-negative",
    "ref": "8-1",
    "term": "Negative（ネガティブ）",
    "answer": "物事の否定的な側面を捉えること。",
    "aliases": [
      "Negative",
      "ネガティブ"
    ],
    "explanation": "水が半分入ったコップを「もう半分しかない」と捉える例。",
    "points": [
      "関連項目：8-1"
    ],
    "group": "eight"
  },
  {
    "id": "word-host",
    "ref": "8-2",
    "term": "Host（ホスト）",
    "answer": "主催者。開始時刻に間に合うよう前から準備する側。",
    "aliases": [
      "Host",
      "ホスト"
    ],
    "explanation": "Guestとの違いは動き始める時間。",
    "points": [
      "関連項目：8-2"
    ],
    "group": "eight"
  },
  {
    "id": "word-guest",
    "ref": "8-2",
    "term": "Guest（ゲスト）",
    "answer": "招待客。主催者から招かれる側。",
    "aliases": [
      "Guest",
      "ゲスト"
    ],
    "explanation": "HostとGuestの違いを時間厳守の例で学ぶ。",
    "points": [
      "関連項目：8-2"
    ],
    "group": "eight"
  },
  {
    "id": "word-ownership",
    "ref": "8-2",
    "term": "当事者意識",
    "answer": "自分の仕事・成長を自分事として捉え、自ら準備して行動する意識。",
    "aliases": [
      "当事者意識"
    ],
    "explanation": "Guest意識からHost意識へ。",
    "points": [
      "関連項目：8-2"
    ],
    "group": "eight"
  },
  {
    "id": "word-pma",
    "ref": "8-3",
    "term": "Positive Mental Attitude（PMA）",
    "answer": "前向きな心構え。Noをもらっても感謝の気持ちを持つ。",
    "aliases": [
      "Positive Mental Attitude",
      "PMA",
      "ポジティブメンタルアティチュード"
    ],
    "explanation": "Noの準備としてノートに登場する用語。",
    "points": [
      "関連項目：8-3"
    ],
    "group": "eight"
  },
  {
    "id": "word-goodbye",
    "ref": "8-3",
    "term": "No Buy, Good Bye",
    "answer": "買わない人にも良いさよならを。",
    "aliases": [
      "No Buy Good Bye",
      "No Buy Goodbye",
      "ノーバイグッバイ"
    ],
    "explanation": "相手が買わなくても、話を聞いてくれたことに感謝する。",
    "points": [
      "関連項目：8-3"
    ],
    "group": "eight"
  },
  {
    "id": "word-pace",
    "ref": "8-4",
    "term": "Pace Set（ペースセット）",
    "answer": "1日をフェーズごとに区切って、目標設定をする方法。",
    "aliases": [
      "Pace Set",
      "Paceset",
      "ペースセット"
    ],
    "explanation": "逆算する力と、あきらめない力を身につける。",
    "points": [
      "関連項目：8-4"
    ],
    "group": "eight"
  },
  {
    "id": "word-territory",
    "ref": "8-5",
    "term": "Territory（テリトリー）",
    "answer": "領域。自分が担当する範囲。",
    "aliases": [
      "Territory",
      "テリトリー"
    ],
    "explanation": "先入観で機会を捨てず、任された範囲を適切に回る。",
    "points": [
      "関連項目：8-5"
    ],
    "group": "eight"
  },
  {
    "id": "word-pioneer",
    "ref": "8-5",
    "term": "Pioneer（パイオニア）",
    "answer": "先駆者。",
    "aliases": [
      "Pioneer",
      "パイオニア"
    ],
    "explanation": "ノートでは経営者＝先駆者、パイオニアと表現。",
    "points": [
      "関連項目：8-5"
    ],
    "group": "eight"
  },
  {
    "id": "word-detox",
    "ref": "8-6",
    "term": "Detox（デトックス）",
    "answer": "息抜き。ネガティブを排出して気持ちを切り替えること。",
    "aliases": [
      "Detox",
      "デトックス"
    ],
    "explanation": "自分に合う息抜きの方法を持つ。",
    "points": [
      "関連項目：8-6"
    ],
    "group": "eight"
  },
  {
    "id": "word-vision",
    "ref": "8-7",
    "term": "Vision（ビジョン）",
    "answer": "方向性。自分がどこに向かっているかという将来のイメージ。",
    "aliases": [
      "Vision",
      "ビジョン"
    ],
    "explanation": "人は方向性（Vision）についてくる。",
    "points": [
      "関連項目：8-7"
    ],
    "group": "eight"
  },
  {
    "id": "word-responsibility",
    "ref": "8-8",
    "term": "自責の念",
    "answer": "常に自分に矢印を向け、自分が改善できることを考えること。",
    "aliases": [
      "自責の念",
      "自責"
    ],
    "explanation": "自分を責めることとは異なる。",
    "points": [
      "関連項目：8-8"
    ],
    "group": "eight"
  },
  {
    "id": "word-concern",
    "ref": "8-8",
    "term": "関心の輪",
    "answer": "関心はあるが、自分ではどうしようもできないもの。",
    "aliases": [
      "関心の輪"
    ],
    "explanation": "例：天気や税金など、現時点で直接変えられないこと。",
    "points": [
      "関連項目：8-8"
    ],
    "group": "eight"
  },
  {
    "id": "word-influence",
    "ref": "8-8",
    "term": "影響の輪",
    "answer": "自分が相手に影響を与えられるもの。",
    "aliases": [
      "影響の輪"
    ],
    "explanation": "自分で管理できる行動を積み重ねる。",
    "points": [
      "関連項目：8-8"
    ],
    "group": "eight"
  },
  {
    "id": "word-impulse",
    "ref": "5 Steps",
    "term": "Impulse（インパルス）",
    "answer": "衝動。心がグッと動く瞬間。",
    "aliases": [
      "Impulse",
      "インパルス"
    ],
    "explanation": "5 Stepsの定義に登場。5-4では商材の理解→いいね→ほしいねの流れを学ぶ。",
    "points": [
      "関連項目：5 Steps"
    ],
    "group": "five"
  },
  {
    "id": "word-smile",
    "ref": "5-1",
    "term": "Smile（スマイル）",
    "answer": "笑声。",
    "aliases": [
      "Smile",
      "スマイル"
    ],
    "explanation": "電話でも笑顔が伝わる声を意識する。",
    "points": [
      "関連項目：5-1"
    ],
    "group": "five"
  },
  {
    "id": "word-excitement",
    "ref": "5-1",
    "term": "Excitement（エキサイトメント）",
    "answer": "熱意。",
    "aliases": [
      "Excitement",
      "エキサイトメント"
    ],
    "explanation": "イントロダクションの基本。",
    "points": [
      "関連項目：5-1"
    ],
    "group": "five"
  },
  {
    "id": "word-eye",
    "ref": "5-1",
    "term": "Eye Contact（アイコンタクト）",
    "answer": "相手に集中すること。",
    "aliases": [
      "Eye Contact",
      "Eyecontact",
      "アイコンタクト"
    ],
    "explanation": "ノートでは「ながら架電NG」と記載。",
    "points": [
      "関連項目：5-1"
    ],
    "group": "five"
  },
  {
    "id": "word-ice",
    "ref": "5-1",
    "term": "Ice Break（アイスブレイク）",
    "answer": "仲良くなること。相手の警戒を解くこと。",
    "aliases": [
      "Ice Break",
      "Icebreak",
      "Ice Breaker",
      "Ice Breaking",
      "アイスブレイク"
    ],
    "explanation": "挨拶の段階で安心を作る。",
    "points": [
      "関連項目：5-1"
    ],
    "group": "five"
  },
  {
    "id": "word-pacing",
    "ref": "5-1",
    "term": "Pacing（ペーシング）",
    "answer": "相づち。",
    "aliases": [
      "Pacing",
      "ペーシング"
    ],
    "explanation": "相手の話を聞くときの基本として記載。",
    "points": [
      "関連項目：5-1"
    ],
    "group": "five"
  },
  {
    "id": "word-kiss",
    "ref": "5-2",
    "term": "KISS",
    "answer": "Keep It Short & Simple（短く簡潔に）。",
    "aliases": [
      "KISS"
    ],
    "explanation": "自分が何者で、何の目的で話しているかを簡潔に伝える。",
    "points": [
      "関連項目：5-2"
    ],
    "group": "five"
  },
  {
    "id": "word-yes-set",
    "ref": "5-3",
    "term": "Yesセット話法",
    "answer": "目的に近い3つの質問をして、3回Yesを得るという考え方。",
    "aliases": [
      "Yesセット話法",
      "イエスセット話法",
      "Yes Set",
      "Yesセット",
      "イエスセット"
    ],
    "explanation": "ノートの説明。実践では回答を強制せず、Noも尊重する。",
    "points": [
      "関連項目：5-3"
    ],
    "group": "five"
  },
  {
    "id": "word-open",
    "ref": "5-3",
    "term": "Open Question（オープンクエスチョン）",
    "answer": "抽象的な質問。相手に考えさせたいときに使う。",
    "aliases": [
      "Open Question",
      "Open Questions",
      "オープンクエスチョン",
      "オープン質問"
    ],
    "explanation": "ノートでのClosed Questionとの対比。",
    "points": [
      "関連項目：5-3"
    ],
    "group": "five"
  },
  {
    "id": "word-closed",
    "ref": "5-3",
    "term": "Closed Question（クローズドクエスチョン）",
    "answer": "具体的な質問。Yes or Noで答える。",
    "aliases": [
      "Closed Question",
      "Closed Questions",
      "クローズドクエスチョン",
      "クローズド質問"
    ],
    "explanation": "質問の目的に合わせて使い分ける。",
    "points": [
      "関連項目：5-3"
    ],
    "group": "five"
  },
  {
    "id": "word-merit",
    "ref": "5-4",
    "term": "Merit（メリット）",
    "answer": "商材の特徴。",
    "aliases": [
      "Merit",
      "メリット"
    ],
    "explanation": "この研修での用語の区別。",
    "points": [
      "関連項目：5-4"
    ],
    "group": "five"
  },
  {
    "id": "word-benefit",
    "ref": "5-4",
    "term": "Benefit（ベネフィット）",
    "answer": "利益・効果。",
    "aliases": [
      "Benefit",
      "ベネフィット"
    ],
    "explanation": "商材によって相手が得られる利益・効果を伝える。",
    "points": [
      "関連項目：5-4"
    ],
    "group": "five"
  },
  {
    "id": "word-value",
    "ref": "5-4",
    "term": "価値証明",
    "answer": "相手にとってどのような価値があるかを伝えること。",
    "aliases": [
      "価値証明"
    ],
    "explanation": "商材の理解から興味につなげる。",
    "points": [
      "関連項目：5-4"
    ],
    "group": "five"
  },
  {
    "id": "word-double",
    "ref": "5-5",
    "term": "Double Bind（ダブルバインド）",
    "answer": "二者択一法。Yes or Yesという考え方。",
    "aliases": [
      "Double Bind",
      "Doublebind",
      "ダブルバインド"
    ],
    "explanation": "ノートの例は明日かあさって、午前か午後。実践では同意を得たうえで選択肢を示し、断る・保留する自由を尊重する。",
    "points": [
      "関連項目：5-5"
    ],
    "group": "five"
  },
  {
    "id": "word-averages",
    "ref": "AVG",
    "term": "Law of Averages（平均率の法則）",
    "answer": "より多くの人に会えば、より多くのYesに会える。",
    "aliases": [
      "Law of Averages",
      "Law of Average",
      "平均率の法則"
    ],
    "explanation": "Yesの出る順序は一定ではない。行動量を確保しながら質も改善する。成果は保証されない。",
    "points": [
      "関連項目：AVG"
    ],
    "group": "average"
  }
];
