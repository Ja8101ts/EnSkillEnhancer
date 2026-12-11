/**
 * En Skill Enhancer ─ Googleスプレッドシート連携スクリプト（v10.0）
 *
 * 【v8.3 から v10.0 に更新するとき】（インタビューの録音をやめます。今のシートのデータはそのままです）
 *  1. 前のコードを全部消して、このコードを貼り付けて保存
 *  2. 「デプロイ > デプロイを管理」→ 鉛筆アイコン →「バージョン」で「新バージョン」→「デプロイ」（URLは変わりません）
 *  3. setup の実行はいりません
 *  4. アプリ（v10.0）は答えを録音しません（ブラウザの音声認識の文字だけで採点します）。このコードも Googleドライブを使いません。
 *     前の録音と、ドライブの「Repeat Ladder 録音」フォルダは消さずに残ります（いらなければ、ドライブで自分で消してください）。
 *     シート「インタビュー回答」の「録音」「録音ID」「文字起こし（録音から）」などの列も、前の答えのためにそのまま残ります
 *  5. 採点プログラムは v3.0（フォルダの名前が EnSkillEnhancerScorer になりました）に入れ替えてください
 *
 * 【v8.1 から v8.3 に更新するとき】（フラッシュカードで意味を隠す・単語帳から消す ができます。今のシートのデータはそのままです）
 *  1. 前のコードを全部消して、このコードを貼り付けて保存
 *  2. 「デプロイ > デプロイを管理」→ 鉛筆アイコン →「バージョン」で「新バージョン」→「デプロイ」（URLは変わりません）
 *  3. setup の実行はいりません。アプリで単語帳を開くと、シート「単語帳」のいちばん右に
 *     「隠す意味（カード）」「使わない（消した日時）」の2列が自動で足されます
 *  4. 採点プログラムは v2.0 のままです
 *
 * 【v8.0 から v8.1 に更新するとき】（アプリの Words に「Flashcards（フラッシュカード）」ができます。今のシートのデータはそのままです）
 *  1. 前のコードを全部消して、このコードを貼り付けて保存
 *  2. 「デプロイ > デプロイを管理」→ 鉛筆アイコン →「バージョン」で「新バージョン」→「デプロイ」（URLは変わりません）
 *  3. setup の実行はいりません。アプリで単語帳を開くと、シート「単語帳」のいちばん右に「カード：…」の列（9列）が
 *     自動で足されます。フラッシュカードの記録は、最初にカードをめくったときにできるシート「フラッシュカードの記録」に入ります
 *  4. 採点プログラムは v2.0 のままです
 *
 * 【v7.5 から v8.0 に更新するとき】（アプリの Words に「Phrasebook（フレーズ帳）」ができます。今のシートのデータはそのままです）
 *  1. 前のコードを全部消して、このコードを貼り付けて保存
 *  2. 「デプロイ > デプロイを管理」→ 鉛筆アイコン →「バージョン」で「新バージョン」→「デプロイ」（URLは変わりません）
 *  3. setup の実行はいりません。アプリで単語帳を開くと、シート「単語帳」のいちばん右に「形（単語／フレーズ）」の列が
 *     自動で足されます（1語の語には「単語」が入ります。2語以上の語は空のままで、アプリの Phrasebook に出ます）
 *  4. 2語以上の語が「2語で1つの単語」（Manifest Destiny など）か「フレーズ」（stand apart など）かは、採点プログラムの
 *     AI が決めて、この列に書きます。採点プログラムも v2.0 に入れ替えてください（意味づくりと同じく1時間に1回）
 *  5. 自分で「単語」か「フレーズ」を書いた行は、AI は書きかえません（セルの▼から選べます）
 *
 * 【v7.2 から v7.5 に更新するとき】（単語帳を「スペリングなし」で練習した回を、ホームの正答率で 4択の結果で数えます。
 *   シートの形は同じで、今のシートのデータはそのままです。v7.3・v7.4 はアプリだけの更新でした）
 *  1. 前のコードを全部消して、このコードを貼り付けて保存
 *  2. 「デプロイ > デプロイを管理」→ 鉛筆アイコン →「バージョン」で「新バージョン」→「デプロイ」（URLは変わりません）
 *  3. setup の実行はいりません。採点プログラムは v1.9 のままです
 *
 * 【v7.1 から v7.2 に更新するとき】（アプリの名前が En Skill Enhancer になり、メニューの名前も変わります。
 *   単語帳が早く開くようになります。シートの形は同じで、今のシートのデータはそのままです）
 *  1. 前のコードを全部消して、このコードを貼り付けて保存
 *  2. 「デプロイ > デプロイを管理」→ 鉛筆アイコン →「バージョン」で「新バージョン」→「デプロイ」（URLは変わりません）
 *  3. スプレッドシートを開き直すと、上のメニューが「En Skill Enhancer」になります（setup の実行はいりません）
 *  4. 採点プログラムは v1.8 のままでも動きます（v1.9 は表示の名前が En Skill Enhancer になっただけです）
 *
 * 【v7.0 から v7.1 に更新するとき】（Writing の新しい練習「Email Phrases」のために必要です。今のシートのデータはそのままです）
 *  1. 前のコードを全部消して、このコードを貼り付けて保存
 *  2. 関数「setup」を ▶実行（シート「Email Phrases問題」「Email Phrasesの回答」が追加されます。今のシートは消えません）
 *  3. 「デプロイ > デプロイを管理」→ 鉛筆アイコン →「バージョン」で「新バージョン」→「デプロイ」（URLは変わりません）
 *  4. アプリの Email Phrases の「サンプルを入れる」か、メニュー「新しいタスク：サンプル問題を追加」でサンプルが入ります
 *  5. 採点は Windows の採点プログラムです。採点プログラムも v1.8 に入れ替えてください
 *
 * 【v6.0 から v7.0 に更新するとき】（アプリのホームの記録と、Writing の「語数の配分」のために必要です。今のシートのデータはそのままです）
 *  1. 前のコードを全部消して、このコードを貼り付けて保存
 *  2. 「デプロイ > デプロイを管理」→ 鉛筆アイコン →「バージョン」で「新バージョン」→「デプロイ」（URLは変わりません）
 *  3. シート「ライティング回答」のいちばん右に「語数の配分」の列が自動で足されます（setup の実行はいりません）
 *  4. 語数の配分を数えるのは採点プログラムです。採点プログラムも v1.7 に入れ替えてください
 *  5. アプリのホームとセクションのページに出る記録（解いた数・正答率・点数の流れ・日ごとの量）は、記録のシートを
 *     読んでまとめたものです（action=stats。シートは読むだけで、書きかえません）
 *
 * 【v5.0 から v6.0 に更新するとき】（アプリの名前が Skill Ascent（今は En Skill Enhancer）になり、メニューの名前も変わります。シートの形は同じです）
 *  1. 前のコードを全部消して、このコードを貼り付けて保存
 *  2. 「デプロイ > デプロイを管理」→ 鉛筆アイコン →「バージョン」で「新バージョン」→「デプロイ」（URLは変わりません）
 *  3. スプレッドシートを開き直すと、上のメニューが「En Skill Enhancer」になります
 *  4. 単語帳で、意味の中に答えの英語が入っている語（「10億；（billionsで）膨大な数」など）は、メニュー
 *     「En Skill Enhancer > 単語帳：答えの英語が入った意味を作り直す」で作り直せます（採点プログラム v1.6 が必要。
 *     billions のような形は、別の新単語として足されます。学習の進み具合はそのままです）
 *
 * 【v4.2 から v5.0 に更新するとき】（6つのタスクと、Writing の採点、単語帳の ★ を使うために必要です）
 *  1. 前のコードを全部消して、このコードを貼り付けて保存
 *  2. 関数「setup」を ▶実行（シート「Choose a Response問題」「会話問題」「Daily Life問題」「Build a Sentence問題」
 *     「Build a Sentenceの記録」「メール問題」「ディスカッション問題」「ライティング回答」が追加され、「単語帳」に ★ の列が増えます）
 *  3. 「デプロイ > デプロイを管理」→ 鉛筆アイコン →「バージョン」で「新バージョン」→「デプロイ」（URLは変わりません）
 *  4. メニュー「En Skill Enhancer > 新しいタスク：サンプル問題を追加」で、6つのタスクのサンプルが入ります
 *  5. Write an Email と Write for an Academic Discussion の採点は、Windowsの採点プログラムです。採点プログラムも v1.5 に入れ替えてください
 *
 * 【v4.0 から v4.1 に更新するとき】（Complete the Words を使うために必要です）
 *  1. 前のコードを全部消して、このコードを貼り付けて保存
 *  2. 関数「setup」を ▶実行（シート「Complete the Words問題」「Complete the Wordsの記録」が追加されます）
 *  3. 「デプロイ > デプロイを管理」→ 鉛筆アイコン →「バージョン」で「新バージョン」→「デプロイ」（URLは変わりません）
 *
 * 【v3.3 から v4.0 に更新するとき】（単語帳 Wordbook を使うために必要です）
 *  1. 前のコードを全部消して、このコードを貼り付けて保存
 *  2. 関数「setup」を ▶実行（シート「単語帳」「単語帳の記録」が追加されます。今までのシートはそのまま残ります）
 *  3. 「デプロイ > デプロイを管理」→ 鉛筆アイコン →「バージョン」で「新バージョン」→「デプロイ」（URLは変わりません）
 *  4. タップした単語に意味をつけるのは、Windowsの採点プログラムです。採点プログラムも v1.3 に入れ替えてください
 *
 * 【v3.2 から v3.3 に更新するとき】（IDで声を選べるようにするために必要です。今のIDはそのまま使えます）
 *  1. 前のコードを全部消して、このコードを貼り付けて保存
 *  2. 「デプロイ > デプロイを管理」→ 鉛筆アイコン →「バージョン」で「新バージョン」→「デプロイ」（URLは変わりません）
 *
 * 【v3.1 から v3.2 に更新するとき】（アナウンス・アカデミックの問題を使うために必要です）
 *  1. 前のコードを全部消して、このコードを貼り付けて保存
 *  2. 関数「setup」を ▶実行（シート「アナウンス問題」「アカデミック問題」「聞き取り・読解の記録」が追加されます）
 *  3. 「デプロイ > デプロイを管理」→ 鉛筆アイコン →「バージョン」で「新バージョン」→「デプロイ」（URLは変わりません）
 *
 * 【v3.0 から v3.1 に更新するとき】（インタビューの答えを録音してGoogleドライブに保存するために必要です）
 *  1. 前のコードを全部消して、このコードを貼り付けて保存
 *  2. 関数「setup」を ▶実行。Googleドライブを使う許可を求められるので「許可」します
 *     （ドライブに「Repeat Ladder 録音」フォルダができ、「インタビュー回答」に録音・文字起こしの列が増えます）
 *  3. 「デプロイ > デプロイを管理」→ 鉛筆アイコン →「バージョン」で「新バージョン」→「デプロイ」（URLは変わりません）
 *
 * 【v2 から v3 に更新するとき】（インタビュー機能を使うために必要です）
 *  1. 前のコードを全部消して、このコードを貼り付けて保存
 *  2. 関数「setup」を ▶実行（シート「インタビュー問題」「インタビュー回答」が追加されます。今までの文と記録はそのまま残ります）
 *     ※ 初回は権限の確認がもう一度出ることがあります（下の「はじめて使うとき」の2番と同じように「許可」）
 *  3. 「デプロイ > デプロイを管理」→ 鉛筆アイコン →「バージョン」で「新バージョン」→「デプロイ」（URLは変わりません）
 *  4. スプレッドシートを開き直し、メニュー「En Skill Enhancer > インタビュー：採点プログラム用の合言葉」で合言葉を表示して、
 *     Windowsの採点プログラムに貼り付けます
 *
 * 【はじめて使うとき】
 *  1. このコードを全部、スプレッドシートの「拡張機能 > Apps Script」に貼り付けて保存（Ctrl+S／⌘+S）
 *  2. 上のメニューで関数「setup」を選んで ▶実行
 *     （初回だけ「権限を確認」→ 自分のアカウント →「詳細」→「（安全ではないページ）に移動」→「許可」。
 *       チェックボックスが出たら「すべて選択」にしてから「続行」）
 *     → シート「5」〜「16」「間違いログ」「記録」ができて、サンプル文が入ります
 *  3. 右上の「デプロイ > 新しいデプロイ」→ 歯車アイコンで「ウェブアプリ」を選ぶ
 *       次のユーザーとして実行 ：自分
 *       アクセスできるユーザー ：全員
 *     →「デプロイ」→ 表示された「ウェブアプリのURL（最後が /exec）」をコピー
 *  4. アプリの「設定 > スプレッドシート連携」にURLを貼り付けて「接続する」
 *
 * 【前のコード（v1）から更新するとき】
 *  1. 前のコードを全部消して、このコードを貼り付けて保存
 *  2. 関数「setup」を ▶実行（ID列と「間違いログ」が追加されます。今までの文と記録はそのまま残ります）
 *  3. 「デプロイ > デプロイを管理」→ 鉛筆アイコン →「バージョン」で「新バージョン」→「デプロイ」
 *     （URLは変わりません。アプリ側の設定はそのままでOK）
 *
 * 【シートの形】
 *  ・シート「5」〜「16」：A列＝ID、B列＝英文、C列＝日本語訳（なくてもOK）。2行目から1行に1文
 *  ・IDは16文字：1文字目＝語数（A=5語, B=6語 … L=16語）、2文字目＝発音（A=アメリカ英語, B=イギリス英語）、
 *    3文字目＝0、4文字目＝声の番号（下の【声の番号】）、残り12桁＝その語数のシートで作った順番
 *    例：AA00000000000001 ＝ 5語・アメリカ英語・声0（Heart）・1番目　／　AB04000000000002 ＝ 5語・イギリス英語・声4（George）・2番目
 *  ・ID欄を空にしておくか「A」「B」だけ書いておくと、アプリが文を読み込むときに自動でIDがつきます
 *    （空欄はアメリカ英語の声0になります。「AK」「B3」のように声の番号まで書くと、その声でIDがつきます）
 *    あとから2文字目（発音）や4文字目（声）を書きかえても大丈夫です
 *  ・「間違いログ」：パーフェクトでなかった答えが入ります（アプリの設定で、パーフェクトも入れられます）
 *  ・「記録」：すべての答えが入ります。間違いログの「過去〜回数」はこのシートから数えます
 *  ・イギリス英語の文（IDの2文字目がB）は、イギリス式のつづり・単語で書いて大丈夫です（colour, lift, term など）
 *  ・文を追加・変更しても、デプロイし直す必要はありません
 *  ・このコード自体を書き換えたときだけ、上の「更新するとき」の3番で新バージョンにします
 *  ・v2で作ったシートにこのコードで setup を実行すると、手を加えていないサンプル文が、イギリス英語版に入れ替わります
 *  ・ウェブアプリのURLは他の人に教えないでください（知っている人は文を読んだり、記録を書き込んだりできます）
 *
 * 【インタビュー（Interview & Speak）】
 *  ・「インタビュー問題」：1行に1セット。A列＝ID（空欄か A／B だけ書けば自動でつきます。V＋発音＋14桁）、
 *    B列＝テーマ、C列＝面接官の導入（なくてもOK）、D〜G列＝質問1〜4（質問1は必須。2〜4は空でも動きます）、H列＝メモ
 *  ・「インタビュー回答」：アプリで答えると、1問1行で「採点待ち」として入ります。
 *    Windowsの採点プログラムが採点すると「採点済み」になり、点数・コメント・改善例が入ります
 *  ・採点プログラムは合言葉（メニューで表示）を知っているときだけ、採点を書き込めます
 *  ・録音：v9.1 までは答えを録音して Googleドライブの「Repeat Ladder 録音」フォルダに保存し、採点プログラムが Whisper で
 *    文字起こししていました。v10.0 で録音はやめました（前の録音・フォルダ・列はそのまま残っています）
 *
 * 【アナウンス・アカデミック（Listen to an Announcement／Academic Talk／Academic Passage）】
 *  ・「アナウンス問題」「アカデミック問題」：1行に1セット（2行目から）。列の形は2つとも同じです
 *    A列＝ID（空欄か A／B だけ書けば自動でつきます。アナウンスは N、アカデミックは K ＋発音＋14桁）
 *    B列＝形式：「聞く」（音声で1回流す。空欄も「聞く」）か「読む」（文章を画面に出す。Academic Passage 用）
 *    C列＝タイトル、D列＝本文（スクリプトやパッセージ。セル内の改行は段落の区切りになります）、E列＝日本語訳（なくてもOK）
 *    F列から、1問につき7列：設問／選択肢A／B／C／D／正解（A〜D）／解説　これを設問1〜5まで（F〜AN列）
 *    設問1があり、正解の選択肢が書いてある問題だけが使われます（選択肢は2つ以上）
 *  ・「聞き取り・読解の記録」：アプリで答えると、1問1行で入ります
 *
 * 【単語帳（Wordbook）】
 *  ・「単語帳」：1行に1語（熟語・決まった言い方も1行）。2行目から
 *    A列＝ID（空欄か A／B／AK／B3 のように書けば自動でつきます。W＋発音＋0＋声の番号＋12桁）
 *    B列＝英語、C列＝意味（日本語）、D列＝フレーズ例、E列＝品詞
 *    F列＝種類：「わからなかった単語」（アプリでタップした語）か「新単語」（自分で入れた語。空欄は新単語）
 *    アプリの Wordbook の「新単語」タブで英語を打って「入れる」を押した語も、「新単語」として入ります（v4.2）
 *    G列＝状態：未学習／復習／再復習／覚えた（アプリが書きます。「未学習」に戻すと最初から覚え直せます）
 *  ・単語リストを入れるときは、B列〜D列に「英語・意味・フレーズ例」を貼り付けます（A列は空欄でOK）
 *    メニュー「単語帳：キャンパス頻出100語を追加」で、大学生活でよく出る100語を一度に入れられます
 *  ・C列（意味）が空の語は「意味待ち」になり、Windowsの採点プログラムが AI で端的な意味と例文をつけます
 *    （採点プログラム v1.4 は1時間に1回まとめて確認します。自分で入れた語は、よく使う意味を4つまでつけます）
 *  ・H列から右（出会った文・ターン数・ミスの回数・再復習の予定など）はアプリが書き込みます
 *  ・AA列＝形（単語／フレーズ）（v8.0）：「フレーズ」の行はアプリの Phrasebook（フレーズ帳）に、ほかは Wordbook に出ます。
 *    1語の語には自動で「単語」が入ります。2語以上で空の語は Phrasebook に出ていて、採点プログラム v2.0 の AI が
 *    「単語」（Manifest Destiny のような2語で1つの単語）か「フレーズ」（stand apart のような熟語）かを書きます
 *  ・「単語帳の記録」：1回の学習ごとに、1語1行で結果が入ります（Phrasebook の回は、タブが「フレーズ帳・…」になります）
 *  ・AB〜AJ列＝カード：…（v8.1）：フラッシュカードの予定（続けて覚えてた回数・やさしさ・間隔・次の日・最後の段階・
 *    最後に見た日時・はじめた日・見た回数・覚えてない回数）。アプリが書きます。全部消すと、そのカードは新しいカードに戻ります
 *  ・「フラッシュカードの記録」（v8.1）：カードを1枚めくるごとに1行（裏を開くまでの時間・覚えてた／覚えてない・段階・次の間隔）
 *  ・AK列＝隠す意味（カード）（v8.3）：フラッシュカードで出さない意味（「；」で区切って並べます）。意味の列は変えません。空にすると全部出ます
 *  ・AL列＝使わない（消した日時）（v8.3）：アプリの「単語帳から消す」で日時が入り、その語はアプリに出なくなります（行は残ります）。
 *    セルを空にすると、また出ます。消した語をアプリでタップして入れ直したときも戻ります
 *
 * 【Complete the Words】（Reading：段落の中の、語の後ろ半分を入れる問題）
 *  ・「Complete the Words問題」：1行に1問（2行目から）
 *    A列＝ID（空欄か A／B／AK／B3 だけ書けば自動でつきます。Q＋発音＋0＋声の番号＋12桁。声は答え合わせのあとの読み上げに使います）
 *    B列＝難易度（易しい／中くらい／難しい）、C列＝タイトル（なくてもOK）
 *    D列＝本文：穴のない、完成した英文の段落（70〜100語）。1文目はそのまま残り、2文目の2語目から1語おきに、
 *          語の後ろ半分が消えます（全部で10語）。1文字の語・数字・略語・文の途中の固有名詞・' や - のある語は数えません
 *    E列＝日本語訳（なくてもOK）、F列＝チェック（自動。穴の数や語数に問題があると書かれます）
 *  ・AI で作った「難易度|タイトル|本文|日本語訳」の行は、B列にそのまま貼り付ければ、
 *    アプリが読み込むときに（またはメニュー「Complete the Words：問題をチェック」で）自動で列に分かれます
 *  ・メニュー「Complete the Words：サンプル9問を追加」で、各難易度3問のサンプルを入れられます
 *  ・「Complete the Wordsの記録」：1回ごとに1行（正解数・時間・まちがえた語）
 *
 * 【v5.0 で足したタスク】
 *  ・「Choose a Response問題」（Listen and Choose a Response）：1行に1問
 *    A列＝ID（空欄か A／B／AK／B3 など。R＋発音＋0＋声＋12桁）、B列＝聞く文（英語。音声で1回だけ流れます）、C列＝日本語訳
 *    D〜G列＝選択肢A〜D（返事の文）、H列＝正解（A〜D）、I列＝解説
 *  ・「会話問題」（Listen to a Conversation）：列の形は「アナウンス問題」と同じ（設問は2つがふつう）
 *    B列＝場面（なくてもOK）、D列＝本文：1行に1人の発言を「Woman: …」「Man: …」のように書きます（セル内で改行）
 *    A列＝ID：T＋「1人目の発音・1人目の声・2人目の声・2人目の発音」＋11桁。空欄・A・B・AB・BA か、AJ4B のような4文字を書けば自動でつきます
 *    （空欄＝アメリカ英語の女性 Heart と男性 Michael、B＝イギリス英語の Emma と George）
 *  ・「Daily Life問題」（Read in Daily Life）：列の形は「アナウンス問題」と同じ（設問は2〜3つ）
 *    B列＝種類（メール／お知らせ／メッセージ／メニュー／予定表 など）、D列＝本文（15〜150語。セル内の改行はそのまま出ます）。ID は P で始まります
 *  ・「Build a Sentence問題」：1行に1問
 *    A列＝ID（S で始まります）、B列＝相手の文、C列＝答えの文（並べるかたまりを「/」で区切る。例：Could / you / send / it / later today?）
 *      最初から置いておく語は [ ] で囲みます（例：[The] / tour guides / who / showed us around / were fantastic.）
 *    D列＝ダミーの語（使わないタイル。なくてもOK。「/」で区切る）、E列＝ほかの正解（同じかたまりの、別の並べ方。なくてもOK）
 *    F列＝日本語訳、G列＝解説、H列＝チェック（自動）
 *  ・「Build a Sentenceの記録」：1問1行で結果が入ります
 *  ・「メール問題」（Write an Email）：A列＝ID（M で始まります）、B列＝タイトル、C列＝場面（英語）、D列＝宛先、E列＝件名、
 *    F〜H列＝メールに書くこと1〜3、I列＝日本語訳
 *  ・「ディスカッション問題」（Write for an Academic Discussion）：A列＝ID（U で始まります）、B列＝授業（科目）、C列＝教授の名前、
 *    D列＝教授の投稿、E・F列＝学生1の名前と投稿、G・H列＝学生2の名前と投稿、I列＝日本語訳
 *  ・「ライティング回答」：アプリで出したメールと投稿が「採点待ち」で入ります。Windowsの採点プログラムが採点すると
 *    「採点済み」になり、点数・コメント・訂正（元 → 直し（理由））・直した全文・模範解答が入ります
 *  ・単語帳の ★：アプリで ★ をつけた語は、「単語帳」の「★（お気に入り）」の列に ★ が入ります（シートで書いたり消したりしても大丈夫です）
 *
 * 【声の番号】（IDの4文字目。アプリの設定で「自然な声（Kokoro）」をオンにしたときに使われます）
 *  ・アメリカ英語（2文字目がA）：0〜9・A〜K の21種類
 *     女性 0 Heart / 1 Bella / 2 Nicole / 3 Aoede / 4 Kore / 5 Sarah / 6 Nova / 7 Alloy / 8 Sky / 9 Jessica / A River
 *     男性 B Fenrir / C Michael / D Puck / E Echo / F Eric / G Liam / H Onyx / I Santa / J Adam　　K ＝ Chrome の声
 *  ・イギリス英語（2文字目がB）：0〜8 の9種類
 *     女性 0 Emma / 1 Isabella / 2 Alice / 3 Lily　男性 4 George / 5 Fable / 6 Lewis / 7 Daniel　　8 ＝ Chrome の声
 *  ・Kokoro がオフのとき（スマホなど）は、番号にかかわらず Chrome（端末）の声で読みます
 *  ・会話（シート「会話問題」）は、2文字目〜5文字目で2人を表します：
 *     例 TAJ4B… ＝ 1人目がアメリカ英語のJ、2人目がイギリス英語の4（5文字目が2人目の発音）。残り11桁が順番
 */

const VERSION = 3;
const REVISION = '10.0';
const LEVELS = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16];
const MISTAKE_SHEET_NAME = '間違いログ';
const LOG_SHEET_NAME = '記録';
const MISTAKE_HEADERS = ['日時', '語数', 'お手本', '自分の答え', '当たっている語数', 'パーフェクト', '過去のパーフェクト回数', '過去にやった回数', 'ID'];
const LOG_HEADERS = ['日時', '語数', 'お手本の文', '聞き取られたあなたの声', '言えた語数', '全体の語数', 'パーフェクト', '抜けた語', 'モード', '記録ID（自動）', '文ID', '発音'];
const ACCENT_NAMES = { A: 'アメリカ英語', B: 'イギリス英語' };
// ID：種類 + 発音（A/B） + 0 + 声の番号 + 12桁の順番（v3.2までの「14桁」のIDも、この形にそのまま当てはまります）
const ID_RE = /^[A-Z][AB]0[0-9A-K]\d{12}$/;
const VOICE_CODES = { A: '0123456789ABCDEFGHIJK', B: '012345678' };
const IV_Q_SHEET = 'インタビュー問題';
const IV_A_SHEET = 'インタビュー回答';
const IV_Q_HEADERS = ['ID', 'テーマ', '面接官の導入（なくてもOK）', '質問1', '質問2', '質問3', '質問4', 'メモ（日本語訳など）'];
// 最後の7列（録音〜つなぎ言葉）は v9.1 までの録音のためのもの。v10.0 では書きませんが、前の答えのために残します
const IV_A_HEADERS = ['受付ID', '日時', '問題ID', '発音', 'テーマ', '質問番号', '質問', 'あなたの答え（音声認識）',
  '回答時間（秒）', '話し始め（秒）', '語数', '1分あたりの語数', '状態', '点数（0〜5）', '内容', '言葉づかい', '流暢さ',
  'コメント', '直したい表現', '改善例', '総合（0〜5）', 'バンド目安（1〜6）', '総合コメント', '次に意識すること', '採点日時', 'スレッドID',
  '録音', '録音ID', '文字起こし（録音から）', '聞き取りにくかった語', '間の回数（1秒以上）', '最長の間（秒）', 'つなぎ言葉（um・uhなど）'];
const IV_A_WIDTHS = [130, 150, 170, 90, 180, 60, 320, 420, 70, 70, 60, 70, 80, 70, 50, 50, 50, 360, 320, 420, 70, 80, 360, 260, 150, 290,
  80, 120, 420, 220, 80, 80, 90];
const IV = {};   // 見出し名 → 列番号（1から）
IV_A_HEADERS.forEach(function (h, i) { IV[h] = i + 1; });
const IV_ID_RE = /^V[AB]0[0-9A-K]\d{12}$/;
const IV_STATUS = { WAIT: '採点待ち', WORK: '採点中', DONE: '採点済み', ERR: 'エラー' };
const IV_STALE_MINUTES = 20;   // 採点中のまま止まったものは、この時間がたつと採点し直します
const QZ_KINDS = {
  announcement: { sheet: 'アナウンス問題', prefix: 'N', label: 'アナウンス', color: '#dff3ea' },
  academic: { sheet: 'アカデミック問題', prefix: 'K', label: 'アカデミック', color: '#f6efdc' },
  conversation: { sheet: '会話問題', prefix: 'T', label: '会話', color: '#e3eef9', colB: '場面（なくてもOK）', convo: true },
  daily: { sheet: 'Daily Life問題', prefix: 'P', label: 'Daily Life', color: '#f9ecdf', colB: '種類（メール／お知らせ／メッセージ など）', read: true }
};
// 会話のID：T + 1人目の発音 + 1人目の声 + 2人目の声 + 2人目の発音 + 11桁の順番
const CONVO_ID_RE = /^T[AB][0-9A-K][0-9A-K][AB]\d{11}$/;
const QZ_LOG_LABELS = { response: '応答' };
const QZ_MAX_Q = 5;
const QZ_LETTERS = ['A', 'B', 'C', 'D'];
const QZ_HEADERS = (function () {
  const h = ['ID', '形式（聞く／読む）', 'タイトル', '本文（スクリプト・パッセージ）', '日本語訳（なくてもOK）'];
  for (let q = 1; q <= QZ_MAX_Q; q++) {
    h.push('設問' + q, q + 'の選択肢A', q + 'の選択肢B', q + 'の選択肢C', q + 'の選択肢D', q + 'の正解（A〜D）', q + 'の解説');
  }
  return h;
})();
const QZ_LOG_SHEET = '聞き取り・読解の記録';
const QZ_LOG_HEADERS = ['日時', '種類', '問題ID', 'タイトル', '設問番号', '設問', '選んだ答え', '正解', '○×', 'かかった時間（秒）', '記録ID（自動）'];
// Listen and Choose a Response
const RS_SHEET = 'Choose a Response問題';
const RS_HEADERS = ['ID', '聞く文（英語）', '日本語訳（なくてもOK）', '選択肢A', '選択肢B', '選択肢C', '選択肢D', '正解（A〜D）', '解説'];
// Build a Sentence
const BS_SHEET = 'Build a Sentence問題';
const BS_LOG_SHEET = 'Build a Sentenceの記録';
const BS_HEADERS = ['ID', '相手の文', '答えの文（かたまりを / で区切る）', 'ダミーの語（なくてもOK）', 'ほかの正解（なくてもOK）', '日本語訳（なくてもOK）', '解説（なくてもOK）', 'チェック（自動）'];
const BS_LOG_HEADERS = ['日時', '問題ID', '相手の文', '正解の文', 'あなたの文', '○×', 'かかった時間（秒）', '記録ID（自動）'];
// Write an Email・Write for an Academic Discussion
const EM_SHEET = 'メール問題';
const EM_HEADERS = ['ID', 'タイトル', '場面（英語）', '宛先', '件名（なくてもOK）', '書くこと1', '書くこと2', '書くこと3', '日本語訳（なくてもOK）'];
const DC_SHEET = 'ディスカッション問題';
const DC_HEADERS = ['ID', '授業（科目）', '教授の名前', '教授の投稿', '学生1の名前', '学生1の投稿', '学生2の名前', '学生2の投稿', '日本語訳（なくてもOK）'];
const WR_SHEET = 'ライティング回答';
const WR_HEADERS = ['受付ID', '日時', '種類', '問題ID', 'タイトル', '問題文', 'あなたの答え', '語数', 'かかった時間（秒）', '時間切れ', '状態',
  '点数（0〜5）', 'バンド目安（1〜6）', '内容', '表現の幅', '正確さ', '丁寧さ・形式（メールだけ）', 'コメント', '訂正（元 → 直し（理由））', '直した全文', '模範解答',
  '次に意識すること', '採点日時', 'スレッドID', '語数の配分'];
const WR_WIDTHS = [150, 150, 110, 170, 200, 420, 480, 60, 80, 70, 80, 70, 80, 50, 60, 50, 90, 380, 480, 480, 480, 260, 150, 290, 330];
const WR = {};   // 見出し名 → 列番号（1から）
WR_HEADERS.forEach(function (h, i) { WR[h] = i + 1; });
const WR_KIND = { email: 'メール', discussion: 'ディスカッション' };
const WR_SESSION_RE = /^WR[A-Z0-9]{6,24}$/;
// v7.1 Email Phrases（メールの一文）
const EP_SHEET = 'Email Phrases問題';
const EP_HEADERS = ['ID', '相手（宛先）', '丁寧さ（フォーマル／カジュアル）', '言いたいこと（日本語）', '場面（なくてもOK）', '種類（なくてもOK）'];
const EP_A_SHEET = 'Email Phrasesの回答';
const EP_A_HEADERS = ['受付ID', '日時', '回のID', '番号', '問題ID', '相手', '丁寧さ', '言いたいこと', '場面', 'あなたの文', '状態', '判定',
  '直した文', '訂正（元 → 直し（理由））', 'レベルアップ', 'ほかの言い方', 'ポイント', '採点日時'];
