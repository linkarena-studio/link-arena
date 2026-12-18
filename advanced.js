/* LINK ARENA advanced expansion: adapted effects for browser rules. */
(function(){
"use strict";
const E=window.LAExpansion;
const defs=[["orb","秘儀の宝球","自分は1枚捨て、他の全員が1枚引く","🔮"],["black","黒魔術","自分の手札1枚を死神に変化させる","📕"],["blow","吹き飛ばし","次の人は手札をランダムに2枚捨て、2枚引く","💨"],["mold","型取り","手札1枚をこのカードと同じ凹凸にする","🗝"],["purify","浄化の光","自分の手札にある死神をすべて捨てる","☀"],["overwrite","上書き","手札1枚を直前に出されたカードの種類に変える","📑"],["scythe","死神の大鎌","次の人の手札1枚を死神にする","⚒"],["stone","変わらずの石","種類・凹凸の変化を受けない","🪨"],["hammer","変形ハンマー","自分の手札1枚の凹凸をランダムに変更","🔨"],["hourglass","魔法の砂時計","完全一致で出せたらもう一度自分の番","⌛"],["meditate","瞑想","3枚引き、3枚捨てる","🧘"],["perfect","完璧主義","完全一致で出せば2枚捨て、それ以外なら1枚引く","⚙"],["phoenix","フェニックス","手札にある間、7ターン経過すると卵になる","🐦"],["hook","海賊の鉤爪","手札が2枚以下の他の全員が1枚引く","🪝"],["cocoon","さなぎ","種類が変化するとき、代わりに蝶に変化する","🦋"],["shapeSwap","形状入れ替え","自分の手札2枚の凹凸を交換する","🔀"],["specimen","標本作成","自分の手札1枚を変わらずの石にする","🫙"],["summon","召喚ポータル","自分の手札1枚をただのカードに変える","🌀"],["tornado","トルネード","全員が手札1枚を次の人へ渡す処理を2回行う","🌪"],["map","宝の地図","持ち主がカードを4枚出すと宝に変化する","🗺"],["core","不安定なコア","各ターン開始時に凹凸がランダムに変わる","⚙"],["abyss","深淵の杖","手札が最少のプレイヤーの手札1枚を死神に変える","🪄"],["cauldron","錬金の大釜","手札をランダムに2枚捨て、1枚引く","🥣"],["bell","救いの鐘","手札が4枚以上の全員が2枚捨てる","🔔"],["grail","聖杯","自分の手札の穴のないカードをただのカードに変える","🏆"],["coin","コイントス","50%の確率でもう一度自分の番","🪙"],["confuse","混乱","次の人は次のターンにランダムな行動を取る","❔"],["dream","ドリームキャッチャー","捨てられると手札1枚の左側を3つ穴にする","🪶"],["doll","恨みの人形","捨てられると手札2枚を怨念に変える","🪆"],["fanfare","ファンファーレ","次に出されるカードの発動効果を2回適用する","🎺"],["fork","分かれ道","進行方向をランダムに決める","↔"],["roulette","ルーレット！","ランダムなプレイヤーの番になる","🎡"],["gamble","ギャンブル！","ランダムに手札1枚を捨てるか1枚引く","🎲"],["apple","金のリンゴ","ランダムな手札1枚を最高のカードに変える","🍏"],["jackpot","ジャックポット！！","このカードで勝利すると特別勝利メッセージ","🎰"],["miracle","ミラクル！","手札2枚をランダムに捨てる","🎇"],["wand","変化の杖","手札1枚を最高のカードか死神に変える","🪄"],["rune","奇妙なルーン石","手札の枚数が奇数なら左側が3つ穴になる","🟣"],["gift","贈り物！","ランダムな手札1枚を次の人に渡す","💐"],["charm","お守り","自分が引いて手番を終えると左側が3つ穴になる","🧧"],["pendulum","慈悲のペンデュラム","手札が最も多い人の番になる","🔻"],["crystal","予言の水晶","手札1枚をランダムなカードに変える","🔮"],["throw","投石","他のランダムな1人が1枚引く","🪨"],["surprise","びっくり箱","ランダムな発動効果を発動する","🎁"],["bird","幸せの青い鳥","他のランダムな人の手札1枚を青い鳥に変える","🐦"],["shrine","変性の祠","変形ハンマーか穴開けパンチの効果を発動","⛩"],["trap","トラップ！","25%の確率で自分が2枚引く","⚠"],["axe","木こりの斧","捨てられると金の斧に変化して手札に戻る","🪓"],["wormhole","ワームホール","ランダムな相手と手札をすべて交換する","🕳"],["market","フリーマーケット","全員が手札1枚を次の人に渡す処理を2回行う","🏪"],["flood","洪水","全員が2枚引き、1枚捨てる","🌊"],["fortune","フォーチュン！","手札の一番左のカードを最高のカードに変える","🐱"],["prison","牢獄","場にある間、手札1枚の人はカードを出せない","🔒"],["judgement","審判","他の全員が1枚引くか、自分が1枚捨てる効果を発動","⚖"],["nightmare","ナイトメア","黒魔術か失敗の効果を発動","💀"],["annihilate","対消滅","同じ種類の手札が2枚以上あれば2枚捨てる","💫"],["rotation","ローテーション","全員が手札の左端のカードを次の人へ渡す","🔄"],["goblet","聖なるゴブレット","自分の手札を1枚捨てるか次の人に1枚渡す効果","🍷"],["key","不便な鍵","接続先の凹凸が2か所以上でないと出せない","🔑"],["trident","三叉のカード","右側に3つの突起を持つカード","🔱"],["lamp","願いのランプ","全員が1枚引くか自分が1枚捨てる効果","🪔"],["ring","古代の指輪","お宝部屋かオアシスなら手札1枚を捨てる","💍"],["explore","探検","ランダムに選ばれたフィールドへ移動する","🧭"],["storm","大嵐","場を大嵐にする。誰かがパスするたびに全員が手札の一番左を次の人へ渡す。","🌊"],["lab","研究所","フィールドを研究所に変更する","🧪"],["ruins","謎の遺跡","フィールドを謎の遺跡に変更する","🏛"],["oasis","オアシス","フィールドをオアシスに変更する","🌴"],["omen","不吉の前兆","13ターン後、手札内で隣り合うカードを死神にする","🌑"],["route","ルート選択","リバースかスキップの効果を発動","🛤"],["island","孤島","フィールドを孤島に変更する","🏝"],["compass","星のコンパス","孤島・大嵐なら左側が3つ穴になる","🧭"],["ship","交易船","突風風の全員交換かプレゼントの効果を発動","⛵"],["treasureRoom","お宝部屋","フィールドをお宝部屋に変更する","🪙"],["boots","空飛ぶ靴","謎の遺跡か研究所なら3枚引き、3枚捨てる","👢"],["alpha","アルファ","出すとベータを1枚手札に加える。ベータはオメガを生成する。","α"],["bigFail","大失敗！！","自分が3枚引く","💥"],["blackbox","ブラックボックス","全員の手札1枚をランダムな種類に変える","❓"],["clone","クローン","上書きかデジャヴの効果を発動","🧬"],["courage","勇気のクリスタル","3種類のクリスタルをそろえたまま手番を終えると勝利","💚"],["power","力のクリスタル","3種類のクリスタルをそろえたまま手番を終えると勝利","🔺"],["wisdom","知恵のクリスタル","3種類のクリスタルをそろえたまま手番を終えると勝利","🔷"],["devil","悪魔の取引","手札1枚を3つ穴にし、他の手札を穴なしにする","📜"],["twist","ねじれた空間","変形不可。次に接続するカードは穴2つ以上が必要","🔺"],["drill","ドリル","7ターン後に左隣の手札カードを3つ穴にする","🔩"],["dig","発掘","ランダムなクリスタルを1枚手札に加える","⛏"],["feast","ご馳走","他の全員の手札1枚の左側を3つ穴にする","🎂"],["cuffs","手錠","手札内で隣り合うカードはプレイできない","⛓"],["haunted","幽霊屋敷","山札に死神を3枚追加する（次の3回のドロー）","🏚"],["joker","ジョーカー","自分が引いて手番を終えると次の人へ移る","🃏"],["scroll","魔法の巻物","自分が1枚引くか他の人が1枚引く効果","📜"],["mask","仮面舞踏会","各プレイヤーがランダムに変化した手札を1枚次の人に渡す","🎭"],["mirror","真実の鏡","変化した手札を元の種類に戻す","🪞"],["mystery","ミステリーボックス","各プレイヤーの手札1枚をランダムに変化させる","📦"],["selection","選択","ランダムな発動効果を1つ発動する","🃏"],["puzzle","パズルボックス","次のカードが完全一致ならその人は手札を1枚捨てる","🧩"],["resonance","共鳴のオーブ","全員が手札の共鳴のオーブをすべて捨てる","🟣"],["rewind","巻き戻し","1枚引き、もう一度自分の番になる","⏪"],["shooting","流れ星","手札3枚を最高のカードに変える","🌠"],["bomb","時限爆弾","12ターン後に手札から消え、2枚引く","⏰"],["transfer","転送ポータル","最後に手番をパスした人の番になる","🚪"],["windfall","棚ぼた","直前の人がパスしていたら左側が3つ穴になる","🍎"],["potion","魔女のポーション","ランダムな発動効果を発動する","🧪"],["zombie","ゾンビ","他のランダムな人の手札1枚をゾンビに変える","🧟"]],tokens=[["beta","ベータ","出すとオメガを1枚手札に加える。","β"],["egg","フェニックスの卵","7ターン後フェニックスに戻る","🥚"],["butterfly","蝶","さなぎから変化する通常カード","🦋"],["treasure","宝","宝の地図から変化したカード。出すと手札を2枚捨てる","💰"],["goldaxe","金の斧","木こりの斧から変化。出すと手札を1枚捨てる","🪓"],["omega","オメガ","出すと手札からランダムに2枚まで捨てる。","Ω"],["timewarp","タイムワープ","続けて自分のターンをもう1回行う。","⏳"]];
const ID={};for(const [key,name,desc,icon] of [...defs,...tokens]){ID[key]=17+E.cards.length;E.cards.push([name,desc,icon])}
const oldEffective=E.effective,oldAllowed=E.allowed,oldApply=E.apply;
const fields=["大嵐","研究所","謎の遺跡","オアシス","孤島","お宝部屋"];
const newState=()=>({field:"通常",double:false,puzzle:false,force:null,lastPass:null,lastWasPass:false,deathDraws:0,confused:[],jackpot:false});
const randomType=rand=>{const roll=rand(100);if(roll<46)return rand(17);if(roll<72)return 17+rand(26);const ix=rand(defs.length+1);return ix===defs.length?ID.timewarp:43+ix};
const immutable=c=>c.type===ID.stone||c.type===ID.twist;
function shape(c,left,right){if(!c||immutable(c))return;if(left!==undefined)c.left=left;if(right!==undefined)c.right=right}
function change(c,type){if(!c||c.type===ID.stone)return;if(c.type===ID.cocoon)type=ID.butterfly;if(c.originalType===undefined)c.originalType=c.type;c.type=type;c.age=0;c.plays=0}
function effective(c,hands,actor,state={}){
 const v=oldEffective(c,hands,actor),h=hands[actor]||[];
 if(c.type===ID.rune&&h.length%2===1||c.type===ID.charm&&c.charmed||c.type===ID.compass&&["孤島","大嵐"].includes(state.field)||c.type===ID.windfall&&state.lastWasPass)v.left=7;
 if(c.type===ID.trident)v.right=7;
 return v;
}
function allowed(c,h,state={},ends=null,side){
 if(!c||!oldAllowed(c,h))return false;
 const index=h.indexOf(c);
 if(h[index-1]?.type===ID.cuffs||h[index+1]?.type===ID.cuffs)return false;
 if(h.length===1&&ends&&(ends.left.type===ID.prison||ends.right.type===ID.prison))return false;
 if(ends&&side){
 const end=side==="left"?ends.left:ends.right;
 const mask=side==="left"?end.left:end.right;
 const bits=x=>[1,2,4].filter(i=>x&i).length;
 if(c.type===ID.key&&bits(mask)<2)return false;
 if(end.type===ID.twist&&bits(side==="left"?c.right:c.left)<2)return false;
 }
 return true;
}
function initialShape(c){
 if(c.type===ID.orb||c.type===ID.dream){c.left=0;c.right=0}
 if(c.type===ID.timewarp){c.left=2;c.right=5}
 if(c.type===ID.beta){c.left=5;c.right=2}
 if(c.type===ID.omega){c.left=2;c.right=2}
 return c;
}
function drawCard(make,st){const c=make();if(st?.deathDraws>0){st.deathDraws--;c.type=22}return initialShape(c)}
function discardCard(ctx,i,index){
 const h=ctx.hands[i];if(index<0||index>=h.length)return false;
 const c=h.splice(index,1)[0],pick=()=>h.length?h[ctx.rand(h.length)]:null;
 if(c.type===33)ctx.draw(i,2);
 if(c.type===ID.dream)shape(pick(),7);
 if(c.type===ID.doll){for(let k=0;k<2;k++)change(pick(),26)}
 if(c.type===ID.axe){change(c,ID.goldaxe);h.push(c)}
 return true;
}
function tick(ctx){
 const st=ctx.state;
 for(const i of ctx.active){
  const h=ctx.hands[i];
  for(const c of [...h]){
   if(!h.includes(c))continue;
   c.age=(c.age||0)+1;
   if(c.type===ID.core)shape(c,1+ctx.rand(7),1+ctx.rand(7));
   else if(c.type===ID.phoenix&&c.age>=7)change(c,ID.egg);
   else if(c.type===ID.egg&&c.age>=7)change(c,ID.phoenix);
   else if(c.type===ID.drill&&c.age===7)shape(h[h.indexOf(c)-1],7);
   else if(c.type===ID.omen&&c.age===13){const ix=h.indexOf(c);change(h[ix-1],22);change(h[ix+1],22)}
   else if(c.type===ID.bomb&&c.age>=12){h.splice(h.indexOf(c),1);ctx.draw(i,2)}
  }
 }
}
function played(ctx){const st=ctx.state;st.lastWasPass=false;for(const c of ctx.hands[ctx.actor])if(c.type===ID.map&&(c.plays=(c.plays||0)+1)>=4)change(c,ID.treasure)}
function passed(ctx){
 const st=ctx.state;st.lastPass=ctx.actor;st.lastWasPass=true;
 const h=ctx.hands[ctx.actor];
 for(const c of [...h]){if(c.type===ID.charm)c.charmed=true;if(c.type===ID.joker&&ctx.next!==ctx.actor){h.splice(h.indexOf(c),1);ctx.hands[ctx.next].push(c)}}
 if(st.field==="大嵐"){
  const order=ctx.order||ctx.active;
  if(order.length>1){
   // Collect before delivering so every player gives exactly one original leftmost card.
   const outgoing=order.map(i=>ctx.hands[i].shift());
   order.forEach((_,j)=>{if(outgoing[j])ctx.hands[order[(j+1)%order.length]].push(outgoing[j])});
   return "大嵐：全員が左端のカードを次の人へ渡しました。";
  }
 }
 return "";
}
function winner(hands,active,actor){return [actor,...active.filter(i=>i!==actor)].find(i=>active.includes(i)&&(hands[i].length===0||(i===actor&&[ID.courage,ID.power,ID.wisdom].every(t=>hands[i].some(c=>c.type===t)))))}
const randomEffects=[17,18,19,21,24,28,32,35,37,38,39,ID.orb,ID.hammer,ID.meditate,ID.coin,ID.gamble,ID.throw,ID.miracle,ID.purify];
function apply(type,ctx,depth=0){
 const {hands,actor,active,rand,draw,attack,skip,fit,state:st,next,card,previous}=ctx;
 const h=hands[actor],others=active.filter(i=>i!==actor);
 const pick=a=>a.length?a[rand(a.length)]:null;
 const randomHand=(i=actor)=>pick(hands[i]);
 const discard=(i,n)=>{let original=[...hands[i]];for(let k=0;k<n&&original.length;k++){let c=original.splice(rand(original.length),1)[0];discardCard(ctx,i,hands[i].indexOf(c))}};
 const turnTo=i=>{if(i!=null)st.force=i};
 const transform=(i,t)=>change(randomHand(i),t);
 const add=t=>{const c=ctx.make();c.type=t;h.push(initialShape(c))};
 const rotate=(n=1,left=false)=>{const order=ctx.order||active;for(let k=0;k<n;k++){const outgoing=order.map(i=>hands[i].length?hands[i].splice(left?0:rand(hands[i].length),1)[0]:null);order.forEach((i,j)=>{if(outgoing[j])hands[order[(j+1)%order.length]].push(outgoing[j])})}};
 const give=()=>{if(next!==actor&&h.length)hands[next].push(h.splice(rand(h.length),1)[0])};
 const copy=()=>{if(previous&&previous.type!==undefined)transform(actor,previous.type)};
 const run=t=>depth<2?apply(t,ctx,depth+1):"連鎖効果の上限に達しました。";
 const choose=arr=>run(pick(arr));
 if(type<43){
  // Preserve original rules, but extend discard/transform protection to new cards.
  switch(type){
   case 18:draw(actor,3);discard(actor,2);return "3枚引き、2枚捨てました。";
   case 19:discard(actor,1);return "手札を1枚捨てました。";
   case 20:active.forEach(i=>{discard(i,3);draw(i,2)});return "全員が最大3枚捨て、2枚引きました。";
   case 26:transform(actor,26);return "手札1枚が変化しました。";
   case 27:active.forEach(i=>{const n=hands[i].length;discard(i,n);draw(i,n)});return "全員が手札を引き直しました。";
   case 28:{const c=randomHand();if(c)shape(c,c.left|2);return "中央の穴を追加しました。"}
   case 32:others.forEach(i=>{draw(i,1);discard(i,1)});return "他の全員が1枚引き、1枚捨てました。";
   case 34:if(fit)discard(actor,1);return fit?"完全一致！ 1枚捨てました。":"完全一致ではありません。";
   case 35:shape(randomHand(),7);return "手札1枚を3つ穴にしました。";
   case 36:discard(actor,4);draw(actor,3);return "最大4枚捨て、3枚引きました。";
   case 37:active.forEach(i=>{discard(i,1);draw(i,1)});return "全員が1枚交換しました。";
   case 38:{const n=h.length;discard(actor,n);draw(actor,n);return "手札を引き直しました。";}
   default:return oldApply(type,ctx);
  }
 }
 switch(type){
 case ID.orb:discard(actor,1);others.forEach(i=>draw(i,1));return "自分は1枚捨て、他の全員が1枚引きました。";
 case ID.black:transform(actor,22);break;
 case ID.blow:discard(next,2);draw(next,2);return "次の人が2枚交換しました。";
 case ID.mold:shape(randomHand(),card.left,card.right);break;
 case ID.purify:for(let i=h.length-1;i>=0;i--)if(h[i].type===22)discardCard(ctx,actor,i);return "自分の手札にある死神を浄化しました。";
 case ID.overwrite:copy();break;
 case ID.scythe:transform(next,22);break;
 case ID.hammer:shape(randomHand(),1+rand(7),1+rand(7));break;
 case ID.hourglass:if(fit)ctx.bonus();return fit?"完全一致！ もう一度自分の番。":"完全一致ではありません。";
 case ID.meditate:draw(actor,3);discard(actor,3);return "3枚引き、3枚捨てました。";
 case ID.perfect:if(fit)discard(actor,2);else draw(actor,1);return fit?"完全一致で2枚捨てました。":"1枚引きました。";
 case ID.hook:others.filter(i=>hands[i].length<=2).forEach(i=>draw(i,1));break;
 case ID.shapeSwap:if(h.length>=2){const a=rand(h.length),b=(a+1+rand(h.length-1))%h.length;if(!immutable(h[a])&&!immutable(h[b])){const {left,right}=h[a];shape(h[a],h[b].left,h[b].right);shape(h[b],left,right)}}break;
 case ID.specimen:transform(actor,ID.stone);break;
 case ID.summon:transform(actor,0);break;
 case ID.tornado:case ID.market:rotate(2);return "全員がカードを2回渡しました。";
 case ID.abyss:{const min=Math.min(...active.map(i=>hands[i].length));transform(pick(active.filter(i=>hands[i].length===min)),22);break}
 case ID.cauldron:discard(actor,2);draw(actor,1);break;
 case ID.bell:active.filter(i=>hands[i].length>=4).forEach(i=>discard(i,2));break;
 case ID.grail:for(const c of h)if(c.left===0)change(c,0);break;
 case ID.coin:if(rand(2)===0){ctx.bonus();return "表！ もう一度自分の番。"}return "裏！ 通常どおり進みます。";
 case ID.confuse:if(!st.confused.includes(next))st.confused.push(next);break;
 case ID.fanfare:st.double=true;return "次のカードの発動効果が2倍になります。";
 case ID.fork:ctx.direction(rand(2)?1:-1);break;
 case ID.roulette:turnTo(pick(active));break;
 case ID.gamble:if(rand(2))discard(actor,1);else draw(actor,1);break;
 case ID.apple:transform(actor,40);break;
 case ID.jackpot:if(!h.length)st.jackpot=true;break;
 case ID.miracle:discard(actor,2);break;
 case ID.wand:transform(actor,rand(2)?40:22);break;
 case ID.gift:give();break;
 case ID.pendulum:{const max=Math.max(...active.map(i=>hands[i].length));turnTo(pick(active.filter(i=>hands[i].length===max)));break}
 case ID.crystal:transform(actor,randomType(rand));break;
 case ID.throw:{const i=pick(others);if(i!=null)draw(i,1);break}
 case ID.surprise:case ID.selection:case ID.potion:return choose(randomEffects);
 case ID.bird:case ID.zombie:{const i=pick(others.filter(i=>hands[i].length));if(i!=null)transform(i,type);break}
 case ID.shrine:return choose([ID.hammer,28]);
 case ID.trap:if(rand(4)===0){draw(actor,2);return "罠が発動！ 2枚引きました。"}return "罠は発動しませんでした。";
 case ID.wormhole:{const i=pick(others);if(i!=null){const a=h.splice(0),b=hands[i].splice(0);h.push(...b);hands[i].push(...a)}break}
 case ID.flood:active.forEach(i=>{draw(i,2);discard(i,1)});break;
 case ID.fortune:change(h[0],40);break;
 case ID.judgement:return choose([17,19]);
 case ID.nightmare:return choose([ID.black,24]);
 case ID.annihilate:{const types=h.map(c=>c.type);const t=types.find((v,i)=>types.indexOf(v)!==i);if(t!==undefined)for(let k=0;k<2;k++)discardCard(ctx,actor,h.findIndex(c=>c.type===t));break}
 case ID.rotation:rotate(1,true);break;
 case ID.goblet:if(rand(2))give();else discard(actor,1);break;
 case ID.lamp:return choose([17,19]);
 case ID.ring:if(["お宝部屋","オアシス"].includes(st.field))discard(actor,1);break;
 case ID.explore:st.field=pick(fields);return "フィールドが「"+st.field+"」に変わりました。";
 case ID.storm:case ID.lab:case ID.ruins:case ID.oasis:case ID.island:case ID.treasureRoom:st.field=({[ID.storm]:"大嵐",[ID.lab]:"研究所",[ID.ruins]:"謎の遺跡",[ID.oasis]:"オアシス",[ID.island]:"孤島",[ID.treasureRoom]:"お宝部屋"})[type];return "フィールドが「"+st.field+"」に変わりました。";
 case ID.route:if(rand(2))ctx.direction(-ctx.dir);else skip();break;
 case ID.ship:if(rand(2))rotate();else give();break;
 case ID.boots:if(["謎の遺跡","研究所"].includes(st.field)){draw(actor,3);discard(actor,3)}break;
 case ID.alpha:add(ID.beta);return "ベータを手札に加えました。";
 case ID.beta:add(ID.omega);return "オメガを手札に加えました。";
 case ID.omega:discard(actor,2);return "手札を最大2枚捨てました。";
 case ID.timewarp:ctx.bonus();return "もう一度自分の番です！";
 case ID.bigFail:draw(actor,3);break;
 case ID.blackbox:case ID.mystery:active.forEach(i=>transform(i,randomType(rand)));break;
 case ID.clone:if(rand(2))copy();else if(previous&&previous.effectType>=17&&previous.effectType!==type)return run(previous.effectType);else if(previous&&[1,10,12].includes(previous.effectType))attack(next,previous.effectType===1?1:previous.effectType===10?2:3);break;
 case ID.devil:{const c=randomHand();for(const x of h)shape(x,x===c?7:0);break}
 case ID.dig:add(pick([ID.courage,ID.power,ID.wisdom]));break;
 case ID.feast:others.forEach(i=>shape(randomHand(i),7));break;
 case ID.haunted:st.deathDraws+=3;break;
 case ID.scroll:if(rand(2))draw(actor,1);else draw(next,1);break;
 case ID.mask:{const order=ctx.order||active;const outgoing=order.map(i=>{const c=randomHand(i);if(!c)return null;change(c,randomType(rand));hands[i].splice(hands[i].indexOf(c),1);return c});order.forEach((i,j)=>{if(outgoing[j])hands[order[(j+1)%order.length]].push(outgoing[j])});break}
 case ID.mirror:active.forEach(i=>hands[i].forEach(c=>{if(c.originalType!==undefined&&c.type!==ID.stone){c.type=c.originalType;delete c.originalType;c.age=0;c.plays=0}}));break;
 case ID.puzzle:st.puzzle=true;break;
 case ID.resonance:active.forEach(i=>{for(let j=hands[i].length-1;j>=0;j--)if(hands[i][j].type===ID.resonance)discardCard(ctx,i,j)});break;
 case ID.rewind:draw(actor,1);ctx.bonus();break;
 case ID.shooting:{const a=[...h];for(let i=0;i<3&&a.length;i++)change(a.splice(rand(a.length),1)[0],40);break}
 case ID.transfer:if(active.includes(st.lastPass))turnTo(st.lastPass);break;
 case ID.treasure:discard(actor,2);break;
 case ID.goldaxe:discard(actor,1);break;
 default:return "カードを出しました。";
 }
 return "カード効果を発動しました。";
}
Object.assign(E,{ID,newState,randomType,effective,allowed,apply,drawCard,discardCard,tick,played,passed,winner,shape,change,fields,initialShape,advancedCount:defs.length+1,tokenCount:tokens.length-1});
})();