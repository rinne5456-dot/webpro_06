
### ページ遷移

```mermaid
flowchart TD
    A["一覧 /game"]
    B["詳細表示 /game/:number"]
    C["編集 /game/edit/:number"]
    D["更新処理 /game/update/:number"]
    E["新規登録 /game/create"]
    F["新規登録処理 POST /game"]
    G["削除処理 /game/delete/:number"]

    A --> B
    B --> A
    B --> C
    C --> A
    C --> D
    D --> A
    A --> E
    E --> A
    E --> F
    F --> A
    B --> G
    G --> A
```



## 日常英語学習システムのスキーマ

| 項目名 | データ型 | 内容 |
| --- | --- | --- |
| number | Number | 識別番号 |
| english | String | 英語フレーズ |
| japanese | String | 日本語訳 |
| category | String | 使用場面 |
| example | String | 例文 |


### 日常英語学習システムのページ遷移

```mermaid
flowchart TD
    A["英語フレーズ一覧 /english"]
    B["英語フレーズ詳細表示 /english/:number"]
    C["英語フレーズ編集 /english/edit/:number"]
    D["更新処理 /english/update/:number"]
    E["英語フレーズ新規登録 /english/create"]
    F["新規登録処理 POST /english"]
    G["削除処理 /english/delete/:number"]

    A --> B
    B --> A
    B --> C
    C --> A
    C --> D
    D --> A
    A --> E
    E --> A
    E --> F
    F --> A
    B --> G
    G --> A
```


## ゲームキャラクターシステムのスキーマ

| 項目名 | データ型 | 内容 |
| --- | --- | --- |
| number | Number | 識別番号 |
| name | String | キャラクター名 |
| title | String | ゲーム作品名 |
| ability | String | 能力 |
| description | String | 特徴 |


### ゲームキャラクターシステムのページ遷移

```mermaid
flowchart TD
    A["キャラクター一覧 /game"]
    B["キャラクター詳細表示 /game/:number"]
    C["キャラクター編集 /game/edit/:number"]
    D["更新処理 /game/update/:number"]
    E["キャラクター新規登録 /game/create"]
    F["新規登録処理 POST /game"]
    G["削除処理 /game/delete/:number"]

    A --> B
    B --> A
    B --> C
    C --> A
    C --> D
    D --> A
    A --> E
    E --> A
    E --> F
    F --> A
    B --> G
    G --> A
```


## アニメシステムのスキーマ

| 項目名 | データ型 | 内容 |
| --- | --- | --- |
| number | Number | 識別番号 |
| title | String | アニメ作品名 |
| description | String | 特徴 |


### アニメシステムのページ遷移

```mermaid
flowchart TD
    A["アニメ一覧 /anime"]
    B["アニメ詳細表示 /anime/:number"]
    C["アニメ編集 /anime/edit/:number"]
    D["更新処理 /anime/update/:number"]
    E["アニメ新規登録 /anime/create"]
    F["新規登録処理 POST /anime"]
    G["削除処理 /anime/delete/:number"]

    A --> B
    B --> A
    B --> C
    C --> A
    C --> D
    D --> A
    A --> E
    E --> A
    E --> F
    F --> A
    B --> G
    G --> A
```