const EP_A_WIDTHS = [150, 150, 150, 50, 170, 130, 90, 320, 240, 400, 80, 70, 400, 380, 420, 400, 420, 150];
const EP = {};   // 見出し名 → 列番号（1から）
EP_A_HEADERS.forEach(function (h, i) { EP[h] = i + 1; });
const EP_VERDICT = { perfect: '完ぺき', good: '通じる', fix: '直そう' };
const EP_BATCH_RE = /^EP[A-Z0-9]{6,24}$/;
const TASK_SAMPLES = {
  "response": [
    ["A0", "Do you know when the library closes tonight?", "今夜、図書館が何時に閉まるか知ってる？", "It's on the second floor.", "I think it's open until midnight during finals.", "Yes, I borrowed three books.", "No, I closed it yesterday.", "B", "閉まる時刻を聞かれているので、“open until midnight”（真夜中まで開いている）と答えるBが正解。Aは場所、Cは借りた本の話で、時刻に答えていません。"],
    ["AC", "I can't believe how long that lecture was.", "あの講義、信じられないくらい長かったね。", "Neither can I. It went thirty minutes over.", "It's about two hundred pages long.", "Yes, I believe it starts at nine.", "I measured it last week.", "A", "感想に同意する返事を選びます。“Neither can I.” は「私も信じられない」。Bは本の長さ、Cは開始時刻の話で、long や believe の語につられないように。"],
    ["A3", "Would you mind if I borrowed your notes from Tuesday?", "火曜日のノートを借りてもいいかな？", "Yes, I was there on Tuesday.", "I don't mind taking notes.", "Not at all. I'll send you photos tonight.", "The bookstore sells notebooks.", "C", "“Would you mind if …?” に「いいですよ」と答えるときは “Not at all.”。Aの Yes は「いやです」の意味になってしまい、内容も合いません。"],
    ["AG", "Why don't we grab lunch after the lab?", "実験のあと、昼ごはんを食べに行かない？", "Because the lab was closed.", "I had a sandwich for lunch yesterday.", "The lab is in the science building.", "Sounds good. I'm starving already.", "D", "“Why don't we …?” は理由を聞く文ではなく「〜しない？」という誘い。誘いに応じるDが正解。Aは Because で理由を答えてしまっています。"],
    ["A1", "Have you signed up for the career fair yet?", "就職フェアにもう申し込んだ？", "Not yet. Is today the last day?", "Yes, the fair was really crowded.", "I signed the form with a pen.", "It's fair to say so.", "A", "「まだ。今日が締め切り？」と聞き返すAが自然。Bは過去形でフェアが終わった話になっていて、yet（もう）の質問に合いません。"],
    ["AB", "The printer on this floor is out of paper again.", "この階のプリンター、また紙が切れてるよ。", "I printed it double-sided.", "There's another one by the help desk.", "Paper is recycled on Fridays.", "Yes, the floor is clean now.", "B", "困っている相手に、別のプリンターの場所を教えるBが正解。直接「そうだね」と答えず、解決の方法を言う返事です。"],
    ["A5", "How did your presentation go?", "プレゼンはどうだった？", "I went by bus.", "It's going to be in Room 204.", "Better than I expected, actually.", "About fifteen slides.", "C", "“How did … go?” は「どうだった？」と結果を聞く表現。Aは go を「行く」の意味にとった答え、Bはこれからの予定の話です。"],
    ["B4", "Are you coming to the study group this evening?", "今晩の勉強会に来る？", "Yes, it came this morning.", "The group has five members.", "I studied in the evening.", "I wish I could, but I've got a shift at the café.", "D", "“I wish I could, but …” は「行きたいけれど行けない」というていねいな断り方。理由（カフェのシフト）が続くDが正解。"],
    ["A2", "Could you tell me where the registrar's office is?", "教務課（registrar's office）がどこにあるか教えてもらえますか？", "It's in the administration building, next to the bank.", "Yes, I registered last week.", "The office opens at nine.", "I can tell you're busy.", "A", "場所を聞かれているので、場所を答えるAが正解。Cは開く時刻で、where に答えていません。"],
    ["AD", "I think I left my ID card in the cafeteria.", "学生証を食堂に置き忘れたみたい。", "The cafeteria closes at eight.", "You should check with the lost and found.", "Yes, I'd like to see your ID.", "I left at noon, too.", "B", "困りごとへの助言を選びます。“the lost and found” は落とし物係。Dの left は「出発した」の意味で、話がかみ合いません。"],
    ["A4", "Isn't the deadline for the essay this Friday?", "エッセイの締め切りって、今週の金曜日じゃなかった？", "Yes, I read the essay on Friday.", "The essay is about climate change.", "Actually, the professor extended it to Monday.", "No, the line is too long.", "C", "確認の質問に、“Actually, …”（実は）で新しい情報を伝えるCが正解。extend は「（期限を）延ばす」。"],
    ["B0", "Shall I save you a seat in the lecture theatre?", "講義室で席を取っておこうか？", "That would be great. I'll be a few minutes late.", "I saved the file already.", "The seats are quite comfortable.", "Yes, the lecture was saved online.", "A", "“Shall I …?” は「〜しましょうか」という申し出。お礼を言って受けるAが正解。B・Dは save を「保存する」の意味で使っています。"],
    ["AF", "What do you think of the new dining hall menu?", "新しい食堂のメニュー、どう思う？", "I think it opens at seven.", "I'd like the menu, please.", "The dining hall is next to the gym.", "There are a lot more vegetarian options now.", "D", "意見を聞かれて、良くなった点を言うDが正解。「好き／きらい」と直接言わなくても、評価を伝える返事になっています。"],
    ["A6", "I'm thinking about dropping my statistics class.", "統計学の授業の履修をやめようかと思ってるんだ。", "I dropped it on the floor.", "Have you talked to your advisor about it?", "Statistics show that it's true.", "The class is in the math building.", "B", "drop a class は「履修をやめる」。相談に対して「アドバイザーに話した？」と聞き返すBが自然。Aは drop を「落とす」の意味で使っています。"],
    ["B5", "Do you fancy going to the film society screening tonight?", "今夜、映画サークルの上映会に行かない？", "Yes, I filmed it last night.", "The society has a new president.", "What are they showing?", "I showed them my ticket.", "C", "“Do you fancy …ing?” はイギリス英語の「〜したい？」。行くかどうかを決める前に「何を上映するの？」と聞き返すCが正解。"],
    ["A7", "Excuse me, is this seat taken?", "すみません、この席は空いていますか？", "No, go ahead.", "I took it yesterday.", "Yes, I'll take two.", "It takes about an hour.", "A", "“Is this seat taken?” は「だれか座っていますか」。空いているときは “No, go ahead.”（いいえ、どうぞ）。"],
    ["A8", "When is Professor Lee holding office hours this week?", "今週、リー教授のオフィスアワーはいつ？", "She holds a degree in physics.", "For about two hours.", "Her office is very small.", "Let me check the syllabus.", "D", "すぐに答えがわからないときの「シラバスを見てみるね」が正解。時刻を直接答えていなくても、質問に合った返事です。Bは長さ（How long）への答え。"],
    ["B2", "The lift in the library is being repaired.", "図書館のエレベーター、修理中だよ。", "I'll repair it tomorrow.", "Then I suppose we'll have to take the stairs.", "The library has four floors of books.", "Yes, lift it carefully.", "B", "lift はイギリス英語で「エレベーター」。使えないので「階段で行くしかないね」と返すBが正解。Dは lift を「持ち上げる」の意味で使っています。"],
    ["A9", "You look exhausted. Did you stay up late?", "すごく疲れてるみたいだね。夜ふかししたの？", "I was up until three finishing my lab report.", "Yes, I look forward to it.", "I'll stay for two nights.", "It's too late to register.", "A", "stay up late は「夜ふかしする」。“I was up until three”（3時まで起きていた）と答えるAが正解。"],
    ["AE", "Do you happen to have a phone charger I could use?", "もしかして、使わせてもらえる充電器を持ってない？", "Yes, it happened yesterday.", "I charged it to my card.", "Sure, but it only works with newer models.", "My phone number has changed.", "C", "“Do you happen to have …?” は「もしかして〜を持っていますか」というていねいな頼み方。貸せるが条件がある、と答えるCが正解。"]
  ],
  "conversation": [
    ["A0CA", "TA のオフィスで（学生と TA）", "Changing a lab section", "Woman: Hi, do you have a minute? I need to ask about my lab section.\nMan: Sure. What's going on?\nWoman: I'm in the Thursday afternoon section, but my new work schedule overlaps with it.\nMan: I see. There's a Tuesday morning section, but it's almost full. You'd need to fill out a change form by Friday.\nWoman: Where can I get the form?\nMan: It's on the department website. Once you submit it, I'll get an email and approve it.\nWoman: Great. I'll do that tonight. Thanks for your help.\nMan: No problem. And let your lab partner know, so they can find someone else.", "女性：こんにちは、少しいいですか。実験のクラスのことで聞きたいんです。\n男性：いいですよ。どうしました？\n女性：木曜の午後のクラスなんですが、新しいアルバイトの時間と重なってしまって。\n男性：なるほど。火曜の午前のクラスがありますが、ほぼ満員です。金曜までに変更届を出す必要があります。\n女性：届はどこでもらえますか。\n男性：学科のウェブサイトにあります。出してくれれば、私にメールが来るので承認します。\n女性：よかった。今夜やります。ありがとうございます。\n男性：どういたしまして。実験のパートナーにも伝えてくださいね。ほかの人を探せるように。", "Why does the woman talk to the man?", "She missed last week's lab.", "She needs help with a lab report.", "She wants to move to a different lab section.", "She wants to change her work schedule.", "C", "“my new work schedule overlaps with it” と言い、別の曜日のクラス（section）に移る方法を聞いています。変えたいのは仕事の時間ではなく実験のクラスなので、Dはまちがい。", "What will the woman probably do tonight?", "Go to her new job", "Submit the change form online", "Meet her lab partner", "Attend the Tuesday section", "B", "男性が “It's on the department website.” と言い、女性が “I'll do that tonight.” と答えているので、今夜ウェブで変更届を出します。"],
    ["B40B", "図書館のカウンターで（学生と職員）", "An overdue library book", "Man: Good morning. I'd like to return this book, but I think it's a few days overdue.\nWoman: Let me have a look. Yes, it was due last Friday. There's normally a fine of fifty pence a day.\nMan: Oh dear. I was away on a field trip and completely forgot.\nWoman: Well, since it's your first late return, I can waive the fine this time.\nMan: That's very kind. Actually, I haven't finished reading it. Could I borrow it again?\nWoman: I'm afraid someone has reserved it. But we have an electronic copy you can read online.\nMan: Perfect. I'll use that, then.", "男性：おはようございます。この本を返したいのですが、数日、期限を過ぎていると思います。\n女性：見てみますね。はい、先週の金曜が期限でした。ふつうは1日50ペンスの延滞料がかかります。\n男性：しまった。実習旅行に出ていて、すっかり忘れていました。\n女性：はじめての延滞なので、今回は延滞料をなしにできます。\n男性：ご親切にありがとうございます。実はまだ読み終わっていないんです。もう一度借りられますか。\n女性：あいにく、ほかの人が予約しています。でも、オンラインで読める電子版がありますよ。\n男性：それはいい。では、それを使います。", "Why did the man return the book late?", "He was away on a field trip.", "He had not finished reading it.", "He could not find the library.", "He did not know about the fine.", "A", "“I was away on a field trip and completely forgot.” と理由を言っています。Bは「もう一度借りたい理由」で、遅れた理由ではありません。", "What will the man probably do next?", "Pay the fine", "Reserve the book", "Buy his own copy", "Read the electronic version", "D", "本は予約が入っていて借りられませんが、“an electronic copy you can read online” をすすめられ、“I'll use that, then.” と答えています。延滞料は “waive the fine”（免除）されたので、Aはまちがい。"],
    ["A14B", "学生どうし（グループ課題）", "Rescheduling a project meeting", "Woman: Hey, are we still meeting tomorrow to work on the marketing project?\nMan: About that… I've got a dentist appointment at three. Could we push it to five?\nWoman: Five's tricky for me. I tutor until six. How about meeting online at seven instead?\nMan: Online works. Shall I set up the video call?\nWoman: Yes, please. And could you share your slides before then? I want to check that our sections match.\nMan: Will do. I'll upload them tonight.", "女性：ねえ、明日のマーケティングの課題の打ち合わせ、予定どおりでいい？\n男性：それなんだけど…3時に歯医者の予約があるんだ。5時にずらせる？\n女性：5時はちょっときびしいな。6時まで家庭教師があるの。かわりに7時にオンラインで集まるのはどう？\n男性：オンラインなら大丈夫。ビデオ通話は僕が用意しようか。\n女性：お願い。それと、その前にスライドを共有してくれる？ 2人の担当部分が合っているか確認したいの。\n男性：わかった。今夜アップロードしておくよ。", "What are the speakers mainly discussing?", "When and how to hold their meeting", "How to make better slides", "Which topic to choose for a project", "Why the man missed a class", "A", "打ち合わせの時間（3時→5時→7時）と、対面ではなくオンラインにすることを決めています。スライドは最後に少し出てくるだけです。", "What does the woman ask the man to do?", "Cancel his dentist appointment", "Tutor her at six", "Share his slides before the meeting", "Come to campus at seven", "C", "“could you share your slides before then?” と頼んでいます。7時の打ち合わせはオンライン（online）なので、Dはまちがい。"],
    ["AC5A", "寮の事務室への電話（学生と職員）", "A broken heater", "Man: Hi, I'm calling from Baker Hall, room 312. The heater in my room stopped working last night.\nWoman: I'm sorry to hear that. Is it making any noise, or is it completely off?\nMan: Completely off. I tried the switch several times.\nWoman: Okay. I can send a technician tomorrow between nine and noon. Will someone be in the room?\nMan: I have class until eleven. Is it all right if nobody's there?\nWoman: That's fine, as long as you give permission. I'll note it on the request. In the meantime, you can pick up a portable heater at the front desk.\nMan: Oh, that would help a lot. Thanks.", "男性：もしもし、ベイカー寮の312号室です。昨日の夜、部屋のヒーターが動かなくなりました。\n女性：それは大変ですね。何か音はしますか。それとも完全に止まっていますか。\n男性：完全に止まっています。スイッチを何度か入れてみました。\n女性：わかりました。明日の9時から正午のあいだに技術者を行かせられます。部屋にだれかいますか。\n男性：11時まで授業があります。だれもいなくても大丈夫ですか。\n女性：許可をもらえれば大丈夫です。依頼に書いておきます。それまでのあいだ、受付で持ち運びできるヒーターを借りられますよ。\n男性：それは助かります。ありがとうございます。", "Why does the man call the woman?", "To ask about his class schedule", "To report a problem in his room", "To request a different room", "To complain about noise", "B", "最初に “The heater in my room stopped working last night.” と言っています。noise は女性がヒーターの様子を聞いたときの語で、騒音の苦情ではありません。", "What will the man most likely do before the technician comes?", "Skip his morning class", "Wait in his room all morning", "Try to fix the heater himself", "Get a portable heater from the front desk", "D", "女性が “In the meantime, you can pick up a portable heater at the front desk.” と言い、男性が “that would help a lot” と答えています。授業中に修理してもらう許可を出したので、A・Bはまちがい。"]
  ],
  "daily": [
    ["A0", "お知らせ", "Locker clean-out", "NOTICE: LOCKER CLEAN-OUT\n\nAll day-use lockers in the Fitness Center will be emptied on Friday, May 30, at 8 p.m. Items left inside will be kept at the front desk for two weeks. After that, they will be donated to charity.\n\nTo rent a locker for the summer term, sign up at the front desk by June 6. The fee is $15.", "お知らせ：ロッカーの片づけ\n\nフィットネスセンターの当日利用のロッカーは、5月30日（金）午後8時にすべて空にします。中に残っていた物は、受付で2週間保管します。そのあとは慈善団体に寄付します。\n\n夏学期にロッカーを借りたい人は、6月6日までに受付で申し込んでください。料金は15ドルです。", "What is the main purpose of the notice?", "To announce that the Fitness Center will close", "To ask students to donate to charity", "To tell users to take their things out of the lockers", "To explain how to join the Fitness Center", "C", "“All day-use lockers … will be emptied” とあり、その前に自分の物を出すように知らせています。寄付されるのは残った物で、寄付のお願いではありません。", "What will happen to items that are not collected within two weeks?", "They will be given to charity.", "They will be thrown away.", "They will be sold for $15.", "They will be returned to the lockers.", "A", "“kept at the front desk for two weeks. After that, they will be donated to charity.” から。15ドルは夏学期のロッカーの料金です。", "", "", "", "", "", "", ""],
    ["A1", "メール", "Tutoring reminder", "To: Daniel Kim\nFrom: Writing Center\nSubject: Your appointment on Thursday\n\nDear Daniel,\n\nThis is a reminder of your tutoring session on Thursday at 2:30 p.m. with Ms. Alvarez. Please bring a printed copy of your draft and the assignment instructions.\n\nIf you need to cancel, let us know at least 24 hours in advance. Students who miss two sessions without notice cannot book again this semester.\n\nBest,\nThe Writing Center", "宛先：ダニエル・キム\n差出人：ライティングセンター\n件名：木曜日の予約について\n\nダニエルさん\n\n木曜日の午後2時30分、アルバレス先生との個別指導のお知らせです。下書きを印刷したものと、課題の説明を持ってきてください。\n\nキャンセルするときは、24時間前までに知らせてください。連絡なしで2回休んだ学生は、今学期は予約できなくなります。\n\nライティングセンター", "Why was this email sent?", "To cancel an appointment", "To remind a student about a session", "To introduce a new tutor", "To return a student's draft", "B", "“This is a reminder of your tutoring session” とあります。cancel は「キャンセルするときは」という説明に出てくるだけです。", "What is Daniel asked to bring?", "A laptop computer", "His student ID card", "A list of questions for Ms. Alvarez", "A paper copy of his draft", "D", "“Please bring a printed copy of your draft and the assignment instructions.” printed copy を a paper copy と言いかえています。", "What happens to students who miss two sessions without notice?", "They cannot make appointments for the rest of the semester.", "They must pay a cancellation fee.", "They have to meet with a different tutor.", "They receive a warning email.", "A", "“cannot book again this semester” を “cannot make appointments for the rest of the semester” と言いかえています。"],
    ["A2", "メッセージ", "A borrowed calculator", "Mia (10:02): Are you on campus? I forgot my calculator and my chem quiz is at 11.\nJosh (10:04): I'm in the library, 3rd floor. You can borrow mine.\nMia (10:05): You're a lifesaver! I'll be there in 10 min.\nJosh (10:06): I have class at 10:30, so if I'm gone, I'll leave it at the front desk.\nMia (10:07): Got it. I'll return it at lunch.", "ミア（10:02）：いま大学にいる？ 電卓を忘れちゃって、11時に化学の小テストがあるの。\nジョシュ（10:04）：図書館の3階にいるよ。僕のを使っていいよ。\nミア（10:05）：助かる！ 10分で行くね。\nジョシュ（10:06）：10時半に授業があるから、いなかったら受付に預けておくよ。\nミア（10:07）：了解。昼に返すね。", "Why does Mia contact Josh?", "She wants to study for a quiz with him.", "She cannot find the library.", "She needs to borrow something for a quiz.", "She wants to have lunch with him.", "C", "“I forgot my calculator and my chem quiz is at 11.” 電卓を借りたくて連絡しています。lunch は返す時間として出てくるだけです。", "What will Josh do if he leaves before Mia arrives?", "Take the calculator to his class", "Leave the calculator at the front desk", "Send Mia a message from class", "Wait for Mia on the third floor", "B", "“if I'm gone, I'll leave it at the front desk” とあります。", "", "", "", "", "", "", ""],
    ["A3", "メニュー", "Green Leaf Café", "GREEN LEAF CAFÉ – Student Union, 1st Floor\nOpen Mon–Fri 7:30 a.m.–6 p.m.\n\nCoffee (small / large)  $2.00 / $2.75\nTea  $1.75\nBreakfast sandwich (until 10:30 a.m.)  $4.50\nSoup of the day with bread  $5.00\nSalad bowl  $6.25\n\n* Bring your own cup and save 25 cents on any drink.\n* On Fridays, students get a free cookie with any purchase over $8.", "グリーンリーフ・カフェ（学生会館1階）\n営業：月〜金 午前7時30分〜午後6時\n\nコーヒー（小／大）2.00ドル／2.75ドル\n紅茶 1.75ドル\n朝食サンドイッチ（午前10時30分まで）4.50ドル\n本日のスープ（パンつき）5.00ドル\nサラダボウル 6.25ドル\n\n＊自分のカップを持ってくると、飲み物がどれも25セント引きになります。\n＊金曜日は、8ドルをこえる買い物をした学生にクッキーを1枚サービスします。", "How can a customer pay less for a drink?", "By ordering before 10:30 a.m.", "By showing a student ID", "By buying a salad bowl", "By bringing a cup from home", "D", "“Bring your own cup and save 25 cents on any drink.” 10:30 は朝食サンドイッチを売っている時間です。", "What is true about the breakfast sandwich?", "It is the most expensive item.", "It is sold only in the morning.", "It comes with soup.", "It is free on Fridays.", "B", "“(until 10:30 a.m.)” とあるので、午前中だけ売っています。いちばん高いのはサラダボウル（6.25ドル）。", "When can a student get a free cookie?", "On any day, with a large coffee", "On a Friday, with any drink", "On a Friday, when spending more than $8", "On any day, when bringing a cup", "C", "“On Fridays, students get a free cookie with any purchase over $8.” 金曜日と8ドルをこえる買い物の両方が必要です。"],
    ["A4", "予定表", "Winter break shuttle", "CAMPUS SHUTTLE – WINTER BREAK SCHEDULE (Dec. 20–Jan. 5)\n\nRoute A (Main Gate – Train Station): every 30 minutes, 8 a.m.–6 p.m.\nRoute B (Dormitories – Shopping Center): Saturdays only, 10 a.m., 1 p.m., 4 p.m.\n\nNo service on Dec. 25 and Jan. 1.\nRegular schedules return on Jan. 6. Please show your student ID when boarding.", "キャンパスシャトル 冬休みの時刻表（12月20日〜1月5日）\n\nA路線（正門〜駅）：30分おき、午前8時〜午後6時\nB路線（寮〜ショッピングセンター）：土曜日のみ、午前10時・午後1時・午後4時\n\n12月25日と1月1日は運休です。\n1月6日から通常の時刻表にもどります。乗るときに学生証を見せてください。", "What is true about Route B during the winter break?", "It runs every 30 minutes.", "It goes to the train station.", "It runs only on Saturdays.", "It does not require a student ID.", "C", "“Route B …: Saturdays only” とあります。30分おきに走り、駅に行くのはA路線です。", "When will the shuttle return to its normal schedule?", "On January 6", "On January 1", "On December 25", "On December 20", "A", "“Regular schedules return on Jan. 6.” 12月25日と1月1日は運休の日です。", "", "", "", "", "", "", ""],
    ["B0", "ポスター", "Second-hand book sale", "SECOND-HAND BOOK SALE\nOrganised by the Students' Union\n\nSaturday 14 March, 10 a.m.–3 p.m., Main Hall\n\nTextbooks from £2 · Novels from 50p\n\nBring your old books by Thursday and receive a voucher for a free hot drink.\nAll money raised goes to the university food bank.\nCard payments only – no cash, please.", "古本セール\n主催：学生自治会\n\n3月14日（土）午前10時〜午後3時、メインホール\n\n教科書は2ポンドから・小説は50ペンスから\n\n木曜日までに古い本を持ってきた人には、温かい飲み物の無料券をさしあげます。\n売り上げはすべて、大学のフードバンクに寄付します。\nお支払いはカードのみです。現金は使えません。", "What can people get by bringing their old books?", "A discount on textbooks", "A voucher for a free hot drink", "A free novel", "A ticket to the Main Hall", "B", "“Bring your old books by Thursday and receive a voucher for a free hot drink.” voucher は「引換券」。", "What is indicated about the sale?", "It takes place over two days.", "It is organised by the food bank.", "All books cost £2.", "Customers cannot pay in cash.", "D", "“Card payments only – no cash, please.” 主催は学生自治会で、フードバンクは売り上げの寄付先です。", "", "", "", "", "", "", ""]
  ],
  "build": [
    ["A0", "I finally finished the report.", "Could / you / send / it / to me / later today?", "", "", "「やっとレポートが終わったよ。」「今日あとで、私に送ってくれる？」", "依頼の Could you + 動詞の原形。send it to me（それを私に送る）の順。時を表す later today は最後。"],
    ["A1", "The training session yesterday was really long.", "Do / you / know / if / the topics / were / useful?", "", "", "「昨日の研修はすごく長かったね。」「内容が役に立ったかどうか、知ってる？」", "間接疑問文。Do you know if + 主語 + 動詞（if のあとは、ふつうの文の語順）。"],
    ["A2", "Where did you get that jacket?", "I / bought / it / at the store / that / opened last month.", "who", "", "「そのジャケット、どこで買ったの？」「先月開いた店で買ったんだ。」", "関係代名詞。the store that opened last month（先月開いた店）。店は物なので who は使いません。"],
    ["A3", "How was the concert last night?", "It / was / much better / than / I / had expected.", "more", "", "「昨日の夜のコンサートはどうだった？」「思っていたより、ずっとよかったよ。」", "比較。much better than ～（～よりずっとよい）。better はもう比較級なので more はつけません。"],
    ["A4", "Did you talk to the professor about your grade?", "She / told / me / to come to / her office / on Monday.", "", "", "「成績のことで教授と話した？」「月曜日に研究室に来るように言われたよ。」", "tell + 人 + to 不定詞（人に～するように言う）。"],
    ["A5", "I heard you're moving to a new apartment.", "[Yes,] / the one / I / live in / now / is / too far / from campus.", "", "[Yes,] / the one / I / now / live in / is / too far / from campus.", "「新しいアパートに引っ越すんだってね。」「うん、今住んでいる所は大学から遠すぎるんだ。」", "the one (that) I live in now が主語（今住んでいるアパート）。関係代名詞が省かれた形で、動詞は is。"],
    ["A6", "Why weren't you at the meeting?", "Nobody / told / me / that / it / had been moved / to Tuesday.", "was", "", "「どうして会議にいなかったの？」「火曜日に変わったって、だれも教えてくれなかったんだ。」", "tell + 人 + that 節。変更されたのは「教えてもらう」より前のことなので、過去完了の受け身 had been moved。"],
    ["A7", "This café is always so crowded.", "That's / because / it / is / the only place / that / stays open / late.", "", "", "「このカフェはいつもすごく混んでるね。」「遅くまで開いているのは、ここだけだからだよ。」", "That's because ～（それは～だからだ）。the only place that stays open late は関係代名詞の文。"],
    ["A8", "Have you decided which class to take?", "I / am / still / trying / to figure out / which one / fits / my schedule.", "", "", "「どの授業を取るか決めた？」「どれが自分の時間割に合うか、まだ考えているところだよ。」", "be still trying to ～（まだ～しようとしている）。figure out + which one fits …（間接疑問）。"],
    ["A9", "Can I help you with those boxes?", "[Thanks, but] / I / think / I / can / manage / them / myself.", "", "", "「その箱、運ぶのを手伝おうか？」「ありがとう。でも自分でなんとかできると思う。」", "I think (that) I can ～。manage them myself（自分でなんとかする）。myself は最後に置きます。"],
    ["AB", "What did the advisor say?", "He / suggested / that / I / take / fewer classes next semester.", "takes", "", "「アドバイザーは何て言ってた？」「来学期は授業を減らしたらどうかって。」", "suggest that + 主語 + 動詞の原形（～してはどうかとすすめる）。I のあとは takes ではなく take。"],
    ["AC", "Is the science museum worth visiting?", "It / is / one of / the most interesting / places / I / have ever been to.", "", "", "「科学博物館は行く価値がある？」「今まで行った中で、いちばんおもしろい場所の1つだよ。」", "one of the + 最上級 + 複数名詞。places (that) I have ever been to（今まで行ったことのある場所）。"],
    ["AD", "I can't find my student ID anywhere.", "Have / you / checked / the bag / you / were carrying / yesterday?", "", "", "「学生証がどこにも見つからないんだ。」「昨日持っていたかばんは見た？」", "現在完了の疑問文 Have you checked ～?。the bag (that) you were carrying yesterday（昨日持っていたかばん）。"],
    ["AE", "The new library is beautiful.", "It / was / designed / by / an architect / who / graduated / from here.", "which", "", "「新しい図書館はきれいだね。」「ここの卒業生の建築家が設計したんだよ。」", "受け身 was designed by ～。an architect who graduated from here（ここを卒業した建築家）。人なので who。"],
    ["AF", "Are you going to the game on Saturday?", "I / would / go / if / I / didn't / have / so much homework.", "will", "", "「土曜日の試合に行く？」「宿題がこんなに多くなければ行くんだけどね。」", "仮定法過去。I would go if I didn't have ～（もし～でなければ行くのに）。if の文が過去形なので will ではなく would。"],
    ["AG", "Do you want to study together tonight?", "I'd / rather / study / alone / unless / you / need / help.", "", "", "「今夜いっしょに勉強しない？」「手伝いがいるのでなければ、1人で勉強したいな。」", "I'd rather + 動詞の原形（むしろ～したい）。unless ～（～でないかぎり）。"],
    ["A0", "How long have you been waiting?", "I / have been / standing / here / since / the office / opened.", "for", "", "「どのくらい待ってるの？」「事務室が開いたときから、ずっとここに立っているよ。」", "現在完了進行形 have been standing。since + 主語 + 動詞（～してからずっと）。for のあとには期間（two hours など）が来ます。"],
    ["A1", "Why is everyone leaving early?", "The professor / asked / us / to finish / the rest / at home.", "", "", "「どうしてみんな早く帰るの？」「教授が、残りは家で終わらせるように言ったんだ。」", "ask + 人 + to 不定詞（人に～するように頼む）。the rest は「残り」。"],
    ["A2", "Your presentation was great.", "[Really?] / I / was / so nervous / that / I / could / barely / speak.", "", "", "「君のプレゼン、よかったよ。」「本当？ すごく緊張して、ほとんど話せなかったんだ。」", "so + 形容詞 + that ～（とても…なので～）。barely は「ほとんど～ない」で、could と動詞のあいだに置きます。"],
    ["A3", "Do you know how to get to the stadium?", "The easiest / way / is / to take / the bus / that / leaves / from the main gate.", "", "", "「スタジアムへの行き方を知ってる？」「正門から出るバスに乗るのがいちばん簡単だよ。」", "The easiest way is to ～（いちばん簡単な方法は～することだ）。the bus that leaves from …（…から出るバス）。"]
  ],
  "email": [
    ["A0", "Workshop feedback", "You recently attended a time-management workshop organized by your university's Student Success Center. You found it useful, but you think it could be improved. The coordinator, Mr. Harris, has asked participants to send him their feedback by email.", "Mr. Harris", "Feedback on the time-management workshop", "Describe what you found most useful about the workshop", "Explain one thing that could be improved", "Suggest a topic for a future workshop", "場面：大学の Student Success Center が開いた時間管理のワークショップに参加しました。役に立ちましたが、もっと良くできる点もあると思っています。担当のハリスさんが、参加者にメールで感想を送るよう頼んでいます。\n書くこと：①いちばん役に立ったこと　②良くできる点を1つ　③これからのワークショップのテーマの提案"],
    ["A1", "A missed class", "You missed your biology class on Monday because you were sick. A lab report is due this Friday, and you did not receive the instructions that were handed out in class. Write an email to your professor, Dr. Chen.", "Dr. Chen", "Monday's class and the lab report", "Explain why you were absent on Monday", "Ask how you can get the instructions for the lab report", "Ask whether you can have a little more time to finish the report", "場面：月曜日の生物学の授業を、病気で休みました。実験レポートの締め切りは今週の金曜日ですが、授業で配られた説明をもらっていません。チェン教授にメールを書きます。\n書くこと：①月曜日に休んだ理由　②レポートの説明をもらう方法をたずねる　③レポートの締め切りを少し延ばしてもらえるかたずねる"],
    ["A2", "Noise in the dormitory", "You live in a university dormitory. For the past two weeks, the students in the room next to yours have been playing loud music late at night, and it is affecting your sleep and your studies. Write an email to your resident advisor, Ms. Patel.", "Ms. Patel", "Noise problem on the third floor", "Describe the problem", "Explain how it is affecting you", "Say what you would like the resident advisor to do", "場面：大学の寮に住んでいます。この2週間、となりの部屋の学生が夜おそくに大きな音で音楽をかけていて、睡眠と勉強にひびいています。寮のアドバイザーのパテルさんにメールを書きます。\n書くこと：①何が問題か　②自分にどんな影響が出ているか　③アドバイザーにしてほしいこと"],
    ["A3", "Inviting a guest speaker", "You are a member of your university's Environmental Club. Next month, the club is holding an event about reducing plastic waste on campus. You would like to invite Ms. Rivera, the owner of a local zero-waste shop, to speak at the event.", "Ms. Rivera", "Invitation to speak at our campus event", "Introduce yourself and the club", "Explain why you would like her to speak at the event", "Give the details of the event and ask whether she is available", "場面：大学の環境クラブのメンバーです。来月、キャンパスのプラスチックごみを減らすことについてのイベントを開きます。地元の「ごみゼロ」の店を経営するリベラさんに、イベントで話してもらいたいと考えています。\n書くこと：①自分とクラブの紹介　②リベラさんに話してほしい理由　③イベントの詳しい内容を伝え、都合をたずねる"]
  ],
  "discussion": [
    ["A0", "Education", "Dr. Morgan", "This week we have been discussing how technology changes the way students learn. Many universities now record lectures and post them online. Some people believe this helps students learn more effectively, while others worry that it discourages students from coming to class. What do you think? Should universities make recordings of all lectures available to students? Why or why not?", "Kelly", "I think recordings are a great idea. When a lecture moves too fast, I can pause and replay the difficult parts. Recordings also help students who are sick or who have to work during class time.", "Andrew", "I'm not so sure. If every lecture is online, a lot of students will stop coming to class. Then they lose the chance to ask questions and to discuss ideas with their classmates in real time.", "教授：今週は、テクノロジーが学生の学び方をどう変えるかを話し合ってきました。多くの大学が講義を録画してオンラインで公開しています。学習に役立つという人もいれば、学生が授業に来なくなると心配する人もいます。大学はすべての講義の録画を学生が見られるようにするべきでしょうか。理由も書いてください。\nKelly：録画はとてもよいと思う。講義が速すぎるとき、止めて難しい所を見直せる。病気の学生や、授業の時間に働かなければならない学生も助かる。\nAndrew：私はそうは思わない。全部オンラインにあれば、多くの学生が授業に来なくなる。質問したり、その場でクラスメートと話し合ったりする機会がなくなる。"],
    ["A1", "Business", "Professor Diaz", "We have been looking at how workplaces have changed in recent years. Many companies now allow employees to work from home several days a week. Supporters say this makes workers happier and more productive, but critics argue that it weakens teamwork. In your opinion, is working from home better for employees and companies than working in an office? Explain your view.", "Claire", "Working from home is better. Employees save hours of commuting time every week, and they can use that time to rest or to work. Many people also concentrate better without a noisy office around them.", "Paul", "I think the office is still important. New employees learn a lot by watching and talking to experienced coworkers. At home, it is easy to feel isolated, and small problems take longer to solve by email.", "教授：近年、職場がどう変わったかを見てきました。多くの会社が、週に何日か在宅で働くことを認めています。働く人が満足し、生産性も上がるという意見もあれば、チームワークが弱くなるという批判もあります。在宅勤務は、オフィスで働くより、社員と会社にとってよいでしょうか。考えを説明してください。\nClaire：在宅勤務のほうがよい。毎週、通勤の時間が何時間も浮き、休んだり働いたりできる。さわがしいオフィスがないほうが集中できる人も多い。\nPaul：オフィスは今でも大切だと思う。新入社員は、経験のある同僚を見たり話したりして多くを学ぶ。家では孤立しやすく、小さな問題もメールだと解決に時間がかかる。"],
    ["A2", "Environmental Science", "Dr. Okafor", "City governments have limited budgets, so they must choose their projects carefully. Imagine a city that wants to reduce air pollution and improve the health of its residents. Should it spend its money on expanding public transportation, or on creating more parks and green spaces? Which do you think would be the better choice, and why?", "Liam", "Public transportation should come first. If buses and trains are fast and cheap, fewer people will drive, and that directly cuts the pollution from cars. Parks are nice, but they don't remove the cause of the problem.", "Sofia", "I would choose parks and green spaces. Trees clean the air and cool the city in summer. Parks also give people a free place to exercise and relax, which improves both physical and mental health.", "教授：市の予算には限りがあるので、事業は慎重に選ばなければなりません。大気汚染を減らし、住民の健康をよくしたい市があるとします。公共交通を広げることと、公園や緑地を増やすことの、どちらにお金を使うべきでしょうか。どちらがよいと思うか、理由も書いてください。\nLiam：公共交通が先。バスや電車が速くて安ければ車に乗る人が減り、車の汚染を直接減らせる。公園はよいが、問題の原因はなくならない。\nSofia：私は公園と緑地を選ぶ。木は空気をきれいにし、夏は街をすずしくする。公園は無料で運動したり休んだりできる場所にもなり、体と心の健康によい。"],
    ["A3", "Sociology", "Professor Lindqvist", "In this unit, we are examining how technology affects relationships. Today, many people stay in touch with friends mainly through social media. Some researchers say that social media helps people keep more friendships alive, while others believe it makes friendships more shallow. Do you think social media makes friendships stronger or weaker? Give reasons and examples to support your opinion.", "Hana", "I believe it makes friendships stronger. My best friend moved to another country two years ago, but we still share photos and messages almost every day. Without social media, we would probably have lost touch.", "Marcus", "In my view, friendships become weaker. People click \"like\" on a post and feel that they have communicated, but they rarely have real conversations. I have hundreds of online friends but only a few I can really talk to.", "教授：この単元では、テクノロジーが人間関係にどう影響するかを調べています。今では多くの人が、主に SNS で友だちと連絡を取っています。SNS のおかげで多くの友人関係を保てるという研究者もいれば、友人関係が浅くなると考える人もいます。SNS は友情を強くすると思いますか、弱くすると思いますか。理由と例を挙げてください。\nHana：強くすると思う。親友が2年前に外国へ引っ越したが、今もほぼ毎日、写真やメッセージを送り合っている。SNS がなければ、連絡が途切れていたと思う。\nMarcus：私は弱くなると思う。投稿に「いいね」を押して伝えた気になるが、本当の会話はほとんどしない。オンラインの友だちは何百人もいるが、本当に話せるのは数人だけだ。"]
  ],
  "phrase": [
    ["A", "教授", "フォーマル", "再テストを受けさせていただけないでしょうか？", "病気で先週の小テストを受けられなかった", "お願い"],
    ["A", "教授", "フォーマル", "お返事をお待ちしております。", "", "結び"],
    ["A", "通販サイトのサポート窓口", "フォーマル", "修理か返金をお願いできないでしょうか？", "届いたイヤホンの片方から音が出ない", "苦情・お願い"],
    ["A", "TA", "フォーマル", "レポートの締め切りを1日延ばしていただけないでしょうか？", "家族の用事で週末に実家へ帰る", "お願い"],
    ["A", "教授", "フォーマル", "月曜日の授業を、体調が悪くて欠席しました。", "", "説明"],
    ["A", "教授", "フォーマル", "休んだ日に配られた資料をいただくことはできますか？", "月曜日の授業を休んだ", "お願い"],
    ["A", "アドバイザー", "フォーマル", "来週どこかで30分ほどお時間をいただけないでしょうか？", "来学期の履修について相談したい", "お願い"],
    ["A", "図書館の職員", "フォーマル", "予約した本がまだ届いていないのですが、確認していただけますか？", "2週間前に予約した", "問い合わせ"],
    ["A", "寮のアドバイザー", "フォーマル", "となりの部屋の音楽がうるさくて、夜眠れません。", "この2週間、夜おそくまで続いている", "苦情"],
    ["A", "アルバイト先の店長", "フォーマル", "来週の土曜日のシフトを休ませていただけないでしょうか？", "その日に大学の試験がある", "お願い"],
    ["A", "教授", "フォーマル", "お返事が遅くなってしまい、申し訳ありません。", "", "おわび"],
    ["A", "教授", "フォーマル", "推薦状を書いていただけないでしょうか？", "夏の留学プログラムに応募する", "お願い"],
    ["A", "ワークショップの担当者", "フォーマル", "貴重な機会をいただき、ありがとうございました。", "時間管理のワークショップに参加した", "お礼"],
    ["A", "教授", "フォーマル", "ご都合のよい日時を教えていただけますか？", "研究室に相談に行きたい", "問い合わせ"],
    ["A", "大家さん", "フォーマル", "台所の水道から水がもれているので、修理をお願いできますか？", "", "お願い"],
    ["A", "大学の事務室の職員", "フォーマル", "申込書を添付しましたので、ご確認ください。", "奨学金に申し込む", "書類"],
    ["A", "教授", "フォーマル", "課題の提出方法について、質問があります。", "", "書き出し"],
    ["A", "ゲストスピーカー", "フォーマル", "来月の学生団体のイベントで、お話ししていただけないでしょうか？", "環境問題を考える学生団体の代表をしている", "招待・お願い"],
    ["A", "レストラン", "フォーマル", "予約の時間を、7時から8時に変えていただけますか？", "", "予定の変更"],
    ["A", "教授", "フォーマル", "ご不明な点がありましたら、お知らせください。", "", "結び"],
    ["A", "友だち", "カジュアル", "返事、待ってるね。", "", "結び"],
    ["A", "友だち", "カジュアル", "昨日のノート、見せてもらえる？", "昨日の授業を休んだ", "お願い"],
    ["A", "クラスメート", "カジュアル", "グループ課題のために、金曜日に図書館で集まらない？", "", "提案"],
    ["A", "友だち", "カジュアル", "誕生日パーティーに誘ってくれて、ありがとう！", "", "お礼"],
    ["A", "友だち", "カジュアル", "ごめん、今日の約束に30分くらい遅れそう。", "電車が止まっている", "おわび"],
    ["A", "クラスメート", "カジュアル", "発表のスライド、明日までに送ってくれる？", "来週いっしょに発表する", "お願い"],
    ["A", "友だち", "カジュアル", "週末ひま？映画でも見に行かない？", "", "誘い"],
    ["A", "サークルの友だち", "カジュアル", "来週の練習、少し早めに抜けてもいいかな？", "夕方からアルバイトがある", "お願い"],
    ["A", "ルームメイト", "カジュアル", "今夜は遅くなるから、先に寝ててね。", "", "連絡"],
    ["A", "友だち", "カジュアル", "引っ越しを手伝ってくれて、本当に助かったよ。", "", "お礼"]
  ]
};
// 単語帳
const WB_SHEET = '単語帳';
const WB_LOG_SHEET = '単語帳の記録';
const WB_HEADERS = ['ID', '英語', '意味（日本語）', 'フレーズ例', '品詞', '種類（わからなかった単語／新単語）', '状態',
  '出会った文', '出会った場所', '意味の状態', '意味を作った日時', 'ターン数（最後に覚えたとき）', 'ターン数（合計）',
  '4択のミス', 'タイピングのミス', '復習に回った回数', '再復習の予定回数', '再復習の済んだ回数',
  '次の再復習（日付）', '次の再復習（通算語数）', '学習した順番', '最後に学習した日時', '追加した日時', 'メモ', '登録ID（自動）', '★（お気に入り）', '形（単語／フレーズ）',
  // v8.1 フラッシュカード（アプリが書きます）
  'カード：続けて覚えてた回数', 'カード：やさしさ（1.3〜）', 'カード：間隔（日）', 'カード：次の日', 'カード：最後の段階（0〜5）',
  'カード：最後に見た日時', 'カード：はじめた日', 'カード：見た回数', 'カード：覚えてない回数',
  // v8.3 フラッシュカードで隠す意味・単語帳から消した語（アプリが書きます）
  '隠す意味（カード）', '使わない（消した日時）'];
