# 記事画像の仕様

相続した家を訪ねる、家財を手に取る、現況を見ながら考える、売却前に書類を開く場面を扱う。`ORIGINAL.md` の編集方針に沿い、暮らしの手元と自然光で場面を伝える。キャプションには生成画像であることを明記する。

## 先行4記事の配置とファイル

アイキャッチは4記事とも `.article-summary` の直後。本文の区切り画像は、前の節を閉じた後、次の `<section class="article-section">` の直前に置く。

| 記事 | 種別・配置 | 公開パス | alt | キャプション |
|---|---|---|---|---|
| 相続した家を売る前の確認 | アイキャッチ。結論の直後 | `/images/articles/inherited-house-before-sale/hero.webp`、`/images/articles/inherited-house-before-sale/hero-768.webp` | 実家の玄関近くの木の台で、鍵を手に取り封筒を開く手元 | 相続した家で、手元の鍵と書類を確かめる場面（生成画像） |
| 相続した家を売る前の確認 | 本文。「買う側が見る8項目」の後、「片付けと調査を同じ作業にしない」の直前 | `/images/articles/inherited-house-before-sale/section.webp` | 確認用の封筒と、布や木箱に入れた思い出の品を分けて並べる手元 | 確認する書類と思い出の品を分ける場面（生成画像） |
| 残置物がある家の売却 | アイキャッチ。結論の直後 | `/images/articles/remaining-items/hero.webp`、`/images/articles/remaining-items/hero-768.webp` | 食卓で額に入った家族写真を両手で持つ人 | 住んでいた人を思い出しながら、家に残った品を手に取る場面（生成画像） |
| 残置物がある家の売却 | 本文。「まず、家を見る」の後、「大切な物まで『残置物』にしない」の直前 | `/images/articles/remaining-items/section.webp` | 窓辺の棚に並ぶ写真アルバム、封筒、小さな箱 | 片付けに先立って確かめておきたい、写真や書類などの例（生成画像） |
| 現況のまま売却を考える | アイキャッチ。結論の直後 | `/images/articles/sell-as-is/hero.webp`、`/images/articles/sell-as-is/hero-768.webp` | 暮らしの跡が残る和室で、座卓の書類を前に座る人 | 家の現況を見ながら、どこに費用を掛けるか考える場面（生成画像） |
| 現況のまま売却を考える | 「考える順序を変える」の既存の番号付きカードを区切りに使う。本文画像の配置はなし。 | — | — | — |
| 売却・買取査定前の確認 | アイキャッチ。結論の直後 | `/images/articles/appraisal-check/hero.webp`、`/images/articles/appraisal-check/hero-768.webp` | 自宅の食卓で家に関する書類を広げる人 | 売却を考え始めたときに、手元にある資料を見直す場面（生成画像） |
| 売却・買取査定前の確認 | 本文。「あれば助かる昔の資料」の後、「話が進んだら、物件ごとに調査をつなぐ」の直前 | `/images/articles/appraisal-check/section.webp` | 書類のファイルを抱え、家の玄関の扉を開ける人 | 書類で分かることを整理したうえで、現地へ確認に向かう場面（生成画像） |

## 画像形式と読み込み

- アイキャッチは16:9のWebP。`hero.webp` は1200×675、`hero-768.webp` は768×432。`srcset` と `sizes` で画面幅と画素密度に応じて選び、通常読み込みにする。
- 本文の区切り画像は `section.webp`（960×540、WebP）。`loading="lazy"` と `decoding="async"` を指定する。
- `figure.article-figure` と `figcaption` を使用する。アイキャッチの最大幅は見出しと同じ800px、本文の区切り画像は640px。画像の `width`・`height` と同一比率の配信候補で縦の領域を確保する。CSSは `width: 100%` と `height: auto` で縮小し、見出し前の間隔には既存のセクション余白を使う。
- 元画像は1536×1024。被写体を中心に残してWebPに書き出した。1200px版は55〜82 KiB、768px版は27〜39 KiB、本文用は42〜56 KiB。共有用JPEGは99〜127 KiB。

## OGPと構造化データ

`og:image` はアイキャッチと同じ場面から切り出した1200×630のJPEG。形式・寸法・altもOGPに指定する。`Article.image` はページ上で表示する1200×675のWebPの絶対URLを指定する。`Person.image` は著者写真を指す。

