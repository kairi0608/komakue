# KOMAQUEST Prototype

「誰が言ったか」ではなく、「組織の中にどのような改善可能性が存在するか」を扱う、組織改善QUESTプラットフォームのPrototypeです。

日常の不満・違和感・相談・アイデアをチャットで話すと、Privacy Transformation Layerが個人情報と元の表現を切り離します。組織として改善可能な構造がある場合だけ、安全性を再検証したQUEST候補を生成します。

## 設計思想

KOMAQUESTは匿名掲示板や、不満を集計して個人を管理する仕組みではありません。

- 相談全文をDBやブラウザストレージへ保存しない
- すべての相談をQUEST化せず、個人的相談と組織課題を分類する
- QUESTに発言者、元相談、元セッション、音声、直接引用を持たせない
- 管理者はQUEST、参加状況、匿名化された組織統計だけを見る
- QUEST DomainからPrivacy Domainへ逆引きできる識別子を作らない

## セットアップ

Node.js 22以降とnpmを使用します。

```bash
npm install
cp .env.example .env.local
npm run dev
```

Windows PowerShellでは、環境ファイルを使う場合は次のようにコピーできます。

```powershell
Copy-Item .env.example .env.local
npm.cmd run dev
```

`http://localhost:3000`（使用中の場合はNext.jsが表示する別ポート）を開きます。

## 環境変数

| 変数 | 必須 | 用途 |
| --- | --- | --- |
| `AI_API_KEY` | いいえ | サーバー側のAI APIキー。クライアントへ公開しない |
| `AI_MODEL` | いいえ | Responses APIで利用するモデル。例: `gpt-5.4` |
| `AI_API_BASE_URL` | いいえ | 交換可能なAI APIのベースURL |
| `NEXT_PUBLIC_APP_MODE` | いいえ | Prototype表示用。既定は `prototype` |
| `NEXT_PUBLIC_SITE_URL` | いいえ | OGPの絶対URL。公開時は本番URLを設定 |

`.env.local` はGit管理しません。`AI_API_KEY` に `NEXT_PUBLIC_` を付けないでください。

## DEMO MODE

`AI_API_KEY` が空の場合、固定文だけではなく、ローカルの分類・構造抽出・難易度推定ロジックで全フローが動きます。

1. 一時メモリ上の相談をPII除去
2. 個人的相談 / 組織課題を分類
3. 課題タイプと構造を抽出
4. 安全なテンプレートからQUEST候補を生成
5. 禁止フィールド、PII、直接引用を再検査

生成した公開QUESTだけをこの端末の `localStorage` に保存できます。元相談は保存しません。

## 開発コマンド

```bash
npm run dev     # 開発サーバー
npm run build   # 本番ビルド
npm run lint    # ESLint
npm test        # Privacy / AI / Domainテスト
```

## 主要画面

- `/` — ブランドと体験フローを伝えるHOME
- `/consult` — 一時メモリだけで動くAI相談
- `/quests` — 検索・状態・カテゴリ・並び替え付きQUEST BOARD
- `/quests/[id]` — ACTION、進捗、CLEAR状況、参加
- `/activity` — この端末で参加したQUEST（Prototype）
- `/admin` — 個人情報を持たない管理者ダッシュボード
- `/about` — プロダクト思想とPrivacy / QUEST Domainの説明
- `/api/ai/quest` — サーバー側のQUEST分析API

## Architecture

```text
Presentation (app / components)
  ↓
Application (API route / pipeline)
  ↓
AI & Privacy (lib/ai / lib/privacy)
  ↓
Domain (types/quest.ts)
  ↓
Infrastructure (AI provider / mock data / device-local public QUEST state)
```

AI Providerは `lib/ai/provider.ts` の `AIProvider` インターフェースで交換できます。実AI Providerへ渡すのは一般化された構造課題だけで、元相談も匿名化途中の文章も渡しません。Responses API利用時も `store: false` を指定します。

## Privacy Design

```text
PRIVACY DOMAIN
Raw Conversation (temporary)
  → PII Detection
  → De-identification
  → Personal / Organizational Classification
  → Structural Issue Extraction
  → Sanitized Quest Candidate

QUEST DOMAIN
Sanitized Quest Candidate
  → QUEST
  → Participation
  → ACTION
  → VERIFYING
  → CLEAR / Analytics
```

`Quest` 型には `sourceUserId`、`sourceSessionId`、`speakerId`、`originalText`、`rawTranscript`、`audioUrl` などを定義していません。管理者用モックデータにも個人・会話・発言者のフィールドはありません。

APIエラーは固定の安全なメッセージだけを返します。相談本文を `console.log`、例外、レスポンスへ含めません。リクエスト本文はキャッシュせず、最大件数・最大文字数を制限しています。

## Prototypeのデータ

DB接続、ログイン、音声録音はありません。公開QUESTのモックは `lib/mock/quests.ts` にあります。相談から生成したQUESTと参加状態はデモ体験のため端末内だけに保存され、別端末やサーバーへ同期されません。

## Vercel

Next.js App Routerの標準構成なので、リポジトリのRoot Directoryを `komaquest` に指定してデプロイできます。

- Demo Mode: 環境変数設定なしで動作
- AI Mode: `AI_API_KEY`、必要に応じて `AI_MODEL` と `AI_API_BASE_URL` をサーバー環境変数へ設定
- `NEXT_PUBLIC_APP_MODE=prototype` は任意
- 独自ドメイン利用時は `NEXT_PUBLIC_SITE_URL=https://example.com` を設定

## 今後のRelease Plan

### P1 MVP

- Supabase、認証、Organization、RLS
- QUEST / JOIN / ACTION / UPDATE / CLEARの永続化
- 管理者Analytics（集計済みQUESTデータのみ）
- Retention Policyと監査可能なPrivacy境界

### P2 Beta

- ユーザー操作起点の音声入力とSpeech-to-Text
- 一時処理後の音声自動削除
- 類似構造の判定とQUEST統合
- AI難易度判定、月次組織レポート

### P3 Production

- KOMAQUEST SPOT、タブレット専用UI、Consent Flow
- SSO、監査、保持期間管理、セキュリティ監査

Supabase追加時も `quests` から `temporary_processing_sessions`、conversation、userへ接続する外部キーは作りません。
