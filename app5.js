"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));


app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db1', { data: station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
  res.redirect('/public/keiyo_add.html');
  res.render('db1', { data: station });
});

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

// Create
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {data: detail} );
});

// Delete
app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  // Delete
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

// Create
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

// Edit
app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

// Update
app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));


//report 1

app.get("/artist", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  artist.push( newdata );
  res.redirect('/public/artist.html');
  res.render('db1', { data: artist});
});
let artist = [
  { id:1, name:"Mrs. GREEN APPLE", formed_on:"2013",
    image:"/public/images/mrs.jpg",
    color:"#ADFF2F",
    songs:["青と夏", "ライラック", "インフェルノ"] },

  { id:2, name:"クリープハイプ", formed_on:"2001",
    image:"/public/images/creep.jpg",
    color:"#FF69B4",
    songs:["栞", "愛の標識", "社会の窓"] },

  { id:3, name:"Official髭男dism", formed_on:"2012",
    image:"/public/images/higedan.jpg",
    color:"#FF3333",
    songs:["Pretender", "Subtitle", "宿命"] },

  { id:4, name:"King Gnu", formed_on:"2017",
    image:"/public/images/kinggnu.jpg",
    color:"#FFFFFF",
    songs:["白日", "一途", "逆夢"] },

  { id:5, name:"back number", formed_on:"2004",
    image:"/public/images/backnumber.jpg",
    color:"#3385FF",
    songs:["クリスマスソング", "高嶺の花子さん", "水平線"] },

  { id:6, name:"Saucy Dog", formed_on:"2013",
    image:"/public/images/saucy.jpg",
    color:"#FFFF00",
    songs:["シンデレラボーイ", "いつか", "結"] },

  { id:7, name:"マカロニえんぴつ", formed_on:"2012",
    image:"/public/images/macaroni.jpg",
    color:"#A855F7",
    songs:["なんでもないよ、", "恋人ごっこ", "ブルーベリー・ナイツ"] },
];

let nextArtistId = 1;

for (let i = 0; i < artist.length; i++) {
  if (artist[i].id >= nextArtistId) {
    nextArtistId = artist[i].id + 1;
  }
}

// 一覧画面
app.get("/artists", (req, res) => {
  res.render("artist");
});

// 新規登録画面
app.get("/artists/create", (req, res) => {
  res.redirect("/public/artist_new.html");
});

// 詳細画面
app.get("/artists/:id", (req, res) => {
  res.render("artist_detail", {
    id: req.params.id
  });
});

// 編集画面
app.get("/artists/edit/:id", (req, res) => {
  res.render("artist_edit", {
    id: req.params.id
  });
});

// 一覧取得
app.get("/api/artists", (req, res) => {
  res.json(artist);
});

// 詳細取得
app.get("/api/artists/:id", (req, res) => {
  const id = Number(req.params.id);

  for (let i = 0; i < artist.length; i++) {
    if (artist[i].id === id) {
      return res.json(artist[i]);
    }
  }

  res.status(404).json({
    error: "データが見つかりません"
  });
});
// Create（新規登録処理）
app.post("/api/artists", (req, res) => {

  const id = nextArtistId;
  const name = req.body.name;
  const formed_on = req.body.formed_on;
  const songs = req.body.songs;
  const image = req.body.image;
  const color = req.body.color;

  console.log(req.body);

  if (!name || !formed_on || !songs) {
    return res.status(400).json({
      error: "入力内容を確認してください"
    });
  }

  const newdata = {
    id: id,
    name: name,
    formed_on: formed_on,
    songs: songs.split(","),
    image: image,
    color: color
  };

  artist.push(newdata);
  nextArtistId++;
  console.log(artist);
  res.status(201).json(newdata);

});
// 更新処理
app.put("/api/artists/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!req.body.name || !req.body.formed_on ||
      !req.body.songs) {
    return res.status(400).json({
      error: "入力内容を確認してください"
    });
  }

  for (let i = 0; i < artist.length; i++) {
    if (artist[i].id === id) {

      artist[i].name = req.body.name;
      artist[i].formed_on = req.body.formed_on;
      artist[i].songs = req.body.songs.split(",");

      console.log(artist[i]);

      return res.json(artist[i]);
    }
  }

  res.status(404).json({
    error: "データが見つかりません"
  });
});

