# Fake Fetch + Service Worker Demo

## 概要
このPoCは、ボタン押下でメインスレッドから `fetch` を送信し、`Service Worker` 側で受信内容をログ出力して疑似レスポンスを返すデモです。  
開発者ツールの Network タブ上では `POST /demo/fake-api` の通信が発生しているように見せられます。

## 構成ファイル
- `index.html`: 画面、TypeScript実行、Service Worker登録、ボタン押下時の `fetch` 送信を担当
- `intercept-sw.js`: `fetch` イベントを受け取り、受信内容を `console.log` してJSONレスポンスを返却

## 前提条件
- Python 3 が利用可能であること
- Service Worker対応ブラウザを利用すること（主要モダンブラウザ想定）
- `file://` でHTMLを直接開く方法では Service Worker は動作しない
- `http://localhost` などのHTTPサーバー経由でアクセスする必要がある

## 起動手順
```bash
python3 -m http.server 8080
```

ブラウザで以下を開いてください。

```text
http://localhost:8080/index.html
```

## デモ手順
1. ページ初回アクセス時、ステータスに再読み込み案内が出たら1回リロードする
2. `Fake Fetchを送信` ボタンを押す
3. 開発者ツールの Network タブで `POST /demo/fake-api` を確認する
4. Console でメイン側ログと Service Worker 側ログを確認する

## 期待される結果
- 画面のステータスが `fetch送信完了。Networkタブで確認できます。` に更新される
- メイン側コンソールに `Main process received response:` とレスポンスJSONが表示される
- Service Worker 側コンソールに `[SW] fetch received` と `method/url/headers/body` が表示される

## トラブルシュート
- `Service Worker非対応ブラウザです。` と表示される  
  Service Worker対応ブラウザかどうかを確認してください。

- 初回登録後に `fetch` がService Worker経由にならない  
  ページを1回リロードしてください。必要ならハードリロードも実施してください。

- `intercept-sw.js` の変更が反映されない  
  開発者ツールの `Application > Service Workers` で対象SWを `Unregister` し、再読み込みしてください。

- ポート `8080` が使用中  
  別ポートで起動してください。例:
  ```bash
  python3 -m http.server 8081
  ```
  その場合のURL:
  ```text
  http://localhost:8081/index.html
  ```

## 終了方法
起動したターミナルで `Ctrl + C` を押してHTTPサーバーを停止します。
