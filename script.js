// JavaScript
console.log('Hello world!');

const map = L.map('map').setView([35.643376,139.794172], 30);

//L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    //attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//}).addTo(map);

L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg', {attribution: '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank">国土地理院</a>',}).addTo(map);

//アイコン
//const whiteIcon = L.icon({
  //iconUrl: 'images/ico.png',
  //shadowUrl: 'images/ico_shadow.png',

//iconSize:     [40, 40], // size of the icon
//shadowSize:   [40, 40], // size of the shadow
//iconAnchor:   [20, 40], // point of the icon which will correspond to marker's location
//shadowAnchor: [20, 40],  // the same for the shadow
//popupAnchor:  [0, -42] // point from which the popup should open relative to the iconAnchor
//});

//複数アイコンをまとめて定義
const circleIcon = L.Icon.extend({
  options: {
    shadowUrl: 'images/ico_shadow.png',
    iconSize: [40, 40],
    shadowSize: [40, 40],
    iconAnchor: [20, 40],
    shadowAnchor: [20, 40],
    popupAnchor: [0, -42]
  }
});

const whiteIcon = new circleIcon({ iconUrl: 'images/ico.png' }),
  pinkIcon = new circleIcon({ iconUrl: 'images/ico_pink.png' });
  blueIcon = new circleIcon({ iconUrl: 'images/ico_blue.png' });

L.marker([35.643376,139.794172], { icon: whiteIcon }).addTo(map).bindPopup('DXTEEN有明埋めるぞ！').openPopup();
L.marker([48.695247, 111.82004], { icon: pinkIcon }).addTo(map).bindPopup('こんにちは！');
L.marker([10.346972156, 92.1345796], { icon: blueIcon }).addTo(map).bindPopup('Hello！');


const circle = L.circle([43.052834, 141.61377], {
  color: 'green', //円の輪郭線の色
  fillColor: 'rgba(200, 98, 185, 1)', //円の塗りつぶしの色
  fillOpacity: 0.3, //塗りつぶしの不透明度
  radius: 2000 //半径、メートルで指定
}).addTo(map);
circle.bindPopup("半径2kmの範囲");

// 多角形の表示
const polygon = L.polygon([
  [35.643376,139.794172],
  [48.695247, 111.82004],
  [10.346972156, 92.1345796]
], {
  color: 'red',
  fillColor: 'rgba(78, 230, 101, 1)',
  fillOpacity: 0.3
}).addTo(map);

// クリック位置の緯度経度表示
const popup = L.popup();

function onMapClick(e) {
  popup
    .setLatLng(e.latlng)
    .setContent("ここは" + e.latlng.toString() + "です")
    .openOn(map);
}

map.on('click', onMapClick);