(()=>{
const style=document.createElement("style");
style.textContent=`
#hand .face .tile-content small,#hand .face .content .name{font-size:var(--titleSize)!important;line-height:1.02!important;max-height:none!important}
#hand .face .la-art-fallback svg.card-art,#board .face .la-art-fallback svg.card-art,#focusCard .face .la-art-fallback svg.card-art{width:100%!important;height:100%!important;flex:auto!important;max-height:none!important}

.effectLine{display:none}.table #choices .effectLine{display:none!important}.table #choices .face{container-type:inline-size}.table #choices .face .content{grid-template-rows:30% 70%!important}.table #focusCard{cursor:pointer}.table #info{z-index:7!important;pointer-events:none;max-height:7%!important}.table #hand{pointer-events:auto}
.table{background:radial-gradient(ellipse at 50% 44%,#239e77,#0c725a 56%,#074336)!important;border:5px solid #996437!important;box-shadow:inset 0 0 0 2px #e2bc77,inset 0 0 42px #002e28a6!important;border-radius:18px!important;container-type:size;--bw:min(13cqw,20cqh,155px)}
.table:before{content:"";position:absolute;inset:5% 3% 6%;border:1px solid #baf1c244;border-radius:8%;pointer-events:none}
.table:after{content:"";position:absolute;left:50%;top:39%;width:44%;height:41%;transform:translate(-50%,-50%);border:2px solid #e5f9c02e;border-radius:50%;pointer-events:none}
#laSettingsButton{top:9px!important;right:10px!important}
#gameHead{padding-right:44px}
#boardWrap{display:contents!important}
.table #board{position:absolute!important;left:25%!important;right:25%!important;width:50%!important;top:25%!important;height:30%!important;min-height:0!important;max-height:none!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:0!important;overflow:visible!important;padding:0!important;transform:none!important;z-index:3}
#board .stable-track{padding:0!important;gap:0!important;display:flex!important;align-items:center!important;transform:none!important}
#board .history-outer-space,#board .place-tag{display:none!important}
#board .stable-track .history-slot,#board .board-slot{position:relative!important;display:block!important;flex:0 0 calc(var(--bw)*.643)!important;width:calc(var(--bw)*.643)!important;min-width:0!important;height:calc(var(--bw)*1.18)!important;margin:0!important;padding:0!important}
#board .stable-track .history-slot:last-of-type,#board .board-slot:last-child,#board .stable-track .history-slot.end-slot{flex-basis:var(--bw)!important;width:var(--bw)!important}
#board .tile,#hand .tile,#focusCard .tile{width:var(--w)!important;min-width:var(--w)!important;max-width:var(--w)!important;height:calc(var(--w)*1.18)!important;min-height:0!important;max-height:none!important;flex:0 0 var(--w)!important;position:relative!important;margin:0!important;padding:0!important;overflow:visible!important;container-type:inline-size;filter:drop-shadow(0 3px 3px #001f2444);transition:transform .16s;transform-origin:50% 95%}
#board .tile{--w:var(--bw);transform:none!important;left:0!important;top:0!important}
.table .player-zone,.table .bottom-zone,.table .hand-row,.table .player-bottom{display:contents!important}
.table #hand{position:absolute!important;inset:auto 1% 1% 1%!important;width:98%!important;height:34%!important;min-height:0!important;max-height:none!important;display:flex!important;align-items:flex-end!important;justify-content:safe center!important;gap:0!important;padding:0 3px 3px!important;overflow:auto hidden!important;flex-wrap:nowrap!important;scrollbar-width:thin;z-index:6;--w:clamp(48px,min(23cqh,94cqw / var(--n)),182px)}
#hand .tile{cursor:pointer;touch-action:manipulation}
#hand .tile.selected,#hand .tile:hover{transform:translateY(-5%) scale(1.1)!important;z-index:8;filter:drop-shadow(0 0 4px #ffdf69)!important}
.table .tile:is(.face) > svg:first-child{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;overflow:visible!important}
.face>svg:first-child path:first-child{fill:var(--paper)!important;stroke:#123842!important;stroke-width:1.8}
.face>svg:first-child path+path{display:none}
#hand .playable>svg:first-child path:first-child{stroke:#ffde67!important;stroke-width:3}
#hand .selected>svg:first-child path:first-child{stroke:white!important;stroke-width:3.5}
.table .face .tile-content,.table .face .content{position:absolute!important;inset:5% 22% 5% 15%!important;display:grid!important;grid-template-rows:20% 50% 30%!important;gap:0!important;align-items:center!important;justify-items:center!important;justify-content:stretch!important;width:auto!important;height:auto!important;overflow:hidden;pointer-events:none}
.table .face .la-art-wrap{grid-row:2;width:57%!important;height:auto!important;max-width:none;max-height:100%;margin-left:14%}
.table .face .la-art-fallback svg{width:100%!important;height:100%!important;max-width:none!important}
.table .face .la-art-fallback span{font-size:25cqw!important}
.table .face :is(small,.name),.table .face .effectLine{display:flex!important;grid-row:1;align-items:center;justify-content:center;background:#103945;color:#fff9df!important;font-size:var(--titleSize)!important;font-weight:750;line-height:1.08!important;white-space:normal!important;text-align:center;height:100%!important;max-height:none!important;width:100%!important;min-width:0;overflow:hidden;letter-spacing:0!important;padding:0 2%;word-break:break-all;text-shadow:none!important}
.table .face .effectLine{grid-row:3;font-size:6.5cqw!important;line-height:1.22!important;font-weight:500;padding:1% 4%;color:#f6fff9!important}
.table .face .effectLine em{font-style:normal;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
#focusCard{position:absolute;left:4%;top:39%;transform:translateY(-50%);width:20%;display:grid;justify-items:center;z-index:4;--w:min(20cqw,32cqh,235px)}
#focusCard .effectLine{font-size:clamp(9px,6.5cqw,15px)!important}
.table .actions{position:absolute!important;inset:26% 4% auto auto!important;width:18%!important;height:29%!important;display:grid!important;grid-template-columns:1fr!important;grid-template-rows:repeat(3,1fr);gap:4px!important;z-index:6}
.table .actions button{width:100%!important;min-height:0!important;height:auto!important;font-size:clamp(10px,1.55cqw,16px)!important;padding:0!important;border-radius:9px;white-space:nowrap}
.table .actions button:disabled{opacity:.52}
.table .hand-heading,.table .hand-title{position:absolute!important;inset:57% 3% auto!important;display:flex!important;justify-content:space-between;align-items:center;height:5%;font-size:clamp(10px,1.4cqw,15px)!important;color:#fff6cc;z-index:5}
.table #message{font-size:inherit!important;max-width:65%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.table #info{position:absolute!important;inset:62% 3% auto!important;max-height:9%!important;min-height:0!important;line-height:1.25!important;white-space:normal!important;font-size:clamp(10px,1.4cqw,15px)!important;background:transparent!important;padding:0!important;text-align:center;z-index:5;overflow:auto;color:#fff}
.table #eventMessage{display:none}
.table #dealDeck,.table #deck{left:50%!important;top:19%!important;transform:translate(-50%,-50%) rotate(-8deg)!important;pointer-events:none;z-index:2!important}
.table :is(.deck-back,.deck-card){width:7cqh!important;height:9cqh!important;min-height:0!important;font-size:4cqh!important;box-shadow:3px 3px #f2d69b,5px 5px #103945!important}
.table #deckCounter,.table #deck label{display:none}
.table #opponents{display:contents!important}
.table :is(.cpu,.opponent){position:absolute!important;top:2%!important;left:50%!important;right:auto!important;transform:translateX(-50%)!important;display:flex!important;align-items:center;background:#082e32bd;border:1px solid #aad2af66;border-radius:10px;padding:3px 7px!important;gap:5px!important;max-width:28%;font-size:clamp(10px,1.4cqw,15px)!important;z-index:5}
.table #cpu1,.table #opponents .opponent:first-child:not(:only-child){left:16%!important;top:6%!important}
.table #cpu3,.table #opponents .opponent:last-child:not(:only-child){left:83%!important;top:6%!important}
.table .opponent span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.table :is(.cpu-turn,.opponent.active){box-shadow:0 0 12px #ffe073!important;border-color:#ffda6a!important}
.backs{display:flex;padding-right:1.9cqh}
.backs i{display:block;width:2.8cqh;height:4cqh;border:1px solid #fae6ac;border-radius:3px;background:linear-gradient(135deg,#104261,#397994);margin-right:-1.9cqh}
@media(orientation:portrait){.table{--bw:21cqw}.table #board{top:23%!important}.table .actions{inset:48% 3% auto!important;width:94%!important;height:7%!important;grid-template-columns:repeat(3,1fr)!important;grid-template-rows:1fr}#focusCard{top:19%;left:2%;--w:25cqw;width:26%}.backs{display:none}.table #hand{height:29%!important;align-content:center!important;flex-wrap:wrap!important;overflow:auto!important;--w:min(21cqw,11cqh)}.table #info{font-size:13px!important}.table :is(.cpu,.opponent){max-width:31%;gap:1px!important;padding:2px!important}.table #cpu3{left:81%!important}.table #cpu1{left:17%!important}}
`;
document.head.append(style);
window.tableFace=(el,name,desc,color)=>{
 el.classList.add("face");el.style.setProperty("--paper",color);el.style.setProperty("--titleSize",(name.length>6?Math.min(8.7,111/name.length):Math.min(11,57/name.length))+"cqw");
 const outline=el.querySelector("svg path");
 // Keep all three connectors inside the illustration band, clear of both text panels.
 if(outline){const path=outline.getAttribute("d");outline.setAttribute("d",path.replace(/([MLC] | )([0-9]+) ([0-9]+)(?= |$)/g,(s,op,x,y)=>op+x+" "+({20:24,28:30,36:36,48:42,56:48,64:54,76:60,84:66,92:72}[y]||y)))}
 el.querySelector("svg").setAttribute("preserveAspectRatio","none");
 const d=document.createElement("div"),e=document.createElement("em");d.className="effectLine";e.textContent=desc;d.append(e);el.querySelector(".tile-content,.content").append(d);
};
window.tableLayout=(n,preview,counts)=>{
 const hand=document.getElementById("hand");hand.style.setProperty("--n",Math.max(1,n));
 let focus=document.getElementById("focusCard");if(!focus){focus=document.createElement("div");focus.id="focusCard";hand.closest(".table").append(focus)}
 focus.replaceChildren(...(preview?[preview]:[]));
 document.querySelectorAll(".table .cpu,.table .opponent").forEach((el,i)=>{el.querySelector(".backs")?.remove();const stack=document.createElement("div");stack.className="backs";stack.setAttribute("aria-hidden","true");stack.innerHTML="<i></i>".repeat(Math.min(7,counts[i]||0));el.append(stack)});
};
})();