| 記事 | `og:image` | `Article.image` |
|---|---|---|
| 相続した家を売る前の確認 | `https://shimarisu-fudosan.com/images/articles/inherited-house-before-sale/og.jpg` | `https://shimarisu-fudosan.com/images/articles/inherited-house-before-sale/hero.webp` |
| 残置物がある家の売却 | `https://shimarisu-fudosan.com/images/articles/remaining-items/og.jpg` | `https://shimarisu-fudosan.com/images/articles/remaining-items/hero.webp` |
| 現況のまま売却を考える | `https://shimarisu-fudosan.com/images/articles/sell-as-is/og.jpg` | `https://shimarisu-fudosan.com/images/articles/sell-as-is/hero.webp` |
| 売却・買取査定前の確認 | `https://shimarisu-fudosan.com/images/articles/appraisal-check/og.jpg` | `https://shimarisu-fudosan.com/images/articles/appraisal-check/hero.webp` |

## 素材の確認と由来

Social Video Studioの `registry/videos.json` で `shimarisu_fudosan` の編集済み49件を確認した。査定前確認に近い `002-shimarisu-appraisal-check.mp4`、`003-shimarisu-appraisal-documents.mp4`、`004-shimarisu-appraisal-timeline.mp4` にはローカルで開けるサムネイルがある。3点とも1080×1920で、記事本文を収めた縦長の画面だった。相続・残置物・現況売却に対応する素材は台帳のタイトル検索では見つからなかった。先行4記事には新たに生成した日常場面を使用した。

### 画像生成プロンプト

組み込みImageGenを使用した。各画像は以下の共通指定に、対応する場面指定を加えて生成した。

> Use case: photorealistic-natural. A single editorial documentary lifestyle photograph for a calm Japanese information site about secondhand homes. Wide landscape composition 3:2. Plan for centered crops to 16:9 and 1200×630: keep all important objects and gestures in the central 75% width and middle 65% height. Natural low-contrast daylight and warm wood, off-white, muted neutral colors. An ordinary, lived-in Japanese house. No typography, readable writing, logos, branding, watermark, decorative border, split panel, or collage. Privacy-conscious composition: crop faces out of frame and avoid legible document details. A quietly attentive mood.

- 相続した家を売る前の確認（アイキャッチ） — A person in a muted olive knit sleeve sets down the old house key ring and opens a plain envelope with indistinct folded documents on a small timber table just inside an older Japanese family home's entrance. Slightly elevated side view, one natural hand and several clearly distinguishable keys in the center, soft daylight from the genkan. The moment feels reflective and practical.
- 相続した家を売る前の確認（本文） — A quiet close scene from beside a glass-doored cabinet in a family home. Two separate small groups on a bench: a plain folder and blank envelopes on one side, a folded fabric keepsake and a closed little wood box on the other. Gentle window light, tactile grain, enough room between the groups to read the act of sorting, with the objects across the center.
- 残置物がある家の売却（アイキャッチ） — At a modest dining table in an older Japanese family house, a person in soft gray sleeves gently lifts a small unmarked framed family photograph with both hands. Angle from behind the person's shoulder, blurred indistinct figures in the photograph, no identifiable faces. Cotton curtains, warm pale wood. The hands and frame centered, quiet care and dignity.
- 残置物がある家の売却（本文） — An unhurried domestic still life on a low Japanese timber shelf: a closed cloth-covered photo album with a handful of cream paper envelopes and a small box for keepsakes. Subtle natural signs of ordinary use, evenly lit, enough clean space between the items. Keep the album and envelopes clearly visible in the middle.
- 現況のまま売却を考える（アイキャッチ） — A well-used but cared-for ordinary Japanese living room with slightly worn tatami, low wooden furniture and faded cotton cushions. At the center a person seen from behind at seated shoulder level pauses over an indistinct plain estimate sheet on a low table. Soft daylight at the side, a measured moment of considering what to do with the house.
- 売却・買取査定前の確認（アイキャッチ） — A homeowner in rolled-up oatmeal cotton sleeves lays out several cream folders and indistinct old property documents on a simple wooden dining table in a modest Japanese home. Composition from just behind and slightly above shoulder level, hands and folders in the center. Warm morning daylight and everyday interior detail.
- 売却・買取査定前の確認（本文） — At a modest Japanese house entrance, a person holds a slim folder under one arm while opening an ordinary wooden front door to step outside and look around the property. Only torso and hands in frame, calm daylight beyond the threshold. The hand, door frame, and folder all read clearly near the center. A quiet transition from looking at paperwork to seeing the house in person.

