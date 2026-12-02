/* お申し込み：人数 × 客室タイプ × 座席クラス → 商品コード・旅行代金・カートURL */
(function(){
  /* キーは「人数-客室-座席クラス」。unit はお一人様の旅行代金（円） */
  var PLANS = {
  "1-BAL-Y":  {code:"MED12B-1-BAL-Y", unit:1278000, url:"cart.html?plan=MED12B-1-BAL-Y&pax=1"},
  "1-BAL-PY": {code:"MED12B-1-BAL-PY", unit:1498000, url:"cart.html?plan=MED12B-1-BAL-PY&pax=1"},
  "1-BAL-C":  {code:"MED12B-1-BAL-C", unit:1958000, url:"cart.html?plan=MED12B-1-BAL-C&pax=1"},
  "1-JSU-Y":  {code:"MED12B-1-JSU-Y", unit:1598000, url:"cart.html?plan=MED12B-1-JSU-Y&pax=1"},
  "1-JSU-PY": {code:"MED12B-1-JSU-PY", unit:1818000, url:"cart.html?plan=MED12B-1-JSU-PY&pax=2"},
  "1-JSU-C":  {code:"MED12B-1-JSU-C", unit:2278000, url:"cart.html?plan=MED12B-1-JSU-C&pax=1"},
  "1-STE-Y":  {code:"MED12B-1-STE-Y", unit:2089000, url:"cart.html?plan=MED12B-1-STE-Y&pax=1"},
  "1-STE-PY": {code:"MED12B-1-STE-PY", unit:2318000, url:"cart.html?plan=MED12B-1-STE-PY&pax=1"},
  "1-STE-C":  {code:"MED12B-1-STE-C", unit:2778000, url:"cart.html?plan=MED12B-1-STE-C&pax=1"},
  "2-BAL-Y":  {code:"MED12B-2-BAL-Y", unit:998000, url:"cart.html?plan=MED12B-2-BAL-Y&pax=2"},
  "2-BAL-PY": {code:"MED12B-2-BAL-PY", unit:1218000, url:"cart.html?plan=MED12B-2-BAL-PY&pax=2"},
  "2-BAL-C":  {code:"MED12B-2-BAL-C", unit:1678000, url:"cart.html?plan=MED12B-2-BAL-C&pax=2"},
  "2-JSU-Y":  {code:"MED12B-2-JSU-Y", unit:1178000, url:"cart.html?plan=MED12B-2-JSU-Y&pax=2"},
  "2-JSU-PY": {code:"MED12B-2-JSU-PY", unit:1398000, url:"cart.html?plan=MED12B-2-JSU-PY&pax=2"},
  "2-JSU-C":  {code:"MED12B-2-JSU-C", unit:1858000, url:"cart.html?plan=MED12B-2-JSU-PY&pax=2"},
  "2-STE-Y":  {code:"MED12B-2-STE-Y", unit:1418000, url:"cart.html?plan=MED12B-2-STE-Y&pax=2"},
  "2-STE-PY": {code:"MED12B-2-STE-PY", unit:1638000, url:"cart.html?plan=MED12B-2-STE-PY&pax=2"},
  "2-STE-C":  {code:"MED12B-2-STE-C", unit:2098000, url:"cart.html?plan=MED12B-2-STE-C&pax=2"},
  "3-BAL-Y":  {code:"MED12B-3-BAL-Y", unit:938000, url:"cart.html?plan=MED12B-3-BAL-Y&pax=3"},
  "3-JSU-Y":  {code:"MED12B-3-JSU-Y", unit:1118000, url:"cart.html?plan=MED12B-3-JSU-Y&pax=3"},
  "3-JSU-PY": {code:"MED12B-3-JSU-PY", unit:1338000, url:"cart.html?plan=MED12B-3-JSU-PY&pax=3"},
  "3-JSU-C":  {code:"MED12B-3-JSU-C", unit:1798000, url:"https://stg-cart.aonami-travel.example/cart.html?plan=MED12B-3-JSU-C&pax=3"},
  "3-STE-Y":  {code:"MED12B-3-STE-Y", unit:1358000, url:"cart.html?plan=MED12B-3-STE-Y&pax=3"},
  "3-STE-C":  {code:"MED12B-3-STE-C", unit:2038000, url:"cart.html?plan=MED12B-3-STE-C&pax=3"}
  };
  var ROOM_NAMES = {BAL: "バルコニー付き海側客室", JSU: "ジュニアスイート", STE: "スイート"};
  var CLS_NAMES = {Y: "エコノミークラス", PY: "プレミアムエコノミークラス", C: "ビジネスクラス"};
  var state = {pax: "2", room: "BAL", cls: "Y"};
  var $ = function(id){ return document.getElementById(id); };
  var yen = function(n){ return n.toLocaleString("ja-JP") + "円"; };
  var current = null;

  function update(){
    var key = state.pax + "-" + state.room + "-" + state.cls;
    var go = $("bk-go");
    current = PLANS[key] || null;
    $("room-name").textContent = ROOM_NAMES[state.room];
    $("bk-pax").textContent = state.pax;
    if (!current) {
      $("bk-unit").textContent = "—";
      $("bk-total").textContent = "—";
      $("bk-msg").textContent = "この組み合わせはお選びいただけません。人数または客室タイプを変更してください。";
      go.removeAttribute("href");
      go.setAttribute("aria-disabled", "true");
      return;
    }
    $("bk-unit").textContent = yen(current.unit);
    $("bk-total").textContent = yen(current.unit * Number(state.pax));
    $("bk-msg").textContent = "";
    go.setAttribute("href", current.url);
    go.removeAttribute("aria-disabled");
  }

  $("sel-pax").addEventListener("change", function(e){ state.pax = e.target.value; update(); });
  $("sel-cls").addEventListener("change", function(e){ state.cls = e.target.value; update(); });
  $("open-room").addEventListener("click", function(){
    gtag("event", "popup_open", {popup_name: "room"});
    $("dlg-room").showModal();
  });
  document.querySelectorAll(".room-card").forEach(function(btn){
    btn.addEventListener("click", function(){
      state.room = btn.getAttribute("data-room");
      $("dlg-room").close();
      update();
    });
  });
  $("bk-go").addEventListener("click", function(){
    if (!current) { return; }
    gtag("event", "begin_checkout", {
      currency: "USD",
      value: current.unit * Number(state.pax),
      items: [{
        item_id: current.code,
        item_name: "地中海クルーズ10日間の旅",
        item_variant: ROOM_NAMES[state.room] + "／" + CLS_NAMES[state.cls],
        price: current.unit,
        quantity: Number(state.pax)
      }]
    });
  });
  update();
})();
