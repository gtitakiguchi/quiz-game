# クイズゲーム

5問の4択クイズ。正解するたびにスコアが1点増えます（最大5点）。

## 遊び方

1. `index.html` をブラウザで開く
2. 「スタート」→ 各問で選択 → 「次へ」
3. 終了画面でスコアを確認

## ローカルサーバー（任意）

```bash
cd /Users/tomoki/Projects/quiz-game
python3 -m http.server 8080
```

ブラウザで http://localhost:8080 を開いてください。

## カスタマイズ

問題は `app.js` の `QUESTIONS` 配列を編集してください。
