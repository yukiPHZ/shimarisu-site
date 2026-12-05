# Shimarisu Site

## サイト役割

`shimarisu-fudosan.com` のしまりす不動産は、中古戸建を売る人と、それを仲介する人に向けて、中古戸建を買う側がどこを見るのかを菊田幸彦の実務経験と公的資料をもとに整理する個人情報メディアです。

土地単独の売買・土地SEOは主対象にしません。道路、境界、測量、私道等は「中古戸建の売買・査定に影響する条件」として扱います。

空き家については、管理・解体・残置物撤去・リフォームの受注を目的にせず、費用を掛ける前に現況のまま中古戸建として価値を確認する順序を扱います。

しまりす不動産自体は宅地建物取引業者ではなく、サイト上で不動産取引の代理・媒介・買取査定等を受任しません。

DAKEは、不動産営業・事務・宅建士等の「実務上の詰まり」を減らす小さな道具として接続します。

検索責任の専門正本は `../peakheadz-site/docs/serp-conquest/SHIMARISU_SERP_CONQUEST_2.md`。情報優先度は、中古戸建、空き家・相続した中古戸建、買取査定・売却前、専門記事、実務ノート、DAKE、人物の順とします。静かな見た目を保ち、一般SEOメディア風の一覧、強いCTA、大量記事生成を行いません。

記事の著者Person Entityは `https://yukihikokikuta.com/#person` を参照します。しまりす不動産は宅建業者・仲介会社ではなく、`RealEstateAgent` として構造化しません。

しまりすくんの正規商品・ブランドページは `https://shimarisu.dakeapp.com/` です。「しまりすくん v2.0」は販売中で（旧版 v1.0「実務判断Pack」は新規販売終了）、しまりす不動産の旧 `/concept/` は正規ページへ301で統合します。将来の「不動産売買・契約決済実務パック」は別商品ラインとして未実装・未販売であり、現在販売中のしまりすくん v2.0 と混同しません。

## 上位思想

- 困ったときにはいる。でも追いかけてこない。
- 問題を解く。その側に菊田幸彦がいる。

## 技術構成

- 静的 HTML / CSS + メール表示専用のCloudflare Pages Functions
- 実務ノート: `public/work/`（hub・代表道具・12記事）。編集正本は `scripts/work-content.cjs`、`node scripts/generate-work.js` でHTML生成
- メール保護: `functions/api/kaitori-email.js`、公開sitekey取得: `functions/api/kaitori-config.js`
- Cloudflare Pages 公開対象: `public/`
- 中古戸建カテゴリ: `public/used-house/`
- 空き家になった中古戸建: `public/vacant-house/`
- 主要ページ: `public/index.html`, `public/about.html`, `public/dake.html`, `public/contact.html`
- 戸建買取査定の本丸: `public/kaitori/index.html`（`https://shimarisu-fudosan.com/kaitori/`）
- CSS: `public/css/style.css`
- 画像: `public/images/`
  - 表示用の共通画像には WebP を使います。トップは `hero-landscape.webp`、ロゴは `shimarisu-logo.webp`、著者欄は `kikuta-author.webp`、About は `kikuta-profile.webp` を参照します。
  - 共通OGPは `hero-landscape.png`、Person 構造化データの人物画像は `kikuta.jpg` を参照します。先行4記事の個別画像とOGPは [画像仕様](docs/ARTICLE_IMAGE_SPEC.md) を参照してください。
- Sitemap生成: `node scripts/generate-sitemap.js`
- Cloudflare Pages Build output directory: `public`
- Cloudflare 設定: `wrangler.toml`

## Cloudflare Pages

- Project name: `shimarisu-site`
- Custom domain: `shimarisu-fudosan.com`
- Build command: none / 空欄
- Build output directory: `public`
- Production branch: `main`

Production architecture is **Cloudflare Pages + Pages Functions**. `public/` is deployed by Pages, and `functions/` is built and operated by the Pages pipeline.

2026-11-07、同名のCloudflare Workers static-assets serviceに誤って接続されていた別のWorkers Git Build（repo `yukiPHZ/shimarisu-site`、branch `main`、deploy command `npx wrangler deploy`）は、Pages projectへWorkers deployを実行して失敗する重複連携と確認したため、自動Buildを無効化しGit連携を解除した。Worker service自体、Cloudflare Pages project、Pages Functionsは削除・変更していない。将来もこのrepoへ独立したWorkers Git Buildを再作成しない。

## Source of truth

Production source is `public/`. Root-level HTML is legacy and must not be edited as part of production page work.

## 編集ルール

- 法令・制度は国、法務省、国土交通省、自治体等の一次資料を優先する。
- 一般的な取引実務、菊田幸彦の実務経験、個別物件の判断を明確に分ける。
- 実務経験を法令や全国一律の運用として書かない。
- 不安を煽らず、「まず見る、分からない点を把握する、必要なら調べる、取引までに整える」の順で説明する。
- 一般向け中古戸建・空き家記事は、従来どおり査定受付、LINE、Notion等の営業CTAへ直接誘導しない。
- `/work/` では、不動産業者向けの実務領域として株式会社さくら都市で菊田幸彦が担当する戸建買取査定への業務用メール導線を掲載する。しまりす不動産自体が媒介・代理・査定を受任する表示にはしない。
- `/kaitori/` は仲介業者向け戸建買取査定の本丸とし、株式会社さくら都市の業務であることを明示する。既存ページは短い案内からこのURLへつなぐ。
- 新しい公開HTMLを追加したらsitemapを再生成し、canonicalとJSON-LDを確認する。
- root直下のlegacy HTMLは触らない。
- `git add .` は使わず、目的ファイルだけstageする。
- 全公開ページのfooterには人物名クレジット・人物プロフィール導線を置かない。プロフィールはヘッダーやAbout本文、記事著者欄に置き、ブランド著作権・法務・連絡・事業導線は維持する。

