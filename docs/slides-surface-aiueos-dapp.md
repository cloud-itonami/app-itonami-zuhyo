# app-slides（面宣言）— itonami（dapp）上の分散型設計

状態: 第 1 スライス実装（2026-10-20）。正本はこの文書。
追跡: Linear JUN-128（親 JUN-116）。

## 位置づけ

app-slides の旧 appview（slides-mcp-component）は 2026-12-25 に退役した。
その自己宣言（`slides.state/app-info`）の値は `scripts/check-core-wasm.py` に残す。判定コアは
「面が宣言するメタデータの整合」—— **app-renrakusaki と同じ面宣言判定の
共通展開**（JUN-128 の展開候補を実行）。

## このスライス: 面宣言の整合判定コア

| 層 | 実体 | 状態 |
|---|---|---|
| 判定コア guest | `aiueos/slides_surface.kotoba` — route-count は routes の数と一致 / kind は閉じた集合（appview/worker/component/app）/ source path の明示 / xrpc の claim と実設定の一貫 | **実装済み・実測** |
| 記述子 | `aiueos/slides-surface.edn` | **実装済み** |
| parity | `scripts/check-core-wasm.py` — 退役した `state.cljs` の app-info の値が guest 規則を満たす、壊れた宣言は検出される | **実装済み・実測** |

実測: `amu test aiueos/slides_surface.kotoba` → **15/15**（jvm-kir / js / wasm、2026-10-20、拡張子が `.cljk` のとき）。
2026-12-25: `.kotoba` に移し、`scripts/check-core-wasm.py` で Amu selfhost の Wasm を Chrome で実行した。
宣言の fixture 5 件とゼロ引数テスト 5 件が一致し、kind の上限を変えた変異は不一致になる。

## 実測メモ（境界の正直な記録）

- parity は **fixture 形** —— `slides.state` は reagent 依存で kbb ロード不可。
  app-info の値（field for field）をオラクルとして使う（app-renrakusaki と同方針）。
- 面宣言の値は Svelte scaffold からの忠実な port。

## 未実装境界

- slides のデッキ操作判定（デッキのモデルは `src/zuhyo/deck.kotoba`）。
- 面宣言判定の**共通化**（contacts / slides 等の同形状 port 向け 1 つの判定コア
  へ統合）は fleet の別スライス候補 —— 本スライスは repo ごとの形を踏襲。
- mon（DNA）化、aiueos session 載せ（fleet 共通）。