## 専門3記事と残り10記事の画像

新規画像は `public/images/articles/<記事slug>/` に置く。各記事で結論の直後に `hero.webp`（1200×675）と `hero-768.webp`（768×432）を使う。本文の区切り画像は `section.webp`（960×540）。アイキャッチは通常読み込み、本文は遅延読み込みと非同期デコードを指定し、どちらも寸法を明記する。先行4記事と同じ共通CSSを使う。

各行の画像ディレクトリにある `og.jpg`（1200×630 JPEG）を `og:image` とし、形式、幅、高さ、altを指定する。`Article.image` には同じディレクトリの `hero.webp` を使う。どちらも `https://shimarisu-fudosan.com` から始まる絶対URLで指定する。

| フェーズ | 記事・公開画像ディレクトリ | アイキャッチのalt | アイキャッチのキャプション |
|---|---|---|---|
| A | 前面道路・接道 `/images/articles/road-access/` | 住宅の間を通る細い道を、自転車を押して進む人 | 住宅の前の道と敷地の接し方を見る場面（生成画像） |
| A | 境界標と測量 `/images/articles/boundary-marker/` | 舗装と砂利が接する住宅の庭先で、足元を確かめる人 | 隣地に接する庭先で、足元の手掛かりを見る場面（生成画像） |
| A | 擁壁・がけ条例 `/images/articles/retaining-wall-cliff/` | 道路と一段高い住宅の庭の間にあるコンクリート擁壁 | 道路より高い庭を支える擁壁のある住宅（生成画像） |
| B | 管理不全空家と特定空家 `/images/articles/kanri-fuzen-tokutei/` | 管理不全空家等は放置すると特定空家等に至るおそれ、特定空家等は周囲への著しい悪影響などの状態を示す二つの枠 | 管理不全空家等と特定空家等で確認する状態の模式例。個別の区分は自治体の判断を確認します。 |
| B | 空き家を放置した場合 `/images/articles/leave-unmanaged/` | 年配の人が、玄関先にたまった落ち葉と植木の様子を確かめる | 空き家を訪ね、玄関先の変化を見る場面（生成画像） |
| B | 固定資産税と住宅用地特例 `/images/articles/property-tax/` | 住宅用地特例、自治体からの勧告の有無、課税明細の三つを並べた図 | 空き家に関する固定資産税で分けて確認する項目の模式例。実際の課税は自治体に確認します。 |
| B | 確認済証・検査済証 `/images/articles/building-confirmation-inspection/` | 確認済証は建築計画の確認、検査済証は工事完了後の検査と並べた図 | 確認済証と検査済証が関わる段階の模式例。手元の資料と行政の記録は本文の順序で確認します。 |
| B | 開発・造成履歴 `/images/articles/development-history/` | 斜面の地形に沿って段をなす住宅地を、高い場所から見渡した風景 | 高低差のある住宅地で、敷地の周りにも目を向ける場面（生成画像） |
| B | 越境 `/images/articles/encroachment/` | 隣り合う住宅の庭の近くに、軒先と雨どい、小さな塀が見える風景 | 隣り合う家の軒先や塀の位置を見る場面（生成画像） |
| B | 増築未登記 `/images/articles/extension-unregistered/` | 登記面積、課税面積、現況の三つを並べて照合する図 | 増築の有無や範囲を確認するときに、別々に見る三つの情報の模式例。 |
| B | 私道の通行・掘削承諾 `/images/articles/private-road/` | 私道の所有と持分、通行の条件、掘削の承諾を三つに分けた図 | 私道に接する物件で、所有・通行・掘削を分けて整理する模式例。 |
| B | 地下車庫・掘込車庫 `/images/articles/underground-garage/` | 道路脇の高い地盤に掘り込まれた車庫と、その上の住宅 | 掘込車庫と建物、道路の高低差が見える場面（生成画像） |
| B | 市街化調整区域・再建築 `/images/articles/urbanization-control-area/` | 畑の端の小道から見える、住宅が点在する風景 | 畑と住宅が近接する風景（生成画像）。区域や再建築の可否は所在地の資料で確認します。 |

### 本文模式図を置く見出し

次の各見出しを含む `.article-section` の手前に、1枚ずつ置く。個別物件の判断に関わる図では、図示した条件と確認先をキャプションで伝える。