const WB_WIDTHS = [170, 200, 300, 320, 60, 130, 80, 360, 220, 80, 140, 110, 90, 70, 90, 100, 100, 100, 120, 130, 90, 140, 140, 220, 150, 110, 130,
  110, 110, 90, 110, 110, 150, 110, 90, 100,
  180, 150];
const WB = {};   // 見出し名 → 列番号（1から）
WB_HEADERS.forEach(function (h, i) { WB[h] = i + 1; });
const WB_ID_RE = /^W[AB]0[0-9A-K]\d{12}$/;
const WB_KIND = { unknown: 'わからなかった単語', new: '新単語' };
// v8.0：単語帳（Wordbook）とフレーズ帳（Phrasebook）は同じシートで、この列で分けます。1語の語は自動で「単語」。
// 2語以上は空のまま（アプリではフレーズ帳に出ます）で、採点プログラムの AI が「単語」（Manifest Destiny のような
// 2語で1つの名前・用語）か「フレーズ」（stand apart のような句動詞・決まった言い方）かを書きます。自分で書けば、それが優先です
const WB_FORM = { word: '単語', phrase: 'フレーズ' };
const WB_FORM_COL = '形（単語／フレーズ）';
const WB_STATE = { new: '未学習', review: '復習', srs: '再復習', done: '覚えた' };
const WB_MEAN = { wait: '意味待ち', work: '作成中', ai: 'AI', hand: '手入力', list: 'リスト', err: 'エラー' };
const WB_STALE_MINUTES = 20;    // 「作成中」のまま止まったものは、この時間がたつと作り直します
const WB_LOG_HEADERS = ['日時', '学習ID', 'タブ', '出題', '単語ID', '英語', '意味', 'ターン数', '4択のミス', 'タイピング', '打った答え', '結果', '記録ID（自動）'];
const WB_SESSION_RE = /^WB[A-Z0-9]{4,40}$/;
// v8.1 フラッシュカード：単語帳の行の「カード：…」の列（key → 見出し）と、1枚ごとの記録
const FC_COLS = { n: 'カード：続けて覚えてた回数', ef: 'カード：やさしさ（1.3〜）', iv: 'カード：間隔（日）', next: 'カード：次の日',
  q: 'カード：最後の段階（0〜5）', last: 'カード：最後に見た日時', first: 'カード：はじめた日', total: 'カード：見た回数', miss: 'カード：覚えてない回数' };
const FC_LOG_SHEET = 'フラッシュカードの記録';
const FC_LOG_HEADERS = ['日時', '回のID', '単語ID', '英語', '意味', '本', 'カードの表', '裏を開くまで（秒）', '押すまで（秒）', '答え',
  '段階（0〜5）', '速さの基準（秒）', 'この回で何回目', '次の間隔（日）', '次の日', '記録ID（自動）'];
const FC_LOG_WIDTHS = [150, 150, 170, 200, 260, 70, 100, 110, 90, 90, 90, 110, 100, 100, 110, 200];
const FC_RID_RE = /^FC[A-Za-z0-9_-]{6,60}$/;
const WB_HIDE_COL = '隠す意味（カード）';          // v8.3
const WB_REMOVED_COL = '使わない（消した日時）';   // v8.3
const CAMPUS100 = [
  ["syllabus", "シラバス（授業の予定・評価方法を書いた資料）", "Check the syllabus for the exam dates.", "名"],
  ["paper", "（授業の）レポート、小論文；論文", "My history paper is due on Monday.", "名"],
  ["turn in", "（課題を）提出する（＝hand in、submit）", "Please turn in your lab report by Friday.", "熟語"],
  ["due", "（提出物・支払いが）締め切りの、期限の", "The essay is due next Tuesday.", "形"],
  ["extension", "（締め切りの）延長；内線（番号）", "Could I get an extension on my paper?", "名"],
  ["make up (an exam)", "（受けられなかった試験を）あとで受ける；（遅れを）取り戻す", "Can I make up the quiz I missed?", "熟語"],
  ["office hours", "オフィスアワー（教員が質問を受けつける時間）", "Can I stop by during your office hours?", "名"],
  ["attendance", "出席、出席状況", "Attendance counts for 10 percent of the grade.", "名"],
  ["excused absence", "（病気など）正当な理由が認められた欠席", "You need a doctor's note for an excused absence.", "名"],
  ["enroll in", "（講座に）登録する、履修する；入学する", "I enrolled in an extra writing course.", "熟語"],
  ["drop (a class)", "（授業の）履修をやめる、取り消す", "The last day to drop a class is Friday.", "動"],
  ["prerequisite", "先に取っておくべき科目、履修の条件", "Chemistry 101 is a prerequisite for this course.", "名"],
  ["teaching assistant (TA)", "TA（授業を手伝う大学院生）", "Ask the TA about your quiz score.", "名"],
  ["credit", "（授業の）単位；信用", "This class is worth three credits.", "名"],
  ["draft", "下書き、草稿；下書きを書く", "I've attached a draft of my essay.", "名・動"],
  ["go over", "（一緒に）見直す、確認する、説明する", "Can we go over my essay together?", "熟語"],
  ["fall behind", "（勉強・支払いが）遅れる、ついていけなくなる", "I fell behind in chemistry after I got sick.", "熟語"],
  ["register for", "〜に登録する（履修・イベントなど）", "Register for spring classes by November 15.", "熟語"],
  ["sign up for", "〜に申し込む、参加の登録をする", "I signed up for the campus tour.", "熟語"],
  ["fill out", "（用紙に）記入する", "Please fill out the form and return it.", "熟語"],
  ["transcript", "成績証明書；（話した内容の）書き起こし", "I need an official transcript for my application.", "名"],
  ["registrar's office", "教務課（履修登録・成績証明の窓口）", "Ask the registrar's office for a copy.", "名"],
  ["waitlist", "キャンセル待ちの名簿（に載せる）", "I'm on the waitlist for the seminar.", "名・動"],
  ["eligible (for)", "（〜の）資格がある、対象になる", "Full-time students are eligible for the discount.", "形"],
  ["academic advisor", "履修の相談にのる教員、アドバイザー", "My academic advisor approved my schedule.", "名"],
  ["in person", "（代理やオンラインでなく）本人が直接、対面で", "Forms must be submitted in person.", "熟語"],
  ["no later than", "遅くとも〜までに", "Submit the form no later than Friday.", "熟語"],
  ["renew", "更新する；（本の貸出を）延長する", "You can renew your books online.", "動"],
  ["permit", "許可証；許可する", "Students need a parking permit.", "名・動"],
  ["drop off", "（書類・物を）置いていく、届ける；（車から人を）降ろす", "Drop off the form at the front office.", "熟語"],
  ["expire", "（期限が）切れる、失効する", "Your student ID expires in June.", "動"],
  ["letter of recommendation", "推薦状", "Could you write me a letter of recommendation?", "名"],
  ["residence hall", "学生寮（dorm の正式な言い方）", "Each residence hall has a study lounge.", "名"],
  ["resident assistant (RA)", "RA（寮に住んで寮生の相談にのる学生スタッフ）", "Tell your RA if the heater is broken.", "名"],
  ["move in", "入居する、入寮する（反対は move out）", "Students can move in on August 20.", "熟語"],
  ["quiet hours", "（寮で）静かにする決まりの時間帯", "Quiet hours start at 10 p.m. on weeknights.", "名"],
  ["maintenance", "（建物の）修理・保守（の係）", "Call maintenance about the leaking sink.", "名"],
  ["meal plan", "（大学食堂の）前払いの食事プラン", "My meal plan includes 14 meals a week.", "名"],
  ["room and board", "部屋代と食費、食事付きの寮費", "Room and board is included in the scholarship.", "名"],
  ["lease", "（住居の）賃貸契約；賃貸する", "I signed a one-year lease on an apartment.", "名・動"],
  ["utilities", "公共料金（電気・ガス・水道）", "Utilities are included in the rent.", "名"],
  ["commute", "通学（通勤）する；通学", "I commute to campus by bus.", "動・名"],
  ["off-campus", "キャンパスの外の、学外で", "Many juniors live off-campus.", "形・副"],
  ["landlord", "大家、家主", "My landlord raised the rent again.", "名"],
  ["out of order", "故障中で", "The washing machine is out of order.", "熟語"],
  ["retreat", "（サークル・団体の）合宿、研修旅行；静養の場所／（動）退く", "The club retreat is next weekend.", "名"],
  ["resort", "リゾート（ホテル）、行楽地；（a last resort で）最後の手段／（resort to で）〜に頼る", "We booked a mountain resort for the retreat.", "名"],
  ["orientation", "（新入生向けの）説明会、オリエンテーション", "New student orientation begins on Monday.", "名"],
  ["RSVP", "出欠の返事をする；出欠の返事", "Please RSVP by Thursday.", "動・名"],
  ["fundraiser", "資金集めのイベント、募金活動", "The club is holding a bake sale fundraiser.", "名"],
  ["postpone", "延期する", "The concert has been postponed until next week.", "動"],
  ["reschedule", "日程を変更する", "Could we reschedule our meeting for Thursday?", "動"],
  ["venue", "（イベントの）会場", "The venue has changed to Room 105.", "名"],
  ["refreshments", "軽食（軽い飲み物と食べ物）", "Light refreshments will be served.", "名"],
  ["admission", "入場（料）；入学（許可）", "Admission is free with a student ID.", "名"],
  ["reception", "歓迎会、パーティー；（ホテルなどの）受付", "A welcome reception will follow the talk.", "名"],
  ["first come, first served", "先着順（で）", "Seating is first come, first served.", "表現"],
  ["run", "（催しが）行われる、続く；運営する", "The fair runs from 10 a.m. to 3 p.m.", "動"],
  ["tuition", "授業料", "Tuition is due before classes start.", "名"],
  ["refund", "払い戻し、返金；払い戻す（non-refundable＝返金不可）", "You'll get a full refund if you cancel by Friday.", "名・動"],
  ["scholarship", "奨学金（返さなくてよいもの）", "She received a scholarship for next year.", "名"],
  ["financial aid", "学費の援助（奨学金・ローン・学内バイトなど）", "Visit the financial aid office about loans.", "名"],
  ["reimburse", "（立て替えた費用を）払い戻す、精算する", "The department will reimburse your travel costs.", "動"],
  ["deposit", "保証金、前金；預金（する）", "A $200 housing deposit is required.", "名・動"],
  ["waive", "（料金・規則を）免除する", "The application fee is waived for first-year students.", "動"],
  ["receipt", "領収書、レシート", "Keep your receipts for reimbursement.", "名"],
  ["installment", "分割払い（の1回分）", "You can pay tuition in three installments.", "名"],
  ["fine", "罰金；罰金を科す", "There is a fine for overdue books.", "名・動"],
  ["balance", "残高；未払いの金額", "Check your account balance online.", "名"],
  ["complimentary", "無料の（サービスの）；称賛の", "Complimentary snacks will be provided.", "形"],
  ["cover", "（費用を）まかなう、含む；（授業・試験で）扱う", "The fee covers lunch and the bus.", "動"],
  ["facility", "施設、設備（facilities で使うことが多い）", "The new fitness facility opens on Monday.", "名"],
  ["dining hall", "（寮・大学の）食堂", "The dining hall closes at 8 p.m.", "名"],
  ["student center", "学生会館（食堂・売店・ラウンジのある建物）", "Let's meet at the student center.", "名"],
  ["auditorium", "講堂、大ホール", "The lecture will be in the main auditorium.", "名"],
  ["lost and found", "遺失物取扱所、落とし物コーナー", "Check the lost and found for your umbrella.", "名"],
  ["renovation", "改装、改修工事", "The gym is closed for renovation.", "名"],
  ["accessible", "（車いすなどで）利用できる；行きやすい", "The entrance is wheelchair accessible.", "形"],
  ["shuttle", "シャトルバス、送迎バス", "Take the free shuttle to the stadium.", "名"],
  ["restricted", "制限された、関係者以外立入禁止の", "This area is restricted to staff.", "形"],
  ["circulation desk", "（図書館の）貸出・返却カウンター", "Return books at the circulation desk.", "名"],
  ["check out", "（本を）借りる；（ホテルを）出る；見てみる", "You can check out up to ten books.", "熟語"],
  ["bulletin board", "掲示板", "The schedule is posted on the bulletin board.", "名"],
  ["I'm writing to ~", "〜のためにご連絡しました（メールの書き出し）", "I'm writing to ask about the retreat.", "表現"],
  ["I was wondering if ~", "〜していただけないでしょうか（ていねいな依頼）", "I was wondering if you could help me.", "表現"],
  ["Would it be possible to ~?", "〜することは可能でしょうか", "Would it be possible to change the date?", "表現"],
  ["I'd appreciate it if ~", "〜していただけるとありがたいです", "I'd appreciate it if you could reply by Friday.", "表現"],
  ["Please let me know if ~", "〜なら教えてください", "Please let me know if you need anything else.", "表現"],
  ["Thank you in advance (for ~)", "（〜について）先にお礼を申し上げます（依頼メールの結び）", "Thank you in advance for your help.", "表現"],
  ["I'm grateful for ~", "〜に感謝しています", "I'm grateful for your advice on my essay.", "表現"],
  ["I apologize for ~", "〜についておわびします", "I apologize for missing class on Monday.", "表現"],
  ["inconvenience", "不便、迷惑", "I'm sorry for any inconvenience.", "名"],
  ["due to ~", "〜のため、〜が原因で", "I missed the exam due to illness.", "熟語"],
  ["have a (scheduling) conflict", "予定が重なっている、その時間は都合が悪い", "I have a scheduling conflict on Tuesday.", "表現"],
  ["look forward to ~ing", "〜するのを楽しみにしている", "I look forward to hearing from you.", "熟語"],
  ["follow up on", "（前に連絡した件について）改めて問い合わせる", "I'm following up on my email from last week.", "熟語"],
  ["attach", "（ファイルを）添付する", "I've attached the completed form.", "動"],
  ["at your earliest convenience", "ご都合がつき次第（なるべく早く）", "Please reply at your earliest convenience.", "表現"],
  ["regarding", "〜に関して、〜について", "I have a question regarding the assignment.", "前"],
  ["clarify", "（不明な点を）はっきりさせる、説明する", "Could you clarify the essay instructions?", "動"]
];
// v8.0：キャンパス頻出100語のうち、2語以上で1つの単語（名詞）のもの。ほかの2語以上の語は「フレーズ」として入ります
const CAMPUS_COMPOUNDS = ['office hours', 'excused absence', 'teaching assistant (TA)', "registrar's office", 'academic advisor',
  'letter of recommendation', 'residence hall', 'resident assistant (RA)', 'quiet hours', 'meal plan', 'room and board',
  'financial aid', 'dining hall', 'student center', 'lost and found', 'circulation desk', 'bulletin board'];