// 削除処理
app.delete("/api/artists/:id", (req, res) => {
  const id = Number(req.params.id);

  for (let i = 0; i < artist.length; i++) {
    if (artist[i].id === id) {

      artist.splice(i, 1);

      console.log(artist);

      return res.status(204).end();
    }
  }

  res.status(404).json({
    error: "データが見つかりません"
  });
});

//report2


app.get("/game", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  game.push( newdata );
　res.render('game', {data: game});
});


// APEXレジェンド管理

let game = [
  {
    id: 1,
    name: "レイス",
    real_name: "レネイ・ホープ・ブラジー",
    role: "スカーミッシャー",
    passive: "虚空からの声",
    tactical: "虚空へ",
    ultimate: "ディメンションリフト",
    image: "/public/images/wraith.jpg",
    color: "#A855F7"
  },
  {
    id: 2,
    name: "アクセル",
    real_name: "イサ・ウェグナー",
    role: "スカーミッシャー",
    passive: "ドリフト",
    tactical: "ニトロゲート",
    ultimate: "キックスタート",
    image: "/public/images/axle.jpg",
    color: "#FF9955"
  },
  {
    id: 3,
    name: "アッシュ",
    real_name: "アシュレイ・リード",
    role: "スカーミッシャー",
    passive: "捕食者の追跡／ダッシュ",
    tactical: "アークスネア",
    ultimate: "フェーズティア",
    image: "/public/images/ash.jpg",
    color: "#A0B9FF"
  },
  {
    id: 4,
    name: "ヴァルキリー",
    real_name: "今原カイリ",
    role: "リコン",
    passive: "VTOLジェット",
    tactical: "ミサイルスワーム",
    ultimate: "スカイハイダイブ",
    image: "/public/images/valkyrie.jpg",
    color: "#FFAB62"
  },
  {
    id: 5,
    name: "ヴァンテージ",
    real_name: "シオマラ・コントレラス",
    role: "リコン",
    passive: "スポッターレンズ",
    tactical: "エコーロケーション",
    ultimate: "スナイパーマーク",
    image: "/public/images/vantage.jpg",
    color: "#91E1FF"
  },
  {
    id: 6,
    name: "オクタン",
    real_name: "オクタビオ・シルバ",
    role: "スカーミッシャー",
    passive: "高速修復",
    tactical: "興奮剤",
    ultimate: "ジャンプパッド",
    image: "/public/images/octane.jpg",
    color: "#B6FC38"
  },
  {
    id: 7,
    name: "オルター",
    real_name: "インリン・ルイ",
    role: "スカーミッシャー",
    passive: "リフトの贈り物",
    tactical: "ヴォイドパッセージ",
    ultimate: "ヴォイドネクサス",
    image: "/public/images/alter.jpg",
    color: "#CA95FA"
  },
  {
    id: 8,
    name: "カタリスト",
    real_name: "トレッサ・クリスタル・スミス",
    role: "コントローラー",
    passive: "レインフォース",
    tactical: "スパイクストリップ",
    ultimate: "フェロバリケード",
    image: "/public/images/catalyst.jpg",
    color: "#A4AAFF"
  },
  {
    id: 9,
    name: "クリプト",
    real_name: "パク・テジュン",
    role: "リコン",
    passive: "ニューロリンク",
    tactical: "スパイドローン",
    ultimate: "ドローンEMP",
    image: "/public/images/crypto.jpg",
    color: "#79F5A6"
  },
  {
    id: 10,
    name: "コースティック",
    real_name: "アレクサンダー・ノックス",
    role: "コントローラー",
    passive: "Noxビジョン／フィールドリサーチ",
    tactical: "Noxガストラップ",
    ultimate: "Noxガスグレネード",
    image: "/public/images/caustic.jpg",
    color: "#C1D955"
  },
  {
    id: 11,
    name: "コンジット",
    real_name: "ロウェナ・ヴァレンティーナ・コーフィー・ディビーナ",
    role: "サポート",
    passive: "セイバースピード",
    tactical: "レイディアントトランスファー",
    ultimate: "エネルギーバリケード",
    image: "/public/images/conduit.jpg",
    color: "#FFDC59"
  },
  {
    id: 12,
    name: "シア",
    real_name: "オビ・エドラシム",
    role: "リコン",
    passive: "ハートシーカー",
    tactical: "フォーカス・オブ・アテンション",
    ultimate: "ショーケース",
    image: "/public/images/seer.jpg",
    color: "#60DEFA"
  },
  {
    id: 13,
    name: "ジブラルタル",
    real_name: "マコア・ジブラルタル",
    role: "サポート",
    passive: "ガンシールド／モメンタムブースト",
    tactical: "プロテクトドーム",
    ultimate: "防衛爆撃",
    image: "/public/images/gibraltar.jpg",
    color: "#FF966B"
  },
  {
    id: 14,
    name: "スパロー",
    real_name: "エネア・ダヴィデ・グアリーノ",
    role: "リコン",
    passive: "ダブルジャンプ",
    tactical: "トラッカーダーツ",
    ultimate: "スティンガーボルト",
    image: "/public/images/sparrow.jpg",
    color: "#FF8260"
  },
  {
    id: 15,
    name: "ニューキャッスル",
    real_name: "ジャクソン・ウィリアムズ",
    role: "サポート",
    passive: "傷兵警護",
    tactical: "モバイルプロテクター",
    ultimate: "キャッスルウォール",
    image: "/public/images/newcastle.jpg",
    color: "#7AB5FF"
  },
  {
    id: 16,
    name: "パスファインダー",
    real_name: "パスファインダー",
    role: "スカーミッシャー",
    passive: "内部情報",
    tactical: "グラップリングフック",
    ultimate: "ジップラインガン",
    image: "/public/images/pathfinder.jpg",
    color: "#50D6FF"
  },
  {
    id: 17,
    name: "バリスティック",
    real_name: "オーガスト・モンゴメリー・ブリンクマン",
    role: "アサルト",
    passive: "ガンスリング",
    tactical: "ウィスラー",
    ultimate: "テンペスト",
    image: "/public/images/ballistic.jpg",
    color: "#F0C888"
  },
  {
    id: 18,
    name: "バンガロール",
    real_name: "アニータ・ウィリアムズ",
    role: "アサルト",
    passive: "駆け足",
    tactical: "スモークランチャー",
    ultimate: "ローリングサンダー",
    image: "/public/images/bangalore.jpg",
    color: "#FF9966"
  },
  {
    id: 19,
    name: "ヒューズ",
    real_name: "ウォルター・フィッツロイ・ジュニア",
    role: "アサルト",
    passive: "グレネーダー",
    tactical: "ナックルクラスター",
    ultimate: "マザーロード",
    image: "/public/images/fuse.jpg",
    color: "#FFB142"
  },
  {
    id: 20,
    name: "ブラッドハウンド",
    real_name: "不明",
    role: "リコン",
    passive: "トラッカー",
    tactical: "全能の目",
    ultimate: "主神のクローク",
    image: "/public/images/bloodhound.jpg",
    color: "#FF5D5D"
  },
  {
    id: 21,
    name: "ホライゾン",
    real_name: "マリー・ソマーズ",
    role: "スカーミッシャー",
    passive: "スペースウォーク",
    tactical: "グラビティリフト",
    ultimate: "ブラックホール",
    image: "/public/images/horizon.jpg",
    color: "#8BD5FF"
  },
  {
    id: 22,
    name: "マッドマギー",
    real_name: "マーガレット・コーヒレ",
    role: "アサルト",
    passive: "ウォーロードの怒り",
    tactical: "ライオットドリル",
    ultimate: "モンケン",
    image: "/public/images/madmaggie.jpg",
    color: "#FF7955"
  },
  {
    id: 23,
    name: "ミラージュ",
    real_name: "エリオット・ウィット",
    role: "サポート",
    passive: "神出鬼没",
    tactical: "サイクアウト",
    ultimate: "パーティーライフ",
    image: "/public/images/mirage.jpg",
    color: "#FFD056"
  },
  {
    id: 24,
    name: "ライフライン",
    real_name: "アジェイ・チェ",
    role: "サポート",
    passive: "戦う衛生兵／コンバットグライド",
    tactical: "D.O.C.ヒールドローン",
    ultimate: "D.O.C.ヘイローシールド",
    image: "/public/images/lifeline.jpg",
    color: "#67F1DB"
  },
  {
    id: 25,
    name: "ランパート",
    real_name: "ラムヤ・パリーク",
    role: "コントローラー",
    passive: "戦闘改造職人",
    tactical: "増幅バリケード",
    ultimate: "ミニガン「シーラ」",
    image: "/public/images/rampart.jpg",
    color: "#FF80B0"
  },
  {
    id: 26,
    name: "レヴナント",
    real_name: "カレブ・クロス",
    role: "アサルト",
    passive: "アサシンの本能",
    tactical: "シャドウパウンス",
    ultimate: "フォージシャドウ",
    image: "/public/images/revenant.jpg",
    color: "#FF5252"
  },
  {
    id: 27,
    name: "ローバ",
    real_name: "ローバ・アンドラーデ",
    role: "サポート",
    passive: "アイフォークオリティ",
    tactical: "盗賊の相棒",
    ultimate: "ブラックマーケットブティック",
    image: "/public/images/loba.jpg",
    color: "#FF91AB"
  },
  {
    id: 28,
    name: "ワットソン",
    real_name: "ナタリー・パケット",
    role: "コントローラー",
    passive: "天才のひらめき",
    tactical: "周辺セキュリティ",
    ultimate: "インターセプターパイロン",
    image: "/public/images/wattson.jpg",
    color: "#79CFFF"
  }
];