| フェーズ | `section.webp` の公開パス | 直後の見出し | alt | キャプション |
|---|---|---|---|---|---|
| A | `/images/articles/road-access/section.webp` | 2項道路とセットバックは範囲まで見る | 敷地に挟まれた幅4m未満の道路。道路中心線から両側に2mの線を示し、現況の道路端からその線までを後退部分として表示。 | 2項道路で両側に後退する場合の模式例。がけや川などに沿う場合は扱いが異なり、中心線と後退範囲は所在地の行政窓口などで確認します。 |
| A | `/images/articles/boundary-marker/section.webp` | 境界標、資料、現況を見る | コンクリート杭と金属プレートの拡大図。平面上で二つの土地に接する線を点線で表示。 | 境界標の種類と位置関係の模式例。境界標は手掛かりの一つで、資料や現況と合わせて確認します。 |
| A | `/images/articles/retaining-wall-cliff/section.webp` | 現況で変状と水の流れを見る | 高い側の土を支える擁壁の断面と水抜き穴。壁面のひび割れと、基準線よりふくらむはらみを拡大して表示。 | 擁壁で見る箇所の模式例。水抜き穴、ひび割れ、はらみを分けて観察し、擁壁の安全性は資料と現地の状況を合わせて確認します。 |
| B | `/images/articles/development-history/section.webp` | 個別物件の現況と重ねる | 住宅地全体、自治体の資料、個別敷地の三つを順に並べた図。 | 造成の手掛かりを住宅地全体、自治体資料、個別敷地の順に突き合わせる模式例。 |
| B | `/images/articles/encroachment/section.webp` | 境界と越境らしいものを分けて見る | 隣り合う二つの土地と、点線で示す境界の先に伸びた屋根の軒先。 | 境界の位置と軒先の張り出しを分けて見るための模式例。個別物件の境界や越境の有無は現地と資料で確認します。 |
| B | `/images/articles/underground-garage/section.webp` | 登記、課税、現況を並べる | 道路より高い地盤に建物があり、道路と同じ高さに開口がある車庫の断面図。 | 掘込車庫と建物、周囲の地盤の関係を見る模式例。構造や手続きの扱いは資料と現況で確認します。 |

### 素材と確認資料

写真風の8点には、組み込みImageGenで作成した架空の場面を使用した。人物が写る場面は、自転車を押す中年の住人、庭先をしゃがんで見る人、空き家を訪ねた年配者に分けた。ほかの5点は人物のいない現地風景とした。制度の整理図5点と本文模式図6点は、写真とは別に、本文の用語と位置関係が正確に読めるように作図した。