// Complete the Words
const CW_SHEET = 'Complete the Words問題';
const CW_LOG_SHEET = 'Complete the Wordsの記録';
const CW_HEADERS = ['ID', '難易度（易しい／中くらい／難しい）', 'タイトル（なくてもOK）', '本文（穴のない完成した英文。70〜100語）', '日本語訳（なくてもOK）', 'チェック（自動）'];
const CW_LOG_HEADERS = ['日時', '難易度', '問題ID', 'タイトル', '正解数', '穴の数', 'かかった時間（秒）', 'まちがえた語（正解 ← あなたの答え）', '記録ID（自動）'];
const CW_LEVEL_NAMES = { easy: '易しい', mid: '中くらい', hard: '難しい' };
const CW_ID_RE = /^Q[AB]0[0-9A-K]\d{12}$/;
const CW_SAMPLES = [
  ["易しい", "How plants move water (Botany)", "Plants need water to live, and most of it enters through their roots. The roots take in water from the soil and send it up through the stem. Small tubes inside the stem carry the water to every leaf. When the sun warms the leaves, some of the water leaves the plant as vapor. This loss of water pulls more water up from the roots, like a drink through a straw.", "植物が生きるには水が必要で、そのほとんどは根から入ります。根は土から水を吸い上げ、茎を通して上へ送ります。茎の中の細い管が、その水をすべての葉に運びます。太陽が葉を温めると、水の一部は水蒸気として植物から出ていきます。この水の損失が、ストローで飲み物を吸うように、根からさらに水を引き上げます。"],
  ["易しい", "Why the moon seems to change shape (Astronomy)", "The moon seems to change its shape during the month, but it does not really change at all. Half of the moon is always lit by the sun. As the moon slowly travels around our planet, we see different parts of this bright half. When we can see all of it, we call it a full moon. When we cannot see it at all, we call it a new moon.", "月は1か月のあいだに形が変わるように見えますが、実際にはまったく変わっていません。月の半分は、いつも太陽に照らされています。月がゆっくりと地球のまわりを回るにつれて、私たちはこの明るい半分の、ちがう部分を見ることになります。明るい半分がすべて見えるときを満月と呼びます。まったく見えないときを新月と呼びます。"],
  ["易しい", "How honeybees make honey (Biology)", "Honeybees make honey from the sweet liquid that flowers produce. A bee drinks this liquid and stores it in a special stomach. When it returns to the hive, it passes the liquid to other bees. These bees add natural chemicals to it and place it in small wax cells. They fan the cells with their wings until most of the water dries out. The thick liquid that remains is honey, which feeds the colony during the winter.", "ミツバチは、花が作る甘い液体（花の蜜）からはちみつを作ります。ハチはこの液体を飲み、特別な胃にためます。巣に戻ると、その液体をほかのハチに渡します。受け取ったハチは天然の化学物質（酵素）を加え、小さなろうの部屋（巣房）に入れます。そして、水分のほとんどが乾くまで、羽で巣房に風を送ります。残ったとろりとした液体がはちみつで、冬のあいだ群れの食料になります。"],
  ["中くらい", "Why some animals hibernate (Zoology)", "Hibernation is a state of deep rest that helps certain animals survive long, cold winters. During this period, the body temperature of the animal drops, and its heart rate and breathing slow down dramatically. These changes reduce the amount of energy the animal needs, so it can live on the fat stored in its body. Before winter arrives, many hibernating species eat far more than usual to build up these reserves. When the weather becomes warmer, their bodies gradually return to normal activity.", "冬眠は深い休息の状態で、ある種の動物が長く寒い冬を生きのびるのに役立ちます。この期間、動物の体温は下がり、心拍と呼吸が大きくゆっくりになります。こうした変化によって必要なエネルギーの量が減るので、動物は体にたくわえた脂肪で生きていけます。冬が来る前、冬眠する種の多くは、このたくわえを増やすために、ふだんよりはるかに多く食べます。暖かくなると、体はだんだんふだんの活動に戻ります。"],
  ["中くらい", "How coral reefs form (Marine Biology)", "Coral reefs are built by tiny animals called polyps, which live together in large colonies. Each polyp produces a hard skeleton of calcium carbonate that remains after the animal dies. Over many centuries, layer upon layer of these skeletons accumulates, slowly forming a massive underwater structure. Most reef-building corals depend on algae that live inside their tissues. The algae use sunlight to make food, and they share much of it with the coral, which is why reefs usually grow in clear, shallow water.", "サンゴ礁は、ポリプと呼ばれる小さな動物によって作られます。ポリプは大きな群体をつくって一緒に暮らしています。それぞれのポリプは炭酸カルシウムのかたい骨格を作り、その骨格は動物が死んだあとも残ります。何世紀もかけて、この骨格が層の上に層と積み重なり、ゆっくりと巨大な水中の構造ができていきます。サンゴ礁をつくるサンゴの多くは、自分の組織の中に住む藻類にたよっています。藻類は日光を使って栄養を作り、その多くをサンゴに分け与えます。そのため、サンゴ礁はふつう、澄んだ浅い海で育ちます。"],
  ["中くらい", "What causes inflation (Economics)", "Inflation is a general rise in the prices of goods and services across an economy over time. When inflation occurs, each unit of money buys fewer products than it did before. Economists often explain this process by pointing to demand that grows faster than supply. For example, if consumers suddenly want to buy much more than businesses can produce, sellers are able to raise their prices. Central banks try to keep inflation low and stable, usually by adjusting interest rates.", "インフレーション（インフレ）とは、経済全体で、モノやサービスの価格が時間とともに全般的に上がることです。インフレが起きると、同じ額のお金で買えるものが以前より少なくなります。経済学者はよく、この現象を、供給より速く増える需要で説明します。たとえば、企業が生産できるよりはるかに多くのものを消費者が急に買いたがると、売り手は値段を上げられます。中央銀行は、ふつう金利を調整することで、インフレを低く安定した状態に保とうとします。"],
  ["難しい", "Does language shape thought? (Linguistics)", "The idea that the language people speak shapes the way they think has been debated by linguists for nearly a century. In its strongest form, this hypothesis claims that speakers of different languages inhabit fundamentally different mental worlds. Most researchers now reject such an extreme position, since translation between languages is clearly possible. However, experiments suggest that weaker effects do exist. Speakers of languages that describe space with cardinal directions, for instance, tend to remain oriented even in unfamiliar surroundings, which implies that habitual patterns of expression can subtly influence attention and memory.", "人が話す言語が考え方を形づくるという考えは、言語学者のあいだで100年近く議論されてきました。最も強い形では、この仮説は、ちがう言語の話し手は根本的にちがう心の世界に住んでいると主張します。言語のあいだで翻訳ができることは明らかなので、今ではほとんどの研究者がこうした極端な立場を否定しています。しかし実験からは、より弱い影響は実際にあることがうかがえます。たとえば、空間を東西南北の方角で表す言語の話し手は、知らない場所でも方角を見失いにくい傾向があり、ふだんの表現のしかたが注意や記憶にわずかに影響しうることを示しています。"],
  ["難しい", "The puzzle of dark matter (Astrophysics)", "Astronomers have long observed that galaxies rotate far too quickly to be held together by the gravity of their visible matter alone. To explain this discrepancy, scientists propose that galaxies are embedded in vast halos of dark matter, a substance that neither emits nor absorbs light. Although it cannot be seen directly, its presence can be inferred from the way it bends the light of distant objects. Despite decades of sensitive experiments, no particle responsible for dark matter has been detected, and a minority of physicists argue that our understanding of gravity itself may require revision.", "天文学者は長いあいだ、銀河が、目に見える物質の重力だけではまとまっていられないほど速く回転していることに気づいてきました。このくいちがいを説明するため、科学者は、銀河が暗黒物質の巨大なハローに包まれていると考えています。暗黒物質は光を出すことも吸収することもない物質です。直接見ることはできませんが、遠くの天体の光を曲げるようすから、その存在を推測できます。何十年も感度の高い実験が行われてきたにもかかわらず、暗黒物質のもととなる粒子は見つかっておらず、一部の物理学者は、重力についての理解そのものを見直す必要があるかもしれないと主張しています。"],
  ["難しい", "Primary succession (Ecology)", "When new land is created by a volcanic eruption or exposed by a retreating glacier, life does not arrive all at once but through a gradual process known as primary succession. The first organisms to colonize the bare ground are usually hardy species such as lichens and mosses, which can tolerate harsh conditions and slowly break down rock into soil. As organic material accumulates, grasses and shrubs establish themselves, eventually creating conditions that favor larger plants. Each stage alters the environment in ways that benefit its successors, until a relatively stable community, often a mature forest, develops.", "火山の噴火で新しい土地ができたり、氷河が後退して地面があらわになったりしたとき、生物は一度に戻ってくるのではなく、一次遷移と呼ばれるゆるやかな過程を通して入ってきます。むき出しの地面に最初に住みつくのは、ふつう地衣類やコケのような丈夫な種で、きびしい環境にたえ、岩をゆっくりとくだいて土に変えていきます。有機物がたまるにつれて草や低木が根づき、やがてより大きな植物に適した環境ができます。それぞれの段階が後に続く生物に有利なように環境を変え、比較的安定した群集、多くの場合は成熟した森林ができあがります。"]
];
  // ===== Complete the Words: how the blanks are made (the same code runs in the app and in Code.gs) =====
  // ETS: the first sentence is left complete. From the second sentence on, the second half of every second word is
  // removed (the shorter half is kept: might → mi___, people → peo___), 10 words in all.
  // Not counted (left as they are): words of one letter, numbers, abbreviations such as DNA, names in the middle of a
  // sentence, and words with an apostrophe or a hyphen.
  var CW_ABBR = /^(mr|mrs|ms|dr|prof|st|vs|etc|e\.g|i\.e|no|jr|sr|a\.m|p\.m|u\.s|u\.k|approx|dept|fig|cf|ca)\.$/i;
  var CW_MAX = 10;
  function cwEndsSentence(tok, next) {
    var bare = String(tok || '').replace(/["”’)\]]+$/, '');
    return /[.!?]$/.test(bare) && !CW_ABBR.test(bare) && (!next || /^["“‘(\[]?[A-Z0-9]/.test(next));
  }
  // → { items: [{ raw, blank? { pre, keep, miss, post, word, n } }], blanks, words }
  function cwParse(text, max) {
    max = max || CW_MAX;
    var src = String(text || '').replace(/\s+/g, ' ').trim();
    var toks = src ? src.split(' ') : [];
    var items = [], blanks = 0, words = 0, count = 0, inFirst = true, atStart = false;
    for (var i = 0; i < toks.length; i++) {
      var t = toks[i];
      var m = /^([^A-Za-z0-9]*)(.*?)([^A-Za-z0-9]*)$/.exec(t);
      var pre = m[1], core = m[2], post = m[3];
      if (/[A-Za-z0-9]/.test(core)) words++;
      var item = { raw: t };
      var countable = /^[A-Za-z]{2,}$/.test(core) && !/^[A-Z]+$/.test(core) && (atStart || !/^[A-Z]/.test(core));
      if (!inFirst && blanks < max && countable) {
        count++;
        if (count % 2 === 0) {
          var keep = Math.floor(core.length / 2);
          item.blank = { pre: pre, keep: core.slice(0, keep), miss: core.slice(keep), post: post, word: core, n: blanks };
          blanks++;
        }
      }
      items.push(item);
      var ends = cwEndsSentence(t, toks[i + 1]);
      if (ends) inFirst = false;
      atStart = ends;
    }
    return { items: items, blanks: blanks, words: words };
  }
  // the letters typed for one blank are right (capital letters and spaces do not matter)
  function cwRight(typed, miss) {
    return String(typed || '').replace(/\s+/g, '').toLowerCase() === String(miss || '').toLowerCase();
  }
  // a blank as it is shown on the screen: mi___
  function cwClue(b) { return b.keep + new Array(b.miss.length + 1).join('_'); }

const SAMPLES = {
  "5": [
    ["AA00000000000001", "The library opens early today.", "今日は図書館が早く開きます。"],
    ["AB00000000000002", "Please queue at this desk.", "この窓口に並んでください。"],
    ["AA00000000000003", "Our class starts after lunch.", "私たちの授業は昼食の後に始まります。"],
    ["AB00000000000004", "The lecturer answered every question.", "講師はすべての質問に答えました。"],
    ["AA00000000000005", "Students can borrow laptops here.", "学生はここでノートパソコンを借りられます。"],
    ["AB00000000000006", "The lift is not working.", "エレベーターが動いていません。"],
    ["AA00000000000007", "Bring a pencil to class.", "授業に鉛筆を持ってきてください。"],
    ["AB00000000000008", "I forgot my mobile phone.", "携帯電話を忘れました。"],
    ["AA00000000000009", "The cafeteria sells fresh sandwiches.", "学食では作りたてのサンドイッチを売っています。"],
    ["AB00000000000010", "Turn left at the roundabout.", "ロータリー（環状交差点）で左に曲がってください。"]
  ],
  "6": [
    ["BA00000000000001", "The bookstore is beside the gym.", "書店は体育館の隣にあります。"],
    ["BB00000000000002", "Please queue outside the lecture theatre.", "大教室の外に並んでください。"],
    ["BA00000000000003", "Our lab meeting starts at noon.", "研究室のミーティングは正午に始まります。"],
    ["BB00000000000004", "Printers are on the ground floor.", "プリンターは1階にあります。"],
    ["BA00000000000005", "The parking lot is almost full.", "駐車場はほぼ満車です。"],
    ["BB00000000000006", "She is studying biology this term.", "彼女は今学期、生物学を勉強しています。"],
    ["BA00000000000007", "Remember to submit your essay online.", "小論文をオンラインで提出するのを忘れないでください。"],
    ["BB00000000000008", "Tours start from the car park.", "ツアーは駐車場から出発します。"],
    ["BA00000000000009", "Many students live in the dormitory.", "多くの学生が寮に住んでいます。"],
    ["BB00000000000010", "Lunch is served in the refectory.", "昼食は学生食堂で出されます。"]
  ],
  "7": [
    ["CA00000000000001", "Study rooms must be reserved in advance.", "自習室は事前に予約が必要です。"],
    ["CB00000000000002", "Return your books to the issue desk.", "本は貸出カウンターに返却してください。"],
    ["CA00000000000003", "The lecture moved to a larger room.", "講義はもっと広い教室に移りました。"],
    ["CB00000000000004", "Our seminar group presents its project tomorrow.", "私たちのゼミのグループは、明日プロジェクトを発表します。"],
    ["CA00000000000005", "The gallery is on the second floor.", "ギャラリーは2階にあります。"],
    ["CB00000000000006", "Free tea is available in the foyer.", "ロビーで無料の紅茶が飲めます。"],
    ["CA00000000000007", "I often study in the library alone.", "私はよく図書館で一人で勉強します。"],
    ["CB00000000000008", "The bus stops just outside our halls.", "バスは私たちの寮のすぐ外に止まります。"],
    ["CA00000000000009", "You should check your email every morning.", "毎朝メールを確認したほうがいいです。"],
    ["CB00000000000010", "The science building has a new lift.", "理学部棟には新しいエレベーターがあります。"]
  ],
  "8": [
    ["DA00000000000001", "Please turn off your phone during the lecture.", "講義中は携帯電話の電源を切ってください。"],
    ["DB00000000000002", "The lecturer posted the reading list last night.", "講師は昨夜、課題図書のリストを掲載しました。"],
    ["DA00000000000003", "Visitors must wear a badge inside the laboratory.", "来訪者は実験室の中でバッジを着けなければなりません。"],
    ["DB00000000000004", "The writing centre helps students improve their essays.", "ライティングセンターは学生が小論文を上達させる手助けをします。"],
    ["DA00000000000005", "Our biology class will visit the botanical garden.", "生物学の授業で植物園を訪れます。"],
    ["DB00000000000006", "The library has quiet rooms for exam revision.", "図書館には試験勉強用の静かな部屋があります。"],
    ["DA00000000000007", "You can find more information on the website.", "詳しい情報はウェブサイトで見られます。"],
    ["DB00000000000008", "This exhibition shows colourful paintings by local artists.", "この展覧会では、地元の画家によるカラフルな絵を展示しています。"],
    ["DA00000000000009", "Most freshmen take this course in the spring.", "ほとんどの1年生は春にこの科目を履修します。"],
    ["DB00000000000010", "The main canteen closes early on Friday afternoons.", "中央食堂は金曜日の午後は早く閉まります。"]
  ],
  "9": [
    ["EA00000000000001", "If you have any questions, please ask a librarian.", "質問があれば、司書に聞いてください。"],
    ["EB00000000000002", "The new student centre will open early next month.", "新しい学生センターは来月初めにオープンします。"],
    ["EA00000000000003", "Remember to bring your lab coat and safety glasses.", "白衣と保護メガネを忘れずに持ってきてください。"],
    ["EB00000000000004", "The museum has a large collection of Roman jewellery.", "その博物館は、ローマ時代の宝飾品を数多く所蔵しています。"],
    ["EA00000000000005", "Our professor gave us an extra week to finish.", "教授は仕上げるための期間をもう1週間くれました。"],
    ["EB00000000000006", "Students in halls can use the pool for free.", "寮に住む学生はプールを無料で使えます。"],
    ["EA00000000000007", "The guide will explain the history of this building.", "ガイドがこの建物の歴史を説明します。"],
    ["EB00000000000008", "Please leave your rucksacks in the lockers before entering.", "入る前に、リュックをロッカーに入れてください。"],
    ["EA00000000000009", "The concert in the music hall begins after dinner.", "音楽ホールでのコンサートは夕食の後に始まります。"],
    ["EB00000000000010", "Many plants in this garden flower in the autumn.", "この庭園の植物の多くは、秋に花を咲かせます。"]
  ],
  "10": [
    ["FA00000000000001", "The library will be closed on Saturday for the holiday.", "図書館は祝日のため土曜日は休館です。"],
    ["FB00000000000002", "Enrol on your modules before the end of this week.", "今週末までに履修科目の登録をしてください。"],
    ["FA00000000000003", "The professor asked us to read the next chapter carefully.", "教授は次の章を注意深く読むように言いました。"],
    ["FB00000000000004", "You can renew your library books online for another fortnight.", "図書館の本は、オンラインでさらに2週間延長できます。"],
    ["FA00000000000005", "Our research team collected water samples from the nearby lake.", "私たちの研究チームは近くの湖から水のサンプルを採取しました。"],
    ["FB00000000000006", "The museum guide organised a short tour for our group.", "博物館のガイドが、私たちのグループのために短いツアーを企画してくれました。"],
    ["FA00000000000007", "Please make sure your phone is silent during the performance.", "公演中は携帯電話を必ずマナーモードにしてください。"],
    ["FB00000000000008", "The bus timetable changes during the exam period each term.", "バスの時刻表は、毎学期の試験期間中に変わります。"],
    ["FA00000000000009", "Some animals in the desert sleep during the hottest hours.", "砂漠の動物の中には、最も暑い時間帯に眠るものがいます。"],
    ["FB00000000000010", "This workshop shows students how to write a better CV.", "このワークショップでは、より良い履歴書の書き方を学べます。"]
  ],
  "11": [
    ["GA00000000000001", "If you lose your student card, please report it right away.", "学生証をなくしたら、すぐに届け出てください。"],
    ["GB00000000000002", "The lecturer will hold extra office hours before the final exams.", "講師は期末試験の前に、追加のオフィスアワーを設けます。"],
    ["GA00000000000003", "Our class is going to visit a local farm next Thursday.", "私たちのクラスは来週の木曜日に地元の農場を訪問します。"],
    ["GB00000000000004", "The library has computers that you can use for your coursework.", "図書館には、課題に使えるパソコンがあります。"],
    ["GA00000000000005", "Scientists believe that this mountain was formed millions of years ago.", "科学者たちは、この山は何百万年も前にできたと考えています。"],
    ["GB00000000000006", "Please leave your wet coat and umbrella in the cloakroom downstairs.", "ぬれたコートと傘は、下の階のクロークに預けてください。"],
    ["GA00000000000007", "The dining hall offers vegetarian meals for students who request them.", "食堂では希望する学生にベジタリアン向けの食事を用意しています。"],
    ["GB00000000000008", "Many birds fly south in the autumn to find warmer weather.", "多くの鳥は秋になると、より暖かい気候を求めて南へ飛んでいきます。"],
    ["GA00000000000009", "You need to sign up online before joining the campus tour.", "キャンパスツアーに参加する前に、オンラインで申し込む必要があります。"],
    ["GB00000000000010", "The theatre society is always looking for new members to join.", "演劇サークルは、いつでも新しいメンバーを募集しています。"]
  ],
  "12": [
    ["HA00000000000001", "The library stays open later during the last weeks of the semester.", "学期の最後の数週間は、図書館が遅くまで開いています。"],
    ["HB00000000000002", "Before you start the practical, please read all the safety instructions carefully.", "実習を始める前に、安全上の注意をすべてよく読んでください。"],
    ["HA00000000000003", "Our professor recommended a few articles to help us with the essay.", "教授は小論文の助けになる論文をいくつか勧めてくれました。"],
    ["HB00000000000004", "Free tutoring in maths and writing is available at the learning centre.", "ラーニングセンターでは、数学とライティングの無料個別指導が受けられます。"],
    ["HA00000000000005", "The museum is famous for its collection of paintings by local artists.", "その美術館は地元の画家の作品のコレクションで有名です。"],
    ["HB00000000000006", "If the weather is bad, the outdoor concert will be moved inside.", "天気が悪ければ、野外コンサートは屋内で行われます。"],
    ["HA00000000000007", "This new research suggests that sleep plays an important role in memory.", "この新しい研究は、睡眠が記憶に重要な役割を果たすことを示しています。"],
    ["HB00000000000008", "Write your name and candidate number at the top of the page.", "ページの一番上に、名前と受験番号を書いてください。"],
    ["HA00000000000009", "The campus bookstore sells used textbooks for much less than new ones.", "大学の書店では、中古の教科書を新品よりずっと安く売っています。"],
    ["HB00000000000010", "Many ancient cities were built near rivers because people needed fresh water.", "人々は真水を必要としていたため、多くの古代都市は川の近くに作られました。"]
  ],
  "13": [
    ["IA00000000000001", "The career fair will take place in the main gym next Friday afternoon.", "就職説明会は来週金曜日の午後、メイン体育館で行われます。"],
    ["IB00000000000002", "Students who want to change their course should speak to their personal tutor.", "学科を変えたい学生は、担当の指導教員に相談してください。"],
    ["IA00000000000003", "The professor explained that the experiment failed because the samples were too warm.", "教授は、サンプルの温度が高すぎたので実験が失敗したと説明しました。"],
    ["IB00000000000004", "Please do not eat or drink while you are in the reading room.", "閲覧室では飲食をしないでください。"],
    ["IA00000000000005", "This painting was created centuries ago by an artist whose name is unknown.", "この絵は何世紀も前に、名前の知られていない画家によって描かれました。"],
    ["IB00000000000006", "You can book a group study room online through the main library website.", "グループ学習室は、中央図書館のウェブサイトからオンラインで予約できます。"],
    ["IA00000000000007", "Bees play an important role in helping many kinds of plants produce fruit.", "ハチは多くの種類の植物が実をつけるのを助ける重要な役割を担っています。"],
    ["IB00000000000008", "The new science building was designed to use less energy than older buildings.", "新しい理学部棟は、古い建物より使うエネルギーが少なくなるよう設計されました。"],
    ["IA00000000000009", "If you miss a class, you can ask a classmate for their notes.", "授業を休んだら、クラスメートにノートを見せてもらうよう頼めます。"],
    ["IB00000000000010", "The guided tour of the old campus lasts about an hour in total.", "旧キャンパスのガイドツアーは全部で約1時間です。"]
  ],
  "14": [
    ["JA00000000000001", "The library offers free workshops on how to find reliable sources for research papers.", "図書館では、研究論文のための信頼できる情報源の探し方について無料のワークショップを開いています。"],
    ["JB00000000000002", "Students living in halls must keep the noise down late at night on weekdays.", "寮に住む学生は、平日の夜遅くは静かにしなければなりません。"],
    ["JA00000000000003", "Our professor said that the final exam will cover everything we studied this semester.", "教授は、期末試験は今学期に学んだことすべてが範囲だと言いました。"],
    ["JB00000000000004", "Before you leave the laboratory, make sure that all the equipment is turned off.", "実験室を出る前に、すべての機器の電源が切れていることを確認してください。"],
    ["JA00000000000005", "The new exhibit shows how people lived in this region thousands of years ago.", "新しい展示は、何千年も前にこの地域で人々がどのように暮らしていたかを紹介しています。"],
    ["JB00000000000006", "Many students find it helpful to revise their notes right after each lecture ends.", "多くの学生は、毎回の講義が終わった直後にノートを復習すると役に立つと感じています。"],
    ["JA00000000000007", "The city built a new bridge so people could cross the river more easily.", "市は、人々がもっと楽に川を渡れるように新しい橋を建設しました。"],
    ["JB00000000000008", "To join the volunteer programme, please fill in the online application form by Friday.", "ボランティアプログラムに参加するには、金曜日までにオンラインの申込書に記入してください。"],
    ["JA00000000000009", "Some desert plants store water in their thick leaves to survive long dry seasons.", "砂漠の植物の中には、長い乾季を生き抜くために厚い葉に水を蓄えるものがあります。"],
    ["JB00000000000010", "The student union is planning a big festival to celebrate the end of term.", "学生自治会は、学期の終わりを祝う大きなお祭りを計画しています。"]
  ],
  "15": [
    ["KA00000000000001", "The library will be closed for repairs next week, so please return your books early.", "図書館は来週修理のため休館するので、本は早めに返却してください。"],
    ["KB00000000000002", "Students who need help choosing their modules can book an appointment with a tutor online.", "履修科目の選び方に助けが必要な学生は、オンラインでチューターとの面談を予約できます。"],
    ["KA00000000000003", "The professor showed us a short video about how volcanoes form under the ocean floor.", "教授は、海底で火山がどのようにできるかについての短い動画を見せてくれました。"],
    ["KB00000000000004", "Keep your student card with you because you will need it to enter the building.", "建物に入るのに必要なので、学生証を持ち歩いてください。"],
    ["KA00000000000005", "The guide told us that the statue was discovered by farmers working in a field.", "ガイドは、その像は畑で働いていた農民によって発見されたと教えてくれました。"],
    ["KB00000000000006", "Researchers found that students who exercise regularly tend to perform better on their final exams.", "研究者たちは、定期的に運動する学生は期末試験の成績が良い傾向にあることを発見しました。"],
    ["KA00000000000007", "If you are interested in studying abroad, please come to the information session on Wednesday.", "留学に興味がある人は、水曜日の説明会に来てください。"],
    ["KB00000000000008", "The new recycling programme has helped the university reduce the amount of rubbish it produces.", "新しいリサイクル制度のおかげで、大学は出すごみの量を減らすことができました。"],
    ["KA00000000000009", "Many early maps were not accurate because explorers had no reliable way to measure distance.", "探検家たちには距離を正確に測る方法がなかったため、初期の地図の多くは不正確でした。"],
    ["KB00000000000010", "The student newspaper is looking for writers who can report on football and campus events.", "学生新聞は、サッカーや学内行事を取材できる記者を募集しています。"]
  ],
  "16": [
    ["LA00000000000001", "The guided tour of the historic campus lasts about an hour and ends at the library.", "歴史あるキャンパスのガイドツアーは約1時間で、図書館で終わります。"],
    ["LB00000000000002", "During Freshers Week, new students meet their personal tutors and take a tour of the campus.", "新入生歓迎週間（フレッシャーズ・ウィーク）には、新入生は担当の指導教員と会い、キャンパスツアーに参加します。"],
    ["LA00000000000003", "The professor asked each group to choose a topic and give a short presentation next week.", "教授は各グループにテーマを選んで、来週短い発表をするように言いました。"],
    ["LB00000000000004", "The research team spent several months studying how climate change affects the birds in the mountains.", "研究チームは、気候変動が山にすむ鳥にどう影響するかを数か月かけて調べました。"],
    ["LA00000000000005", "If you want to use the music practice rooms, you need to reserve them in advance.", "音楽練習室を使いたい場合は、事前に予約する必要があります。"],
    ["LB00000000000006", "The lecturer explained that the ancient city was abandoned after the river slowly changed its course.", "講師は、川の流れが少しずつ変わった後、その古代都市は捨てられたと説明しました。"],
    ["LA00000000000007", "Visitors may not take photos with a flash because the bright light can damage the paintings.", "強い光は絵画を傷めることがあるため、来館者はフラッシュ撮影ができません。"],
    ["LB00000000000008", "Students who live off campus can use the east car park if they buy a permit.", "学外に住む学生は、許可証を買えば東駐車場を使えます。"],
    ["LA00000000000009", "The cafeteria has started offering more healthy options because many students asked for them last year.", "昨年多くの学生から要望があったため、学食は健康的なメニューを増やし始めました。"],
    ["LB00000000000010", "Scientists use satellites to track the movement of ice sheets and measure how fast they melt.", "科学者たちは人工衛星を使って氷床の動きを追跡し、どれくらいの速さで溶けているかを測っています。"]
  ]
};
// 前の版のサンプル文（イギリス英語版に入れ替える前の英文）。setup が入れ替えに使います
const OLD_SAMPLES = {
  "AB00000000000002": "Please sign your name here.",
  "AB00000000000004": "The professor answered every question.",
  "AB00000000000006": "The museum is closed tomorrow.",
  "AB00000000000008": "I forgot my student card.",
  "AB00000000000010": "Turn left at the fountain.",
  "BB00000000000002": "Please keep your voice down here.",
  "BB00000000000004": "You can print on this floor.",
  "BB00000000000006": "She is studying biology this semester.",
  "BB00000000000008": "The tour begins at the entrance.",
  "BB00000000000010": "Lunch is served in the courtyard.",
  "CB00000000000002": "Return your books to the front desk.",
  "CB00000000000004": "Our group will present the project tomorrow.",
  "CB00000000000006": "Free coffee is available in the lobby.",
  "CB00000000000008": "The shuttle bus stops near the dormitory.",
  "CB00000000000010": "The science building has a new elevator.",
  "DB00000000000002": "The professor posted the reading list last night.",
  "DB00000000000004": "The writing center helps students improve their essays.",
  "DB00000000000006": "The library offers quiet rooms for group study.",
  "DB00000000000008": "The exhibition shows paintings from the last century.",
  "DB00000000000010": "The main cafeteria closes early on Friday afternoons.",
  "EB00000000000002": "The new student center will open early next month.",
  "EB00000000000004": "The museum has a large collection of ancient pottery.",
  "EB00000000000006": "Campus residents can use the swimming pool for free.",
  "EB00000000000008": "Please put your bags in the lockers before entering.",
  "EB00000000000010": "Many plants in this garden come from tropical regions.",
  "FB00000000000002": "Register for your classes before the end of this week.",
  "FB00000000000004": "You can borrow several books at once with your card.",
  "FB00000000000006": "The museum guide explained how these old machines once worked.",
  "FB00000000000008": "The campus shuttle runs more often during the exam period.",
  "FB00000000000010": "This workshop teaches students how to write better cover letters.",
  "GB00000000000002": "The professor will hold extra office hours before the final exam.",
  "GB00000000000004": "The library has computers that you can use for your research.",
  "GB00000000000006": "Please leave your wet umbrella at the entrance of the gallery.",
  "GB00000000000008": "Many birds fly south in the fall to find warmer weather.",
  "GB00000000000010": "The theater club is always looking for new members to join.",
  "HB00000000000002": "Before you start the experiment, please read all the safety instructions carefully.",
  "HB00000000000004": "Free tutoring in math and writing is available at the learning center.",
  "HB00000000000008": "Write your name and student number at the top of the page.",
  "IB00000000000002": "Students who want to change their major should talk to an academic advisor.",
  "IB00000000000006": "You can reserve a group study room online through the main library website.",
  "JB00000000000002": "Students living in the dormitory must observe quiet hours late at night on weekdays.",
  "JB00000000000006": "Many students find it helpful to review their notes right after each lecture ends.",
  "JB00000000000008": "To join the volunteer program, please fill out the online application form by Friday.",
  "JB00000000000010": "The student council is planning a festival to celebrate the end of the year.",
  "KB00000000000002": "Students who need help choosing their classes can make an appointment with an advisor online.",
  "KB00000000000008": "The new recycling program has helped the university reduce the amount of waste it produces.",
  "KB00000000000010": "The student newspaper is looking for writers who can report on sports and campus events.",
  "LB00000000000002": "During the orientation, new students will meet their advisors and take a tour of the campus.",
  "LB00000000000006": "The professor explained that the ancient city was abandoned after the river slowly changed its course.",
  "LB00000000000008": "Students who live off campus can park in the east lot if they buy a permit."
};

/** スプレッドシートを開いたときにメニューを追加します */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('En Skill Enhancer')
    .addItem('初期設定・更新（シートを作る）', 'setup')
    .addItem('空欄にIDをつける', 'fillIds')
    .addItem('語数とIDをチェック', 'checkSheets')
    .addSeparator()
    .addItem('インタビュー：採点プログラム用の合言葉', 'showScorerToken')
    .addItem('インタビュー：エラーになった回答を採点し直す', 'retryInterviewErrors')
    .addSeparator()
    .addItem('単語帳：キャンパス頻出100語を追加', 'addCampusWords')
    .addItem('単語帳：エラーになった語の意味を作り直す', 'retryWordErrors')
    .addItem('単語帳：答えの英語が入った意味を作り直す', 'remakeGiveawayMeanings')
    .addSeparator()
    .addItem('Complete the Words：問題をチェック', 'checkCompleteWords')
    .addItem('Complete the Words：サンプル9問を追加', 'addCompleteSamples')
    .addSeparator()
    .addItem('新しいタスク：サンプル問題を追加', 'addTaskSamples')
    .addItem('新しいタスク：IDをつける・Build a Sentence をチェック', 'checkTasks')
    .addItem('Writing：エラーになった答えを採点し直す', 'retryWritingErrors')
    .addToUi();
}

/** シートを作る・前の形から更新する（何回実行しても大丈夫） */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let added = 0;
  let migrated = 0;
  let newIds = 0;
  let refreshed = 0;

  LEVELS.forEach(function (n) {
    const name = String(n);
    let sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);
    if (sh.getLastRow() === 0) {
      writeLevelHeader_(sh, n);
      const rows = (SAMPLES[name] || []).map(function (p) { return [p[0], p[1], p[2]]; });
      if (rows.length) {
        sh.getRange(2, 1, rows.length, 3).setValues(rows);
        added += rows.length;
      }
    } else if (!isV2Level_(sh)) {
      migrated += migrateLevel_(sh, n);
    }
    refreshed += refreshSamples_(sh, n);
  });
  levelSheets_().forEach(function (x) {
    if (LEVELS.indexOf(x.n) < 0 && x.sh.getLastRow() > 0 && !isV2Level_(x.sh)) migrated += migrateLevel_(x.sh, x.n);
    newIds += assignIds_(x.sh, x.n);
  });

  const mistakes = ensureMistakeSheet_(ss);
  const log = ensureLogSheet_(ss);
  const ivQ = ensureInterviewQuestionSheet_(ss);
  const ivA = ensureInterviewAnswerSheet_(ss);
  newIds += assignInterviewIds_(ivQ);
  const qzSheets = Object.keys(QZ_KINDS).map(function (k) {
    const sh = ensureQuizSheet_(ss, k);
    newIds += assignQuizIds_(sh, k);
    return sh;
  });
  const qzLog = ensureQuizLogSheet_(ss);
  const rs = ensureResponseSheet_(ss);
  const bs = ensureBuildSheet_(ss);
  const bsLog = ensureBuildLogSheet_(ss);
  const em = ensureEmailSheet_(ss);
  const dc = ensureDiscussionSheet_(ss);
  const wrA = ensureWritingSheet_(ss);
  const ep = ensurePhraseSheet_(ss);
  const epA = ensurePhraseAnswerSheet_(ss);
  newIds += prepareTasks_(ss);
  const cw = ensureCwSheet_(ss);
  const cwLog = ensureCwLogSheet_(ss);
  newIds += prepareCw_(cw).ids;
  const wb = ensureWordSheet_(ss);
  const wbLog = ensureWordLogSheet_(ss);
  newIds += prepareWords_(wb);

  // 並び順：5, 6, … 16, 間違いログ, 記録, インタビュー問題, インタビュー回答, アナウンス問題, アカデミック問題, 会話問題, Daily Life問題,
  //         Choose a Response問題, 聞き取り・読解の記録, Complete the Words問題, Complete the Wordsの記録,
  //         Build a Sentence問題, Build a Sentenceの記録, メール問題, ディスカッション問題, ライティング回答, 単語帳, 単語帳の記録
  let pos = 1;
  LEVELS.forEach(function (n) {
    ss.setActiveSheet(ss.getSheetByName(String(n)));
    ss.moveActiveSheet(pos++);
  });
  // v8.1：「フラッシュカードの記録」は最初にカードをめくったときにできます（あれば、単語帳の記録の次に並べます）
  const fcLog = ss.getSheetByName(FC_LOG_SHEET);
  [mistakes, log, ivQ, ivA].concat(qzSheets, [rs, qzLog, cw, cwLog, bs, bsLog, em, dc, wrA, ep, epA, wb, wbLog], fcLog ? [fcLog] : []).forEach(function (sh) {
    ss.setActiveSheet(sh);
    ss.moveActiveSheet(pos++);
  });

  // 最初からある空の「シート1」を消す
  ss.getSheets().forEach(function (sh) {
    if (/^(シート|Sheet)\d+$/.test(sh.getName()) && sh.getLastRow() === 0 && sh.getLastColumn() === 0 && ss.getSheets().length > 1) {
      ss.deleteSheet(sh);
    }
  });

  ss.setActiveSheet(ss.getSheetByName('5'));
  const parts = [];
  if (added) parts.push('サンプル文を ' + added + ' 文入れました');
  if (migrated) parts.push(migrated + ' 文にID列を追加しました');
  if (refreshed) parts.push('サンプル文 ' + refreshed + ' 文をイギリス英語版に入れ替えました');
  if (newIds) parts.push(newIds + ' 文に新しいIDをつけました');
  const msg = '準備できました。' + (parts.length ? parts.join('。') + '。' : '') + '（v' + REVISION + '）';
  ss.toast(msg, 'En Skill Enhancer', 10);
  Logger.log(msg);
}

/** ID欄が空、または「A」「B」だけの行にIDをつけます */
function fillIds() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let n = 0;
  levelSheets_().forEach(function (x) { n += assignIds_(x.sh, x.n); });
  const msg = n + ' 文にIDをつけました。';
  ss.toast(msg, 'En Skill Enhancer', 8);
  Logger.log(msg);
}

/** 語数が合わない英文を黄色に、重複・形のおかしいIDをオレンジにします */
function checkSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let checked = 0;
  let badCount = 0;
  let badIds = 0;
  levelSheets_().forEach(function (x) {
    const sh = x.sh;
    const last = sh.getLastRow();
    if (last < 2) return;
    const v2 = isV2Level_(sh);
    const enCol = v2 ? 2 : 1;
    const enRange = sh.getRange(2, enCol, last - 1, 1);
    const enColors = enRange.getDisplayValues().map(function (r) {
      const s = String(r[0]).trim();
      if (!s) return [null];
      checked++;
      if (s.split(/\s+/).length !== x.n) { badCount++; return ['#ffe08a']; }
      return [null];
    });
    enRange.setBackgrounds(enColors);
    if (!v2) return;
    const idRange = sh.getRange(2, 1, last - 1, 1);
    const ids = idRange.getDisplayValues().map(function (r) { return String(r[0]).trim().toUpperCase(); });
    const seen = {};
    ids.forEach(function (id) { if (id) seen[id] = (seen[id] || 0) + 1; });
    const letter = levelLetter_(x.n);
    idRange.setBackgrounds(ids.map(function (id) {
      if (!id) return [null];
      if (!goodId_(ID_RE, id) || id.charAt(0) !== letter || seen[id] > 1) { badIds++; return ['#ffc9a8']; }
      return [null];
    }));
  });
  const msg = checked + ' 文をチェックしました。語数が合わない文：' + badCount + '（黄色）／ IDの重複や形の間違い：' + badIds + '（オレンジ）';
  ss.toast(msg, 'En Skill Enhancer', 12);
  Logger.log(msg);
}

/** 前の版のメニューから呼ばれても動くように残しています */
function checkWordCounts() { checkSheets(); }

/** 採点プログラム用の合言葉を表示します（なければ作ります） */
function showScorerToken() {
  const token = scorerToken_(true);
  Logger.log('採点プログラム用の合言葉: ' + token);
  const html = HtmlService.createHtmlOutput(
    '<div style="font-family:sans-serif;font-size:14px;line-height:1.6">' +
    '<p>Windowsの採点プログラムを最初に起動したときに聞かれたら、次の合言葉を貼り付けてください。</p>' +
    '<input id="t" value="' + token + '" readonly style="width:100%;font-size:15px;padding:6px;font-family:monospace" onclick="this.select()">' +
    '<p style="color:#666">クリックすると全体が選択されます（Ctrl+C でコピー）。ほかの人には教えないでください。</p></div>'
  ).setWidth(460).setHeight(210);
  SpreadsheetApp.getUi().showModalDialog(html, '採点プログラム用の合言葉');
}

/** 「エラー」になったインタビューの回答を「採点待ち」に戻します */
function retryInterviewErrors() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ensureInterviewAnswerSheet_(ss);
  const last = sh.getLastRow();
  let n = 0;
  if (last >= 2) {
    const range = sh.getRange(2, IV['状態'], last - 1, 1);
    const vals = range.getValues().map(function (r) {
      if (String(r[0]) === IV_STATUS.ERR) { n++; return [IV_STATUS.WAIT]; }
      return [r[0]];
    });
    if (n) range.setValues(vals);
  }
  const msg = n + ' 問を「採点待ち」に戻しました。採点プログラムが動いていれば、まもなく採点されます。';
  ss.toast(msg, 'En Skill Enhancer', 10);
  Logger.log(msg);
}

/** アプリが文を読み込むときに呼ばれます */
function doGet(e) {
  const p = (e && e.parameter) || {};
  try {
    const action = p.action || 'sentences';
    if (action === 'sentences') {
      const lock = LockService.getScriptLock();
      try {
        lock.waitLock(15000);
        levelSheets_().forEach(function (x) { assignIds_(x.sh, x.n); });
        const q = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(IV_Q_SHEET);
        if (q) assignInterviewIds_(q);
        Object.keys(QZ_KINDS).forEach(function (k) {
          const qs = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(QZ_KINDS[k].sheet);
          if (qs) assignQuizIds_(qs, k);
        });
        const cws = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CW_SHEET);
        if (cws) prepareCw_(cws);
        prepareTasks_(SpreadsheetApp.getActiveSpreadsheet());
      } catch (lockErr) {
        // ロックが取れなくても、文の読み込みは続けます
      } finally {
        try { lock.releaseLock(); } catch (ignore) {}
      }
      return json_({
        ok: true, app: 'en-skill-enhancer', version: VERSION, revision: REVISION, quiz: true, wordbook: true, wordAdd: true, complete: true, tasks: true, stats: true, forms: true, cards: true, marks: true,
        levels: readSentences_(), interviews: readInterviews_(),
        quizzes: { announcement: readQuizzes_('announcement'), academic: readQuizzes_('academic'),
          conversation: readQuizzes_('conversation'), daily: readQuizzes_('daily') },
        completes: readCompletes_(),
        responses: readResponses_(), builds: readBuilds_(), emails: readEmails_(), discussions: readDiscussions_(),
        phrases: readPhrases_()
      });
    }
    if (action === 'words') {
      // v7.2: まず読むだけにします。ID や状態をそろえる行があるときだけロックを取って書きます
      //（ほかの読み込みや書き込みが終わるのを待たないので、単語帳が早く開きます）
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      let sh = ss.getSheetByName(WB_SHEET);
      let rows = [];
      if (sh && sh.getLastRow() >= 2) {
        sh = ensureWordSheet_(ss);
        rows = sh.getRange(2, 1, sh.getLastRow() - 1, WB_HEADERS.length).getValues();
        if (wordsNeedPrep_(rows)) {
          const lock = LockService.getScriptLock();
          try {
            lock.waitLock(15000);
            prepareWords_(sh);
          } catch (lockErr) {
            // ロックが取れなくても読み込みは続けます
          } finally {
            try { lock.releaseLock(); } catch (ignore) {}
          }
          rows = null;   // そろえたあとの行を読み直します
        }
      }
      return json_(Object.assign({ ok: true, version: VERSION, revision: REVISION, wordAdd: true, star: true, cards: true, marks: true }, readWords_(rows)));
    }
    if (action === 'interview') {
      return json_({ ok: true, version: VERSION, session: readInterviewSession_(String(p.id || '')) });
    }
    if (action === 'interviews') {
      return json_({ ok: true, version: VERSION, sessions: listInterviewSessions_(Number(p.limit) || 20) });
    }
    if (action === 'writing') {
      return json_({ ok: true, version: VERSION, session: readWritingSession_(String(p.id || '')) });
    }
    if (action === 'stats') {
      return json_(readStats_());
    }
    if (action === 'phrase') {
      return json_({ ok: true, version: VERSION, batch: readPhraseBatch_(String(p.id || '')) });
    }
    if (action === 'phrases') {
      return json_({ ok: true, version: VERSION, batches: listPhraseBatches_(Number(p.limit) || 20) });
    }
    if (action === 'writings') {
      return json_({ ok: true, version: VERSION, sessions: listWritings_(Number(p.limit) || 20, p.kind === 'email' || p.kind === 'discussion' ? p.kind : '') });
    }
    return json_({ ok: true, app: 'en-skill-enhancer', version: VERSION });
  } catch (err) {
    return json_({ ok: false, version: VERSION, error: String(err) });
  }
}

/** アプリが練習の記録を書き込むとき、採点プログラムが採点を書き込むときに呼ばれます */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (body && body.action) return json_(handleInterviewAction_(body));
    const records = Array.isArray(body.records) ? body.records.slice(0, 200) : [];
    const includePerfect = body.mistakesIncludePerfect === true;
    if (!records.length) return json_({ ok: true, version: VERSION, saved: 0, mistakes: 0, ids: [] });

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const log = ensureLogSheet_(ss);
    const mistakeSheet = ensureMistakeSheet_(ss);
    const hist = readHistory_(log);
    const ids = [];
    const logRows = [];
    const mistakeRows = [];

    records.forEach(function (r) {
      const recId = String(r.id || '');
      if (recId) ids.push(recId);
      if (recId && hist.recIds[recId]) return; // 送信済み（再送）なのでスキップ
      if (recId) hist.recIds[recId] = true;

      let t = new Date(r.time || Date.now());
      if (isNaN(t.getTime())) t = new Date();
      const sid = String(r.sentenceId || '').trim().toUpperCase();
      const target = String(r.target || '').trim();
      const accent = (r.accent === 'A' || r.accent === 'B') ? r.accent : (ID_RE.test(sid) ? sid.charAt(1) : '');
      const perfect = r.perfect === true;
      const prev = pastCounts_(hist, sid, target);

      logRows.push([
        t,
        Number(r.level) || '',
        safe_(target),
        safe_(r.heard),
        Number(r.correct) || 0,
        Number(r.total) || 0,
        perfect ? '◎' : '',
        safe_(Array.isArray(r.missed) ? r.missed.join(', ') : r.missed),
        safe_(r.mode),
        safe_(recId),
        safe_(sid),
        accent ? ACCENT_NAMES[accent] : ''
      ]);
      if (!perfect || includePerfect) {
        mistakeRows.push([
          t,
          Number(r.level) || '',
          safe_(target),
          safe_(r.heard),
          Number(r.correct) || 0,
          perfect ? '◎' : '×',
          prev.perfects,
          prev.attempts,
          safe_(sid)
        ]);
      }
      addHistory_(hist, sid, target, perfect);
    });

    appendRows_(log, logRows, LOG_HEADERS.length);
    appendRows_(mistakeSheet, mistakeRows, MISTAKE_HEADERS.length);
    return json_({ ok: true, version: VERSION, saved: logRows.length, mistakes: mistakeRows.length, ids: ids });
  } catch (err) {
    return json_({ ok: false, version: VERSION, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (ignore) {}
  }
}

// ───────────── ここから下は内部で使う関数です ─────────────

function levelSheets_() {
  return SpreadsheetApp.getActiveSpreadsheet().getSheets()
    .map(function (sh) { return { sh: sh, name: sh.getName().trim() }; })
    .filter(function (x) { return /^\d{1,2}$/.test(x.name); })
    .map(function (x) { return { sh: x.sh, n: Number(x.name) }; });
}

function levelLetter_(n) {
  const i = Number(n) - 5;
  return (i >= 0 && i < 26) ? String.fromCharCode(65 + i) : 'Z';
}

function makeId_(n, accent, seq, voice) {
  return levelLetter_(n) + idTail_(accent, voice, seq);
}
/** 発音 + 0 + 声の番号 + 12桁 */
function idTail_(accent, voice, seq) {
  return accent + '0' + (voice || '0') + ('000000000000' + seq).slice(-12);
}
function idSeq_(id) { return Number(String(id).slice(4)) || 0; }
/** 2文字目（発音）に合った声の番号か（イギリス英語は 0〜8） */
function voiceOk_(id) { return VOICE_CODES[id.charAt(1)].indexOf(id.charAt(3)) >= 0; }
function goodId_(re, id) { return re.test(id) && voiceOk_(id); }

function isV2Level_(sh) {
  return String(sh.getRange(1, 1).getDisplayValue()).trim().toUpperCase() === 'ID';
}

function writeLevelHeader_(sh, n) {
  sh.getRange(1, 1, 1, 3)
    .setValues([['ID', '英文（' + n + '語）', '日本語訳（なくてもOK）']])
    .setFontWeight('bold')
    .setBackground('#e3eef0');
  sh.setFrozenRows(1);
  sh.setColumnWidth(1, 170);
  sh.setColumnWidth(2, 560);
  sh.setColumnWidth(3, 420);
}

/** 前の形（A列＝英文）のシートに、ID列を差し込みます */
function migrateLevel_(sh, n) {
  sh.insertColumnBefore(1);
  writeLevelHeader_(sh, n);
  const last = sh.getLastRow();
  if (last < 2) return 0;
  const sampleIds = {};
  (SAMPLES[String(n)] || []).forEach(function (p) { sampleIds[String(p[1]).trim()] = p[0]; });
  Object.keys(OLD_SAMPLES).forEach(function (id) { if (id.charAt(0) === levelLetter_(n)) sampleIds[OLD_SAMPLES[id]] = id; });
  const used = {};
  const out = sh.getRange(2, 2, last - 1, 1).getDisplayValues().map(function (r) {
    const id = sampleIds[String(r[0]).trim()];
    if (id && !used[id]) { used[id] = true; return [id]; }
    return [''];
  });
  sh.getRange(2, 1, out.length, 1).setValues(out);
  return out.length;
}

/** 手を加えていない前の版のサンプル文（IDと英文が前のまま）を、新しいサンプル文に入れ替えます */
function refreshSamples_(sh, n) {
  const last = sh.getLastRow();
  if (last < 2 || !isV2Level_(sh)) return 0;
  const byId = {};
  (SAMPLES[String(n)] || []).forEach(function (p) { byId[p[0]] = p; });
  const range = sh.getRange(2, 1, last - 1, 3);
  const vals = range.getValues();
  let changed = 0;
  vals.forEach(function (r) {
    const id = String(r[0]).trim().toUpperCase();
    const old = OLD_SAMPLES[id];
    if (old && byId[id] && String(r[1]).trim() === old) {
      r[1] = byId[id][1];
      r[2] = byId[id][2];
      changed++;
    }
  });
  if (changed) range.setValues(vals);
  return changed;
}

/** 空欄・「A」「B」だけのID欄に、続きの番号でIDをつけます */
function assignIds_(sh, n) {
  const last = sh.getLastRow();
  if (last < 2 || !isV2Level_(sh)) return 0;
  const vals = sh.getRange(2, 1, last - 1, 2).getDisplayValues();
  const letter = levelLetter_(n);
  let maxSeq = 0;
  vals.forEach(function (r) {
    const id = String(r[0]).trim().toUpperCase();
    if (ID_RE.test(id) && id.charAt(0) === letter) maxSeq = Math.max(maxSeq, idSeq_(id));
  });
  let changed = 0;
  const out = vals.map(function (r) {
    const raw = String(r[0]).trim();
    const en = String(r[1]).trim();
    if (!en) return [raw];
    if (ID_RE.test(raw.toUpperCase())) {
      if (raw !== raw.toUpperCase()) changed++;
      return [raw.toUpperCase()];
    }
    const hint = idHint_(raw);
    if (!hint) return [raw]; // 何か別の文字が書いてあるときは、そのままにします
    maxSeq++;
    changed++;
    return [makeId_(n, hint.accent, maxSeq, hint.voice)];
  });
  if (changed) sh.getRange(2, 1, out.length, 1).setValues(out);
  return changed;
}

function accentFromHint_(raw) {
  const h = idHint_(raw);
  return h ? h.accent : '';
}
/** ID欄の書きかけ（空欄・A・B・AK・B3・A0K など）→ { accent, voice }。IDにできないときは null */
function idHint_(raw) {
  const s = String(raw).trim().toUpperCase();
  if (s === '' || s === 'A' || s === 'US' || s === 'アメリカ') return { accent: 'A', voice: '0' };
  if (s === 'B' || s === 'UK' || s === 'GB' || s === 'イギリス') return { accent: 'B', voice: '0' };
  const m = s.match(/^([AB])0?([0-9A-K])$/);
  if (m && VOICE_CODES[m[1]].indexOf(m[2]) >= 0) return { accent: m[1], voice: m[2] };
  return null;
}

function readSentences_() {
  const out = {};
  levelSheets_().forEach(function (x) {
    const sh = x.sh;
    const last = sh.getLastRow();
    const key = String(x.n);
    if (last < 2) { out[key] = []; return; }
    if (isV2Level_(sh)) {
      out[key] = sh.getRange(2, 1, last - 1, 3).getDisplayValues()
        .map(function (r) { return [String(r[0]).trim().toUpperCase(), String(r[1]).trim(), String(r[2]).trim()]; })
        .filter(function (r) { return r[1] !== ''; });
    } else {
      out[key] = sh.getRange(2, 1, last - 1, 2).getDisplayValues()
        .map(function (r) { return ['', String(r[0]).trim(), String(r[1]).trim()]; })
        .filter(function (r) { return r[1] !== ''; });
    }
  });
  return out;
}

function ensureMistakeSheet_(ss) {
  let sh = ss.getSheetByName(MISTAKE_SHEET_NAME);
  if (!sh) sh = ss.insertSheet(MISTAKE_SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, MISTAKE_HEADERS.length)
      .setValues([MISTAKE_HEADERS])
      .setFontWeight('bold')
      .setBackground('#f6dcd7');
    sh.setFrozenRows(1);
    [150, 50, 420, 420, 110, 80, 140, 120, 170].forEach(function (w, i) { sh.setColumnWidth(i + 1, w); });
    sh.getRange('A2:A').setNumberFormat('yyyy/mm/dd hh:mm:ss');
  }
  return sh;
}