let nextGameId = 1;

for (let i = 0; i < game.length; i++) {
  if (game[i].id >= nextGameId) {
    nextGameId = game[i].id + 1;
  }
}

// 一覧画面
app.get("/game", (req, res) => {
  res.render("game");
});

// 新規登録画面
app.get("/game/create", (req, res) => {
  res.redirect("/public/game_new.html");
});

// 詳細画面
app.get("/game/:id", (req, res) => {
  res.render("game_detail", {
    id: req.params.id
  });
});

// 編集画面
app.get("/game/edit/:id", (req, res) => {
  res.render("game_edit", {
    id: req.params.id
  });
});

// 一覧取得
app.get("/api/game", (req, res) => {
  res.json(game);
});

// 詳細取得
app.get("/api/game/:id", (req, res) => {
  const id = Number(req.params.id);

  for (let i = 0; i < game.length; i++) {
    if (game[i].id === id) {
      return res.json(game[i]);
    }
  }

  res.status(404).json({
    error: "データが見つかりません"
  });
});

// Create（新規登録処理）
app.post("/api/game", (req, res) => {

  const id = nextGameId;
  const name = req.body.name;
  const real_name = req.body.real_name;
  const role = req.body.role;
  const passive = req.body.passive;
  const tactical = req.body.tactical;
  const ultimate = req.body.ultimate;
  const image = req.body.image;
  const color = req.body.color;

  console.log(req.body);

  if (!name || !role || !passive ||
      !tactical || !ultimate) {

    return res.status(400).json({
      error: "入力内容を確認してください"
    });

  }

  const newdata = {
    id: id,
    name: name,
    real_name: real_name,
    role: role,
    passive: passive,
    tactical: tactical,
    ultimate: ultimate,
    image: image,
    color: color
  };

  game.push(newdata);
  nextGameId++;
  console.log(game);
  res.status(201).json(newdata);
});
// 更新処理
app.put("/api/game/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!req.body.name || !req.body.role ||
      !req.body.passive || !req.body.tactical ||
      !req.body.ultimate) {
    return res.status(400).json({
      error: "入力内容を確認してください"
    });
  }

  for (let i = 0; i < game.length; i++) {
    if (game[i].id === id) {

      game[i].name = req.body.name;
      game[i].real_name = req.body.real_name || "";
      game[i].role = req.body.role;
      game[i].passive = req.body.passive;
      game[i].tactical = req.body.tactical;
      game[i].ultimate = req.body.ultimate;

      if (req.body.image !== undefined) {
        game[i].image = req.body.image;
      }

      if (req.body.color !== undefined) {
        game[i].color = req.body.color;
      }

      console.log(game[i]);

      return res.json(game[i]);
    }
  }

  res.status(404).json({
    error: "データが見つかりません"
  });
});

