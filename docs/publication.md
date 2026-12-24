# Zuhyo — 公開方式

画面は `src/zuhyo/` の Kotoba の編集画面 1 つだけで、`browser/` の静的な殻と一緒に配る（未デプロイ）。
Reagent の仮画面（`appview/`）は 2026-12-25 に退役した。最後のソースはこのコミットの親の git 履歴にある。
app origin（`zuhyo.itonami.app`）ではサーバー処理をしない。

| ファイル | 役割 |
|---|---|
| `browser/index.html` | 入口。CSP の `connect-src` は `'none'` |
| `client-runtime.json` | `kotoba.app.client-runtime.v1` descriptor。`scripts/build-browser.py` が作る。外部操作は 0 件 |
| `browser/.well-known/did.json` | `did:web:zuhyo.itonami.app` の DID 文書（静的） |
| `browser/client-runtime.pin.json` | 共有 broker の revision と sha256 |

配信は IPFS（kotobase blocks）と `_dnslink.zuhyo.itonami.app` の TXT を使う設計（ADR-2609092600）で、まだ行っていない。

外部操作を足すときは descriptor の `operations` に service・endpoint・data-categories・disclosure・
`consent: "each-operation"` を宣言し、共有 broker を通して操作ごとに同意を取る。

## 確認

```bash
python3 scripts/build-browser.py AMU BROKER POLICY STORAGE NEW_OUTPUT
node scripts/check-client-runtime-contract.mjs NEW_OUTPUT/kotoba-client-runtime.js browser/client-runtime.pin.json NEW_OUTPUT/client-runtime.json https://zuhyo.itonami.app
python3 scripts/check-core-wasm.py AMU NEW_OUTPUT CHROME
```

broker の digest、descriptor の妥当性、宣言の無い宛先や開示の欠けを拒否すること（負の対照）を確かめる。

## 退役した edge Worker（移行の棚卸し）

- Worker 名: `kotodama-slides-mcp`
- route: `aya-mcp.itonami.app/*`, `aya.itonami.app/*` （JUN-685 で etzhayyim.com から書き換えたもの。itonami.app へは一度もデプロイされていない）
- 役割: `/xrpc/*` を MCP router（`app.itonami.mcp.message`）と dispatcher へ中継し、内部シークレットを付ける BFF。
  `/health`、`/oauth/callback` も持っていた。中継先はどちらも稼働していない（JUN-700 の調査）。
- 最後のソース: `908a2a89ebe256decec3a99c7ebc83fc03515076` の `slides-mcp-component/src/app.ts`、`wrangler.jsonc`、`kotodama.jsonld`（edge actor の manifest）

旧 App services の記録:

- （記録なし）