function ensureLogSheet_(ss) {
  let sh = ss.getSheetByName(LOG_SHEET_NAME);
  if (!sh) sh = ss.insertSheet(LOG_SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, LOG_HEADERS.length)
      .setValues([LOG_HEADERS])
      .setFontWeight('bold')
      .setBackground('#f6ead5');
    sh.setFrozenRows(1);
    [150, 50, 420, 420, 80, 80, 80, 200, 70, 120, 170, 100].forEach(function (w, i) { sh.setColumnWidth(i + 1, w); });
    sh.getRange('A2:A').setNumberFormat('yyyy/mm/dd hh:mm:ss');
    return sh;
  }
  // 前の版の見出し（10列）に「文ID」「発音」を足します
  const head = sh.getRange(1, 1, 1, LOG_HEADERS.length).getDisplayValues()[0];
  let fixed = false;
  const newHead = head.map(function (h, i) {
    if (i === 9 && String(h).trim() === 'ID（自動）') { fixed = true; return LOG_HEADERS[i]; }
    if (!String(h).trim()) { fixed = true; return LOG_HEADERS[i]; }
    return h;
  });
  if (fixed) sh.getRange(1, 1, 1, LOG_HEADERS.length).setValues([newHead]).setFontWeight('bold');
  return sh;
}

/** 「記録」シートから、文ごとの過去の回数を数えます */
function readHistory_(log) {
  const h = { recIds: {}, byId: {}, byText: {} };
  const last = log.getLastRow();
  if (last < 2) return h;
  log.getRange(2, 1, last - 1, LOG_HEADERS.length).getValues().forEach(function (r) {
    const target = String(r[2] || '').trim();
    const perfect = String(r[6] || '').trim() === '◎';
    const recId = String(r[9] || '').trim();
    const sid = String(r[10] || '').trim().toUpperCase();
    if (recId) h.recIds[recId] = true;
    if (sid) bump_(h.byId, sid, perfect);
    else if (target) bump_(h.byText, target, perfect);
  });
  return h;
}

function bump_(map, key, perfect) {
  const c = map[key] || (map[key] = { attempts: 0, perfects: 0 });
  c.attempts++;
  if (perfect) c.perfects++;
}

/** IDで数え、IDがなかった頃（v1）の記録は同じ英文で数えます */
function pastCounts_(h, sid, target) {
  const a = (sid && h.byId[sid]) || { attempts: 0, perfects: 0 };
  const b = (target && h.byText[target]) || { attempts: 0, perfects: 0 };
  return { attempts: a.attempts + b.attempts, perfects: a.perfects + b.perfects };
}

function addHistory_(h, sid, target, perfect) {
  if (sid) bump_(h.byId, sid, perfect);
  else if (target) bump_(h.byText, target, perfect);
}

/** シートの下に行を足して書きます（シートの行が足りなければ、先に行を増やします。新しいシートは1000行です） */
function appendRows_(sh, rows, width) {
  if (!rows.length) return;
  const start = sh.getLastRow() + 1;
  const need = start + rows.length - 1;
  const max = sh.getMaxRows();
  if (need > max) sh.insertRowsAfter(max, Math.max(need - max, 200));
  sh.getRange(start, 1, rows.length, width).setValues(rows);
}

function safe_(v) {
  let s = (v === undefined || v === null) ? '' : String(v);
  s = s.slice(0, 1000);
  if (/^[=+\-@]/.test(s)) s = "'" + s; // 数式として解釈されないように
  return s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// ───────────── インタビュー ─────────────

function scorerToken_(create) {
  const props = PropertiesService.getScriptProperties();
  let t = props.getProperty('SCORER_TOKEN');
  if (!t && create) {
    t = Utilities.getUuid().replace(/-/g, '');
    props.setProperty('SCORER_TOKEN', t);
  }
  return t || '';
}

function ensureInterviewQuestionSheet_(ss) {
  let sh = ss.getSheetByName(IV_Q_SHEET);
  if (!sh) sh = ss.insertSheet(IV_Q_SHEET);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, IV_Q_HEADERS.length)
      .setValues([IV_Q_HEADERS])
      .setFontWeight('bold')
      .setBackground('#dfe7f6');
    sh.setFrozenRows(1);
    [170, 220, 380, 380, 380, 380, 380, 260].forEach(function (w, i) { sh.setColumnWidth(i + 1, w); });
  }
  return sh;
}

function ensureInterviewAnswerSheet_(ss) {
  let sh = ss.getSheetByName(IV_A_SHEET);
  if (!sh) sh = ss.insertSheet(IV_A_SHEET);
  if (sh.getMaxColumns() < IV_A_HEADERS.length) sh.insertColumnsAfter(sh.getMaxColumns(), IV_A_HEADERS.length - sh.getMaxColumns());
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, IV_A_HEADERS.length)
      .setValues([IV_A_HEADERS])
      .setFontWeight('bold')
      .setBackground('#e6dff6');
    sh.setFrozenRows(1);
    IV_A_WIDTHS.forEach(function (w, i) { sh.setColumnWidth(i + 1, w); });
    sh.getRange('B2:B').setNumberFormat('yyyy/mm/dd hh:mm:ss');
    sh.getRange('Y2:Y').setNumberFormat('yyyy/mm/dd hh:mm:ss');
    return sh;
  }
  // v3.0 のシート：右に足りない見出しを足します
  const head = sh.getRange(1, 1, 1, IV_A_HEADERS.length).getDisplayValues()[0];
  for (let c = 0; c < IV_A_HEADERS.length; c++) {
    if (String(head[c]).trim()) continue;
    sh.getRange(1, c + 1).setValue(IV_A_HEADERS[c]).setFontWeight('bold').setBackground('#e6dff6');
    sh.setColumnWidth(c + 1, IV_A_WIDTHS[c]);
  }
  return sh;
}

/** インタビュー問題の空欄・「A」「B」だけのID欄にIDをつけます（V＋発音＋14桁） */
function assignInterviewIds_(sh) {
  const last = sh.getLastRow();
  if (last < 2) return 0;
  const vals = sh.getRange(2, 1, last - 1, 4).getDisplayValues();
  let maxSeq = 0;
  vals.forEach(function (r) {
    const id = String(r[0]).trim().toUpperCase();
    if (IV_ID_RE.test(id)) maxSeq = Math.max(maxSeq, idSeq_(id));
  });
  let changed = 0;
  const out = vals.map(function (r) {
    const raw = String(r[0]).trim();
    const q1 = String(r[3]).trim();
    if (!q1) return [raw];
    if (IV_ID_RE.test(raw.toUpperCase())) {
      if (raw !== raw.toUpperCase()) changed++;
      return [raw.toUpperCase()];
    }
    const hint = idHint_(raw);
    if (!hint) return [raw];
    maxSeq++;
    changed++;
    return ['V' + idTail_(hint.accent, hint.voice, maxSeq)];
  });
  if (changed) sh.getRange(2, 1, out.length, 1).setValues(out);
  return changed;
}

function readInterviews_() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(IV_Q_SHEET);
  if (!sh || sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, IV_Q_HEADERS.length).getDisplayValues()
    .map(function (r) {
      const id = String(r[0]).trim().toUpperCase();
      const questions = [r[3], r[4], r[5], r[6]].map(function (q) { return String(q).trim(); }).filter(Boolean);
      return {
        id: id, accent: IV_ID_RE.test(id) ? id.charAt(1) : 'A', topic: String(r[1]).trim(),
        intro: String(r[2]).trim(), questions: questions, note: String(r[7]).trim()
      };
    })
    .filter(function (x) { return IV_ID_RE.test(x.id) && x.questions.length; });
}

function readAnswerRows_() {
  const sh = ensureInterviewAnswerSheet_(SpreadsheetApp.getActiveSpreadsheet());
  const last = sh.getLastRow();
  return { sh: sh, rows: last < 2 ? [] : sh.getRange(2, 1, last - 1, IV_A_HEADERS.length).getValues() };
}

function col_(row, name) { return row[IV[name] - 1]; }
function numOrNull_(v) { return (v === '' || v === null || v === undefined || isNaN(Number(v))) ? null : Number(v); }

/** 受付IDごとに行をまとめます（シートの並び順のまま） */
function groupSessions_(rows) {
  const order = [];
  const map = {};
  rows.forEach(function (row, i) {
    const id = String(col_(row, '受付ID') || '').trim();
    if (!id) return;
    if (!map[id]) { map[id] = []; order.push(id); }
    map[id].push({ row: row, index: i });
  });
  return { order: order, map: map };
}

function sessionStatus_(items) {
  const st = items.map(function (x) { return String(col_(x.row, '状態')); });
  if (st.indexOf(IV_STATUS.ERR) >= 0) return IV_STATUS.ERR;
  if (st.every(function (s) { return s === IV_STATUS.DONE; })) return IV_STATUS.DONE;
  if (st.indexOf(IV_STATUS.WORK) >= 0) return IV_STATUS.WORK;
  return IV_STATUS.WAIT;
}

function sessionObject_(id, items, withIntro) {
  const first = items[0].row;
  const obj = {
    id: id, time: col_(first, '日時'), setId: String(col_(first, '問題ID') || ''),
    accent: String(col_(first, '発音') || '') === ACCENT_NAMES.B ? 'B' : 'A',
    topic: String(col_(first, 'テーマ') || ''), status: sessionStatus_(items),
    overall: numOrNull_(col_(first, '総合（0〜5）')), band: numOrNull_(col_(first, 'バンド目安（1〜6）')),
    overallComment: String(col_(first, '総合コメント') || ''), nextFocus: String(col_(first, '次に意識すること') || ''),
    scoredAt: col_(first, '採点日時') || '', threadId: String(col_(first, 'スレッドID') || ''),
    answers: items.map(function (x) {
      const r = x.row;
      return {
        n: Number(col_(r, '質問番号')) || 0, question: String(col_(r, '質問') || ''), answer: String(col_(r, 'あなたの答え（音声認識）') || ''),
        seconds: numOrNull_(col_(r, '回答時間（秒）')), startDelay: numOrNull_(col_(r, '話し始め（秒）')),
        words: numOrNull_(col_(r, '語数')), wpm: numOrNull_(col_(r, '1分あたりの語数')),
        score: numOrNull_(col_(r, '点数（0〜5）')), content: numOrNull_(col_(r, '内容')),
        language: numOrNull_(col_(r, '言葉づかい')), fluency: numOrNull_(col_(r, '流暢さ')),
        comment: String(col_(r, 'コメント') || ''), corrections: String(col_(r, '直したい表現') || ''),
        improved: String(col_(r, '改善例') || ''),
        transcript: String(col_(r, '文字起こし（録音から）') || ''),   // v9.1 までの答え（録音を文字起こししたもの）
        unclear: String(col_(r, '聞き取りにくかった語') || ''), pauses: numOrNull_(col_(r, '間の回数（1秒以上）')),
        longestPause: numOrNull_(col_(r, '最長の間（秒）')), fillers: numOrNull_(col_(r, 'つなぎ言葉（um・uhなど）'))
      };
    })
  };
  if (withIntro) {
    const set = readInterviews_().filter(function (s) { return s.id === obj.setId; })[0];
    obj.intro = set ? set.intro : '';
  }
  return obj;
}

function readInterviewSession_(id) {
  if (!id) return null;
  const g = groupSessions_(readAnswerRows_().rows);
  return g.map[id] ? sessionObject_(id, g.map[id], false) : null;
}

function listInterviewSessions_(limit) {
  const g = groupSessions_(readAnswerRows_().rows);
  return g.order.slice(-Math.max(1, Math.min(limit, 100))).reverse().map(function (id) {
    const s = sessionObject_(id, g.map[id], false);
    return { id: s.id, time: s.time, topic: s.topic, setId: s.setId, status: s.status, overall: s.overall, band: s.band, count: s.answers.length };
  });
}

function longText_(v) {
  let s = (v === undefined || v === null) ? '' : String(v);
  s = s.slice(0, 5000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}
function clampScore_(v, lo, hi) {
  const n = Number(v);
  if (isNaN(n)) return '';
  return Math.round(Math.min(hi, Math.max(lo, n)) * 2) / 2;
}

function handleInterviewAction_(body) {
  const action = String(body.action);
  if (action === 'interview') return saveInterview_(body.session || {});
  if (action === 'retry') return retrySession_(String(body.id || ''));
  if (action === 'quiz') return saveQuizRecords_(body.records);
  if (action === 'wordTap') return wordTaps_(body.taps);
  if (action === 'wordProgress') return wordProgress_(body.session || {});
  if (action === 'wordSeed') return { ok: true, version: VERSION, added: addCampusWords_() };
  if (action === 'complete') return saveCompleteRecords_(body.records);
  if (action === 'cwSeed') return { ok: true, version: VERSION, added: addCwSamples_() };
  if (action === 'build') return saveBuildRecords_(body.records);
  if (action === 'writing') return saveWriting_(body.session);
  if (action === 'writingRetry') return retryWriting_(String(body.id || ''));
  if (action === 'phrase') return savePhraseBatch_(body.batch);
  if (action === 'phraseRetry') return retryPhrase_(String(body.id || ''));
  if (action === 'taskSeed') return { ok: true, version: VERSION, kind: String(body.kind || ''), added: addTaskSamples_(String(body.kind || '')) };
  if (action === 'wordStar') return wordStars_(body.items);
  if (action === 'cardProgress') return cardProgress_(body.items);   // v8.1 フラッシュカード
  if (action === 'wordMark') return wordMarks_(body.items);           // v8.3 隠す意味・単語帳から消す
  // ここから下は採点プログラム専用（合言葉が必要）
  const token = scorerToken_(false);
  if (!token || String(body.token || '') !== token) {
    return { ok: false, version: VERSION, error: token ? 'TOKEN' : 'NO_TOKEN' };
  }
  if (action === 'ping') return { ok: true, version: VERSION, revision: REVISION, pending: countWaiting_(), wordsPending: countWordsWaiting_(), writingPending: countWritingWaiting_(), phrasePending: countPhraseWaiting_(), formsPending: countFormsWaiting_() };
  if (action === 'claim') return claimSession_();
  if (action === 'result') return saveResult_(String(body.sessionId || ''), body.result || {}, String(body.threadId || ''));
  if (action === 'fail') return failSession_(String(body.sessionId || ''), String(body.error || ''));
  if (action === 'wordClaim') return wordClaim_(Number(body.limit) || 20);
  if (action === 'wordMeaning') return wordMeaning_(body.items);
  if (action === 'wordFail') return wordFail_(body.ids, String(body.error || ''));
  if (action === 'formClaim') return formClaim_(Number(body.limit) || 40);
  if (action === 'formResult') return formResult_(body.items);
  if (action === 'writingClaim') return claimWriting_();
  if (action === 'writingResult') return saveWritingResult_(String(body.sessionId || '').trim().toUpperCase(), body.result || {}, String(body.threadId || ''));
  if (action === 'writingFail') return failWriting_(String(body.sessionId || '').trim().toUpperCase(), String(body.error || ''));
  if (action === 'phraseClaim') return claimPhrase_();
  if (action === 'phraseResult') return savePhraseResult_(String(body.batchId || '').trim().toUpperCase(), body.items);
  if (action === 'phraseFail') return failPhrase_(String(body.batchId || '').trim().toUpperCase(), String(body.error || ''));
  return { ok: false, version: VERSION, error: 'UNKNOWN_ACTION' };
}

function saveInterview_(s) {
  const id = String(s.id || '').trim();
  const answers = Array.isArray(s.answers) ? s.answers.slice(0, 6) : [];
  if (!id || !answers.length) return { ok: false, version: VERSION, error: 'EMPTY' };
  const data = readAnswerRows_();
  const exists = data.rows.some(function (r) { return String(col_(r, '受付ID')) === id; });
  if (exists) return { ok: true, version: VERSION, id: id, saved: 0 };
  let t = new Date(s.time || Date.now());
  if (isNaN(t.getTime())) t = new Date();
  const setId = String(s.setId || '').trim().toUpperCase();
  const accent = s.accent === 'B' ? 'B' : 'A';
  const rows = answers.map(function (a, i) {
    const row = IV_A_HEADERS.map(function () { return ''; });
    const put = function (name, v) { row[IV[name] - 1] = v; };
    put('受付ID', id);
    put('日時', t);
    put('問題ID', setId);
    put('発音', ACCENT_NAMES[accent]);
    put('テーマ', longText_(s.topic));
    put('質問番号', Number(a.n) || i + 1);
    put('質問', longText_(a.question));
    put('あなたの答え（音声認識）', longText_(a.answer));
    put('回答時間（秒）', numOrNull_(a.seconds) === null ? '' : Number(a.seconds));
    put('話し始め（秒）', numOrNull_(a.startDelay) === null ? '' : Number(a.startDelay));
    put('語数', numOrNull_(a.words) === null ? '' : Number(a.words));
    put('1分あたりの語数', numOrNull_(a.wpm) === null ? '' : Number(a.wpm));
    put('状態', IV_STATUS.WAIT);
    return row;
  });
  appendRows_(data.sh, rows, IV_A_HEADERS.length);
  return { ok: true, version: VERSION, id: id, saved: rows.length };
}

function setStatus_(sh, index, status, extra) {
  const r = index + 2;
  sh.getRange(r, IV['状態']).setValue(status);
  Object.keys(extra || {}).forEach(function (name) { sh.getRange(r, IV[name]).setValue(extra[name]); });
}

function countWaiting_() {
  const g = groupSessions_(readAnswerRows_().rows);
  return g.order.filter(function (id) { return sessionStatus_(g.map[id]) === IV_STATUS.WAIT; }).length;
}

/** いちばん古い「採点待ち」（または止まったままの「採点中」）を1件わたし、「採点中」にします */
function claimSession_() {
  const data = readAnswerRows_();
  const g = groupSessions_(data.rows);
  const now = new Date();
  let pick = null;
  let waiting = 0;
  g.order.forEach(function (id) {
    const items = g.map[id];
    const st = sessionStatus_(items);
    let ready = st === IV_STATUS.WAIT;
    if (st === IV_STATUS.WORK) {
      const since = col_(items[0].row, '採点日時');
      const t = since instanceof Date ? since : new Date(since);
      ready = isNaN(t.getTime()) || (now - t) > IV_STALE_MINUTES * 60000;
    }
    if (!ready) return;
    if (!pick) pick = id; else waiting++;
  });
  if (!pick) return { ok: true, version: VERSION, session: null, pending: 0 };
  g.map[pick].forEach(function (x) { setStatus_(data.sh, x.index, IV_STATUS.WORK, { '採点日時': now }); });
  return { ok: true, version: VERSION, session: sessionObject_(pick, g.map[pick], true), pending: waiting };
}

function saveResult_(id, result, threadId) {
  const data = readAnswerRows_();
  const g = groupSessions_(data.rows);
  const items = g.map[id];
  if (!items) return { ok: false, version: VERSION, error: 'NOT_FOUND' };
  const answers = Array.isArray(result.answers) ? result.answers : [];
  const now = new Date();
  items.forEach(function (x, i) {
    const n = Number(col_(x.row, '質問番号')) || i + 1;
    const a = answers.filter(function (y) { return Number(y.n) === n; })[0] || answers[i] || {};
    const fixes = Array.isArray(a.corrections) ? a.corrections.map(function (c) {
      return String(c.from || '').trim() + ' → ' + String(c.to || '').trim() + (c.why ? '（' + String(c.why).trim() + '）' : '');
    }).join('\n') : String(a.corrections || '');
    const row = x.row.slice();
    const put = function (name, v) { row[IV[name] - 1] = v; };
    put('状態', IV_STATUS.DONE);
    put('点数（0〜5）', clampScore_(a.score, 0, 5));
    put('内容', clampScore_(a.content, 0, 5));
    put('言葉づかい', clampScore_(a.language, 0, 5));
    put('流暢さ', clampScore_(a.fluency, 0, 5));
    put('コメント', longText_(a.comment));
    put('直したい表現', longText_(fixes));
    put('改善例', longText_(a.improved));
    put('総合（0〜5）', clampScore_(result.overall, 0, 5));
    put('バンド目安（1〜6）', clampScore_(result.band, 1, 6));
    put('総合コメント', longText_(result.overallComment));
    put('次に意識すること', longText_(result.nextFocus));
    put('採点日時', now);
    put('スレッドID', longText_(threadId));
    // 採点プログラムが録音を文字起こししたときの値（なければ前の値のまま）
    if (a.transcript !== undefined && a.transcript !== null) put('文字起こし（録音から）', longText_(a.transcript));
    if (a.unclear !== undefined && a.unclear !== null) put('聞き取りにくかった語', longText_(Array.isArray(a.unclear) ? a.unclear.join(', ') : a.unclear));
    [['pauses', '間の回数（1秒以上）'], ['longestPause', '最長の間（秒）'], ['fillers', 'つなぎ言葉（um・uhなど）'],
      ['words', '語数'], ['wpm', '1分あたりの語数'], ['startDelay', '話し始め（秒）']].forEach(function (k) {
      if (numOrNull_(a[k[0]]) !== null) put(k[1], Math.round(Number(a[k[0]]) * 10) / 10);
    });
    data.sh.getRange(x.index + 2, 1, 1, IV_A_HEADERS.length).setValues([row]);
  });
  return { ok: true, version: VERSION, id: id, saved: items.length };
}

function failSession_(id, message) {
  const data = readAnswerRows_();
  const g = groupSessions_(data.rows);
  const items = g.map[id];
  if (!items) return { ok: false, version: VERSION, error: 'NOT_FOUND' };
  items.forEach(function (x) {
    setStatus_(data.sh, x.index, IV_STATUS.ERR, { 'コメント': longText_('採点できませんでした：' + message), '採点日時': new Date() });
  });
  return { ok: true, version: VERSION, id: id };
}

function retrySession_(id) {
  const data = readAnswerRows_();
  const g = groupSessions_(data.rows);
  const items = g.map[id];
  if (!items) return { ok: false, version: VERSION, error: 'NOT_FOUND' };
  if (sessionStatus_(items) === IV_STATUS.DONE) return { ok: true, version: VERSION, id: id, status: IV_STATUS.DONE };
  items.forEach(function (x) { setStatus_(data.sh, x.index, IV_STATUS.WAIT, { 'コメント': '' }); });
  return { ok: true, version: VERSION, id: id, status: IV_STATUS.WAIT };
}

// ───────────── アナウンス・アカデミック ─────────────

function ensureQuizSheet_(ss, kind) {
  const k = QZ_KINDS[kind];
  let sh = ss.getSheetByName(k.sheet);
  if (!sh) sh = ss.insertSheet(k.sheet);
  if (sh.getMaxColumns() < QZ_HEADERS.length) sh.insertColumnsAfter(sh.getMaxColumns(), QZ_HEADERS.length - sh.getMaxColumns());
  if (sh.getLastRow() === 0) {
    const head = QZ_HEADERS.slice();
    if (k.colB) head[1] = k.colB;
    if (k.convo) head[3] = '本文（会話。1行に1人の発言：Woman: … / Man: …）';
    sh.getRange(1, 1, 1, QZ_HEADERS.length).setValues([head]).setFontWeight('bold').setBackground(k.color);
    sh.setFrozenRows(1);
    sh.setFrozenColumns(3);
    [170, 90, 220, 520, 380].forEach(function (w, i) { sh.setColumnWidth(i + 1, w); });
    for (let q = 0; q < QZ_MAX_Q; q++) {
      [300, 200, 200, 200, 200, 80, 320].forEach(function (w, i) { sh.setColumnWidth(6 + q * 7 + i, w); });
    }
  }
  return sh;
}

function ensureQuizLogSheet_(ss) {
  let sh = ss.getSheetByName(QZ_LOG_SHEET);
  if (!sh) sh = ss.insertSheet(QZ_LOG_SHEET);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, QZ_LOG_HEADERS.length).setValues([QZ_LOG_HEADERS]).setFontWeight('bold').setBackground('#e3ecf7');
    sh.setFrozenRows(1);
    [150, 100, 170, 220, 60, 360, 220, 220, 50, 80, 150].forEach(function (w, i) { sh.setColumnWidth(i + 1, w); });
    sh.getRange('A2:A').setNumberFormat('yyyy/mm/dd hh:mm:ss');
  }
  return sh;
}

function quizIdRe_(kind) { return QZ_KINDS[kind].convo ? CONVO_ID_RE : new RegExp('^' + QZ_KINDS[kind].prefix + '[AB]0[0-9A-K]\\d{12}$'); }
function quizSeq_(kind, id) { return QZ_KINDS[kind].convo ? (Number(String(id).slice(5)) || 0) : idSeq_(id); }

/** 本文と設問1がある行の、空欄・「A」「B」だけのID欄にIDをつけます */
function assignQuizIds_(sh, kind) {
  const last = sh.getLastRow();
  if (last < 2) return 0;
  const re = quizIdRe_(kind);
  const vals = sh.getRange(2, 1, last - 1, 6).getDisplayValues();
  let maxSeq = 0;
  const convo = !!QZ_KINDS[kind].convo;
  vals.forEach(function (r) {
    const id = String(r[0]).trim().toUpperCase();
    if (re.test(id)) maxSeq = Math.max(maxSeq, quizSeq_(kind, id));
  });
  let changed = 0;
  const out = vals.map(function (r) {
    const raw = String(r[0]).trim();
    if (!String(r[3]).trim() || !String(r[5]).trim()) return [raw];
    if (re.test(raw.toUpperCase()) && (!convo || convoIdOk_(raw.toUpperCase()))) {
      if (raw !== raw.toUpperCase()) changed++;
      return [raw.toUpperCase()];
    }
    if (convo) {
      const four = convoHint_(raw);
      if (!four) return [raw];
      maxSeq++;
      changed++;
      return ['T' + four + ('00000000000' + maxSeq).slice(-11)];
    }
    const hint = idHint_(raw);
    if (!hint) return [raw];
    maxSeq++;
    changed++;
    return [QZ_KINDS[kind].prefix + idTail_(hint.accent, hint.voice, maxSeq)];
  });
  if (changed) sh.getRange(2, 1, out.length, 1).setValues(out);
  return changed;
}

/** 正解の書き方（A／ａ／Ａ／1 など）を A〜D にそろえます */
function quizLetter_(v) {
  let s = String(v || '').trim().toUpperCase();
  s = s.replace(/[Ａ-Ｄ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); });
  if (/^[1-4]$/.test(s)) s = QZ_LETTERS[Number(s) - 1];
  s = s.replace(/^[（(]?([A-D])[)）.．]?$/, '$1');
  return QZ_LETTERS.indexOf(s) >= 0 ? s : '';
}

function readQuizzes_(kind) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(QZ_KINDS[kind].sheet);
  if (!sh || sh.getLastRow() < 2) return [];
  const re = quizIdRe_(kind);
  return sh.getRange(2, 1, sh.getLastRow() - 1, QZ_HEADERS.length).getDisplayValues()
    .map(function (r) {
      const id = String(r[0]).trim().toUpperCase();
      const k = QZ_KINDS[kind];
      const mode = k.read ? 'read' : k.convo ? 'listen' : (/^(読|read)/i.test(String(r[1]).trim()) ? 'read' : 'listen');
      const questions = [];
      for (let q = 0; q < QZ_MAX_Q; q++) {
        const c = 5 + q * 7;
        const stem = String(r[c]).trim();
        if (!stem) continue;
        const options = [r[c + 1], r[c + 2], r[c + 3], r[c + 4]].map(function (o) { return String(o).trim(); });
        const answer = quizLetter_(r[c + 5]);
        const filled = options.filter(Boolean).length;
        if (!answer || !options[QZ_LETTERS.indexOf(answer)] || filled < 2) continue;
        questions.push({ n: q + 1, q: stem, options: options, answer: answer, explanation: String(r[c + 6]).trim() });
      }
      const set = {
        id: id, accent: re.test(id) ? id.charAt(1) : 'A', mode: mode, title: String(r[2]).trim(),
        text: String(r[3]).replace(/\r\n?/g, '\n').trim(), translation: String(r[4]).replace(/\r\n?/g, '\n').trim(), questions: questions
      };
      if (k.colB) set.note = String(r[1]).trim();
      if (k.convo) {
        set.turns = parseTurns_(set.text);
        if (convoIdOk_(id)) set.voices = [{ accent: id.charAt(1), voice: id.charAt(2) }, { accent: id.charAt(4), voice: id.charAt(3) }];
      }
      return set;
    })
    .filter(function (x) {
      if (QZ_KINDS[kind].convo) return convoIdOk_(x.id) && x.turns.length >= 2 && x.questions.length;
      return re.test(x.id) && x.text && x.questions.length;
    });
}

/** アプリの答えを「聞き取り・読解の記録」に1問1行で書きます（同じ記録IDは1回だけ） */
function saveQuizRecords_(records) {
  const list = Array.isArray(records) ? records.slice(0, 50) : [];
  const sh = ensureQuizLogSheet_(SpreadsheetApp.getActiveSpreadsheet());
  const last = sh.getLastRow();
  const seen = {};
  if (last >= 2) sh.getRange(2, QZ_LOG_HEADERS.length, last - 1, 1).getValues().forEach(function (r) { seen[String(r[0])] = true; });
  const ids = [];
  const rows = [];
  list.forEach(function (r) {
    const rid = String(r.id || '').slice(0, 60);
    if (!rid) return;
    ids.push(rid);
    if (seen[rid]) return;
    seen[rid] = true;
    let t = new Date(r.time || Date.now());
    if (isNaN(t.getTime())) t = new Date();
    const kind = QZ_KINDS[r.kind] ? QZ_KINDS[r.kind].label : (QZ_LOG_LABELS[r.kind] || '');
    const label = kind + (r.mode === 'read' ? '（読む）' : '（聞く）');
    rows.push([
      t, label, safe_(r.setId), safe_(r.title), Number(r.n) || '', safe_(r.question),
      safe_((r.chosen || '') + (r.chosenText ? '. ' + r.chosenText : '')), safe_((r.answer || '') + (r.answerText ? '. ' + r.answerText : '')),
      r.correct === true ? '○' : '×', numOrNull_(r.seconds) === null ? '' : Math.round(Number(r.seconds)), safe_(rid)
    ]);
  });
  appendRows_(sh, rows, QZ_LOG_HEADERS.length);
  return { ok: true, version: VERSION, saved: rows.length, ids: ids };
}

// ───────────── 単語帳（Wordbook） ─────────────

/** メニュー：キャンパス頻出100語を「新単語」として入れます（もう入っている語は入れません） */
function addCampusWords() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const lock = LockService.getScriptLock();
  let n = 0;
  try {
    lock.waitLock(20000);
    n = addCampusWords_();
  } finally {
    try { lock.releaseLock(); } catch (ignore) {}
  }
  const msg = n ? 'シート「' + WB_SHEET + '」に ' + n + ' 語を「新単語」として入れました。' : 'キャンパス頻出100語は、もう全部入っています。';
  ss.toast(msg, 'En Skill Enhancer', 8);
  Logger.log(msg);
}

/** メニュー：意味を作れなかった語（意味の状態が「エラー」）を「意味待ち」に戻します */
function retryWordErrors() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const data = readWordRows_();
  let n = 0;
  data.rows.forEach(function (row, i) {
    if (String(wcol_(row, '意味の状態')).trim() !== WB_MEAN.err) return;
    data.sh.getRange(i + 2, WB['意味の状態']).setValue(WB_MEAN.wait);
    n++;
  });
  const msg = n + ' 語を「意味待ち」に戻しました。採点プログラムが次に単語を確認したとき（ふつうは1時間以内）に意味がつきます。';
  ss.toast(msg, 'En Skill Enhancer', 10);
  Logger.log(msg);
}

/** 意味の中に、見出し語（とその形）の英語が入っているか（3文字以上の英語で、頭の4文字が見出し語と同じもの）。
 *  「10億；（billionsで）膨大な数」のような意味は、タイピングの答えが分かってしまいます（v6.0） */
function giveaway_(en, ja) {
  const m = String(en || '').trim().match(/^[A-Za-z]+/);
  const stem = m ? m[0].toLowerCase().slice(0, 4) : '';
  if (stem.length < 3) return false;
  return (String(ja || '').match(/[A-Za-z]{3,}/g) || []).some(function (w) { return w.toLowerCase().indexOf(stem) === 0; });
}

/** メニュー：AIが作った意味のうち、答えの英語が入っているものを「意味待ち」に戻します。
 *  採点プログラム v1.6 が作り直し、「（billionsで）膨大な数」のような形は billions という別の新単語にします。
 *  学習の進み具合（状態・再復習の予定など）とフレーズ例はそのままです（v6.0） */
function remakeGiveawayMeanings() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const data = readWordRows_();
  let n = 0;
  const names = [];
  data.rows.forEach(function (row) {
    if (!wordIdOf_(row) || String(wcol_(row, '意味の状態')).trim() !== WB_MEAN.ai) return;
    if (!giveaway_(wcol_(row, '英語'), wcol_(row, '意味（日本語）'))) return;
    wput_(row, '意味（日本語）', '');
    wput_(row, '意味の状態', WB_MEAN.wait);
    n++;
    if (names.length < 8) names.push(String(wcol_(row, '英語')));
  });
  if (n) data.sh.getRange(2, 1, data.rows.length, WB_HEADERS.length).setValues(data.rows);
  const msg = n ? n + ' 語（' + names.join(', ') + (n > names.length ? ' …' : '') + '）の意味を「意味待ち」に戻しました。採点プログラム（v1.6）が作り直します。'
    : '答えの英語が入った意味は、ありませんでした。';
  ss.toast(msg, 'En Skill Enhancer', 10);
  Logger.log(msg);
}

