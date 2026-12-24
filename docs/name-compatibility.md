# Zuhyo（図表）の名前の互換

2026-11-02 の owner 決定で `aya` から `zuhyo` に改名した。変えたのは repo と画面の名前だけ。
保存データと通信の識別子は、既存のデータを読めなくしないために旧名を残している。

| 対象 | いまの値 | 確認した場所 |
|---|---|---|
| repo | `app-itonami-aya` → `app-itonami-zuhyo` | GitHub が旧名を転送する |
| 画面の名前 | `itonami Zuhyo` | `browser/index.html` |
| app の状態 schema | `itonami.aya.state.v1`（旧名のまま） | `appview/slides-mcp-component/cljs/public/client-runtime.json` |
| ブラウザ版の候補データ | `itonami.zuhyo.candidate.zs1` | `browser/app.js` |
| appview の DID | `did:web:zuhyo.itonami.app` | `appview/README.md` |
| appview の project 名 | `itonami-aya`（旧名のまま） | `appview/slides-mcp-component/cljs/src/slides/state.cljs` |

- `aya.itonami.app` と `zuhyo.itonami.app` はどちらも配信していない（2026-12-25 に確認、HTTP 404）。
- 旧名の識別子を変えるときは、旧い key を読んで新しい key へ移す処理とテストを同じ変更に入れる。