// 削除処理
app.delete("/api/game/:id", (req, res) => {
  const id = Number(req.params.id);

  for (let i = 0; i < game.length; i++) {
    if (game[i].id === id) {

      game.splice(i, 1);

      console.log(game);

      return res.status(204).end();
    }
  }

  res.status(404).json({
    error: "データが見つかりません"
  });
});

//report3

// report 3 アニメ管理

let anime = [
  {
    id: 1,
    name: "NANA",
    released_on: "2006-04-05",
    genre: "青春・音楽",
    image: "/public/images/nana.jpg",
    color: "#FF69B4",
    characters: [
      "大崎ナナ",
      "小松奈々",
      "本城蓮",
      "一ノ瀬巧",
      "岡崎真一"
    ]
  },

  {
    id: 2,
    name: "コードギアス 反逆のルルーシュ",
    released_on: "2006-10-05",
    genre: "SF・ロボット",
    image: "/public/images/geass.jpg",
    color: "#9933FF",
    characters: [
      "ルルーシュ・ランペルージ",
      "枢木スザク",
      "C.C.",
      "紅月カレン",
      "ナナリー・ランペルージ"
    ]
  },

  {
    id: 3,
    name: "新世紀エヴァンゲリオン",
    released_on: "1995-10-04",
    genre: "SF・ロボット",
    image: "/public/images/eva.jpg",
    color: "#ADFF2F",
    characters: [
      "碇シンジ",
      "綾波レイ",
      "惣流・アスカ・ラングレー",
      "葛城ミサト",
      "渚カヲル"
    ]
  },

  {
    id: 4,
    name: "ワンパンマン",
    released_on: "2015-10-04",
    genre: "アクション・コメディ",
    image: "/public/images/onepunchman.jpg",
    color: "#FFFF00",
    characters: [
      "サイタマ",
      "ジェノス",
      "戦慄のタツマキ",
      "音速のソニック",
      "無免ライダー"
    ]
  },

  {
    id: 5,
    name: "DEATH NOTE",
    released_on: "2006-10-03",
    genre: "サスペンス",
    image: "/public/images/deathnote.jpg",
    color: "#FF3333",
    characters: [
      "夜神月",
      "L",
      "リューク",
      "弥海砂",
      "夜神総一郎"
    ]
  }
];