function ensureWordSheet_(ss) {
  let sh = ss.getSheetByName(WB_SHEET);
  if (!sh) sh = ss.insertSheet(WB_SHEET);
  if (sh.getMaxColumns() < WB_HEADERS.length) sh.insertColumnsAfter(sh.getMaxColumns(), WB_HEADERS.length - sh.getMaxColumns());
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, WB_HEADERS.length).setValues([WB_HEADERS]).setFontWeight('bold').setBackground('#e5efd8');
    sh.setFrozenRows(1);
    sh.setFrozenColumns(2);
    WB_WIDTHS.forEach(function (w, i) { sh.setColumnWidth(i + 1, w); });
    // 種類と状態は、セルの▼から選べるようにします（ほかの値も書けます）
    try {
      const n = Math.max(1, sh.getMaxRows() - 1);
      const kinds = SpreadsheetApp.newDataValidation().requireValueInList([WB_KIND.unknown, WB_KIND.new], true).setAllowInvalid(true).build();
      sh.getRange(2, WB['種類（わからなかった単語／新単語）'], n, 1).setDataValidation(kinds);
      const states = SpreadsheetApp.newDataValidation()
        .requireValueInList([WB_STATE.new, WB_STATE.review, WB_STATE.srs, WB_STATE.done], true).setAllowInvalid(true).build();
      sh.getRange(2, WB['状態'], n, 1).setDataValidation(states);
      const forms = SpreadsheetApp.newDataValidation().requireValueInList([WB_FORM.word, WB_FORM.phrase], true).setAllowInvalid(true).build();
      sh.getRange(2, WB[WB_FORM_COL], n, 1).setDataValidation(forms);
    } catch (ignore) {}
    WB_HEADERS.forEach(function (h, i) { fcColFormat_(sh, h, i + 1); });
    return sh;
  }
  // あとの版で列が増えたときは、右に見出しを足します
  const head = sh.getRange(1, 1, 1, WB_HEADERS.length).getDisplayValues()[0];
  for (let c = 0; c < WB_HEADERS.length; c++) {
    if (String(head[c]).trim()) continue;
    sh.getRange(1, c + 1).setValue(WB_HEADERS[c]).setFontWeight('bold').setBackground('#e5efd8');
    sh.setColumnWidth(c + 1, WB_WIDTHS[c]);
    if (WB_HEADERS[c] === WB_FORM_COL) {   // v8.0：前の版のシートにも、▼から「単語／フレーズ」を選べるようにします
      try {
        const forms = SpreadsheetApp.newDataValidation().requireValueInList([WB_FORM.word, WB_FORM.phrase], true).setAllowInvalid(true).build();
        sh.getRange(2, c + 1, Math.max(1, sh.getMaxRows() - 1), 1).setDataValidation(forms);
      } catch (ignore) {}
    }
    fcColFormat_(sh, WB_HEADERS[c], c + 1);   // v8.1：カードの日付の列
  }
  return sh;
}
/** v8.1：カードの日付の列の表示（次の日・はじめた日は日付だけ、最後に見た日時は時刻まで） */
function fcColFormat_(sh, header, c) {
  const f = header === FC_COLS.next || header === FC_COLS.first ? 'yyyy/mm/dd' : header === FC_COLS.last || header === WB_REMOVED_COL ? 'yyyy/mm/dd hh:mm:ss' : '';
  if (!f) return;
  try { sh.getRange(2, c, Math.max(1, sh.getMaxRows() - 1), 1).setNumberFormat(f); } catch (ignore) {}
}

function ensureWordLogSheet_(ss) {
  let sh = ss.getSheetByName(WB_LOG_SHEET);
  if (!sh) sh = ss.insertSheet(WB_LOG_SHEET);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, WB_LOG_HEADERS.length).setValues([WB_LOG_HEADERS]).setFontWeight('bold').setBackground('#eef3e6');
    sh.setFrozenRows(1);
    [150, 170, 130, 100, 170, 200, 300, 70, 70, 80, 200, 90, 200].forEach(function (w, i) { sh.setColumnWidth(i + 1, w); });
    sh.getRange('A2:A').setNumberFormat('yyyy/mm/dd hh:mm:ss');
  }
  return sh;
}

