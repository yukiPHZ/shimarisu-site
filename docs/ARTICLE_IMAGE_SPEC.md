# 先行4記事の画像仕様

相続した家を訪ねる、家財を手に取る、現況を見ながら考える、売却前に書類を開く場面を扱う。`ORIGINAL.md` の編集方針に沿い、暮らしの手元と自然光で場面を伝える。キャプションには生成画像であることを明記する。

## 配置とファイル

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