let nextAnimeId = 1;

for (let i = 0; i < anime.length; i++) {
  if (anime[i].id >= nextAnimeId) {
    nextAnimeId = anime[i].id + 1;
  }
}

// 一覧画面
app.get("/anime", (req, res) => {
  res.render("anime");
});

// 新規登録画面
app.get("/anime/create", (req, res) => {
  res.redirect("/public/anime_new.html");
});

// 詳細画面
app.get("/anime/:id", (req, res) => {
  res.render("anime_detail", {
    id: req.params.id
  });
});

// 編集画面
app.get("/anime/edit/:id", (req, res) => {
  res.render("anime_edit", {
    id: req.params.id
  });
});

// 一覧取得
app.get("/api/anime", (req, res) => {
  res.json(anime);
});

// 詳細取得
app.get("/api/anime/:id", (req, res) => {
  const id = Number(req.params.id);

  for (let i = 0; i < anime.length; i++) {
    if (anime[i].id === id) {
      return res.json(anime[i]);
    }
  }

  res.status(404).json({
    error: "データが見つかりません"
  });
});

// Create（新規登録処理）
app.post("/api/anime", (req, res) => {

  const id = nextAnimeId;
  const name = req.body.name;
  const released_on = req.body.released_on;
  const genre = req.body.genre;
  const characters = req.body.characters;
  const image = req.body.image;
  const color = req.body.color;

  console.log(req.body);

  if (!name || !released_on || !genre || !characters) {
    return res.status(400).json({
      error: "入力内容を確認してください"
    });
  }

  const newdata = {
    id: id,
    name: name,
    released_on: released_on,
    genre: genre,
    characters: characters.split("\n"),
    image: image,
    color: color
  };

  anime.push(newdata);
  nextAnimeId++;
  console.log(anime);
  res.status(201).json(newdata);
});

// 更新処理
app.put("/api/anime/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!req.body.name || !req.body.released_on ||
      !req.body.genre || !req.body.characters) {
    return res.status(400).json({
      error: "入力内容を確認してください"
    });
  }

  for (let i = 0; i < anime.length; i++) {
    if (anime[i].id === id) {

      anime[i].name = req.body.name;
      anime[i].released_on = req.body.released_on;
      anime[i].genre = req.body.genre;
      anime[i].characters =
        req.body.characters.split("\n");

      console.log(anime[i]);

      return res.json(anime[i]);
    }
  }

  res.status(404).json({
    error: "データが見つかりません"
  });
});

// 削除処理
app.delete("/api/anime/:id", (req, res) => {
  const id = Number(req.params.id);

  for (let i = 0; i < anime.length; i++) {
    if (anime[i].id === id) {

      anime.splice(i, 1);

      console.log(anime);

      return res.status(204).end();
    }
  }

  res.status(404).json({
    error: "データが見つかりません"
  });
});