function wcol_(row, name) { return row[WB[name] - 1]; }
function wput_(row, name, v) { row[WB[name] - 1] = v; }
function readWordRows_() {
  const sh = ensureWordSheet_(SpreadsheetApp.getActiveSpreadsheet());
  const last = sh.getLastRow();
  return { sh: sh, rows: last < 2 ? [] : sh.getRange(2, 1, last - 1, WB_HEADERS.length).getValues() };
}
function writeWordRow_(sh, index, row) { sh.getRange(index + 2, 1, 1, WB_HEADERS.length).setValues([row]); }
function wordIdOf_(row) { return String(row[0] || '').trim().toUpperCase(); }
function maxWordSeq_(rows) {
  let m = 0;
  rows.forEach(function (r) { const id = wordIdOf_(r); if (WB_ID_RE.test(id)) m = Math.max(m, idSeq_(id)); });
  return m;
}
/** 英語を比べるための形（小文字。（ ）の中と ~ は除きます） */
function normEn_(s) {
  return String(s || '').toLowerCase().replace(/[‘’ʼ`´]/g, "'").replace(/\([^)]*\)/g, ' ').replace(/[~〜]/g, ' ')
    .replace(/[^a-z0-9'\- ]+/g, ' ').replace(/\s+/g, ' ').trim();
}
function cleanEn_(s) { return String(s || '').replace(/\s+/g, ' ').trim().slice(0, 120); }
function kindCode_(v) { return String(v || '').trim() === WB_KIND.unknown ? 'unknown' : 'new'; }
function codeOf_(map, v, dflt) {
  const s = String(v || '').trim();
  for (const k in map) { if (map[k] === s) return k; }
  return dflt;
}
function ymd_(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
/** シートの日付 → 'yyyy-mm-dd'（空なら ''） */
function dateCell_(v) {
  if (v instanceof Date) return isNaN(v.getTime()) ? '' : ymd_(v);
  const m = String(v || '').trim().match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/);
  return m ? m[1] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[3]).slice(-2) : '';
}
/** 'yyyy-mm-dd' → その日の0時の Date（形が違えば ''） */
function dateFrom_(s) {
  const m = String(s || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : '';
}
function isoCell_(v) {
  if (v instanceof Date) return isNaN(v.getTime()) ? '' : v.toISOString();
  return String(v || '');
}
function int_(v, lo, hi) {
  const n = Math.round(Number(v));
  return isNaN(n) ? lo : Math.min(hi, Math.max(lo, n));
}

/** 英語が入っている行の ID・種類・状態・意味の状態をそろえます（変えた行の数を返します） */
function prepareWords_(sh) {
  const last = sh.getLastRow();
  if (last < 2) return 0;
  const range = sh.getRange(2, 1, last - 1, WB_HEADERS.length);
  const rows = range.getValues();
  const ctx = { maxSeq: maxWordSeq_(rows), now: new Date() };
  let changed = 0;
  rows.forEach(function (r) { if (prepWordRow_(r, ctx)) changed++; });
  if (changed) range.setValues(rows);
  return changed;
}
/** 1行をそろえます（変えたら true）。ctx = { maxSeq, now } */
function prepWordRow_(r, ctx) {
  if (!String(wcol_(r, '英語')).trim()) return false;
  let d = false;
  const raw = String(r[0]).trim();
  if (WB_ID_RE.test(raw.toUpperCase())) {
    if (raw !== raw.toUpperCase()) { r[0] = raw.toUpperCase(); d = true; }
  } else {
    const hint = idHint_(raw);
    if (hint) { ctx.maxSeq++; r[0] = 'W' + idTail_(hint.accent, hint.voice, ctx.maxSeq); d = true; }
  }
  const kind = String(wcol_(r, '種類（わからなかった単語／新単語）')).trim();
  if (kind !== WB_KIND.unknown && kind !== WB_KIND.new) { wput_(r, '種類（わからなかった単語／新単語）', WB_KIND.new); d = true; }
  const st = String(wcol_(r, '状態')).trim();
  if ([WB_STATE.new, WB_STATE.review, WB_STATE.srs, WB_STATE.done].indexOf(st) < 0) { wput_(r, '状態', WB_STATE.new); d = true; }
  const ja = String(wcol_(r, '意味（日本語）')).trim();
  const ms = String(wcol_(r, '意味の状態')).trim();
  if (ja && (ms === '' || ms === WB_MEAN.wait || ms === WB_MEAN.work || ms === WB_MEAN.err)) { wput_(r, '意味の状態', WB_MEAN.hand); d = true; }
  else if (!ja && ms !== WB_MEAN.wait && ms !== WB_MEAN.work && ms !== WB_MEAN.err) { wput_(r, '意味の状態', WB_MEAN.wait); d = true; }
  if (!wcol_(r, '追加した日時')) { wput_(r, '追加した日時', ctx.now); d = true; }
  if (!String(wcol_(r, WB_FORM_COL)).trim() && String(wcol_(r, '英語')).trim() && !multiWord_(wcol_(r, '英語'))) { wput_(r, WB_FORM_COL, WB_FORM.word); d = true; }   // v8.0
  return d;
}
/** v8.0：形の列 → 'word' / 'phrase' / ''（2語以上でまだ決まっていない） */
function formCode_(v) {
  const t = String(v || '').trim().toLowerCase();
  if (t === WB_FORM.word || t === 'word' || t === '単語') return 'word';
  if (t === WB_FORM.phrase || t === 'phrase' || t === 'フレーズ') return 'phrase';
  return '';
}
/** そろえる行があるか（シートは変えません） */
function wordsNeedPrep_(rows) {
  const ctx = { maxSeq: 0, now: new Date() };
  return rows.some(function (r) { return prepWordRow_(r.slice(), ctx); });
}

/** アプリに渡す単語帳（1語1つのオブジェクト）。total＝これまでに学習した語の数、lastNew＝前回の新単語の回の種類
 *  rows：もう読んだ行（v7.2。なければここで読みます） */
function readWords_(rows) {
  let sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(WB_SHEET);
  const props = PropertiesService.getScriptProperties();
  const out = { words: [], total: 0, removed: 0, lastNew: props.getProperty('WB_LAST_NEW') || '', lastNewP: props.getProperty('WB_LAST_NEW_P') || '' };
  if (!rows) {
    if (!sh || sh.getLastRow() < 2) return out;
    sh = ensureWordSheet_(SpreadsheetApp.getActiveSpreadsheet());   // 前の版のシートに、足りない列（★ など）を足します
    rows = sh.getRange(2, 1, sh.getLastRow() - 1, WB_HEADERS.length).getValues();
  }
  rows.forEach(function (r) {
    const id = wordIdOf_(r);
    const en = String(wcol_(r, '英語')).trim();
    if (!WB_ID_RE.test(id) || !en) return;
    const order = int_(wcol_(r, '学習した順番'), 0, 1e9);
    if (order > out.total) out.total = order;
    if (removedRow_(r)) { out.removed++; return; }   // v8.3：単語帳から消した語はアプリに渡しません（学習した順番は数えます）
    const card = cardOf_(r);   // v8.1：めくったことのあるカードだけ（返事を小さくするため）
    out.words.push({
      id: id, en: en, ja: String(wcol_(r, '意味（日本語）')).trim(), ex: String(wcol_(r, 'フレーズ例')).trim(),
      pos: String(wcol_(r, '品詞')).trim(), kind: kindCode_(wcol_(r, '種類（わからなかった単語／新単語）')),
      state: codeOf_(WB_STATE, wcol_(r, '状態'), 'new'), ctx: String(wcol_(r, '出会った文')).trim(),
      place: String(wcol_(r, '出会った場所')).trim(), mean: codeOf_(WB_MEAN, wcol_(r, '意味の状態'), 'wait'),
      turnsLast: int_(wcol_(r, 'ターン数（最後に覚えたとき）'), 0, 999), turnsTotal: int_(wcol_(r, 'ターン数（合計）'), 0, 99999),
      mcqMiss: int_(wcol_(r, '4択のミス'), 0, 9999), typeMiss: int_(wcol_(r, 'タイピングのミス'), 0, 9999),
      trips: int_(wcol_(r, '復習に回った回数'), 0, 999), planned: int_(wcol_(r, '再復習の予定回数'), 0, 9),
      done: int_(wcol_(r, '再復習の済んだ回数'), 0, 99), nextDate: dateCell_(wcol_(r, '次の再復習（日付）')),
      nextCount: int_(wcol_(r, '次の再復習（通算語数）'), 0, 1e9), order: order,
      last: isoCell_(wcol_(r, '最後に学習した日時')), added: isoCell_(wcol_(r, '追加した日時')), cid: String(wcol_(r, '登録ID（自動）')).trim(),
      star: starCell_(wcol_(r, '★（お気に入り）')),
      form: formCode_(wcol_(r, WB_FORM_COL)),
      card: card,
      hide: hideOf_(r)
    });
    if (!card) delete out.words[out.words.length - 1].card;
    if (!out.words[out.words.length - 1].hide.length) delete out.words[out.words.length - 1].hide;
  });
  return out;
}

/** アプリでタップした語を「わからなかった単語」に入れる・広げる・取り消す（登録IDで1つの行を指します）
 *  登録IDが M で始まるものは、Wordbook の「新単語」タブで打ち込んだ語です（「新単語」として入ります。v4.2） */
function wordTaps_(taps) {
  const list = Array.isArray(taps) ? taps.slice(0, 30) : [];
  return { ok: true, version: VERSION, results: list.map(wordTap_) };
}
function wordTap_(t) {
  t = t || {};
  const cid = String(t.cid || '').trim().slice(0, 60);
  if (!/^[A-Za-z0-9_-]{6,60}$/.test(cid)) return { cid: cid, status: 'bad' };
  const data = readWordRows_();
  const rows = data.rows;
  const idx = rows.findIndex(function (r) { return String(wcol_(r, '登録ID（自動）')).trim() === cid; });
  const typed = typedCid_(cid);
  if (t.remove) {
    // まだ学習していない、タップか打ち込みで入った行だけを消します
    if (idx >= 0 && String(wcol_(rows[idx], '状態')).trim() === WB_STATE.new &&
        (typed || kindCode_(wcol_(rows[idx], '種類（わからなかった単語／新単語）')) === 'unknown')) {
      data.sh.deleteRow(idx + 2);
      return { cid: cid, status: 'removed' };
    }
    return { cid: cid, status: idx >= 0 ? 'kept' : 'gone' };
  }
  const text = cleanEn_(t.text);
  if (!normEn_(text)) return { cid: cid, status: 'empty' };
  const sentence = longText_(String(t.sentence || '').slice(0, 1000));
  const place = safe_(String(t.place || '').slice(0, 200));
  if (idx >= 0) {
    const row = rows[idx].slice();
    if (String(wcol_(row, '状態')).trim() !== WB_STATE.new) return { cid: cid, status: 'kept', id: wordIdOf_(row) };
    if (normEn_(wcol_(row, '英語')) !== normEn_(text)) {
      wput_(row, '英語', safe_(text));
      ['意味（日本語）', 'フレーズ例', '品詞', '意味を作った日時'].forEach(function (h) { wput_(row, h, ''); });
      wput_(row, '意味の状態', WB_MEAN.wait);
      wput_(row, WB_FORM_COL, formForNew_(text, t.book));   // v8.0: 2語以上になったら、単語かフレーズかを AI が判定し直します
    }
    if (sentence) { wput_(row, '出会った文', sentence); wput_(row, '出会った場所', place); }
    writeWordRow_(data.sh, idx, row);
    return { cid: cid, status: 'updated', id: wordIdOf_(row) };
  }
  const key = normEn_(text);
  const ex = rows.findIndex(function (r) { return wordIdOf_(r) && normEn_(wcol_(r, '英語')) === key; });
  if (ex >= 0) {
    // もう単語帳にある語：覚えたつもりだった語は「復習」に戻します
    const row = rows[ex].slice();
    let st = String(wcol_(row, '状態')).trim();
    let moved = false;
    const back = removedRow_(row);
    if (back) wput_(row, WB_REMOVED_COL, '');   // v8.3：消した語をもう一度入れたときは、単語帳に戻します
    if (st === WB_STATE.srs || st === WB_STATE.done) {
      wput_(row, '状態', WB_STATE.review);
      wput_(row, '復習に回った回数', int_(wcol_(row, '復習に回った回数'), 0, 999) + 1);
      wput_(row, '次の再復習（日付）', '');
      wput_(row, '次の再復習（通算語数）', '');
      st = WB_STATE.review;
      moved = true;
    }
    if (!String(wcol_(row, '出会った文')).trim() && sentence) { wput_(row, '出会った文', sentence); wput_(row, '出会った場所', place); }
    writeWordRow_(data.sh, ex, row);
    return { cid: cid, status: 'exists', id: wordIdOf_(row), state: codeOf_(WB_STATE, st, 'new'), moved: moved, back: back };
  }
  const accent = t.accent === 'B' ? 'B' : 'A';
  const voice = VOICE_CODES[accent].indexOf(String(t.voice || '')) >= 0 && String(t.voice || '').length === 1 ? String(t.voice) : '0';
  const id = 'W' + idTail_(accent, voice, maxWordSeq_(rows) + 1);
  const row = WB_HEADERS.map(function () { return ''; });
  wput_(row, 'ID', id);
  wput_(row, '英語', safe_(text));
  wput_(row, '種類（わからなかった単語／新単語）', typed ? WB_KIND.new : WB_KIND.unknown);
  wput_(row, '状態', WB_STATE.new);
  wput_(row, '出会った文', sentence);
  wput_(row, '出会った場所', place);
  wput_(row, '意味の状態', WB_MEAN.wait);
  wput_(row, '追加した日時', new Date());
  wput_(row, '登録ID（自動）', cid);
  wput_(row, WB_FORM_COL, formForNew_(text, t.book));
  appendRows_(data.sh, [row], WB_HEADERS.length);
  return { cid: cid, status: 'added', id: id };
}

/** v8.0：2語以上の語か。（ ）の中と ~ は数えません（drop (a class) は1語、look forward to ~ は3語） */
function multiWord_(text) {
  return /\s/.test(String(text || '').replace(/\([^)]*\)/g, ' ').replace(/[~〜]/g, ' ').trim());
}

/** v8.0：新しく入る語の「形」。1語は「単語」。2語以上は空（採点プログラムの AI が判定）。
 *  ただし、フレーズ帳で打ち込んだ2語以上の語は「フレーズ」（本人がフレーズとして入れたため） */
function formForNew_(text, book) {
  if (!multiWord_(text)) return WB_FORM.word;
  return book === 'phrase' ? WB_FORM.phrase : '';
}

/** Wordbook の「新単語」タブで打ち込んだ語の登録ID（タップは T で始まります） */
function typedCid_(cid) { return /^M/.test(String(cid || '').trim()); }

/** キャンパス頻出100語のうち、まだ入っていない語を「新単語」として足します（足した数を返します） */
function addCampusWords_() {
  const data = readWordRows_();
  const have = {};
  data.rows.forEach(function (r) { have[normEn_(wcol_(r, '英語'))] = true; });
  let seq = maxWordSeq_(data.rows);
  const now = new Date();
  const out = [];
  CAMPUS100.forEach(function (w) {
    const k = normEn_(w[0]);
    if (!k || have[k]) return;
    have[k] = true;
    const row = WB_HEADERS.map(function () { return ''; });
    wput_(row, 'ID', 'W' + idTail_('A', '0', ++seq));
    wput_(row, '英語', w[0]);
    wput_(row, '意味（日本語）', w[1]);
    wput_(row, 'フレーズ例', w[2]);
    wput_(row, '品詞', w[3] || '');
    wput_(row, '種類（わからなかった単語／新単語）', WB_KIND.new);
    wput_(row, '状態', WB_STATE.new);
    wput_(row, '出会った場所', 'キャンパス頻出100語');
    wput_(row, '意味の状態', WB_MEAN.list);
    wput_(row, '追加した日時', now);
    wput_(row, WB_FORM_COL, !multiWord_(w[0]) || CAMPUS_COMPOUNDS.indexOf(w[0]) >= 0 ? WB_FORM.word : WB_FORM.phrase);   // v8.0
    out.push(row);
  });
  appendRows_(data.sh, out, WB_HEADERS.length);
  return out.length;
}

/** アプリで1回の学習が終わったとき：語ごとの状態・回数・次の再復習を書き、「単語帳の記録」に1語1行で残します */
function wordProgress_(s) {
  const sid = String(s.id || '').trim().toUpperCase();
  if (!WB_SESSION_RE.test(sid)) return { ok: false, version: VERSION, error: 'BAD_SESSION' };
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const log = ensureWordLogSheet_(ss);
  const last = log.getLastRow();
  if (last >= 2) {
    const from = Math.max(2, last - 3000);
    const seen = log.getRange(from, 2, last - from + 1, 1).getValues().some(function (r) { return String(r[0]) === sid; });
    if (seen) return { ok: true, version: VERSION, id: sid, saved: 0 };   // 送り直し
  }
  const items = Array.isArray(s.words) ? s.words.slice(0, 60) : [];
  const data = readWordRows_();
  const at = {};
  data.rows.forEach(function (r, i) { const id = wordIdOf_(r); if (id) at[id] = i; });
  let t = new Date(s.time || Date.now());
  if (isNaN(t.getTime())) t = new Date();
  const tabName = (s.book === 'phrase' ? 'フレーズ帳・' : '') + ({ unknown: WB_KIND.unknown, new: WB_KIND.new, review: WB_STATE.review, star: '★' }[s.tab] || '');
  const practice = s.practice === true;   // ★ の回：状態や再復習の予定は変えず、記録だけ残します
  const asName = { fresh: '新しく覚える', srs: '再復習', review: '復習' };
  const resultName = { review: '復習へ', srs: '再復習へ', done: '覚えた', new: '未学習のまま' };
  const logRows = [];
  let saved = 0;
  items.forEach(function (w, k) {
    const id = String((w && w.id) || '').trim().toUpperCase();
    const i = at[id];
    if (i === undefined) return;
    const row = data.rows[i].slice();
    const r = (w && w.log) || {};
    if (practice) {
      wput_(row, '最後に学習した日時', t);
      writeWordRow_(data.sh, i, row);
      saved++;
      logRows.push([
        t, sid, tabName, '★の練習', id, safe_(wcol_(row, '英語')), safe_(wcol_(row, '意味（日本語）')),
        int_(r.turns, 0, 999), int_(r.mcq, 0, 999), r.typedOk === true ? '○' : (r.typedOk === false ? '×' : ''),
        safe_(String(r.typed || '').slice(0, 200)), '', sid + '-' + (k + 1)
      ]);
      return;
    }
    if (WB_STATE[w.state]) wput_(row, '状態', WB_STATE[w.state]);
    wput_(row, 'ターン数（最後に覚えたとき）', int_(w.turnsLast, 0, 999));
    wput_(row, 'ターン数（合計）', int_(w.turnsTotal, 0, 99999));
    wput_(row, '4択のミス', int_(w.mcqMiss, 0, 9999));
    wput_(row, 'タイピングのミス', int_(w.typeMiss, 0, 9999));
    wput_(row, '復習に回った回数', int_(w.trips, 0, 999));
    wput_(row, '再復習の予定回数', int_(w.planned, 0, 9) || '');
    wput_(row, '再復習の済んだ回数', int_(w.done, 0, 99));
    wput_(row, '次の再復習（日付）', dateFrom_(w.nextDate));
    wput_(row, '次の再復習（通算語数）', Number(w.nextCount) > 0 ? int_(w.nextCount, 1, 1e9) : '');
    wput_(row, '学習した順番', Number(w.order) > 0 ? int_(w.order, 1, 1e9) : '');
    wput_(row, '最後に学習した日時', t);
    writeWordRow_(data.sh, i, row);
    saved++;
    logRows.push([
      t, sid, tabName, asName[r.as] || '', id, safe_(wcol_(row, '英語')), safe_(wcol_(row, '意味（日本語）')),
      int_(r.turns, 0, 999), int_(r.mcq, 0, 999), r.typedOk === true ? '○' : (r.typedOk === false ? '×' : ''),
      safe_(String(r.typed || '').slice(0, 200)), resultName[w.state] || '', sid + '-' + (k + 1)
    ]);
  });
  appendRows_(log, logRows, WB_LOG_HEADERS.length);
  // v8.0: Wordbook と フレーズ帳 は、それぞれ別に「前回の新単語の回の種類」を覚えます
  if (s.tab === 'new') PropertiesService.getScriptProperties().setProperty(s.book === 'phrase' ? 'WB_LAST_NEW_P' : 'WB_LAST_NEW', s.catchup === true ? 'catchup' : 'normal');
  return { ok: true, version: VERSION, id: sid, saved: saved };
}

// ───────── ここから下は採点プログラム（意味づくり）用 ─────────

function countWordsWaiting_() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(WB_SHEET);
  if (!sh || sh.getLastRow() < 2) return 0;
  // 前の版のシートで列がまだ足りないときも、ある列だけ読みます（列を足すのは単語帳を開いたとき）
  return sh.getRange(2, 1, sh.getLastRow() - 1, Math.min(WB_HEADERS.length, sh.getMaxColumns())).getValues().filter(function (r) {
    const ms = String(wcol_(r, '意味の状態')).trim();
    return String(wcol_(r, '英語')).trim() && !String(wcol_(r, '意味（日本語）')).trim() && (ms === WB_MEAN.wait || ms === '') && !removedRow_(r);
  }).length;
}

// ---------- v8.0：2語以上の語は「単語」か「フレーズ」か（採点プログラムの AI が決めます） ----------
function formWaiting_(r) {
  return WB_ID_RE.test(wordIdOf_(r)) && multiWord_(wcol_(r, '英語')) && !String(wcol_(r, WB_FORM_COL)).trim() && !removedRow_(r);
}
function countFormsWaiting_() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(WB_SHEET);
  if (!sh || sh.getLastRow() < 2) return 0;
  return readWordRows_().rows.filter(formWaiting_).length;
}
/** 決まっていない2語以上の語を渡します（書き込みは formResult_ で。同時に2回渡しても、答えは同じ列に入るだけです） */
function formClaim_(limit) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss.getSheetByName(WB_SHEET)) return { ok: true, version: VERSION, items: [], pending: 0 };
  prepareWords_(ensureWordSheet_(ss));
  const rows = readWordRows_().rows.filter(formWaiting_);
  const max = Math.max(1, Math.min(Number(limit) || 40, 60));
  const items = rows.slice(0, max).map(function (r) {
    return { id: wordIdOf_(r), text: String(wcol_(r, '英語')).trim(), meaning: String(wcol_(r, '意味（日本語）')).trim(),
      pos: String(wcol_(r, '品詞')).trim(), example: String(wcol_(r, 'フレーズ例')).trim(), sentence: String(wcol_(r, '出会った文')).trim() };
  });
  return { ok: true, version: VERSION, items: items, pending: Math.max(0, rows.length - items.length) };
}
/** AI の答え [{ id, form: 'word' | 'phrase' }] を書きます（もう決まっている行・人が書いた行は変えません） */
function formResult_(items) {
  const list = Array.isArray(items) ? items.slice(0, 60) : [];
  const want = {};
  list.forEach(function (it) {
    const f = String(it && it.form || '').toLowerCase();
    if (it && it.id && (f === 'word' || f === 'phrase')) want[String(it.id).trim().toUpperCase()] = f;
  });
  const data = readWordRows_();
  let saved = 0, words = 0;
  data.rows.forEach(function (r, i) {
    const f = want[wordIdOf_(r)];
    if (!f || !formWaiting_(r)) return;
    data.sh.getRange(i + 2, WB[WB_FORM_COL]).setValue(f === 'word' ? WB_FORM.word : WB_FORM.phrase);
    saved++;
    if (f === 'word') words++;
  });
  return { ok: true, version: VERSION, saved: saved, words: words, phrases: saved - words };
}

/** 意味のない語を最大 limit 語わたし、「作成中」にします（止まったままの「作成中」も、時間がたてば渡します） */
function wordClaim_(limit) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  prepareWords_(ensureWordSheet_(ss));
  const data = readWordRows_();
  const now = new Date();
  const max = Math.max(1, Math.min(Number(limit) || 20, 40));
  const pick = [];
  let waiting = 0;
  data.rows.forEach(function (r, i) {
    if (!WB_ID_RE.test(wordIdOf_(r)) || !String(wcol_(r, '英語')).trim() || String(wcol_(r, '意味（日本語）')).trim() || removedRow_(r)) return;
    const ms = String(wcol_(r, '意味の状態')).trim();
    let ready = ms === WB_MEAN.wait;
    if (ms === WB_MEAN.work) {
      const since = wcol_(r, '意味を作った日時');
      const tt = since instanceof Date ? since : new Date(since);
      ready = isNaN(tt.getTime()) || (now - tt) > WB_STALE_MINUTES * 60000;
    }
    if (!ready) return;
    if (pick.length < max) pick.push(i); else waiting++;
  });
  const words = pick.map(function (i) {
    const r = data.rows[i];
    data.sh.getRange(i + 2, WB['意味の状態'], 1, 2).setValues([[WB_MEAN.work, now]]);
    return {
      id: wordIdOf_(r), text: String(wcol_(r, '英語')).trim(), sentence: String(wcol_(r, '出会った文')).trim(),
      place: String(wcol_(r, '出会った場所')).trim(), kind: kindCode_(wcol_(r, '種類（わからなかった単語／新単語）')),
      example: String(wcol_(r, 'フレーズ例')).trim()
    };
  });
  return { ok: true, version: VERSION, words: words, pending: waiting };
}

/** AI が作った意味を書きます（人が書いた意味は上書きしません）。タップした語とアプリで打ち込んだ語は見出し語の形にし、
 *  同じ語があればまとめます（シートに自分で書いた語は、書いたとおりに残します） */
function wordMeaning_(items) {
  const list = Array.isArray(items) ? items.slice(0, 40) : [];
  let saved = 0;
  let merged = 0;
  let split = 0;
  const now = new Date();
  list.forEach(function (it) {
    it = it || {};
    const meaning = String(it.meaning || '').trim();
    if (!meaning) return;
    split += wordForms_(it, now);
    const data = readWordRows_();   // まとめると行が減るので、1語ごとに読み直します
    const id = String(it.id || '').trim().toUpperCase();
    const i = data.rows.findIndex(function (r) { return wordIdOf_(r) === id; });
    if (i < 0) return;
    const row = data.rows[i].slice();
    if (String(wcol_(row, '意味（日本語）')).trim()) return;
    const pos = safe_(String(it.pos || '').trim().slice(0, 20));
    const example = safe_(String(it.example || '').trim().slice(0, 300));
    const head = cleanEn_(it.headword);
    const fromApp = kindCode_(wcol_(row, '種類（わからなかった単語／新単語）')) === 'unknown' || typedCid_(wcol_(row, '登録ID（自動）'));
    if (fromApp && normEn_(head) && normEn_(head) !== normEn_(wcol_(row, '英語'))) {
      const key = normEn_(head);
      const j = data.rows.findIndex(function (r, k) { return k !== i && wordIdOf_(r) && normEn_(wcol_(r, '英語')) === key; });
      if (j >= 0) {
        // 同じ語がもう単語帳にある：そちらにまとめて、この行は消します
        const other = data.rows[j].slice();
        if (!String(wcol_(other, '出会った文')).trim() && String(wcol_(row, '出会った文')).trim()) {
          wput_(other, '出会った文', wcol_(row, '出会った文'));
          wput_(other, '出会った場所', wcol_(row, '出会った場所'));
        }
        const st = String(wcol_(other, '状態')).trim();
        if (st === WB_STATE.srs || st === WB_STATE.done) {
          wput_(other, '状態', WB_STATE.review);
          wput_(other, '復習に回った回数', int_(wcol_(other, '復習に回った回数'), 0, 999) + 1);
          wput_(other, '次の再復習（日付）', '');
          wput_(other, '次の再復習（通算語数）', '');
        }
        if (!String(wcol_(other, '意味（日本語）')).trim()) {
          wput_(other, '意味（日本語）', safe_(meaning.slice(0, 200)));
          if (!String(wcol_(other, '品詞')).trim()) wput_(other, '品詞', pos);
          if (!String(wcol_(other, 'フレーズ例')).trim()) wput_(other, 'フレーズ例', example);
          wput_(other, '意味の状態', WB_MEAN.ai);
          wput_(other, '意味を作った日時', now);
        }
        writeWordRow_(data.sh, j, other);
        data.sh.deleteRow(i + 2);
        merged++;
        return;
      }
      wput_(row, '英語', safe_(head));
      wput_(row, WB_FORM_COL, multiWord_(head) ? '' : WB_FORM.word);   // v8.0: 2語以上になったら AI の判定を待ちます
    }
    wput_(row, '意味（日本語）', safe_(meaning.slice(0, 200)));
    if (!String(wcol_(row, '品詞')).trim()) wput_(row, '品詞', pos);
    if (!String(wcol_(row, 'フレーズ例')).trim()) wput_(row, 'フレーズ例', example);
    wput_(row, '意味の状態', WB_MEAN.ai);
    wput_(row, '意味を作った日時', now);
    writeWordRow_(data.sh, i, row);
    saved++;
  });
  return { ok: true, version: VERSION, saved: saved, merged: merged, split: split };
}

/** v6.0：別の形でだけ使う意味（billions＝膨大な数 など）は、その形を別の「新単語」として足します。
 *  意味があればそのまま（意味の状態「AI」）、なければ「意味待ち」で入れて、次の回に採点プログラムが作ります。
 *  もう単語帳にある語は足しません。足した数を返します */
function wordForms_(it, now) {
  const forms = Array.isArray(it.forms) ? it.forms.slice(0, 3) : [];
  if (!forms.length) return 0;
  const data = readWordRows_();
  const id = String(it.id || '').trim().toUpperCase();
  const src = data.rows.filter(function (r) { return wordIdOf_(r) === id; })[0];
  const from = cleanEn_(it.headword) || (src ? String(wcol_(src, '英語')).trim() : '');
  const have = {};
  data.rows.forEach(function (r) { have[normEn_(wcol_(r, '英語'))] = true; });
  have[normEn_(from)] = true;
  let seq = maxWordSeq_(data.rows);
  const out = [];
  forms.forEach(function (f) {
    f = f || {};
    const en = cleanEn_(f.english);
    const key = normEn_(en);
    if (!key || have[key]) return;
    have[key] = true;
    let ja = String(f.meaning || '').trim().slice(0, 200);
    if (giveaway_(en, ja)) ja = '';
    const row = WB_HEADERS.map(function () { return ''; });
    wput_(row, 'ID', 'W' + idTail_(id.charAt(1) === 'B' ? 'B' : 'A', '0', ++seq));
    wput_(row, '英語', safe_(en));
    wput_(row, '意味（日本語）', safe_(ja));
    if (ja) {
      wput_(row, '品詞', safe_(String(f.pos || '').trim().slice(0, 20)));
      wput_(row, 'フレーズ例', safe_(String(f.example || '').trim().slice(0, 300)));
      wput_(row, '意味を作った日時', now);
    }
    wput_(row, '種類（わからなかった単語／新単語）', WB_KIND.new);
    wput_(row, '状態', WB_STATE.new);
    wput_(row, '出会った場所', safe_('「' + from + '」から分けた形'));
    wput_(row, '意味の状態', ja ? WB_MEAN.ai : WB_MEAN.wait);
    wput_(row, '追加した日時', now);
    out.push(row);
  });
  if (out.length) appendRows_(data.sh, out, WB_HEADERS.length);
  return out.length;
}

/** 意味を作れなかった語を「エラー」にします（メニュー「単語帳：エラーになった語の意味を作り直す」で戻せます） */
function wordFail_(ids, message) {
  const want = {};
  (Array.isArray(ids) ? ids : []).forEach(function (x) { want[String(x).trim().toUpperCase()] = true; });
  const data = readWordRows_();
  let n = 0;
  data.rows.forEach(function (r, i) {
    if (!want[wordIdOf_(r)] || String(wcol_(r, '意味（日本語）')).trim()) return;
    const row = r.slice();
    const memo = String(wcol_(row, 'メモ') || '').trim();
    wput_(row, '意味の状態', WB_MEAN.err);
    wput_(row, '意味を作った日時', new Date());
    wput_(row, 'メモ', longText_((memo ? memo + '\n' : '') + 'AIで意味を作れませんでした：' + String(message).slice(0, 300)));
    writeWordRow_(data.sh, i, row);
    n++;
  });
  return { ok: true, version: VERSION, failed: n };
}

// ───────────── Complete the Words ─────────────

/** メニュー：「|」で区切った行を列に分け、IDをつけ、F列にチェックの結果を書きます */
function checkCompleteWords() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const r = prepareCw_(ensureCwSheet_(ss));
  const msg = r.rows + ' 問をチェックしました。' + (r.split ? '「|」で区切った ' + r.split + ' 行を列に分けました。' : '') +
    (r.ids ? r.ids + ' 問にIDをつけました。' : '') + (r.bad ? '直したほうがよい問題が ' + r.bad + ' 問あります（F列を見てください）。' : 'すべてOKです。');
  ss.toast(msg, 'En Skill Enhancer', 12);
  Logger.log(msg);
}

/** メニュー：サンプル9問（各難易度3問）を入れます（同じタイトルの問題があれば入れません） */
function addCompleteSamples() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const lock = LockService.getScriptLock();
  let n = 0;
  try {
    lock.waitLock(20000);
    n = addCwSamples_();
  } finally {
    try { lock.releaseLock(); } catch (ignore) {}
  }
  const msg = n ? 'シート「' + CW_SHEET + '」にサンプルを ' + n + ' 問入れました。' : 'サンプルは、もう全部入っています。';
  ss.toast(msg, 'En Skill Enhancer', 8);
  Logger.log(msg);
}

function ensureCwSheet_(ss) {
  let sh = ss.getSheetByName(CW_SHEET);
  if (!sh) sh = ss.insertSheet(CW_SHEET);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, CW_HEADERS.length).setValues([CW_HEADERS]).setFontWeight('bold').setBackground('#efe6f6');
    sh.setFrozenRows(1);
    [170, 120, 280, 620, 420, 300].forEach(function (w, i) { sh.setColumnWidth(i + 1, w); });
  }
  return sh;
}

function ensureCwLogSheet_(ss) {
  let sh = ss.getSheetByName(CW_LOG_SHEET);
  if (!sh) sh = ss.insertSheet(CW_LOG_SHEET);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, CW_LOG_HEADERS.length).setValues([CW_LOG_HEADERS]).setFontWeight('bold').setBackground('#f3edf8');
    sh.setFrozenRows(1);
    [150, 80, 170, 280, 60, 60, 100, 420, 150].forEach(function (w, i) { sh.setColumnWidth(i + 1, w); });
    sh.getRange('A2:A').setNumberFormat('yyyy/mm/dd hh:mm:ss');
  }
  return sh;
}

/** 難易度の書き方（易しい／やさしい／優しい／easy／1 など）→ easy / mid / hard（わからなければ ''） */
function cwLevel_(v) {
  const s = String(v || '').trim().toLowerCase();
  if (/^(易しい|やさしい|優しい|易|初級|easy|e|1|b1)$/.test(s)) return 'easy';
  if (/^(中くらい|中ぐらい|ふつう|普通|中|中級|medium|mid|m|2|b2)$/.test(s)) return 'mid';
  if (/^(難しい|むずかしい|難|上級|hard|h|3|c1)$/.test(s)) return 'hard';
  return '';
}

/** 行を整えます：「難易度|タイトル|本文|日本語訳」の行を列に分け、難易度の書き方をそろえ、IDをつけ、F列にチェックの結果を書きます */
function prepareCw_(sh) {
  const out = { rows: 0, split: 0, ids: 0, bad: 0 };
  const last = sh.getLastRow();
  if (last < 2) return out;
  const range = sh.getRange(2, 1, last - 1, CW_HEADERS.length);
  const rows = range.getValues();
  let maxSeq = 0;
  rows.forEach(function (r) {
    const id = String(r[0]).trim().toUpperCase();
    if (CW_ID_RE.test(id)) maxSeq = Math.max(maxSeq, idSeq_(id));
  });
  let changed = false;
  rows.forEach(function (r) {
    // AI の出力を1行のまま貼り付けた行（A列かB列に入っている）
    for (let c = 0; c < 2; c++) {
      const v = String(r[c] || '');
      if (v.indexOf('|') < 0 || String(r[3] || '').trim()) continue;
      const parts = v.split('|').map(function (x) { return x.trim(); });
      if (parts.length < 3) continue;
      changed = true;
      if (/^難易度/.test(parts[0])) { r[0] = ''; r[1] = ''; break; }   // 見出しの行
      const hasJa = parts.length >= 4 && /[぀-ヿ一-鿿]/.test(parts[parts.length - 1]);
      if (c === 0) r[0] = '';
      r[1] = parts[0];
      r[2] = parts[1];
      r[3] = (hasJa ? parts.slice(2, -1) : parts.slice(2)).join(' ');
      if (hasJa) r[4] = parts[parts.length - 1];
      out.split++;
      break;
    }
    const body = String(r[3] || '').trim();
    if (!body) {
      if (String(r[5] || '')) { r[5] = ''; changed = true; }
      return;
    }
    out.rows++;
    const raw = String(r[0]).trim();
    if (CW_ID_RE.test(raw.toUpperCase())) {
      if (raw !== raw.toUpperCase()) { r[0] = raw.toUpperCase(); changed = true; }
    } else {
      const hint = idHint_(raw);
      if (hint) { maxSeq++; r[0] = 'Q' + idTail_(hint.accent, hint.voice, maxSeq); out.ids++; changed = true; }
    }
    const lv = cwLevel_(r[1]);
    if (lv && String(r[1]) !== CW_LEVEL_NAMES[lv]) { r[1] = CW_LEVEL_NAMES[lv]; changed = true; }
    const p = cwParse(body);
    const notes = [];
    if (!lv) notes.push('難易度を「易しい／中くらい／難しい」で書いてください（今は中くらいとして出ます）');
    if (p.blanks < CW_MAX) notes.push('穴が ' + p.blanks + ' 個しかできません（2文目から後ろの語を増やしてください）');
    if (p.words < 60 || p.words > 120) notes.push(p.words + ' 語です（70〜100語がめやす）');
    if (!CW_ID_RE.test(String(r[0]).trim().toUpperCase())) notes.push('A列のIDの形がちがいます（空欄にすると自動でつきます）');
    const check = notes.length ? '要確認：' + notes.join('／') : 'OK（穴' + p.blanks + '個・' + p.words + '語）';
    if (notes.length) out.bad++;
    if (String(r[5]) !== check) { r[5] = check; changed = true; }
  });
  if (changed) range.setValues(rows);
  return out;
}

function readCompletes_() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CW_SHEET);
  if (!sh || sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, CW_HEADERS.length).getDisplayValues()
    .map(function (r) {
      const id = String(r[0]).trim().toUpperCase();
      return {
        id: id, accent: CW_ID_RE.test(id) ? id.charAt(1) : 'A', level: cwLevel_(r[1]) || 'mid', title: String(r[2]).trim(),
        text: String(r[3]).replace(/\s+/g, ' ').trim(), translation: String(r[4]).replace(/\r\n?/g, '\n').trim()
      };
    })
    .filter(function (x) { return CW_ID_RE.test(x.id) && x.text && cwParse(x.text).blanks > 0; });
}

/** アプリの結果を「Complete the Wordsの記録」に1回1行で書きます（同じ記録IDは1回だけ） */
function saveCompleteRecords_(records) {
  const list = Array.isArray(records) ? records.slice(0, 50) : [];
  const sh = ensureCwLogSheet_(SpreadsheetApp.getActiveSpreadsheet());
  const last = sh.getLastRow();
  const seen = {};
  if (last >= 2) sh.getRange(2, CW_LOG_HEADERS.length, last - 1, 1).getValues().forEach(function (r) { seen[String(r[0])] = true; });
  const ids = [];
  const rows = [];
  list.forEach(function (r) {
    r = r || {};
    const rid = String(r.id || '').slice(0, 60);
    if (!rid) return;
    ids.push(rid);
    if (seen[rid]) return;
    seen[rid] = true;
    let t = new Date(r.time || Date.now());
    if (isNaN(t.getTime())) t = new Date();
    const misses = (Array.isArray(r.answers) ? r.answers : []).filter(function (a) { return a && a.ok !== true; }).map(function (a) {
      const typed = String(a.typed || '').trim();
      return String(a.word || '') + ' ← ' + (typed ? String(a.keep || '') + typed : '（空欄）');
    });
    rows.push([t, CW_LEVEL_NAMES[r.level] || '', safe_(r.setId), safe_(r.title), Number(r.right) || 0, Number(r.total) || 0,
      numOrNull_(r.seconds) === null ? '' : Math.round(Number(r.seconds)), safe_(misses.join(', ')), safe_(rid)]);
  });
  appendRows_(sh, rows, CW_LOG_HEADERS.length);
  return { ok: true, version: VERSION, saved: rows.length, ids: ids };
}

/** サンプル9問のうち、まだない問題（同じタイトルがない）を足します（足した数を返します） */
function addCwSamples_() {
  const sh = ensureCwSheet_(SpreadsheetApp.getActiveSpreadsheet());
  prepareCw_(sh);
  const last = sh.getLastRow();
  const have = {};
  if (last >= 2) sh.getRange(2, 3, last - 1, 1).getDisplayValues().forEach(function (r) { have[String(r[0]).trim().toLowerCase()] = true; });
  const rows = [];
  CW_SAMPLES.forEach(function (x) {
    if (have[String(x[1]).trim().toLowerCase()]) return;
    rows.push(['', x[0], x[1], x[2], x[3], '']);
  });
  appendRows_(sh, rows, CW_HEADERS.length);
  prepareCw_(sh);
  return rows.length;
}

// ───────────── v5.0 で足したタスク（会話のID・Choose a Response・Build a Sentence・Writing） ─────────────

/** 会話のID欄の書きかけ → 「1人目の発音・1人目の声・2人目の声・2人目の発音」の4文字。IDにできないときは null */
function convoHint_(raw) {
  const s = String(raw).trim().toUpperCase();
  if (s === '' || s === 'A' || s === 'AA') return 'A0CA';   // Heart（女性）と Michael（男性）
  if (s === 'B' || s === 'BB') return 'B04B';               // Emma（女性）と George（男性）
  if (s === 'AB') return 'A04B';
  if (s === 'BA') return 'B0CA';
  if (/^[AB][0-9A-K][0-9A-K][AB]$/.test(s) && VOICE_CODES[s.charAt(0)].indexOf(s.charAt(1)) >= 0 && VOICE_CODES[s.charAt(3)].indexOf(s.charAt(2)) >= 0) return s;
  return null;
}
function convoIdOk_(id) {
  return CONVO_ID_RE.test(id) && VOICE_CODES[id.charAt(1)].indexOf(id.charAt(2)) >= 0 && VOICE_CODES[id.charAt(4)].indexOf(id.charAt(3)) >= 0;
}

/** 会話の本文 →「だれが・何を言ったか」の一覧。1行に1人の発言で、「Woman: …」「Student: …」のように書きます */
function parseTurns_(text) {
  let t = String(text || '').replace(/\r\n?/g, '\n').trim();
  const LINE = /^\s*((?:(?:Mr|Ms|Mrs|Dr|Prof)\.\s?)?[A-Z][A-Za-z'’-]*(?: [A-Z0-9][A-Za-z0-9'’-]*){0,2})\s*[:：]\s*(\S[\s\S]*)$/;
  if (t.indexOf('\n') < 0) {
    // 1行に全部書いてあるとき：「名前:」の前で区切ります
    t = t.replace(/\s+(?=(?:(?:Mr|Ms|Mrs|Dr|Prof)\.\s?)?[A-Z][A-Za-z'’-]*(?: [A-Z0-9][A-Za-z0-9'’-]*)?\s*[:：]\s)/g, '\n');
  }
  const turns = [];
  const names = [];
  t.split('\n').forEach(function (line) {
    if (!line.trim()) return;
    const m = LINE.exec(line);
    if (m) {
      let k = names.indexOf(m[1]);
      if (k < 0) { names.push(m[1]); k = names.length - 1; }
      turns.push({ who: m[1], s: k % 2, text: m[2].replace(/\s+/g, ' ').trim() });
    } else if (turns.length) {
      turns[turns.length - 1].text += ' ' + line.replace(/\s+/g, ' ').trim();
    }
  });
  return turns;
}

/** A列のIDをそろえる共通の処理（need 列に中身がある行だけ）。つけた数を返します */
function assignPlainIds_(sh, prefix, needCol, width) {
  const last = sh.getLastRow();
  if (last < 2) return 0;
  const re = new RegExp('^' + prefix + '[AB]0[0-9A-K]\\d{12}$');
  const vals = sh.getRange(2, 1, last - 1, width).getDisplayValues();
  let maxSeq = 0;
  vals.forEach(function (r) {
    const id = String(r[0]).trim().toUpperCase();
    if (re.test(id)) maxSeq = Math.max(maxSeq, idSeq_(id));
  });
  let changed = 0;
  const out = vals.map(function (r) {
    const raw = String(r[0]).trim();
    if (!String(r[needCol - 1]).trim()) return [raw];
    if (re.test(raw.toUpperCase())) {
      if (raw !== raw.toUpperCase()) changed++;
      return [raw.toUpperCase()];
    }
    const hint = idHint_(raw);
    if (!hint) return [raw];
    maxSeq++;
    changed++;
    return [prefix + idTail_(hint.accent, hint.voice, maxSeq)];
  });
  if (changed) sh.getRange(2, 1, out.length, 1).setValues(out);
  return changed;
}
function plainIdRe_(prefix) { return new RegExp('^' + prefix + '[AB]0[0-9A-K]\\d{12}$'); }
function taskSheet_(ss, name, headers, color, widths, frozenCols) {
  let sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  if (sh.getMaxColumns() < headers.length) sh.insertColumnsAfter(sh.getMaxColumns(), headers.length - sh.getMaxColumns());
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold').setBackground(color);
    sh.setFrozenRows(1);
    if (frozenCols) sh.setFrozenColumns(frozenCols);
    widths.forEach(function (w, i) { sh.setColumnWidth(i + 1, w); });
  }
  return sh;
}
function bigText_(v, n) {
  let s = (v === undefined || v === null) ? '' : String(v);
  s = s.slice(0, n || 20000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

// ───── Listen and Choose a Response ─────

function ensureResponseSheet_(ss) {
  return taskSheet_(ss, RS_SHEET, RS_HEADERS, '#e1f0f3', [170, 420, 320, 300, 300, 300, 300, 80, 420], 2);
}
function readResponses_() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(RS_SHEET);
  if (!sh || sh.getLastRow() < 2) return [];
  const re = plainIdRe_('R');
  return sh.getRange(2, 1, sh.getLastRow() - 1, RS_HEADERS.length).getDisplayValues()
    .map(function (r) {
      const id = String(r[0]).trim().toUpperCase();
      const options = [r[3], r[4], r[5], r[6]].map(function (o) { return String(o).trim(); });
      const answer = quizLetter_(r[7]);
      return {
        id: id, accent: re.test(id) ? id.charAt(1) : 'A', text: String(r[1]).replace(/\s+/g, ' ').trim(), translation: String(r[2]).trim(),
        options: options, answer: answer, explanation: String(r[8]).trim()
      };
    })
    .filter(function (x) { return re.test(x.id) && x.text && x.answer && x.options[QZ_LETTERS.indexOf(x.answer)] && x.options.filter(Boolean).length >= 2; });
}

// ───── Build a Sentence ─────

function ensureBuildSheet_(ss) {
  return taskSheet_(ss, BS_SHEET, BS_HEADERS, '#f3e9dc', [170, 380, 460, 200, 300, 380, 380, 320], 1);
}
function ensureBuildLogSheet_(ss) {
  const old = ss.getSheetByName(BS_LOG_SHEET);
  const fresh = !old || old.getLastRow() === 0;
  const sh = taskSheet_(ss, BS_LOG_SHEET, BS_LOG_HEADERS, '#f7f0e6', [150, 170, 340, 340, 340, 50, 80, 170], 0);
  if (fresh) sh.getRange('A2:A').setNumberFormat('yyyy/mm/dd hh:mm:ss');
  return sh;
}
/** 「Could / you / send / it / later today?」→ かたまりの一覧。[ ] で囲んだかたまりは、最初から置いてある語です */
function parseBuild_(answer) {
  const parts = String(answer || '').replace(/\s+/g, ' ').split('/').map(function (x) { return x.trim(); }).filter(Boolean);
  let end = '';
  if (parts.length) {
    const lastRaw = parts[parts.length - 1];
    const m = /^(\[?)(.*?)([.?!]+)(\]?)$/.exec(lastRaw);
    if (m) {
      end = m[3];
      const rest = (m[1] + m[2].trim() + m[4]).trim();
      if (rest && rest !== '[]') parts[parts.length - 1] = rest; else parts.pop();
    }
  }
  const chunks = parts.map(function (p) {
    const f = /^\[(.+)\]$/.exec(p);
    return { t: (f ? f[1] : p).trim(), fixed: !!f };
  }).filter(function (c) { return c.t; });
  return { chunks: chunks, end: end || '.' };
}
/** タイルに出す文字（文の最初に来るかたまりは小文字で出します。I と、2文字目も大文字の語はそのまま） */
function buildTile_(t, first) {
  if (!first) return t;
  if (/^I(\b|')/.test(t) || /^[A-Z][A-Z]/.test(t)) return t;
  return t.charAt(0).toLowerCase() + t.slice(1);
}
function buildKey_(t) { return String(t).toLowerCase().replace(/\s+/g, ' ').trim(); }
function buildObject_(r) {
  const p = parseBuild_(r[2]);
  const tilesOf = function (chunks) {
    const out = [];
    chunks.forEach(function (c, i) { if (!c.fixed) out.push(buildTile_(c.t, i === 0 || /[.?!]$/.test(chunks[i - 1].t))); });
    return out;
  };
  const movable = tilesOf(p.chunks);
  const distractors = String(r[3] || '').split('/').map(function (x) { return x.trim(); }).filter(Boolean);
  const alts = String(r[4] || '').replace(/\r\n?/g, '\n').split(/\n|\|\|/).map(function (a) { return a.trim(); }).filter(Boolean).map(function (a) {
    return tilesOf(parseBuild_(a).chunks);
  });
  const notes = [];
  if (movable.length < 3) notes.push('並べるかたまりが ' + movable.length + ' 個しかありません（「/」で区切ってください）');
  if (movable.length > 9) notes.push('並べるかたまりが ' + movable.length + ' 個あります（本番は4〜8個）');
  const keys = movable.map(buildKey_).sort().join('|');
  distractors.forEach(function (d) { if (movable.map(buildKey_).indexOf(buildKey_(d)) >= 0) notes.push('ダミーの語「' + d + '」が答えの中にもあります'); });
  alts.forEach(function (a, i) { if (a.map(buildKey_).sort().join('|') !== keys) notes.push('「ほかの正解」' + (alts.length > 1 ? (i + 1) + 'つ目' : '') + 'が、答えと同じかたまりでできていません'); });
  const full = p.chunks.map(function (c) { return c.t; }).join(' ') + p.end;
  return { prompt: String(r[1]).replace(/\s+/g, ' ').trim(), chunks: p.chunks, end: p.end, tiles: movable, distractors: distractors, alts: alts, sentence: full,
    translation: String(r[5] || '').trim(), explanation: String(r[6] || '').trim(), notes: notes };
}
function prepareBuilds_(sh) {
  const out = { rows: 0, ids: 0, bad: 0 };
  out.ids = assignPlainIds_(sh, 'S', 3, BS_HEADERS.length);
  const last = sh.getLastRow();
  if (last < 2) return out;
  const range = sh.getRange(2, 1, last - 1, BS_HEADERS.length);
  const rows = range.getDisplayValues();
  const re = plainIdRe_('S');
  let changed = false;
  const checks = rows.map(function (r) {
    if (!String(r[2]).trim()) return [''];
    out.rows++;
    const b = buildObject_(r);
    const notes = b.notes.slice();
    if (!b.prompt) notes.unshift('B列（相手の文）が空です');
    if (!re.test(String(r[0]).trim().toUpperCase())) notes.push('A列のIDの形がちがいます（空欄にすると自動でつきます）');
    if (notes.length) out.bad++;
    return [notes.length ? '要確認：' + notes.join('／') : 'OK（' + b.tiles.length + '個' + (b.distractors.length ? '＋ダミー' + b.distractors.length : '') + '）'];
  });
  checks.forEach(function (c, i) { if (String(rows[i][7]) !== String(c[0])) changed = true; });
  if (changed) sh.getRange(2, 8, checks.length, 1).setValues(checks);
  return out;
}
function readBuilds_() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(BS_SHEET);
  if (!sh || sh.getLastRow() < 2) return [];
  const re = plainIdRe_('S');
  const out = [];
  sh.getRange(2, 1, sh.getLastRow() - 1, BS_HEADERS.length).getDisplayValues().forEach(function (r) {
    const id = String(r[0]).trim().toUpperCase();
    if (!re.test(id) || !String(r[2]).trim()) return;
    const b = buildObject_(r);
    if (b.tiles.length < 2) return;
    out.push({ id: id, accent: id.charAt(1), prompt: b.prompt, chunks: b.chunks, end: b.end, tiles: b.tiles, distractors: b.distractors, alts: b.alts,
      sentence: b.sentence, translation: b.translation, explanation: b.explanation });
  });
  return out;
}
function saveBuildRecords_(records) {
  const list = Array.isArray(records) ? records.slice(0, 60) : [];
  const sh = ensureBuildLogSheet_(SpreadsheetApp.getActiveSpreadsheet());
  const last = sh.getLastRow();
  const seen = {};
  if (last >= 2) sh.getRange(2, BS_LOG_HEADERS.length, last - 1, 1).getValues().forEach(function (r) { seen[String(r[0])] = true; });
  const ids = [];
  const rows = [];
  list.forEach(function (r) {
    r = r || {};
    const rid = String(r.id || '').slice(0, 60);
    if (!rid) return;
    ids.push(rid);
    if (seen[rid]) return;
    seen[rid] = true;
    let t = new Date(r.time || Date.now());
    if (isNaN(t.getTime())) t = new Date();
    rows.push([t, safe_(r.setId), safe_(r.prompt), safe_(r.answer), safe_(r.yours), r.correct === true ? '○' : '×',
      numOrNull_(r.seconds) === null ? '' : Math.round(Number(r.seconds)), safe_(rid)]);
  });
  appendRows_(sh, rows, BS_LOG_HEADERS.length);
  return { ok: true, version: VERSION, saved: rows.length, ids: ids };
}

// ───── Write an Email・Write for an Academic Discussion ─────

function ensureEmailSheet_(ss) {
  return taskSheet_(ss, EM_SHEET, EM_HEADERS, '#e9e4f5', [170, 220, 520, 200, 240, 320, 320, 320, 420], 2);
}
function ensureDiscussionSheet_(ss) {
  return taskSheet_(ss, DC_SHEET, DC_HEADERS, '#e4eef5', [170, 180, 150, 520, 120, 420, 120, 420, 420], 2);
}
function readEmails_() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(EM_SHEET);
  if (!sh || sh.getLastRow() < 2) return [];
  const re = plainIdRe_('M');
  return sh.getRange(2, 1, sh.getLastRow() - 1, EM_HEADERS.length).getDisplayValues()
    .map(function (r) {
      const id = String(r[0]).trim().toUpperCase();
      return {
        id: id, accent: re.test(id) ? id.charAt(1) : 'A', title: String(r[1]).trim(), scenario: String(r[2]).replace(/\r\n?/g, '\n').trim(),
        to: String(r[3]).trim(), subject: String(r[4]).trim(),
        points: [r[5], r[6], r[7]].map(function (x) { return String(x).trim(); }).filter(Boolean), translation: String(r[8]).replace(/\r\n?/g, '\n').trim()
      };
    })
    .filter(function (x) { return re.test(x.id) && x.scenario && x.points.length; });
}
function readDiscussions_() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(DC_SHEET);
  if (!sh || sh.getLastRow() < 2) return [];
  const re = plainIdRe_('U');
  return sh.getRange(2, 1, sh.getLastRow() - 1, DC_HEADERS.length).getDisplayValues()
    .map(function (r) {
      const id = String(r[0]).trim().toUpperCase();
      const posts = [[r[4], r[5]], [r[6], r[7]]].map(function (p) { return { name: String(p[0]).trim(), text: String(p[1]).replace(/\r\n?/g, '\n').trim() }; })
        .filter(function (p) { return p.text; });
      return {
        id: id, accent: re.test(id) ? id.charAt(1) : 'A', course: String(r[1]).trim(), professor: String(r[2]).trim() || 'Professor',
        question: String(r[3]).replace(/\r\n?/g, '\n').trim(), posts: posts, translation: String(r[8]).replace(/\r\n?/g, '\n').trim()
      };
    })
    .filter(function (x) { return re.test(x.id) && x.question; });
}

function ensureWritingSheet_(ss) {
  const old = ss.getSheetByName(WR_SHEET);
  const fresh = !old || old.getLastRow() === 0;
  const sh = taskSheet_(ss, WR_SHEET, WR_HEADERS, '#efe3ee', WR_WIDTHS, 1);
  if (fresh) {
    sh.getRange('B2:B').setNumberFormat('yyyy/mm/dd hh:mm:ss');
    sh.getRange('W2:W').setNumberFormat('yyyy/mm/dd hh:mm:ss');
  } else {
    // v7.0 で足した列（語数の配分）：前からあるシートには見出しだけ書き足します（データはそのまま）
    const head = sh.getRange(1, 1, 1, WR_HEADERS.length).getValues()[0];
    WR_HEADERS.forEach(function (h, i) {
      if (String(head[i] || '').trim() === '') {
        sh.getRange(1, i + 1).setValue(h).setFontWeight('bold').setBackground('#efe3ee');
        sh.setColumnWidth(i + 1, WR_WIDTHS[i]);
      }
    });
  }
  return sh;
}
function wrRows_() {
  const sh = ensureWritingSheet_(SpreadsheetApp.getActiveSpreadsheet());
  const last = sh.getLastRow();
  return { sh: sh, rows: last < 2 ? [] : sh.getRange(2, 1, last - 1, WR_HEADERS.length).getValues() };
}
function wrc_(row, name) { return row[WR[name] - 1]; }
function wrIndex_(rows, id) {
  for (let i = 0; i < rows.length; i++) { if (String(wrc_(rows[i], '受付ID')).trim() === id) return i; }
  return -1;
}
function wrKindCode_(v) { return String(v || '').trim() === WR_KIND.discussion ? 'discussion' : 'email'; }
function wrObject_(row, full) {
  const o = {
    id: String(wrc_(row, '受付ID')), time: wrc_(row, '日時'), kind: wrKindCode_(wrc_(row, '種類')), setId: String(wrc_(row, '問題ID') || ''),
    title: String(wrc_(row, 'タイトル') || ''), status: String(wrc_(row, '状態') || ''), words: numOrNull_(wrc_(row, '語数')),
    score: numOrNull_(wrc_(row, '点数（0〜5）')), band: numOrNull_(wrc_(row, 'バンド目安（1〜6）'))
  };
  if (!full) return o;
  o.prompt = String(wrc_(row, '問題文') || '');
  o.answer = String(wrc_(row, 'あなたの答え') || '');
  o.seconds = numOrNull_(wrc_(row, 'かかった時間（秒）'));
  o.timedOut = String(wrc_(row, '時間切れ') || '') !== '';
  o.content = numOrNull_(wrc_(row, '内容'));
  o.range = numOrNull_(wrc_(row, '表現の幅'));
  o.accuracy = numOrNull_(wrc_(row, '正確さ'));
  o.register = numOrNull_(wrc_(row, '丁寧さ・形式（メールだけ）'));
  o.comment = String(wrc_(row, 'コメント') || '');
  o.corrections = String(wrc_(row, '訂正（元 → 直し（理由））') || '');
  o.corrected = String(wrc_(row, '直した全文') || '');
  o.model = String(wrc_(row, '模範解答') || '');
  o.nextFocus = String(wrc_(row, '次に意識すること') || '');
  o.scoredAt = wrc_(row, '採点日時') || '';
  o.threadId = String(wrc_(row, 'スレッドID') || '');
  o.balance = String(wrc_(row, '語数の配分') || '');
  return o;
}
function wordCount_(text) { return (String(text || '').match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []).length; }

/** アプリから届いた Writing の答えを「採点待ち」で入れます（同じ受付IDは1回だけ） */
function saveWriting_(s) {
  s = s || {};
  const id = String(s.id || '').trim().toUpperCase();
  if (!WR_SESSION_RE.test(id)) return { ok: false, version: VERSION, error: 'BAD_SESSION' };
  const answer = String(s.answer || '').replace(/\r\n?/g, '\n').trim();
  const data = wrRows_();
  if (wrIndex_(data.rows, id) >= 0) return { ok: true, version: VERSION, id: id, saved: 0 };
  let t = new Date(s.time || Date.now());
  if (isNaN(t.getTime())) t = new Date();
  const row = WR_HEADERS.map(function () { return ''; });
  const put = function (name, v) { row[WR[name] - 1] = v; };
  put('受付ID', id);
  put('日時', t);
  put('種類', s.kind === 'discussion' ? WR_KIND.discussion : WR_KIND.email);
  put('問題ID', safe_(String(s.setId || '').trim().toUpperCase()));
  put('タイトル', safe_(s.title));
  put('問題文', bigText_(s.prompt, 8000));
  put('あなたの答え', bigText_(answer, 12000));
  put('語数', wordCount_(answer));
  put('かかった時間（秒）', numOrNull_(s.seconds) === null ? '' : Math.round(Number(s.seconds)));
  put('時間切れ', s.timedOut === true ? '時間切れ' : '');
  // 何も書いていない答えは、AI に送らずに 0 点にします
  if (!answer) {
    put('状態', IV_STATUS.DONE);
    put('点数（0〜5）', 0);
    put('バンド目安（1〜6）', 1);
    put('コメント', '何も書かれていなかったので、0点です。時間内に、短くても文を書いて出しましょう。');
    put('採点日時', new Date());
  } else put('状態', IV_STATUS.WAIT);
  appendRows_(data.sh, [row], WR_HEADERS.length);
  return { ok: true, version: VERSION, id: id, saved: 1 };
}
function readWritingSession_(id) {
  const data = wrRows_();
  const i = wrIndex_(data.rows, String(id || '').trim().toUpperCase());
  return i < 0 ? null : wrObject_(data.rows[i], true);
}
function listWritings_(limit, kind) {
  const rows = wrRows_().rows.filter(function (r) { return String(wrc_(r, '受付ID')).trim() && (!kind || wrKindCode_(wrc_(r, '種類')) === kind); });
  return rows.slice(-Math.max(1, Math.min(limit, 100))).reverse().map(function (r) { return wrObject_(r, false); });
}
function countWritingWaiting_() {
  return wrRows_().rows.filter(function (r) { return String(wrc_(r, '状態')) === IV_STATUS.WAIT; }).length;
}
/** いちばん古い「採点待ち」（または止まったままの「採点中」）を1件わたし、「採点中」にします */
function claimWriting_() {
  const data = wrRows_();
  const now = new Date();
  let pick = -1;
  let waiting = 0;
  data.rows.forEach(function (r, i) {
    if (!String(wrc_(r, '受付ID')).trim()) return;
    const st = String(wrc_(r, '状態'));
    let ready = st === IV_STATUS.WAIT;
    if (st === IV_STATUS.WORK) {
      const since = wrc_(r, '採点日時');
      const t = since instanceof Date ? since : new Date(since);
      ready = isNaN(t.getTime()) || (now - t) > IV_STALE_MINUTES * 60000;
    }
    if (!ready) return;
    if (pick < 0) pick = i; else waiting++;
  });
  if (pick < 0) return { ok: true, version: VERSION, session: null, pending: 0 };
  data.sh.getRange(pick + 2, WR['状態']).setValue(IV_STATUS.WORK);
  data.sh.getRange(pick + 2, WR['採点日時']).setValue(now);
  return { ok: true, version: VERSION, session: wrObject_(data.rows[pick], true), pending: waiting };
}
function saveWritingResult_(id, result, threadId) {
  const data = wrRows_();
  const i = wrIndex_(data.rows, id);
  if (i < 0) return { ok: false, version: VERSION, error: 'NOT_FOUND' };
  result = result || {};
  const row = data.rows[i].slice();
  const put = function (name, v) { row[WR[name] - 1] = v; };
  const fixes = Array.isArray(result.corrections) ? result.corrections.map(function (c) {
    return String(c.from || '').replace(/\s+/g, ' ').trim() + ' → ' + String(c.to || '').replace(/\s+/g, ' ').trim() + (c.why ? '（' + String(c.why).replace(/\s+/g, ' ').trim() + '）' : '');
  }).join('\n') : String(result.corrections || '');
  put('状態', IV_STATUS.DONE);
  put('点数（0〜5）', clampScore_(result.score, 0, 5));
  put('バンド目安（1〜6）', clampScore_(result.band, 1, 6));
  put('内容', clampScore_(result.content, 0, 5));
  put('表現の幅', clampScore_(result.range, 0, 5));
  put('正確さ', clampScore_(result.accuracy, 0, 5));
  put('丁寧さ・形式（メールだけ）', wrKindCode_(wrc_(row, '種類')) === 'email' ? clampScore_(result.register, 0, 5) : '');
  put('コメント', longText_(result.comment));
  put('訂正（元 → 直し（理由））', bigText_(fixes, 30000));
  put('直した全文', bigText_(result.corrected, 12000));
  put('模範解答', bigText_(result.model, 12000));
  put('次に意識すること', longText_(result.nextFocus));
  put('採点日時', new Date());
  put('スレッドID', longText_(threadId));
  put('語数の配分', longText_(result.balance));   // v7.0：「イントロ 25｜指示1 24｜指示2 26｜指示3 25｜結び 20」（採点プログラム v1.7 から）
  data.sh.getRange(i + 2, 1, 1, WR_HEADERS.length).setValues([row]);
  return { ok: true, version: VERSION, id: id, saved: 1 };
}
function failWriting_(id, message) {
  const data = wrRows_();
  const i = wrIndex_(data.rows, id);
  if (i < 0) return { ok: false, version: VERSION, error: 'NOT_FOUND' };
  data.sh.getRange(i + 2, WR['状態']).setValue(IV_STATUS.ERR);
  data.sh.getRange(i + 2, WR['コメント']).setValue(longText_('採点できませんでした：' + message));
  data.sh.getRange(i + 2, WR['採点日時']).setValue(new Date());
  return { ok: true, version: VERSION, id: id };
}
function retryWriting_(id) {
  const data = wrRows_();
  const i = wrIndex_(data.rows, String(id || '').trim().toUpperCase());
  if (i < 0) return { ok: false, version: VERSION, error: 'NOT_FOUND' };
  if (String(wrc_(data.rows[i], '状態')) === IV_STATUS.DONE) return { ok: true, version: VERSION, id: id, status: IV_STATUS.DONE };
  data.sh.getRange(i + 2, WR['状態']).setValue(IV_STATUS.WAIT);
  data.sh.getRange(i + 2, WR['コメント']).setValue('');
  return { ok: true, version: VERSION, id: id, status: IV_STATUS.WAIT };
}
/** メニュー：「エラー」になった Writing の答えを「採点待ち」に戻します */
function retryWritingErrors() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const data = wrRows_();
  let n = 0;
  data.rows.forEach(function (r, i) {
    if (String(wrc_(r, '状態')) !== IV_STATUS.ERR) return;
    data.sh.getRange(i + 2, WR['状態']).setValue(IV_STATUS.WAIT);
    data.sh.getRange(i + 2, WR['コメント']).setValue('');
    n++;
  });
  n += retryPhraseErrors_();   // v7.1：Email Phrases の文も
  const msg = n + ' 件を「採点待ち」に戻しました。採点プログラムが動いていれば、まもなく採点されます。';
  ss.toast(msg, 'En Skill Enhancer', 10);
  Logger.log(msg);
}

// ───── v7.1 Email Phrases（メールの一文）─────
// 「教授（フォーマル）に『再テストをお願いできないでしょうか？』と伝えたいとき、メールにどう書く？」のような問題に、
// 英語の1文で答えます。問題はシート「Email Phrases問題」、書いた文は「Email Phrasesの回答」（1行に1文）。
// アプリは3文ずつ（v7.6 から回数の上限なし。まだ見ていない解説があるうちに先へ書けるのは3文まで）送り、採点プログラム（v1.8）が3文をまとめて Claude に見せて、
// 判定（完ぺき／通じる／直そう）・直した文・訂正・レベルアップ・ほかの言い方・ポイントを書き込みます。
function epRegister_(v) {
  const s = String(v || '').trim().toLowerCase();
  return /カジュアル|casual|くだけ|友だち|友達/.test(s) ? 'casual' : 'formal';
}
function ensurePhraseSheet_(ss) {
  return taskSheet_(ss, EP_SHEET, EP_HEADERS, '#f3ead8', [170, 220, 170, 420, 380, 170], 2);
}
function readPhrases_() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(EP_SHEET);
  if (!sh || sh.getLastRow() < 2) return [];
  const re = plainIdRe_('E');
  return sh.getRange(2, 1, sh.getLastRow() - 1, EP_HEADERS.length).getDisplayValues()
    .map(function (r) {
      const id = String(r[0]).trim().toUpperCase();
      return {
        id: id, to: String(r[1]).replace(/\s+/g, ' ').trim() || '相手', register: epRegister_(r[2]),
        intent: String(r[3]).replace(/\s+/g, ' ').trim(), scene: String(r[4]).replace(/\s+/g, ' ').trim(), type: String(r[5]).replace(/\s+/g, ' ').trim()
      };
    })
    .filter(function (x) { return re.test(x.id) && x.intent; });
}
function ensurePhraseAnswerSheet_(ss) {
  const old = ss.getSheetByName(EP_A_SHEET);
  const fresh = !old || old.getLastRow() === 0;
  const sh = taskSheet_(ss, EP_A_SHEET, EP_A_HEADERS, '#f3ead8', EP_A_WIDTHS, 1);
  if (fresh) {
    sh.getRange('B2:B').setNumberFormat('yyyy/mm/dd hh:mm:ss');
    sh.getRange('R2:R').setNumberFormat('yyyy/mm/dd hh:mm:ss');
  }
  return sh;
}
function epRows_() {
  const sh = ensurePhraseAnswerSheet_(SpreadsheetApp.getActiveSpreadsheet());
  const last = sh.getLastRow();
  return { sh: sh, rows: last < 2 ? [] : sh.getRange(2, 1, last - 1, EP_A_HEADERS.length).getValues() };
}
function epc_(row, name) { return row[EP[name] - 1]; }
function epId_(row) { return String(epc_(row, '受付ID')).trim(); }
function epVerdictCode_(v) {
  const s = String(v || '').trim();
  for (const k in EP_VERDICT) { if (EP_VERDICT[k] === s) return k; }
  return '';
}
function epItem_(row) {
  return {
    n: Number(epc_(row, '番号')) || 0, setId: String(epc_(row, '問題ID') || ''), to: String(epc_(row, '相手') || ''),
    register: epRegister_(epc_(row, '丁寧さ')), intent: String(epc_(row, '言いたいこと') || ''), scene: String(epc_(row, '場面') || ''),
    answer: String(epc_(row, 'あなたの文') || ''), status: String(epc_(row, '状態') || ''), verdict: epVerdictCode_(epc_(row, '判定')),
    corrected: String(epc_(row, '直した文') || ''), corrections: String(epc_(row, '訂正（元 → 直し（理由））') || ''),
    levelup: String(epc_(row, 'レベルアップ') || ''), alt: String(epc_(row, 'ほかの言い方') || ''), point: String(epc_(row, 'ポイント') || '')
  };
}
// 1回分（受付IDが同じ行）の状態：エラーが1つでもあればエラー、全部済みなら採点済み、1つでも採点中なら採点中
function epStatus_(items) {
  if (items.some(function (x) { return x.status === IV_STATUS.ERR; })) return IV_STATUS.ERR;
  if (items.every(function (x) { return x.status === IV_STATUS.DONE; })) return IV_STATUS.DONE;
  if (items.some(function (x) { return x.status === IV_STATUS.WORK; })) return IV_STATUS.WORK;
  return IV_STATUS.WAIT;
}
/** アプリから届いた1回分（ふつう3文）を「採点待ち」で入れます（同じ受付IDは1回だけ） */
function savePhraseBatch_(b) {
  b = b || {};
  const id = String(b.id || '').trim().toUpperCase();
  if (!EP_BATCH_RE.test(id)) return { ok: false, version: VERSION, error: 'BAD_BATCH' };
  const items = Array.isArray(b.items) ? b.items.slice(0, 6) : [];
  if (!items.length) return { ok: false, version: VERSION, error: 'EMPTY' };
  const data = epRows_();
  if (data.rows.some(function (r) { return epId_(r) === id; })) return { ok: true, version: VERSION, id: id, saved: 0 };
  let t = new Date(b.time || Date.now());
  if (isNaN(t.getTime())) t = new Date();
  const rows = items.map(function (it, k) {
    it = it || {};
    const row = EP_A_HEADERS.map(function () { return ''; });
    const put = function (name, v) { row[EP[name] - 1] = v; };
    const answer = bigText_(String(it.answer || '').replace(/\s+/g, ' ').trim(), 2000);
    put('受付ID', id);
    put('日時', t);
    put('回のID', safe_(String(b.round || '').trim().toUpperCase()));
    put('番号', k + 1);
    put('問題ID', safe_(String(it.setId || '').trim().toUpperCase()));
    put('相手', safe_(it.to));
    put('丁寧さ', it.register === 'casual' ? 'カジュアル' : 'フォーマル');
    put('言いたいこと', safe_(it.intent));
    put('場面', safe_(it.scene));
    put('あなたの文', answer);
    if (!answer) {   // 何も書いていない文は、AI に送らずに「直そう」にします
      put('状態', IV_STATUS.DONE);
      put('判定', EP_VERDICT.fix);
      put('ポイント', '何も書かれていませんでした。短くても、英語で1文書いてみましょう。');
      put('採点日時', new Date());
    } else put('状態', IV_STATUS.WAIT);
    return row;
  });
  appendRows_(data.sh, rows, EP_A_HEADERS.length);
  return { ok: true, version: VERSION, id: id, saved: rows.length };
}
function epBatchOf_(rows, id) {
  const mine = rows.filter(function (r) { return epId_(r) === id; });
  if (!mine.length) return null;
  const items = mine.map(epItem_).sort(function (a, b) { return a.n - b.n; });
  return { id: id, time: epc_(mine[0], '日時'), round: String(epc_(mine[0], '回のID') || ''), status: epStatus_(items), items: items };
}
function readPhraseBatch_(id) {
  return epBatchOf_(epRows_().rows, String(id || '').trim().toUpperCase());
}
function listPhraseBatches_(limit) {
  const rows = epRows_().rows;
  const order = [];
  const seen = {};
  rows.forEach(function (r) { const id = epId_(r); if (id && !seen[id]) { seen[id] = true; order.push(id); } });
  return order.slice(-Math.max(1, Math.min(limit, 50))).reverse().map(function (id) {
    const b = epBatchOf_(rows, id);
    return { id: b.id, time: b.time, round: b.round, status: b.status,
      verdicts: b.items.map(function (x) { return x.verdict; }), intents: b.items.map(function (x) { return x.intent; }) };
  });
}
/** いちばん古い「採点待ち」（または止まったままの「採点中」）の1回分をわたし、その行を「採点中」にします */
function claimPhrase_() {
  const data = epRows_();
  const now = new Date();
  const ready = function (r) {
    const st = String(epc_(r, '状態'));
    if (st === IV_STATUS.WAIT) return true;
    if (st !== IV_STATUS.WORK) return false;
    const since = epc_(r, '採点日時');
    const t = since instanceof Date ? since : new Date(since);
    return isNaN(t.getTime()) || (now - t) > IV_STALE_MINUTES * 60000;
  };
  let id = '';
  const others = {};
  data.rows.forEach(function (r) {
    if (!epId_(r) || !ready(r)) return;
    if (!id) id = epId_(r); else if (epId_(r) !== id) others[epId_(r)] = true;
  });
  if (!id) return { ok: true, version: VERSION, batch: null, pending: 0 };
  const items = [];
  data.rows.forEach(function (r, i) {
    if (epId_(r) !== id || !ready(r)) return;
    data.sh.getRange(i + 2, EP['状態']).setValue(IV_STATUS.WORK);
    data.sh.getRange(i + 2, EP['採点日時']).setValue(now);
    const it = epItem_(r);
    items.push({ n: it.n, setId: it.setId, to: it.to, register: it.register, intent: it.intent, scene: it.scene, answer: it.answer });
  });
  return { ok: true, version: VERSION, batch: { id: id, items: items }, pending: Object.keys(others).length };
}
function savePhraseResult_(id, items) {
  const data = epRows_();
  const byN = {};
  (Array.isArray(items) ? items : []).forEach(function (x) { if (x && Number(x.n)) byN[Number(x.n)] = x; });
  let saved = 0;
  let found = false;
  data.rows.forEach(function (r, i) {
    if (epId_(r) !== id) return;
    found = true;
    const x = byN[Number(epc_(r, '番号'))];
    if (!x || String(epc_(r, '状態')) === IV_STATUS.DONE) return;
    const row = r.slice();
    const put = function (name, v) { row[EP[name] - 1] = v; };
    const fixes = Array.isArray(x.corrections) ? x.corrections.map(function (c) {
      return String(c.from || '').replace(/\s+/g, ' ').trim() + ' → ' + String(c.to || '').replace(/\s+/g, ' ').trim() + (c.why ? '（' + String(c.why).replace(/\s+/g, ' ').trim() + '）' : '');
    }).join('\n') : String(x.corrections || '');
    put('状態', IV_STATUS.DONE);
    put('判定', EP_VERDICT[x.verdict] || EP_VERDICT.fix);
    put('直した文', bigText_(x.corrected, 2000));
    put('訂正（元 → 直し（理由））', bigText_(fixes, 5000));
    put('レベルアップ', bigText_(x.verdict === 'perfect' ? '' : x.levelup, 2000));
    put('ほかの言い方', bigText_(x.alt, 2000));
    put('ポイント', longText_(x.point));
    put('採点日時', new Date());
    data.sh.getRange(i + 2, 1, 1, EP_A_HEADERS.length).setValues([row]);
    saved++;
  });
  if (!found) return { ok: false, version: VERSION, error: 'NOT_FOUND' };
  return { ok: true, version: VERSION, id: id, saved: saved };
}
function failPhrase_(id, message) {
  const data = epRows_();
  let found = false;
  data.rows.forEach(function (r, i) {
    if (epId_(r) !== id) return;
    found = true;
    if (String(epc_(r, '状態')) === IV_STATUS.DONE) return;
    data.sh.getRange(i + 2, EP['状態']).setValue(IV_STATUS.ERR);
    data.sh.getRange(i + 2, EP['ポイント']).setValue(longText_('採点できませんでした：' + message));
    data.sh.getRange(i + 2, EP['採点日時']).setValue(new Date());
  });
  return found ? { ok: true, version: VERSION, id: id } : { ok: false, version: VERSION, error: 'NOT_FOUND' };
}
function retryPhrase_(id) {
  id = String(id || '').trim().toUpperCase();
  const data = epRows_();
  let n = 0;
  let found = false;
  data.rows.forEach(function (r, i) {
    if (epId_(r) !== id) return;
    found = true;
    if (String(epc_(r, '状態')) !== IV_STATUS.ERR) return;
    data.sh.getRange(i + 2, EP['状態']).setValue(IV_STATUS.WAIT);
    data.sh.getRange(i + 2, EP['ポイント']).setValue('');
    n++;
  });
  return found ? { ok: true, version: VERSION, id: id, retried: n } : { ok: false, version: VERSION, error: 'NOT_FOUND' };
}
function countPhraseWaiting_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss.getSheetByName(EP_A_SHEET)) return 0;
  const ids = {};
  epRows_().rows.forEach(function (r) { if (String(epc_(r, '状態')) === IV_STATUS.WAIT) ids[epId_(r)] = true; });
  return Object.keys(ids).length;
}
function retryPhraseErrors_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss.getSheetByName(EP_A_SHEET)) return 0;
  const data = epRows_();
  let n = 0;
  data.rows.forEach(function (r, i) {
    if (String(epc_(r, '状態')) !== IV_STATUS.ERR) return;
    data.sh.getRange(i + 2, EP['状態']).setValue(IV_STATUS.WAIT);
    data.sh.getRange(i + 2, EP['ポイント']).setValue('');
    n++;
  });
  return n;
}

// ───── 新しいタスクのシートの用意・チェック・サンプル ─────

const TASK_KEYS = ['response', 'conversation', 'daily', 'build', 'email', 'discussion', 'phrase'];
function taskInfo_(kind) {
  return {
    response: { name: RS_SHEET, ensure: ensureResponseSheet_, width: RS_HEADERS.length, key: 1 },
    conversation: { name: QZ_KINDS.conversation.sheet, ensure: function (ss) { return ensureQuizSheet_(ss, 'conversation'); }, width: QZ_HEADERS.length, key: 2 },
    daily: { name: QZ_KINDS.daily.sheet, ensure: function (ss) { return ensureQuizSheet_(ss, 'daily'); }, width: QZ_HEADERS.length, key: 2 },
    build: { name: BS_SHEET, ensure: ensureBuildSheet_, width: BS_HEADERS.length, key: 2 },
    email: { name: EM_SHEET, ensure: ensureEmailSheet_, width: EM_HEADERS.length, key: 1 },
    discussion: { name: DC_SHEET, ensure: ensureDiscussionSheet_, width: DC_HEADERS.length, key: 3 },
    phrase: { name: EP_SHEET, ensure: ensurePhraseSheet_, width: EP_HEADERS.length, key: 3 }
  }[kind];
}
/** 6つのシートのIDをそろえます（つけた数を返します）。シートがまだないものは作りません */
function prepareTasks_(ss) {
  let n = 0;
  const get = function (name) { return ss.getSheetByName(name); };
  let sh = get(RS_SHEET);
  if (sh) n += assignPlainIds_(sh, 'R', 2, RS_HEADERS.length);
  sh = get(BS_SHEET);
  if (sh) n += prepareBuilds_(sh).ids;
  sh = get(EM_SHEET);
  if (sh) n += assignPlainIds_(sh, 'M', 3, EM_HEADERS.length);
  sh = get(DC_SHEET);
  if (sh) n += assignPlainIds_(sh, 'U', 4, DC_HEADERS.length);
  sh = get(EP_SHEET);
  if (sh) n += assignPlainIds_(sh, 'E', 4, EP_HEADERS.length);
  return n;
}
/** サンプルのうち、まだない問題を足します（足した数を返します） */
function addTaskSamples_(kind) {
  const info = taskInfo_(kind);
  const list = TASK_SAMPLES[kind];
  if (!info || !Array.isArray(list)) return 0;
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = info.ensure(ss);
  const last = sh.getLastRow();
  const have = {};
  const norm = function (v) { return String(v).replace(/\s+/g, ' ').trim().toLowerCase(); };
  if (last >= 2) sh.getRange(2, info.key + 1, last - 1, 1).getDisplayValues().forEach(function (r) { have[norm(r[0])] = true; });
  const rows = [];
  list.forEach(function (x) {
    if (have[norm(x[info.key])]) return;
    const row = x.slice(0, info.width);
    while (row.length < info.width) row.push('');
    rows.push(row);
  });
  appendRows_(sh, rows, info.width);
  if (kind === 'conversation' || kind === 'daily') assignQuizIds_(sh, kind); else prepareTasks_(ss);
  return rows.length;
}
/** メニュー：6つのタスクのサンプル問題を入れます（もう入っているものは入れません） */
function addTaskSamples() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const lock = LockService.getScriptLock();
  const parts = [];
  try {
    lock.waitLock(20000);
    TASK_KEYS.forEach(function (k) {
      const n = addTaskSamples_(k);
      if (n) parts.push('「' + taskInfo_(k).name + '」に ' + n + ' 問');
    });
  } finally {
    try { lock.releaseLock(); } catch (ignore) {}
  }
  const msg = parts.length ? 'サンプルを入れました：' + parts.join('、') + '。' : 'サンプルは、もう全部入っています。';
  ss.toast(msg, 'En Skill Enhancer', 10);
  Logger.log(msg);
}
/** メニュー：新しいタスクのシートにIDをつけ、Build a Sentence のチェック欄を書きます */
function checkTasks() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let n = prepareTasks_(ss);
  ['conversation', 'daily'].forEach(function (k) {
    const sh = ss.getSheetByName(QZ_KINDS[k].sheet);
    if (sh) n += assignQuizIds_(sh, k);
  });
  const bs = ss.getSheetByName(BS_SHEET);
  const b = bs ? prepareBuilds_(bs) : { rows: 0, bad: 0 };
  const msg = n + ' 問にIDをつけました。Build a Sentence：' + b.rows + ' 問' + (b.bad ? '（直したほうがよい問題が ' + b.bad + ' 問。H列を見てください）' : '') + '。';
  ss.toast(msg, 'En Skill Enhancer', 10);
  Logger.log(msg);
}

/** アプリで ★ をつけた・外した語を、シート「単語帳」に書きます */
function wordStars_(items) {
  const list = Array.isArray(items) ? items.slice(0, 200) : [];
  const data = readWordRows_();
  const at = {};
  data.rows.forEach(function (r, i) { const id = wordIdOf_(r); if (id) at[id] = i; });
  let saved = 0;
  const ids = [];
  list.forEach(function (x) {
    const id = String((x && x.id) || '').trim().toUpperCase();
    if (!id) return;
    ids.push(id);
    const i = at[id];
    if (i === undefined) return;
    data.sh.getRange(i + 2, WB['★（お気に入り）']).setValue(x.star === true ? '★' : '');
    saved++;
  });
  return { ok: true, version: VERSION, saved: saved, ids: ids };
}
function starCell_(v) { return /^(★|☆彡|1|true|yes|y|○|〇|◯)$/i.test(String(v || '').trim()); }

// ───── v8.1 フラッシュカード ─────
// アプリが、めくったカード1枚ごとに { rid, id, time, card: { n, ef, iv, next, q, last, first, total, miss }, log: {…} } を送ります。
// 予定（間隔・次の日など）はアプリが決め、ここは「単語帳」のカードの列に書き、「フラッシュカードの記録」に1行足すだけです。
// 同じ記録ID（rid）は1回だけ。ほかの端末であとからめくった結果がシートにあれば、カードの列はそちらを残します（記録は足します）。
/** 単語帳の1行 → カード（めくったことがなければ null） */
function cardOf_(r) {
  const total = int_(wcol_(r, FC_COLS.total), 0, 1e6);
  const next = dateCell_(wcol_(r, FC_COLS.next));
  if (!total && !next) return null;
  const ef = Number(wcol_(r, FC_COLS.ef));
  const qv = wcol_(r, FC_COLS.q);
  return {
    n: int_(wcol_(r, FC_COLS.n), 0, 9999), ef: !ef || isNaN(ef) ? 2.5 : Math.min(5, Math.max(1.3, Math.round(ef * 100) / 100)),
    iv: int_(wcol_(r, FC_COLS.iv), 0, 36500), next: next,
    q: qv === '' || qv === null || qv === undefined || isNaN(Number(qv)) ? null : int_(qv, 0, 5),
    last: isoCell_(wcol_(r, FC_COLS.last)), first: dateCell_(wcol_(r, FC_COLS.first)), total: total, miss: int_(wcol_(r, FC_COLS.miss), 0, 1e6)
  };
}
function ensureCardLogSheet_(ss) {
  let sh = ss.getSheetByName(FC_LOG_SHEET);
  if (!sh) {
    sh = ss.insertSheet(FC_LOG_SHEET);
    try {   // 「単語帳の記録」の次に並べます
      const names = ss.getSheets().map(function (s) { return s.getName(); });
      const at = names.indexOf(WB_LOG_SHEET);
      if (at >= 0) { ss.setActiveSheet(sh); ss.moveActiveSheet(at + 2); }
    } catch (ignore) {}
  }
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, FC_LOG_HEADERS.length).setValues([FC_LOG_HEADERS]).setFontWeight('bold').setBackground('#efe8fb');
    sh.setFrozenRows(1);
    FC_LOG_WIDTHS.forEach(function (w, i) { sh.setColumnWidth(i + 1, w); });
    sh.getRange('A2:A').setNumberFormat('yyyy/mm/dd hh:mm:ss');
    sh.getRange('O2:O').setNumberFormat('yyyy/mm/dd');
  }
  return sh;
}
function fcSec_(ms) {
  const n = Number(ms);
  return ms === null || ms === undefined || ms === '' || isNaN(n) || n < 0 ? '' : Math.round(Math.min(n, 600000) / 100) / 10;
}
function cardProgress_(items) {
  const list = Array.isArray(items) ? items.slice(0, 100) : [];
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const log = ensureCardLogSheet_(ss);
  const seen = {};
  const lastRow = log.getLastRow();
  if (lastRow >= 2) {
    const from = Math.max(2, lastRow - 5000);
    log.getRange(from, FC_LOG_HEADERS.length, lastRow - from + 1, 1).getValues().forEach(function (r) { seen[String(r[0])] = true; });
  }
  const data = readWordRows_();
  const at = {};
  data.rows.forEach(function (r, i) { const id = wordIdOf_(r); if (id) at[id] = i; });
  const c0 = WB[FC_COLS.n];   // カードの9列は並んでいます（n, ef, iv, next, q, last, first, total, miss の順）
  const ids = [];
  const logRows = [];
  let saved = 0;
  list.forEach(function (it) {
    it = it || {};
    const rid = String(it.rid || '').trim();
    if (!FC_RID_RE.test(rid)) return;
    ids.push(rid);
    if (seen[rid]) return;   // 送り直し
    seen[rid] = true;
    const id = String(it.id || '').trim().toUpperCase();
    const c = it.card || {};
    const lg = it.log || {};
    let t = new Date(it.time || Date.now());
    if (isNaN(t.getTime())) t = new Date();
    const i = at[id];
    const row = i === undefined ? null : data.rows[i];
    if (row) {
      const prev = wcol_(row, FC_COLS.last);
      const pt = prev instanceof Date ? prev : (prev ? new Date(prev) : null);
      if (!pt || isNaN(pt.getTime()) || pt.getTime() <= t.getTime()) {
        const ef = Number(c.ef);
        const vals = [int_(c.n, 0, 9999), !ef || isNaN(ef) ? 2.5 : Math.min(5, Math.max(1.3, Math.round(ef * 100) / 100)), int_(c.iv, 0, 36500),
          dateFrom_(c.next), int_(c.q, 0, 5), t, dateFrom_(c.first), int_(c.total, 0, 1e6), int_(c.miss, 0, 1e6)];
        data.sh.getRange(i + 2, c0, 1, vals.length).setValues([vals]);
        vals.forEach(function (v, k) { row[c0 - 1 + k] = v; });
        saved++;
      }
    }
    logRows.push([
      t, safe_(String(lg.session || '').slice(0, 60)), id, safe_(row ? wcol_(row, '英語') : String(lg.en || '')), safe_(row ? wcol_(row, '意味（日本語）') : ''),
      lg.book === 'phrase' ? 'フレーズ' : '単語', lg.front === 'ja' ? '意味→英語' : '英語→意味', fcSec_(lg.reveal), fcSec_(lg.press),
      lg.known === true ? '覚えてた' : '覚えてない', int_(lg.q, 0, 5), fcSec_(lg.base), int_(lg.nth, 1, 99),
      int_(c.iv, 0, 36500), dateFrom_(c.next), rid
    ]);
  });
  appendRows_(log, logRows, FC_LOG_HEADERS.length);
  return { ok: true, version: VERSION, saved: saved, logged: logRows.length, ids: ids };
}

// ───── v8.3 隠す意味・単語帳から消す ─────
/** 意味を「；」（大きな区切り）と「、」（小さな区切り）で分けた、1つ1つの意味（（ ）「」の中では分けません） */
function meaningParts_(ja) {
  const out = [];
  let cur = '', depth = 0;
  const push = function () { const t = cur.trim(); if (t) out.push(t); cur = ''; };
  String(ja || '').split('').forEach(function (ch) {
    if ('（(「『【［[〔'.indexOf(ch) >= 0) depth++;
    else if ('）)」』】］]〕'.indexOf(ch) >= 0) depth = Math.max(0, depth - 1);
    if (!depth && '；;、，,'.indexOf(ch) >= 0) push(); else cur += ch;
  });
  push();
  return out;
}
/** 隠す意味（いまの意味にあるものだけ。全部は隠しません） */
function hideOf_(r) {
  const parts = meaningParts_(wcol_(r, '意味（日本語）'));
  const want = String(wcol_(r, WB_HIDE_COL) || '').split(/[；;\n]/).map(function (t) { return t.trim(); }).filter(Boolean);
  const hide = parts.filter(function (p, i) { return want.indexOf(p) >= 0 && parts.indexOf(p) === i; });
  return hide.length >= parts.length ? [] : hide;
}
function removedRow_(r) { const v = wcol_(r, WB_REMOVED_COL); return v instanceof Date || !!String(v || '').trim(); }
/** [{ id, hide?: ['化学物質'], removed?: true | false }]：隠す意味を書く（いまの意味にないもの・全部を隠すものは書きません）、
 *  単語帳から消す（日時を入れる）／戻す（空にする）。同じものを何回送っても同じ結果です */
function wordMarks_(items) {
  const list = Array.isArray(items) ? items.slice(0, 100) : [];
  const data = readWordRows_();
  const at = {};
  data.rows.forEach(function (r, i) { const id = wordIdOf_(r); if (id) at[id] = i; });
  const results = list.map(function (it) {
    it = it || {};
    const id = String(it.id || '').trim().toUpperCase();
    const i = at[id];
    if (i === undefined) return { id: id, status: 'gone' };
    const row = data.rows[i];
    const out = { id: id, status: 'ok' };
    if (Array.isArray(it.hide)) {
      const parts = meaningParts_(wcol_(row, '意味（日本語）'));
      const hide = parts.filter(function (p, k) { return it.hide.map(String).indexOf(p) >= 0 && parts.indexOf(p) === k; });
      if (hide.length >= parts.length && parts.length) out.status = 'all';   // 全部は隠しません（1つは出します）
      else {
        const v = safe_(hide.join('；'));
        data.sh.getRange(i + 2, WB[WB_HIDE_COL]).setValue(v);
        row[WB[WB_HIDE_COL] - 1] = v;
        out.hide = hide;
      }
    }
    if (it.removed === true || it.removed === false) {
      const v = it.removed ? (removedRow_(row) ? wcol_(row, WB_REMOVED_COL) : new Date()) : '';
      data.sh.getRange(i + 2, WB[WB_REMOVED_COL]).setValue(v);
      row[WB[WB_REMOVED_COL] - 1] = v;
      out.removed = it.removed;
    }
    return out;
  });
  return { ok: true, version: VERSION, results: results };
}

// ───── v7.0 ホームの記録（action=stats）─────
// アプリのホームと、各セクション（Reading・Listening・Writing・Speaking）の画面に出す記録を、
// 記録のシートからまとめて返します。シートは読むだけで、何も書きかえません。
// 日付はスクリプトのタイムゾーン（ふつうは日本時間）で数えます。
//   tasks：練習の種類ごと（アプリの画面の名前）に、解いた問題のID・回数・問題数・正解数・点数
//   days ：日ごとに、種類ごとの回数・問題数・正解数・点数（最近 STATS_DAYS 日ぶん）
//   scores：Writing とインタビューの点数の流れ（いつ・何の・何点）
const STATS_DAYS = 120;
const STATS_QZ_TASK = [
  // 「聞き取り・読解の記録」の種類 → アプリの画面
  [/^アナウンス/, 'announce'], [/^アカデミック.*読/, 'passage'], [/^アカデミック/, 'academic'],
  [/^会話/, 'convo'], [/^Daily Life/i, 'daily'], [/^応答/, 'response']
];
function statsTz_() {
  try { return Session.getScriptTimeZone() || 'Asia/Tokyo'; } catch (e) { return 'Asia/Tokyo'; }
}
function statsDay_(v, tz) {
  if (v === '' || v === null || v === undefined) return '';
  const t = v instanceof Date ? v : new Date(v);
  if (isNaN(t.getTime())) return '';
  return Utilities.formatDate(t, tz, 'yyyy-MM-dd');
}
// 見出しの名前で列を探して、2行目から下を読みます（列の順番が変わっていても読めるように）
function statsRows_(ss, name, wanted) {
  const sh = ss.getSheetByName(name);
  if (!sh || sh.getLastRow() < 2) return null;
  const width = sh.getLastColumn();
  const head = sh.getRange(1, 1, 1, width).getValues()[0].map(function (h) { return String(h).trim(); });
  const col = {};
  wanted.forEach(function (h) { col[h] = head.indexOf(h); });
  return { rows: sh.getRange(2, 1, sh.getLastRow() - 1, width).getValues(), col: col };
}
function readStats_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const tz = statsTz_();
  const today = statsDay_(new Date(), tz);
  const since = statsDay_(new Date(Date.now() - (STATS_DAYS - 1) * 86400000), tz);
  const tasks = {}, days = {}, scores = [];
  const task = function (k) { return tasks[k] || (tasks[k] = { done: {}, n: 0, q: 0, ok: 0, s: [], last: '' }); };
  const day = function (d, k) {
    const x = days[d] || (days[d] = {});
    return x[k] || (x[k] = { n: 0, q: 0, ok: 0, s: [] });
  };
  // 1件を足します：k 種類、d 日付、id 問題ID、n 回数、q 問題数、ok 正解数、s 点数（なければ null）
  const add = function (k, d, id, n, q, ok, s) {
    if (!d) return;
    const t = task(k);
    if (id) t.done[id] = true;
    t.n += n; t.q += q; t.ok += ok;
    if (s !== null && s !== undefined) t.s.push(s);
    if (d > t.last) t.last = d;
    if (d >= since) {
      const x = day(d, k);
      x.n += n; x.q += q; x.ok += ok;
      if (s !== null && s !== undefined) x.s.push(s);
    }
  };
  const cell = function (r, data, h) { const i = data.col[h]; return i >= 0 ? r[i] : ''; };
  const str = function (v) { return String(v === null || v === undefined ? '' : v).trim(); };

  // Listen & Repeat（記録）：1行が1文。◎ がパーフェクト
  let data = statsRows_(ss, LOG_SHEET_NAME, ['日時', '文ID', 'パーフェクト']);
  if (data) data.rows.forEach(function (r) {
    add('repeat', statsDay_(cell(r, data, '日時'), tz), str(cell(r, data, '文ID')), 1, 1, str(cell(r, data, 'パーフェクト')) === '◎' ? 1 : 0, null);
  });

  // インタビュー（インタビュー回答）：受付IDごとに1回。点数は「総合」
  data = statsRows_(ss, IV_A_SHEET, ['受付ID', '日時', '問題ID', '状態', '総合（0〜5）']);
  if (data) {
    const sessions = {}, order = [];
    data.rows.forEach(function (r) {
      const sid = str(cell(r, data, '受付ID'));
      if (!sid) return;
      let x = sessions[sid];
      if (!x) { x = sessions[sid] = { d: statsDay_(cell(r, data, '日時'), tz), id: str(cell(r, data, '問題ID')), q: 0, s: null }; order.push(sid); }
      x.q++;
      if (str(cell(r, data, '状態')) === IV_STATUS.DONE && numOrNull_(cell(r, data, '総合（0〜5）')) !== null) x.s = Number(cell(r, data, '総合（0〜5）'));
    });
    order.forEach(function (sid) {
      const x = sessions[sid];
      add('interview', x.d, x.id, 1, x.q, 0, x.s);
      if (x.s !== null && x.d) scores.push({ d: x.d, t: 'interview', s: x.s });
    });
  }

  // 選ぶ問題（聞き取り・読解の記録）：1行が1問。同じ回の行は、記録IDの「-」の前が同じ
  data = statsRows_(ss, QZ_LOG_SHEET, ['日時', '種類', '問題ID', '○×', '記録ID（自動）']);
  if (data) {
    const rounds = {};
    data.rows.forEach(function (r) {
      const label = str(cell(r, data, '種類'));
      let k = '';
      for (let i = 0; i < STATS_QZ_TASK.length; i++) { if (STATS_QZ_TASK[i][0].test(label)) { k = STATS_QZ_TASK[i][1]; break; } }
      if (!k) return;
      const d = statsDay_(cell(r, data, '日時'), tz);
      const rid = str(cell(r, data, '記録ID（自動）'));
      const round = k + '|' + (rid.indexOf('-') > 0 ? rid.slice(0, rid.lastIndexOf('-')) : rid || d);
      const first = !rounds[round];
      rounds[round] = true;
      add(k, d, str(cell(r, data, '問題ID')), first ? 1 : 0, 1, str(cell(r, data, '○×')) === '○' ? 1 : 0, null);
    });
  }

  // Complete the Words：1行が1セット（穴の数と正解数）
  data = statsRows_(ss, CW_LOG_SHEET, ['日時', '問題ID', '正解数', '穴の数']);
  if (data) data.rows.forEach(function (r) {
    add('complete', statsDay_(cell(r, data, '日時'), tz), str(cell(r, data, '問題ID')), 1,
      Number(cell(r, data, '穴の数')) || 0, Number(cell(r, data, '正解数')) || 0, null);
  });

  // Build a Sentence：1行が1文。同じ回の行は、記録IDの「-」の前が同じ
  data = statsRows_(ss, BS_LOG_SHEET, ['日時', '問題ID', '○×', '記録ID（自動）']);
  if (data) {
    const rounds = {};
    data.rows.forEach(function (r) {
      const d = statsDay_(cell(r, data, '日時'), tz);
      const rid = str(cell(r, data, '記録ID（自動）'));
      const round = rid.indexOf('-') > 0 ? rid.slice(0, rid.lastIndexOf('-')) : rid || d;
      const first = !rounds[round];
      rounds[round] = true;
      add('build', d, str(cell(r, data, '問題ID')), first ? 1 : 0, 1, str(cell(r, data, '○×')) === '○' ? 1 : 0, null);
    });
  }

  // Writing（ライティング回答）：1行が1通。点数は採点済みのものだけ
  data = statsRows_(ss, WR_SHEET, ['日時', '種類', '問題ID', '状態', '点数（0〜5）']);
  if (data) data.rows.forEach(function (r) {
    const k = str(cell(r, data, '種類')) === WR_KIND.discussion ? 'discuss' : 'email';
    const d = statsDay_(cell(r, data, '日時'), tz);
    const s = str(cell(r, data, '状態')) === IV_STATUS.DONE ? numOrNull_(cell(r, data, '点数（0〜5）')) : null;
    add(k, d, str(cell(r, data, '問題ID')), 1, 1, 0, s);
    if (s !== null && d) scores.push({ d: d, t: k, s: s });
  });

  // v7.1 Email Phrases（Email Phrasesの回答）：1行が1文。判定は 完ぺき=2・通じる=1・直そう=0 を点数の欄に入れ、
  // 通じる以上を正解として数えます（採点がまだの文は、書いた数にだけ入ります）
  data = statsRows_(ss, EP_A_SHEET, ['日時', '問題ID', '状態', '判定']);
  if (data) data.rows.forEach(function (r) {
    const v = str(cell(r, data, '状態')) === IV_STATUS.DONE ? { '完ぺき': 2, '通じる': 1, '直そう': 0 }[str(cell(r, data, '判定'))] : undefined;
    const scored = v !== undefined;
    add('phrase', statsDay_(cell(r, data, '日時'), tz), str(cell(r, data, '問題ID')), 1, scored ? 1 : 0, scored && v >= 1 ? 1 : 0, scored ? v : null);
  });

  // 単語帳（単語帳の記録）：1行が1語。タイピングの ○ を正解として数えます。
  // v7.5：スペリングなしの回（タイピングが空）は、4択のミスが 0 なら正解です
  // v8.0：タブが「フレーズ帳・」で始まる行は、フレーズ帳（phrasebook）として数えます
  data = statsRows_(ss, WB_LOG_SHEET, ['日時', '単語ID', 'タイピング', '4択のミス', 'タブ']);
  if (data) data.rows.forEach(function (r) {
    const typed = str(cell(r, data, 'タイピング'));
    const mcq = cell(r, data, '4択のミス');
    const ok = typed === '○' || (typed === '' && mcq !== '' && mcq !== null && Number(mcq) === 0);
    const book = /^フレーズ帳/.test(str(cell(r, data, 'タブ'))) ? 'phrasebook' : 'wordbook';
    add(book, statsDay_(cell(r, data, '日時'), tz), '', 1, 1, ok ? 1 : 0, null);   // 語のIDは送りません（多いので）
  });

  // v8.1 フラッシュカード（フラッシュカードの記録）：1行が1枚。「覚えてた」を正解として数えます
  data = statsRows_(ss, FC_LOG_SHEET, ['日時', '答え']);
  if (data) data.rows.forEach(function (r) {
    add('flashcards', statsDay_(cell(r, data, '日時'), tz), '', 1, 1, str(cell(r, data, '答え')) === '覚えてた' ? 1 : 0, null);
  });

  const out = {};
  Object.keys(tasks).forEach(function (k) {
    const t = tasks[k];
    out[k] = { done: Object.keys(t.done), n: t.n, q: t.q, ok: t.ok, s: t.s, last: t.last };
  });
  scores.sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0; });
  return { ok: true, version: VERSION, revision: REVISION, tz: tz, today: today, since: since, tasks: out, days: days, scores: scores };
}