## 一次情報の運用

- 法令そのものは、e-Gov、国土交通省、法務省等の国の一次資料を優先する。
- 地域の条例、行政運用、台帳、許可・造成履歴等は、佐倉市、千葉市、守谷市、取手市、龍ケ崎市、千葉県、茨城県の公式資料を重点的に確認する。
- 自治体資料は各自治体固有の制度・運用として扱い、他地域へ無断で一般化しない。
- 将来の記事候補として「茨城県南の市街化調整区域に関する10年特例」を扱う場合は、10年の対象や各自治体の条例・審査基準の違いを分けて確認する。

## deploy手順

1. 必須ルールとこのREADMEを読む。
2. `git status` で既存変更を確認する。
3. `node scripts/generate-sitemap.js` を実行する。
4. ローカルHTTPで内部リンク、PC、390px、consoleを確認する。
5. 目的ファイルだけstageし、`git diff --cached` を確認する。
6. `main` へcommitし、`git push origin main` を実行する。
7. Cloudflare PagesのProduction deployと主要URLを確認する。

## favicon / app icon

- favicon assets: `/assets/favicon/`
- SVG, ICO, apple-touch-icon, 192px / 512px PNG, and `site.webmanifest` を配置する。
- HTML head には favicon / apple-touch-icon / manifest / theme-color を設定する。

## sitemap / robots

- 検索に出したくないページは `sitemap.xml` に入れない。
- `robots.txt` のSitemap URLは本番ドメインを指す。
- 生成コマンドは `node scripts/generate-sitemap.js`。npm build化は不要。

## DAKE_WEB_META

```json
{
  "site_key": "shimarisu-site",
  "display_name": "SHIMARISU Fudosan",
  "repo_name": "shimarisu-site",
  "domain": "shimarisu-fudosan.com",
  "cloudflare_project": "shimarisu-site",
  "site_type": "pages_functions",
  "has_functions": true,
  "has_openai_api": false,
  "health_url": "",
  "production_url": "https://shimarisu-fudosan.com",
  "status": "active",
  "category": "SHIMARISU",
  "show_on_dashboard": true
}
```

## 実務ノートの公開とメール保護

- Production source / build outputは引き続き `public/`。root legacy HTMLは編集しない。
- `/work/` のメール表示は `KAITORI_EMAIL`、Turnstile秘密鍵は `TURNSTILE_SECRET`。これらの値をGit、HTML、JS、JSON-LD、ログ、計測へ置かない。公開sitekeyは `TURNSTILE_SITE_KEY`。
- 上記のTurnstile保護は `/work/` の既存表示・コピー導線に適用する。`/kaitori/` は利用者に普通に見える `mailto:` を主導線とする。サイト全体の同意制御を守る `Cache-Control: no-transform` を維持するためCloudflareのEmail Address Obfuscationは適用されず、このためだけのJavaScript難読化は追加しない。
- Productionの許可originは `https://shimarisu-fudosan.com`。Previewで検証するときだけ、その環境の `KAITORI_ORIGIN` に完全一致の `https://<branch>.shimarisu-site.pages.dev` を設定し、専用widgetとPreview用Secretを使う。
- GETではメールを返さない。POSTのorigin、Siteverifyのsuccess・hostname・actionを検査。全応答no-store / noindex。入力token・返却emailのログ禁止。
- Turnstileは表示ボタン操作後だけ読み込む。解析同意拒否・GPCでも表示とコピーは利用できる。Clipboard失敗時は選択可能なreadonly欄を残す。
- Production前にhub・tools・flagship・PDF・日付・Typing・メール動作・iPhone実機を人間レビューする。2026-09-30、iPhone実機（Turnstile、実メール表示、コピー→実メーラー貼り付け、再認証、表示）をPASS。desktop実ブラウザ200%確認はオーナー判断で省略し、Production進行を承認。
- Market Observer正本は `market-observer/00_core/sites.yaml`。生成されたtrackerを編集せず、`tools/site.py install/check` を使う。email copyは査定成立ではない。
- `/kaitori/` では同意後の到達、メールリンククリック、DAKE経由時の検証済み `app_id` だけを計測する。DAKE内の利用状況、ファイル情報、入力内容、端末情報は計測しない。
- 公開確認・仕様根拠・未検証事項は `docs/WORK_RELEASE_REVIEW.md` に記録する。
- 2026-09-30: 内容・設計のHuman Reviewは採用。Turnstile設定・解析UI整理の最新状態は `docs/WORK_TURNSTILE_REVIEW.md`。Production main反映はiPhone実機とdesktop実ブラウザ200%の最終確認後。
- 公開Varsは `wrangler.toml` の `[vars]`（Production）と `[env.preview.vars]`。本番Varsの適用は最終Gate後のProduction deployと同時に行う。

<!-- social-video-studio-canonical-v1 -->

## 動画制作・素材管理

動画制作・収録素材・本人採用状態・制作履歴の正本は **Social Video Studio** です。製品仕様はこのrepoの既存正本、投稿・予約・公開結果はPublisherを参照します。

Studio検索用の製品識別子：`shimarisu_fudosan`。

ローカルで同じ作業フォルダ配下にStudioを置き、`../social-video-studio/VIDEO_REGISTRY.md`、`../social-video-studio/registry/catalog.html`、`../social-video-studio/registry/videos.json` を参照してください。中央StudioのGitHub remoteは未設定のため、GitHub上の中央リンクは未設定です。製品repoへ動画や制作履歴を複製しません。
