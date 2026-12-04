(function(){
"use strict";
const rules=[
[/死神|呪い|ナイトメア|黒魔術|不吉|悪魔/,1],
[/鍵|牢獄|足枷|手錠|型取り/,2],
[/砂時計|タイム|巻き戻し/,3],
[/勇気のクリスタル/,4],[/力のクリスタル/,5],[/知恵のクリスタル/,6],
[/フェニックス|青い鳥/,7],[/孤島|オアシス|大嵐|洪水/,8],
[/コンパス|探検|地図|ルート/,9],[/靴/,10],[/宝|金のリンゴ|ジャックポット/,11],
[/鏡|デジャヴ|上書き|クローン/,12],[/杖|変化|流れ星/,13],[/鐘|ファンファーレ/,14],
[/トルネード|吹き飛ばし|突風/,15],[/ランプ|聖杯|ゴブレット/,16],
[/怨念|人形|ゾンビ|幽霊/,17],[/トラップ|地雷/,18],[/爆弾/,19],[/玉座/,20],
[/ただのカード|攻撃/,21],[/シールド|変わらず|お守り/,22],
[/リバース|入れ替え|ハンドチェンジ|ローテーション|分かれ道|転送/,23],
[/プレゼント|贈り物|交易船|フリーマーケット/,24],
[/鍛冶屋|リペア|ハンマー|斧|ドリル|穴開け|発掘/,25],
[/祝福|救済|浄化|救い|慈悲/,26],
[/カオス|混乱|水晶|オーブ|宝球|コア|共鳴|ルーン/,27],
[/ドロー|手札抹殺|リフレッシュ|瞑想|再構築/,28],
[/スキップ|アンコール/,29],[/魔法の羽|羽/,38],
[/失敗|大変動|対消滅/,32],[/ジョーカー|ミミック|仮面/,33],
[/勝利|最高|ウノ/,35],[/フォーチュン/,36],[/四葉/,37],
[/リサイクル/,39],[/ポータル|ワームホール|召喚|空間/,40],
[/賢者の石|クリスタル/,6],[/魔法|巻物|研究所/,0],
[/パズル|完全|ジャストフィット|完璧/,49]
];
let ready=false;
function index(name,type){const hit=rules.find(([r])=>r.test(name));return hit?hit[1]:[45,46,47,48,50,51,52][Math.abs(type||0)%7]}
function html(name,type,fallback){const i=index(name,type);return '<span class="la-art-wrap"><span class="la-art-fallback">'+fallback+'</span><span aria-hidden="true" class="la-ai-icon" style="--sx:'+(i%8)*100/7+'%;--sy:'+Math.floor(i/8)*100/7+'%"></span></span>'}
const css=document.createElement("style");
css.textContent='.la-art-wrap{position:relative;display:grid;place-items:center;width:70%;max-width:64px;aspect-ratio:1;flex-shrink:1;min-height:0}.la-art-fallback{display:grid;place-items:center;width:100%;height:100%}.la-art-fallback svg{width:100%!important;height:100%!important}.la-ai-icon{display:none;width:100%;height:100%;background-image:url("arena-art.webp");background-size:800% 800%;background-position:var(--sx) var(--sy);background-repeat:no-repeat}.la-art-ready .la-ai-icon{display:block}.la-art-ready .la-art-fallback{display:none}.la-art-ready .deck-back,.la-art-ready .deck-card{background-image:url("arena-art.webp")!important;background-size:800% 800%!important;background-position:14.285714% 71.428571%!important;background-repeat:no-repeat!important;color:transparent!important;border-color:transparent!important;box-shadow:none!important}.la-art-ready .deck-back:before,.la-art-ready .deck-back:after,.la-art-ready .deck-card:before,.la-art-ready .deck-card:after{display:none!important}';
document.head.appendChild(css);
const img=new Image();img.onload=()=>{ready=true;document.documentElement.classList.add("la-art-ready")};img.src="arena-art.webp";
window.LAArt={html,index,get ready(){return ready}};
})();