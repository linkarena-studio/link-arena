/* LINK ARENA advanced expansion: adapted effects for browser rules. */
(function(){
"use strict";
const E=window.LAExpansion;
const defs=[["orb","秘儀の宝球","自分は1枚捨て、他の全員が1枚引く","🔮"],["black","黒魔術","自分の手札1枚を死神に変化させる","📕"],["blow","吹き飛ばし","次の人は手札をランダムに2枚捨て、2枚引く","💨"],["mold","型取り","手札1枚をこのカードと同じ凹凸にする","🗝"],["purify","浄化の光","自分の手札にある死神をすべて捨てる","☀"],["overwrite","上書き","手札1枚を直前に出されたカードの種類に変える","📑"],["scythe","死神の大鎌","次の人の手札1枚を死神にする","⚒"],["stone","変わらずの石","種類・凹凸の変化を受けない","🪨"],["hammer","変形ハンマー","自分の手札1枚の凹凸をランダムに変更","🔨"],["hourglass","魔法の砂時計","完全一致で出せたらもう一度自分の番","⌛"],["meditate","瞑想","3枚引き、3枚捨てる","🧘"],["perfect","完璧主義","完全一致で出せば2枚捨て、それ以外なら1枚引く","⚙"],["phoenix","フェニックス","手札にある間、7ターン経過すると卵になる","🐦"],["hook","海賊の鉤爪","手札が2枚以下の他の全員が1枚引く","🪝"],["cocoon","さなぎ","種類が変化するとき、代わりに蝶に変化する","🦋"],["shapeSwap","形状入れ替え","自分の手札2枚の凹凸を交換する","🔀"],["specimen","標本作成","自分の手札1枚を変わらずの石にする","🫙"],["summon","召喚ポータル","自分の手札1枚をただのカードに変える","🌀"],["tornado","トルネード","全員が手札1枚を次の人へ渡す処理を2回行う","🌪"],["map","宝の地図","持ち主がカードを4枚出すと宝に変化する","🗺"],["core","不安定なコア","各ターン開始時に凹凸がランダムに変わる","⚙"],["abyss","深淵の杖","手札が最少のプレイヤーの手札1枚を死神に変える","🪄"],["cauldron","錬金の大釜","手札をランダムに2枚捨て、1枚引く","🥣"],["bell","救いの鐘","手札が4枚以上の全員が2枚捨てる","🔔"],["grail","聖杯","自分の手札の穴のないカードをただのカードに変える","🏆"],["coin","コイントス","50%の確率でもう一度自分の番","🪙"],["confuse","混乱","次の人は次のターンにランダムな行動を取る","❔"],["dream","ドリームキャッチャー","捨てられると手札1枚の左側を3つ穴にする","🪶"],["doll","恨みの人形","捨てられると手札2枚を怨念に変える","🪆"],["fanfare","ファンファーレ","次に出されるカードの発動効果を2回適用する","🎺"],["fork","分かれ道","進行方向をランダムに決める","↔"],["roulette","ルーレット！","ランダムなプレイヤーの番になる","🎡"],["gamble","ギャンブル！","ランダムに手札1枚を捨てるか1枚引く","🎲"],["apple","金のリンゴ","ランダムな手札1枚を最高のカードに変える","🍏"],["miracle","ミラクル！","手札2枚をランダムに捨てる","🎇"],["wand","変化の杖","手札1枚を最高のカードか死神に変える","🪄"],["rune","奇妙なルーン石","手札の枚数が奇数なら左側が3つ穴になる","🟣"],["gift","贈り物！","ランダムな手札1枚を次の人に渡す","💐"],["charm","お守り","自分が引いて手番を終えると左側が3つ穴になる","🧧"],["pendulum","慈悲のペンデュラム","手札が最も多い人の番になる","🔻"],["crystal","予言の水晶","手札1枚をランダムなカードに変える","🔮"],["throw","投石","他のランダムな1人が1枚引く","🪨"],["surprise","びっくり箱","ランダムな発動効果を発動する","🎁"],["bird","幸せの青い鳥","他のランダムな人の手札1枚を青い鳥に変える","🐦"],["shrine","変性の祠","変形ハンマーか穴開けパンチの効果を発動","⛩"],["trap","トラップ！","25%の確率で自分が2枚引く","⚠"],["axe","木こりの斧","捨てられると金の斧に変化して手札に戻る","🪓"],["wormhole","ワームホール","ランダムな相手と手札をすべて交換する","🕳"],["market","フリーマーケット","全員が手札1枚を次の人に渡す処理を2回行う","🏪"],["flood","洪水","全員が2枚引き、1枚捨てる","🌊"],["fortune","フォーチュン！","手札の一番左のカードを最高のカードに変える","🐱"],["prison","牢獄","場にある間、手札1枚の人はカードを出せない","🔒"],["judgement","審判","他の全員が1枚引くか、自分が1枚捨てる効果を発動","⚖"],["nightmare","ナイトメア","黒魔術か失敗の効果を発動","💀"],["annihilate","対消滅","同じ種類の手札が2枚以上あれば2枚捨てる","💫"],["rotation","ローテーション","全員が手札の左端のカードを次の人へ渡す","🔄"],["goblet","聖なるゴブレット","自分の手札を1枚捨てるか次の人に1枚渡す効果","🍷"],["key","不便な鍵","接続先の凹凸が2か所以上でないと出せない","🔑"],["trident","三叉のカード","右側に3つの突起を持つカード","🔱"],["lamp","願いのランプ","他の全員が1枚引くか、自分が1枚捨てる効果を選ぶ","🪔"],["ring","古代の指輪","オアシスなら手札1枚を捨てる","💍"],["explore","探検","ランダムに選ばれたフィールドへ移動する","🧭"],["storm","大嵐","場を大嵐にする。誰かがパスするたびに全員が手札の一番左を次の人へ渡す。","🌊"],["lab","研究所","研究所に変更。カードの種類が変化する際、代わりにランダムな種類になる。","🧪"],["ruins","謎の遺跡","謎の遺跡に変更。完全一致でカードを出した人は手札1枚を選んで捨てる。","🏛"],["oasis","オアシス","オアシスに変更。手番をパスした人は手札1枚を選んで捨てる。","🌴"],["omen","不吉の前兆","13ターン後、手札内で隣り合うカードを死神にする","🌑"],["route","ルート選択","リバースかスキップの効果を発動","🛤"],["island","孤島","孤島に変更。カード効果によるドローと捨て札が無効になる。通常のパス・プレイは可能。","🏝"],["compass","星のコンパス","孤島・大嵐なら左側が3つ穴になる","🧭"],["ship","交易船","突風かプレゼントの効果を選び発動する","⛵"],["boots","空飛ぶ靴","謎の遺跡か研究所なら3枚引き、3枚捨てる","👢"],["alpha","アルファ","出すとベータを1枚手札に加える。ベータはオメガを生成する。","α"],["bigFail","大失敗！！","自分が3枚引く","💥"],["blackbox","ブラックボックス","全員の手札1枚をランダムな種類に変える","❓"],["clone","クローン","上書きかデジャヴの効果を発動","🧬"],["devil","悪魔の取引","手札1枚を3つ穴にし、他の手札を穴なしにする","📜"],["twist","ねじれた空間","変形不可。次に接続するカードは穴2つ以上が必要","🔺"],["drill","ドリル","7ターン後に左隣の手札カードを3つ穴にする","🔩"],["feast","ご馳走","他の全員の手札1枚の左側を3つ穴にする","🎂"],["cuffs","手錠","手札内で隣り合うカードはプレイできない","⛓"],["haunted","幽霊屋敷","山札に死神を3枚追加する（次の3回のドロー）","🏚"],["joker","ジョーカー","自分が引いて手番を終えると次の人へ移る","🃏"],["scroll","魔法の巻物","自分が1枚引くか他の人が1枚引く効果","📜"],["mask","仮面舞踏会","各プレイヤーがランダムに変化した手札を1枚次の人に渡す","🎭"],["mirror","真実の鏡","変化した手札を元の種類に戻す","🪞"],["mystery","ミステリーボックス","各プレイヤーの手札1枚をランダムに変化させる","📦"],["selection","選択","ランダムな発動効果を1つ発動する","🃏"],["puzzle","パズルボックス","次のカードが完全一致ならその人は手札を1枚捨てる","🧩"],["resonance","共鳴のオーブ","全員が手札の共鳴のオーブをすべて捨てる","🟣"],["rewind","巻き戻し","1枚引き、もう一度自分の番になる","⏪"],["shooting","流れ星","手札3枚を最高のカードに変える","🌠"],["bomb","時限爆弾","12ターン後に手札から消え、2枚引く","⏰"],["transfer","転送ポータル","最後に手番をパスした人の番になる","🚪"],["windfall","棚ぼた","直前の人がパスしていたら左側が3つ穴になる","🍎"],["potion","魔女のポーション","ランダムな発動効果を発動する","🧪"],["zombie","ゾンビ","他のランダムな人の手札1枚をゾンビに変える","🧟"]],tokens=[["beta","ベータ","出すとオメガを1枚手札に加える。","β"],["egg","フェニックスの卵","7ターン後フェニックスに戻る","🥚"],["butterfly","蝶","さなぎから変化する通常カード","🦋"],["treasure","宝","宝の地図から変化したカード。出すと手札を2枚捨てる","💰"],["goldaxe","金の斧","木こりの斧から変化。出すと手札を1枚捨てる","🪓"],["omega","オメガ","出すと手札からランダムに2枚まで捨てる。","Ω"],["timewarp","タイムワープ","続けて自分のターンをもう1回行う。","⏳"]];
const ID={};for(const [key,name,desc,icon] of [...defs,...tokens]){ID[key]=17+E.cards.length;E.cards.push([name,desc,icon])}
const oldEffective=E.effective,oldAllowed=E.allowed,oldApply=E.apply;
const fields=["大嵐","研究所","謎の遺跡","オアシス","孤島"];
const newState=()=>({field:"通常",double:false,puzzle:false,force:null,lastPass:null,lastWasPass:false,deathDraws:0,confused:[]});
const randomType=rand=>{const roll=rand(100);if(roll<46)return rand(17);if(roll<72)return 17+rand(26);const ix=rand(defs.length+1);return ix===defs.length?ID.timewarp:43+ix};
const immutable=c=>c.type===ID.stone||c.type===ID.twist;
function shape(c,left,right){if(!c||immutable(c))return;if(left!==undefined)c.left=left;if(right!==undefined)c.right=right}
function change(c,type,ctx){if(!c||c.type===ID.stone)return;if(ctx?.state.field==="研究所")type=randomType(ctx.rand);else if(c.type===ID.cocoon)type=ID.butterfly;if(c.originalType===undefined)c.originalType=c.type;c.type=type;c.age=0;c.plays=0}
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
const nameOf=t=>t<17?["ただのカード","ドロー1","リバース","突風","救済","ミミック","鍛冶屋","プレゼント","シールド","カオスワールド","ドロー2","アンコール","ドロー3","盗賊","リペア","全員ドロー","ハンドチェンジ"][t]:E.cards[t-17]?.[0]||"カード";
// Effect-choice labels and full text travel together, including over the room connection.
const effectChoice=(t,value=t)=>({label:nameOf(t),value,description:({2:"手番の進行方向を逆にする。",3:"各プレイヤーはランダムな手札1枚を次のプレイヤーに渡す。",7:"各プレイヤーは手札1枚を選んで次のプレイヤーに渡す。",19:"自分の手札から1枚選んで捨てる。"})[t]||E.cards[t-17]?.[1]||""});
const canDrawDiscard=ctx=>ctx.state.field!=="孤島";
async function chooseCard(ctx,i,cards=ctx.hands[i],title="対象のカードを選択"){
 if(!cards.length)return null;
 if(cards.length===1)return cards[0];
 const options=cards.map(c=>({card:c,label:nameOf(c.type)}));
 return (ctx.choose?await ctx.choose(i,title,options):options[ctx.rand(options.length)])?.card||null;
}
async function discardCard(ctx,i,index){
 const h=ctx.hands[i];if(!canDrawDiscard(ctx)||index<0||index>=h.length)return false;
 const c=h.splice(index,1)[0];
 if(c.type===33)ctx.draw(i,2);
 if(c.type===ID.dream)shape(await chooseCard(ctx,i,h,"ドリームキャッチャー：3つ穴にするカード"),7);
 if(c.type===ID.doll){const remaining=[...h];for(let k=0;k<2&&remaining.length;k++){const x=await chooseCard(ctx,i,remaining,"恨みの人形：怨念に変えるカード");if(!x)break;remaining.splice(remaining.indexOf(x),1);change(x,26,ctx)}}
 if(c.type===ID.axe){change(c,ID.goldaxe,ctx);h.push(c)}
 return true;
}
async function discardSelected(ctx,i,n,random=false,cards=ctx.hands[i]){
 if(!canDrawDiscard(ctx))return;
 const original=[...cards];
 for(let k=0;k<n&&original.length;k++){
  const c=random?original[ctx.rand(original.length)]:await chooseCard(ctx,i,original,"捨てるカードを選択（残り "+Math.min(n-k,original.length)+" 枚）");
  if(!c)break;original.splice(original.indexOf(c),1);await discardCard(ctx,i,ctx.hands[i].indexOf(c));
 }
}
async function rotateCards(ctx,n=1,mode="choose",title="次のプレイヤーに渡すカード"){
 const order=ctx.order||ctx.active;if(order.length<2)return;
 for(let k=0;k<n;k++){
  const outgoing=[];for(const i of order){const h=ctx.hands[i],c=mode==="left"?h[0]:mode==="random"?h[ctx.rand(h.length)]:await chooseCard(ctx,i,h,title);outgoing.push(c||null)}
  order.forEach((i,j)=>{const c=outgoing[j];if(c){const index=ctx.hands[i].indexOf(c);if(index>=0)ctx.hands[i].splice(index,1)}});
  order.forEach((_,j)=>{if(outgoing[j])ctx.hands[order[(j+1)%order.length]].push(outgoing[j])});
 }
}
function tick(ctx){
 const st=ctx.state;
 for(const i of ctx.active){
  const h=ctx.hands[i];
  for(const c of [...h]){
   if(!h.includes(c))continue;
   c.age=(c.age||0)+1;
   if(c.type===ID.core)shape(c,1+ctx.rand(7),1+ctx.rand(7));
   else if(c.type===ID.phoenix&&c.age>=7)change(c,ID.egg,ctx);
   else if(c.type===ID.egg&&c.age>=7)change(c,ID.phoenix,ctx);
   else if(c.type===ID.drill&&c.age===7)shape(h[h.indexOf(c)-1],7);
   else if(c.type===ID.omen&&c.age===13){const ix=h.indexOf(c);change(h[ix-1],22,ctx);change(h[ix+1],22,ctx)}
   else if(c.type===ID.bomb&&c.age>=12&&canDrawDiscard(ctx)){h.splice(h.indexOf(c),1);ctx.draw(i,2)}
  }
 }
}
function played(ctx){const st=ctx.state;st.lastWasPass=false;for(const c of ctx.hands[ctx.actor])if(c.type===ID.map&&(c.plays=(c.plays||0)+1)>=4)change(c,ID.treasure,ctx)}
async function passed(ctx){
 const st=ctx.state;st.lastPass=ctx.actor;st.lastWasPass=true;
 const h=ctx.hands[ctx.actor];
 for(const c of [...h]){if(c.type===ID.charm)c.charmed=true;if(c.type===ID.joker&&ctx.next!==ctx.actor){h.splice(h.indexOf(c),1);ctx.hands[ctx.next].push(c)}}
 if(st.field==="オアシス"){await discardSelected(ctx,ctx.actor,1);return "オアシス：パスした人が手札を1枚捨てました。"}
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
function winner(hands,active,actor){return [actor,...active.filter(i=>i!==actor)].find(i=>active.includes(i)&&hands[i].length===0)}
const randomEffects=[17,18,19,21,24,28,32,35,37,38,39,ID.orb,ID.hammer,ID.meditate,ID.coin,ID.gamble,ID.throw,ID.miracle,ID.purify];
async function apply(type,ctx,depth=0){
 const {hands,actor,active,rand,draw,attack,skip,fit,state:st,next,card,previous}=ctx;
 const h=hands[actor],others=active.filter(i=>i!==actor);
 const pick=a=>a.length?a[rand(a.length)]:null;
 const select=(i=actor,cards=hands[i],title="対象のカードを選択")=>chooseCard(ctx,i,cards,title);
 const discard=(i,n,random=false,cards=hands[i])=>discardSelected(ctx,i,n,random,cards);
 const transform=async(i,t,random=false)=>change(random?pick(hands[i]):await select(i),t,ctx);
 const add=t=>{const c=ctx.make();c.type=t;h.push(initialShape(c))};
 const give=async(random=false)=>{if(next!==actor&&h.length){const c=random?pick(h):await select(actor,h,"次の人へ渡すカード");if(c)hands[next].push(h.splice(h.indexOf(c),1)[0])}};
 const copy=async()=>{if(previous&&previous.type!==undefined)await transform(actor,previous.type)};
 const run=t=>depth<2?apply(t,ctx,depth+1):"連鎖効果の上限に達しました。";
 const option=async(i,title,opts)=>{if(!opts.length)return null;if(opts.length===1)return opts[0].value;return (ctx.choose?await ctx.choose(i,title,opts):pick(opts))?.value??null};
 const choose=async arr=>run(await option(actor,"発動する効果を選択",arr.map(t=>effectChoice(t))));
 const target=async arr=>option(actor,"対象プレイヤーを選択",arr.map(i=>({label:ctx.playerName?.(i)||"プレイヤー "+(i+1),value:i})));
 const turnTo=i=>{if(i!=null)st.force=i};
 if(type===3){await rotateCards(ctx,1,"random");return "全員がランダムな手札1枚を次の人へ渡しました。"}
 if(type===4){await discard(actor,1);return "救済の効果を処理しました。"}
 if(type===6){if(canDrawDiscard(ctx)&&h.length){await discard(actor,1);draw(actor,1)}return "鍛冶屋の効果を処理しました。"}
 if(type===7){await rotateCards(ctx,1,"choose","プレゼント：次のプレイヤーに渡すカード");return "プレゼント：全員が選んだ手札1枚を次のプレイヤーへ渡しました。"}
 if(type===13||type===16){const i=await target(others.filter(i=>type===16||hands[i].length));if(i!=null){if(type===13)h.push(hands[i].splice(rand(hands[i].length),1)[0]);else{const a=h.splice(0),b=hands[i].splice(0);h.push(...b);hands[i].push(...a)}}return "手札の移動を処理しました。"}
 if(type===14){const c=await select();if(c&&ctx.ends)shape(c,ctx.ends.right.right,ctx.ends.left.left);return "リペアの効果を処理しました。"}
 if(type===1||type===10||type===12){attack(next,type===1?1:type===10?2:3);return "ドロー攻撃を処理しました。"}
 if(type===2){ctx.direction(-ctx.dir);return "進行方向が逆になりました。"}
 if(type===8){ctx.shield?.();return "シールドを獲得しました。"}
 if(type===9){for(const hand of hands)for(const c of hand)shape(c,1+rand(7),1+rand(7));return "手札の形状が変わりました。"}
 if(type===11){ctx.bonus();return "もう一度自分の番です。"}
 if(type===15){for(const i of others)attack(i,1);return "全員ドローを処理しました。"}
 if(type===0||type===5)return "カードを出しました。";
 if(type<43){
  if(!canDrawDiscard(ctx)&&[17,21,24,41].includes(type))return "孤島：カード効果によるドローは無効です。";
  switch(type){
   case 18:draw(actor,3);await discard(actor,2,true);return "悪魔の施しの効果を処理しました。";
   case 19:await discard(actor,1);return "祝福の効果を処理しました。";
   case 20:for(const i of active){await discard(i,3);draw(i,2)}return "大変動の効果を処理しました。";
   case 26:await transform(actor,26,true);return "手札1枚が変化しました。";
   case 27:for(const i of active){const all=[...hands[i]];for(const c of all)await discardCard(ctx,i,hands[i].indexOf(c));draw(i,all.length)}return "手札抹殺の効果を処理しました。";
   case 28:{const c=await select();if(c)shape(c,c.left|2);return "中央の穴を追加しました。"}
   case 32:for(const i of others){draw(i,1);await discard(i,1,true)}return "魔法の羽の効果を処理しました。";
   case 34:if(fit)await discard(actor,1);return fit?"完全一致！":"完全一致ではありません。";
   case 35:shape(await select(),7);return "手札1枚を3つ穴にしました。";
   case 36:await discard(actor,4);draw(actor,3);return "再構築の効果を処理しました。";
   case 37:for(const i of active){await discard(i,1);draw(i,1)}return "リサイクルの効果を処理しました。";
   case 38:{const all=[...h];for(const c of all)await discardCard(ctx,actor,h.indexOf(c));draw(actor,all.length);return "リフレッシュの効果を処理しました。";}
   default:return oldApply(type,ctx);
  }
 }
 switch(type){
 case ID.orb:await discard(actor,1);others.forEach(i=>draw(i,1));break;
 case ID.black:await transform(actor,22);break;
 case ID.blow:await discard(next,2,true);draw(next,2);break;
 case ID.mold:shape(await select(),card.left,card.right);break;
 case ID.purify:for(const c of [...h])if(c.type===22)await discardCard(ctx,actor,h.indexOf(c));break;
 case ID.overwrite:await copy();break;
 case ID.scythe:await transform(next,22);break;
 case ID.hammer:shape(await select(),1+rand(7),1+rand(7));break;
 case ID.hourglass:if(fit)ctx.bonus();return fit?"完全一致！ もう一度自分の番。":"完全一致ではありません。";
 case ID.meditate:draw(actor,3);await discard(actor,3);break;
 case ID.perfect:if(fit)await discard(actor,2);else draw(actor,1);break;
 case ID.hook:others.filter(i=>hands[i].length<=2).forEach(i=>draw(i,1));break;
 case ID.shapeSwap:{const cards=h.filter(c=>!immutable(c));if(cards.length>=2){const a=await select(actor,cards,"交換する1枚目"),b=await select(actor,cards.filter(c=>c!==a),"交換する2枚目");if(a&&b){const {left,right}=a;shape(a,b.left,b.right);shape(b,left,right)}}break}
 case ID.specimen:await transform(actor,ID.stone);break;
 case ID.summon:await transform(actor,0);break;
 case ID.tornado:case ID.market:await rotateCards(ctx,2);break;
 case ID.abyss:{const min=Math.min(...active.map(i=>hands[i].length));const i=await target(active.filter(i=>hands[i].length===min));if(i!=null)await transform(i,22);break}
 case ID.cauldron:await discard(actor,2,true);draw(actor,1);break;
 case ID.bell:for(const i of active.filter(i=>hands[i].length>=4))await discard(i,2);break;
 case ID.grail:for(const c of h)if(c.left===0)change(c,0,ctx);break;
 case ID.coin:if(rand(2)===0){ctx.bonus();return "表！ もう一度自分の番。"}return "裏！ 通常どおり進みます。";
 case ID.confuse:if(!st.confused.includes(next))st.confused.push(next);break;
 case ID.fanfare:st.double=true;return "次のカードの発動効果が2倍になります。";
 case ID.fork:ctx.direction(rand(2)?1:-1);break;
 case ID.roulette:turnTo(pick(active));break;
 case ID.gamble:if(rand(2))await discard(actor,1,true);else draw(actor,1);break;
 case ID.apple:await transform(actor,40,true);break;
 case ID.miracle:await discard(actor,2,true);break;
 case ID.wand:{const c=await select();if(c){const t=await option(actor,"変化先を選択",[effectChoice(40),effectChoice(22)]);if(t!=null)change(c,t,ctx)}break}
 case ID.gift:await give(true);break;
 case ID.pendulum:{const max=Math.max(...active.map(i=>hands[i].length));turnTo(await target(active.filter(i=>hands[i].length===max)));break}
 case ID.crystal:await transform(actor,randomType(rand));break;
 case ID.throw:{const i=pick(others);if(i!=null)draw(i,1);break}
 case ID.surprise:case ID.selection:case ID.potion:return run(pick(randomEffects));
 case ID.bird:case ID.zombie:{const i=pick(others.filter(i=>hands[i].length));if(i!=null)await transform(i,type);break}
 case ID.shrine:return choose([ID.hammer,28]);
 case ID.trap:if(rand(4)===0){draw(actor,2);return "罠が発動しました。"}return "罠は発動しませんでした。";
 case ID.wormhole:{const i=pick(others);if(i!=null){const a=h.splice(0),b=hands[i].splice(0);h.push(...b);hands[i].push(...a)}break}
 case ID.flood:for(const i of active){draw(i,2);await discard(i,1)}break;
 case ID.fortune:change(h[0],40,ctx);break;
 case ID.judgement:case ID.lamp:return choose([17,19]);
 case ID.nightmare:return choose([ID.black,24]);
 case ID.annihilate:{const eligible=h.filter(c=>h.filter(x=>x.type===c.type).length>=2);const c=canDrawDiscard(ctx)?await select(actor,eligible,"捨てる同種カード"):null;if(c)await discard(actor,2,false,h.filter(x=>x.type===c.type));break}
 case ID.rotation:await rotateCards(ctx,1,"left");break;
 case ID.goblet:{const t=await option(actor,"効果を選択",[{label:"手札1枚を渡す",value:1,description:"自分の手札から1枚選んで次のプレイヤーに渡す。"},{label:"手札1枚を捨てる",value:0,description:effectChoice(19).description}]);if(t===1)await give();else if(t===0)await discard(actor,1);break}
 case ID.ring:if(st.field==="オアシス")await discard(actor,1);break;
 case ID.explore:st.field=pick(fields);return "フィールドが「"+st.field+"」に変わりました。";
 case ID.storm:case ID.lab:case ID.ruins:case ID.oasis:case ID.island:st.field=({[ID.storm]:"大嵐",[ID.lab]:"研究所",[ID.ruins]:"謎の遺跡",[ID.oasis]:"オアシス",[ID.island]:"孤島"})[type];return "フィールドが「"+st.field+"」に変わりました。";
 case ID.route:{const t=await option(actor,"進行効果を選択",[effectChoice(2),effectChoice(39)]);if(t===2)ctx.direction(-ctx.dir);else if(t===39)skip();break}
 case ID.ship:{const t=await option(actor,"交易の効果を選択",[effectChoice(3),effectChoice(7)]);if(t===3)await rotateCards(ctx,1,"random");else if(t===7)await rotateCards(ctx,1,"choose","プレゼント：次のプレイヤーに渡すカード");break}
 case ID.boots:if(["謎の遺跡","研究所"].includes(st.field)){draw(actor,3);await discard(actor,3)}break;
 case ID.alpha:add(ID.beta);return "ベータを手札に加えました。";
 case ID.beta:add(ID.omega);return "オメガを手札に加えました。";
 case ID.omega:await discard(actor,2,true);break;
 case ID.timewarp:ctx.bonus();return "もう一度自分の番です！";
 case ID.bigFail:draw(actor,3);break;
 case ID.blackbox:case ID.mystery:for(const i of active)await transform(i,randomType(rand));break;
 case ID.clone:{const t=await option(actor,"再現する効果を選択",[effectChoice(ID.overwrite,1),effectChoice(23,2)]);if(t===1)await copy();else if(previous&&previous.effectType!==type){return run(previous.effectType??previous.type)}break}
 case ID.devil:{const c=await select();if(c)for(const x of h)shape(x,x===c?7:0);break}
 case ID.feast:for(const i of others)shape(await select(i),7);break;
 case ID.haunted:st.deathDraws+=3;break;
 case ID.scroll:{const t=await target(active);if(t!=null)draw(t,1);break}
 case ID.mask:{const order=ctx.order||active;const outgoing=[];for(const i of order){const c=await select(i,hands[i],"変化させて次の人へ渡すカード");if(c)change(c,randomType(rand),ctx);outgoing.push(c)}order.forEach((i,j)=>{if(outgoing[j])hands[i].splice(hands[i].indexOf(outgoing[j]),1)});order.forEach((_,j)=>{if(outgoing[j])hands[order[(j+1)%order.length]].push(outgoing[j])});break}
 case ID.mirror:for(const i of active)for(const c of hands[i])if(c.originalType!==undefined&&c.type!==ID.stone){const original=c.originalType;change(c,original,ctx);if(st.field!=="研究所")delete c.originalType}break;
 case ID.puzzle:st.puzzle=true;break;
 case ID.resonance:for(const i of active)for(const c of [...hands[i]])if(c.type===ID.resonance)await discardCard(ctx,i,hands[i].indexOf(c));break;
 case ID.rewind:draw(actor,1);ctx.bonus();break;
 case ID.shooting:{const cards=[...h];for(let j=0;j<3&&cards.length;j++){const c=await select(actor,cards,"最高のカードに変えるカード");if(!c)break;cards.splice(cards.indexOf(c),1);change(c,40,ctx)}break}
 case ID.transfer:if(active.includes(st.lastPass))turnTo(st.lastPass);break;
 case ID.treasure:await discard(actor,2);break;
 case ID.goldaxe:await discard(actor,1);break;
 default:return "カードを出しました。";
 }
 return st.field==="孤島"?"効果を処理しました（孤島では効果によるドロー・捨て札は無効）。":"カード効果を発動しました。";
}
Object.assign(E,{ID,newState,randomType,effective,allowed,apply,drawCard,discardCard,tick,played,passed,winner,shape,change,fields,initialShape,chooseCard,discardSelected,rotateCards,canDrawDiscard,advancedCount:defs.length+1,tokenCount:tokens.length-1});
})();