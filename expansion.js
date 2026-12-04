/* LINK ARENA expansion cards. Existing type IDs 0–16 unchanged. */
(function(){
"use strict";
const cards=[["攻撃！","他の全員がカードを1枚引く","⚔"],["悪魔の施し","3枚引き、手札をランダムに2枚捨てる","🔥"],["祝福","手札を1枚捨てる","✨"],["大変動","全員が手札を最大3枚捨て、2枚引く","🌋"],["呪いの金貨","手札が2枚以下なら1枚引く","🪙"],["死神","このカードは場に出せない。別の効果で捨てるか渡す","💀"],["デジャヴ","直前に出されたカードの発動効果を再現する","🪞"],["失敗","自分がカードを1枚引く","💥"],["足枷","手札が3枚以下の場合は出せない","⛓"],["怨念","自分の手札1枚をランダムに怨念に変える","👻"],["手札抹殺","全員が手札を捨て、同じ枚数引き直す","🌀"],["穴開けパンチ","手札1枚に中央の穴を追加する","🕳"],["起死回生！","手札が最多なら左側が3つ穴になる","✊"],["孤独な玉座","手札の左右端にあると左側が3つ穴になる","👑"],["幸運の四葉","手札が4枚以上なら左側が3つ穴になる","🍀"],["魔法の羽","他の全員が1枚引き、ランダムに1枚捨てる","🪶"],["地雷","手札から捨てられた場合、持ち主が2枚引く","💣"],["ジャストフィット！","凹凸が完全一致したら手札を1枚捨てる","🧩"],["賢者の石","手札1枚の左側を3つ穴に変える","💎"],["再構築","自分の手札を最大4枚捨て、3枚引く","🧱"],["リサイクル","全員が手札を最大1枚捨て、1枚引く","♻"],["リフレッシュ","自分の手札を捨て、同じ枚数引き直す","🔄"],["スキップ","次のプレイヤーの手番を飛ばす","🚫"],["最高のカード！","特殊効果なし。凹凸を合わせて出す","⭐"],["ウノ！","手札が1枚の全員が2枚引く","❗"],["勝利！","自分の手札がこの1枚だけの場合に出せる","🏆"]];
const rare=new Set([22,25,33,42]);
function randomType(rand){return rand(100)<54?rand(17):(()=>{let t=17+rand(cards.length);if(rare.has(t)&&rand(3)!==0)t=17+rand(cards.length);return t})()}
function effective(c,hands,actor){
 const h=hands[actor],n=h.length;let left=c.left;
 if(c.type===29&&hands.every(x=>x.length<=n)||c.type===30&&(h[0]===c||h[h.length-1]===c)||c.type===31&&n>=4)left=7;
 return {...c,left};
}
function allowed(c,h){return c.type!==22&&(c.type!==25||h.length>3)&&(c.type!==42||h.length===1)}
function apply(type,ctx){
 const {hands,actor,active,rand,draw,attack,skip,make,fit}=ctx;
 const h=hands[actor],others=active.filter(i=>i!==actor);
 const discard=(i,n)=>{let count=0,mines=0;while(count<n&&hands[i].length){const c=hands[i].splice(rand(hands[i].length),1)[0];if(c.type===33)mines++;count++}if(mines)draw(i,mines*2);return count};
 const replace=(i)=>{const n=hands[i].length;discard(i,n);draw(i,n)};
 const randomHand=()=>h.length?h[rand(h.length)]:null;
 switch(type){
 case 17:others.forEach(i=>attack(i,1));return "他のプレイヤーに1枚ずつドロー攻撃しました。";
 case 18:draw(actor,3);discard(actor,2);return "3枚引き、手札を2枚捨てました。";
 case 19:discard(actor,1);return "手札を1枚捨てました。";
 case 20:active.forEach(i=>{discard(i,3);draw(i,2)});return "全員が最大3枚捨て、2枚引きました。";
 case 21:if(h.length<=2){draw(actor,1);return "呪いで1枚引きました。"}return "呪いは発動しませんでした。";
 case 22:return "死神は出せません。";
 case 23:return "再現できる発動効果がありません。";
 case 24:draw(actor,1);return "山札から1枚引きました。";
 case 25:return "足枷を出しました。";
 case 26:{const c=randomHand();if(c)c.type=26;return "手札1枚を変化させました。"}
 case 27:active.forEach(replace);return "全員が手札を引き直しました。";
 case 28:{const c=randomHand();if(c)c.left|=2;return "手札1枚に中央の穴を追加しました。"}
 case 29:case 30:case 31:return "条件に応じた接続口で出しました。";
 case 32:others.forEach(i=>{draw(i,1);discard(i,1)});return "他の全員が1枚引き、1枚捨てました。";
 case 33:return "地雷を出しました。";
 case 34:if(fit){discard(actor,1);return "完全一致！ 手札を1枚捨てました。"}return "完全一致ではありませんでした。";
 case 35:{const c=randomHand();if(c)c.left=7;return "手札1枚を3つ穴に変えました。"}
 case 36:discard(actor,4);draw(actor,3);return "手札を最大4枚捨て、3枚引きました。";
 case 37:active.forEach(i=>{discard(i,1);draw(i,1)});return "全員が手札を1枚交換しました。";
 case 38:replace(actor);return "手札を引き直しました。";
 case 39:skip();return "次のプレイヤーの手番を飛ばします。";
 case 40:return "最高のカードを出しました！";
 case 41:active.filter(i=>hands[i].length===1).forEach(i=>draw(i,2));return "手札が1枚のプレイヤーが2枚引きました。";
 case 42:return "勝利！";
 default:return null;
 }
}
window.LAExpansion={cards,randomType,effective,allowed,apply};
})();