- 前面道路の図は、中心線から両側に2mを取る一般例を示す。後退範囲の異なる条件や中心線の扱いは、図の説明と所在地の資料を参照する。 [甲府市の2項道路の説明](https://www.city.kofu.lg.jp/k078/p003279.html) · [佐倉市の指定道路の確認](https://www.city.sakura.lg.jp/soshiki/kenchikushidoka/oshirase/3275.html)
- 境界標の図は現地の目印と線の関係を示す。個別の状況は資料や専門家への確認につなげる。 [法務省の土地の境界トラブル防止](https://www.moj.go.jp/MINJI/minji03.html) · [大津地方法務局の筆界保全標](https://houmukyoku.moj.go.jp/otsu/content/001364533.pdf)
- 擁壁の図は水抜き穴・ひび割れ・はらみの見え方を示す。 [国土交通省の宅地擁壁資料](https://www.mlit.go.jp/toshi/toshi_tobou_tk_000069.html)
- 空家の区分と固定資産税の図は、状態の区分、勧告、課税の確認を分けて扱う。 [国土交通省の空家法解説](https://www.mlit.go.jp/jutakukentiku/house/akiya-taisaku/articles/2024020105.html)

### 追加分の画像生成プロンプト

写真風画像には以下の共通指定と、各場面の指定を組み合わせた。

> Use case: photorealistic-natural. Single editorial photograph for a quiet Japanese secondhand-housing information site. 3:2 horizontal frame, with the key visual in the center middle 65% vertically so it crops to 16:9 and 1200:630 without losing the main subject. Authentic ordinary Japanese residential setting. Muted natural colors, soft available light, accurate plausible buildings, subtle signs of use, calm documentary tone. No readable signage or house/vehicle numbers, no words, brand marks, watermarks, panels, or collage. No identifiable faces.

- 前面道路・接道 — Eye-level view down a modest narrow paved lane between small Japanese detached houses in a mature residential area. Low concrete garden walls and an unpainted lane, soft cloudy light. A middle-aged resident seen from behind walks an ordinary bicycle in the midground, showing everyday scale. Keep the lane and both edges readable, the pedestrian small in frame.
- 境界標と測量 — Close low-angle scene at an ordinary Japanese house garden edge where pale paving meets gravel beside a simple low wall. A person in their fifties crouches near the seam, only a navy trouser leg and open gloved hand in frame, carefully looking down without moving any object. Emphasis on ordinary ground finishes rather than a single marked legal line. Side light, tactile concrete, grass at edges.
- 擁壁・がけ条例 — Side view from street level of a low existing gray concrete retaining wall below a tidy Japanese garden on higher ground, with a portion of a quiet detached house behind. Stone-gray, soft foliage and light. The foreground street and the elevated garden must both be clear; no people, no catastrophic damage, no dramatic lean.
- 空き家を放置した場合 — A mature woman in her sixties seen from behind in a dusty mauve cardigan stands outside an ordinary older Japanese house front entrance, calmly looking at accumulated dry leaves beside the step and a slightly overgrown shrub. Home still cared for with ordinary weathering, afternoon side lighting, observational waist-up medium-wide composition. No decay or disaster imagery.
- 開発・造成履歴 — Wide elevated hillside view over an ordinary Japanese detached-house neighborhood built in successive stepped rows. Several bands of streets and homes follow the terrain across the center of the frame. Neutral soft overcast light, real-world extensive residential texture, no people or map graphics.
- 越境 — Medium close side view of neighboring Japanese house gardens separated by a modest wall. A rain gutter and short roof eave are visible above the wall, with a small shrub in the lower part of frame. Offset view oblique to the wall, bright soft daylight, no tool, no property markings, no people. Mood of calmly noticing how close adjacent buildings are.
- 地下車庫・掘込車庫 — Oblique wide street view of a single plausible sunken or cut-in car garage set into the raised ground below an ordinary Japanese home, emphasizing the garage opening, slope and house above. Concrete in soft side daylight, garage door open enough to show depth, unlabeled facade, no cars, people, lettering, or damage.
- 市街化調整区域・再建築 — Low flat landscape at the meeting of a cultivated field, a compact cluster of ordinary Japanese detached houses and a narrow path. View from the field edge, gentle hazy morning light, distant houses across the middle and field in foreground. No people and no guarantee implied by the picture; no graphic border, signs or map overlays.

## 実務ノート12本とカテゴリ・案内ページ

実務ノートは `scripts/work-content.cjs` の `articleImages` に記事ごとのalt・キャプションを持つ。必要な本文図は `section` に同じ情報と `after` を記載する。`after` は `organize`、`manual`、`tools`、`check`、`caution`、`related` のいずれかを指定する。`collectionImages` には実務ノート一覧と道具一覧の画像を指定する。`node scripts/generate-work.js` は全ページに必要な画像の実体を確認してからHTMLを書き出す。

結論の直後に置くアイキャッチは通常読み込みとし、`hero.webp`（1200×675）と `hero-768.webp`（768×432）を使い分ける。契約前日のPDF整理では「手元の道具でも進められる手順」の後に、`section.webp`（960×540）を遅延読み込みと非同期デコードで置く。画像の寸法、altとキャプションを指定し、既存の `.article-figure` スタイルで表示する。

各ノートの `og:image` は画像ディレクトリの `og.jpg`（1200×630 JPEG）。`Article.image` は同じディレクトリの `hero.webp`。いずれも本番ドメインから始まる絶対URLを出力する。

| 実務ノート | 画像ディレクトリ | アイキャッチの内容 |
|---|---|---|
| PDF結合 | `/images/articles/pdf-merge-real-estate/` | 三つの資料を読む順に並べ、一つの送付用PDFへまとめる図 |
| ページ抜き出し | `/images/articles/pdf-select-pages/` | 元PDFの2ページ目と3ページ目を選び、抜粋PDFとして別に保存する図 |
| 1ページずつ分割 | `/images/articles/pdf-split-every-page/` | 3ページの元PDFを001、002、003の一枚ずつのファイルに分ける図 |
| 資料名整理 | `/images/articles/pdf-file-name-organize/` | 資料種別・対象・資料の日付を、ファイル名に入れる順に並べた図 |
| PDF容量を減らす | `/images/articles/pdf-too-large/` | PDFのコピーを圧縮し、容量と小さな文字の読みやすさを確認する図 |
| 物件資料を共有 | `/images/articles/large-files-send/` | 資料一覧、共有URLと期限、受領確認を順に並べた図 |
| リフォーム工程表 | `/images/articles/mansion-reform-schedule/` | 工事項目を縦に、日付を横に置き、作業日と休工日を示す工程表 |
| 契約・決済の日数 | `/images/articles/contract-settlement-days/` | 10月1日から10月3日の間は日付の差が2日、両日を含むと3日と示した図 |
| 築年数確認 | `/images/articles/building-age-check/` | 1998年12月築の建物を2026年9月に確認すると、経過した満年数は27年と示す図 |
| 月をまたぐ日程 | `/images/articles/month-crossing-calendar/` | 9月28日から10月4日を一つの週に並べ、月境界を挟んで契約、資料確認、決済候補を示す表 |
| 入力練習 | `/images/articles/real-estate-typing/` | 事務机のキーボードで短い文章を入力する手元 |
| 契約前日のPDF整理 | `/images/articles/contract-pdf-workflow/` | 机で書類を小さな束に分けて確認する手元 |

### カテゴリと案内ページ

ページ自体が記事である場合に `Article.image` を使う。既存の `CollectionPage`、`ProfilePage`、`WebPage`、`WebSite` には、その型の `image` を使う。DAKEとお問い合わせはOGPで共有画像を指定する。

| ページ | 表示画像と位置 | OGP | ページの構造化画像 |
|---|---|---|---|
| `/` | `/images/hero-landscape.webp`。既存のトップヒーロー | `/images/pages/home/og.jpg` | `WebSite.image` |
| `/vacant-house/` | `/images/articles/inherited-house-before-sale/hero.webp`。カテゴリの要約の直後 | `/images/articles/inherited-house-before-sale/og.jpg` | `CollectionPage.image` |
| `/used-house/` | `/images/articles/road-access/hero.webp`。カテゴリの要約の直後 | `/images/articles/road-access/og.jpg` | `CollectionPage.image` |
| `/about` | `/images/kikuta-profile.webp`。既存の運営者写真 | `/images/pages/about/og.jpg` | `ProfilePage.image` |
| `/dake` | `/images/dake-icon.png`。ページの見出しにあるDAKEアイコン | `/images/pages/dake/og.jpg` | — |
| `/contact` | 本文は問い合わせ項目を先に表示し、画像は共有用のみ | `/images/pages/contact/og.jpg` | — |
| `/kaitori/` | `/images/articles/appraisal-check/hero.webp`。机上査定と連絡先の説明の後 | `/images/articles/appraisal-check/og.jpg` | `WebPage.image` |
| `/work/` | 代表実務ノートの契約前日画像を要約直後に再利用 | `/images/articles/contract-pdf-workflow/og.jpg` | `CollectionPage.image` |
| `/work/tools/` | 書類・共有・日付の整理図を要約直後に表示 | `/images/pages/work-tools/og.jpg` | `CollectionPage.image` |

### 実務ノートの画像生成プロンプト

仕事風景2点は組み込みImageGenで生成し、キャプションに由来を記載した。手順図の資料名・日付・工程は架空の例か記事本文にある計算例を使用した。

> Use case: photorealistic-natural. A single wide 3:2 documentary editorial photograph for a calm Japanese real-estate practice website. Center the key subject in the middle 65% of the image and compose for 16:9 and 1200×630 crops. Soft natural light, muted light wood, calm neutral green and ivory accents, ordinary Japanese small office rather than luxury. Make the episode feel practical and focused. No recognizable faces, readable words, logos, real addresses, numbers or paperwork details. No watermark, text overlay, collage or split panels.

- 契約前日のPDF整理 — Looking obliquely down at a pale wooden desk on the afternoon before a property contract signing. The forearms of a middle-aged worker sort blank manila folders and pale unmarked stacks of documents into small separate piles beside a closed gray laptop and a pencil. Distinct stacks and hands at center, lightly lived-in small Japanese office, soft window light.
- 入力練習 — Tight side view in a modest Japanese office of the hands of a younger office worker in a navy sleeve using an ordinary computer keyboard. Keyboard and hands dominate the center, soft screen glow in the far background, a plain blank notepad at the edge, no visible screen information. Calm concentration and a natural working posture.
