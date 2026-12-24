"use strict";
const T = JSON.parse(document.getElementById("t").textContent), $ = (s) => document.querySelector(s), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const me = { parts: [0, 0, 0], colors: [1, 2, 1] };
/* Hero: the same avatar and portal of the app. */
const toy = (pop) => avLayers(me).map(([, l]) => `<g class="part ${pop ? "pop" : ""}">${avPaint(me, l)}</g>`).join("");
const stand = $("#stand");
stand.innerHTML = `${PORTAL}<g class="toy"><g class="bob"><g transform="translate(60 124) scale(1.1)" id="toy">${toy()}</g></g></g>`;
if (!still) $(".top").addEventListener("pointermove", (e) => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; stand.style.setProperty("--px", x * 26 + "px"); stand.style.setProperty("--py", y * 18 + "px"); stand.style.setProperty("--pr", x * 4 + "deg"); });
const pick = (n) => Math.floor(Math.random() * n);
$("#luck").onclick = () => {
  const was = JSON.stringify(me);
  do { me.parts = [pick(4), pick(4), pick(4)]; me.colors = [pick(5), pick(5), pick(5)]; } while (JSON.stringify(me) === was);
  $("#toy").innerHTML = toy(true); show(at, false); $("#endset").innerHTML = scenery("low", me);
};
/* Round by round: every bar opens a sample reading. */
const R = [[0,1,"alone"],[1,2,""],[0,1,"time"],[0,0,""],[0,1,"corner"],[0,2,"spray"],[0,0,"kit"],[0,0,""],[1,2,"spot"],[0,1,"move"],[1,1,""],[0,1,"peek"],[1,1,""],[0,1,"less"],[1,1,"low"],[0,0,"gun"],[0,2,"corner"],[1,1,""],[1,1,""],[1,2,"spray"],[0,0,"alone"],[1,2,""]];
let at = 4;
$("#bars").innerHTML = R.map(([w, k, c], n) => `<button data-n="${n}" class="${w ? "won" : "lost"} ${c ? "" : "alive"}" style="--h:${10 + k * 12}px" aria-label="${T.round} ${n + 1}, ${w ? T.won : T.lost}, ${c ? T.died : T.lived}"><i></i><span>${n + 1}</span></button>`).join("");
function show(n, move = true) {
  at = n; const [w, k, c] = R[n], m = T.m[c];
  document.querySelectorAll("#bars button").forEach((b, i) => b.setAttribute("aria-pressed", i === n));
  const head = `<div class="by">${T.bot}<span>${T.round} ${n + 1}, ${w ? T.won : T.lost}</span></div>`;
  $("#act").innerHTML = m ? `${scenery(c, me)}<div class="info ${move ? "in" : ""}">${head}<h3>${esc(m[0])} <em>${esc(m[1])}</em></h3><p>${esc(m[2])}</p><ol class="moves">${m[3].map(([a, b]) => `<li><div><b>${esc(a)}</b><span>${esc(b)}</span></div></li>`).join("")}</ol></div>`
    : `${scenery("past", me)}<div class="info ${move ? "in" : ""}">${head}<h3>${esc(T.alive[0])}</h3><p>${esc(T.alive[1])}</p></div>`;
}
$("#bars").onclick = (e) => { const b = e.target.closest("button"); if (b) show(+b.dataset.n); };
show(at, false);
/* Coach: agrees only when the idea holds. */
const talk = $("#talk"), row = $("#pick");
const line = (text, who = "") => { const p = document.createElement("p"); p.className = "in " + who; p.textContent = text; talk.append(p); };
function start() { talk.replaceChildren(); line(T.c.q); row.replaceChildren(...T.c.a.map(([say, back]) => { const b = document.createElement("button"); b.textContent = say; b.onclick = () => { line(say, "me"); row.replaceChildren(); setTimeout(() => { line(back); const r = document.createElement("button"); r.textContent = T.c.again; r.onclick = start; row.replaceChildren(r); }, still ? 0 : 650); }; return b; })); }
start();
/* Radar: scans first, then locks on the most repeated mistake. */
const D = [[42,-96,"a"],[58,-88,"a"],[70,-104,"a"],[36,-74,"a"],[64,-66,"a"],[-88,-20,"b"],[-60,52,"b"],[-112,34,"c"],[14,92,"c"],[88,60,"d"],[-34,-118,"b"],[120,-10,"d"],[-20,44,"x"],[30,20,"x"]];
const dots = D.map(([x, y, t]) => `<circle cx="${x}" cy="${y}" r="7" class="blip t-${t}" style="animation-delay:${(((Math.atan2(x, -y) / Math.PI * 180 + 360) % 360) / 360 * 3 - 3).toFixed(2)}s"/>`).join("");
$("#scope").innerHTML = `<span class="sweep"></span><svg viewBox="-206 -206 412 412" aria-hidden="true"><g class="halo h1"><circle r="198" stroke-dasharray="150 26 18 26"/></g><g class="halo h2"><circle r="184" stroke-dasharray="96 22 210 34"/></g><circle r="172" class="well"/><g class="rings"><circle r="160"/><circle r="107"/><circle r="54"/><path d="M-160 0H160M0-160V160"/></g>${dots}<path d="M0-9l7 16-7-4-7 4z" class="me"/><g id="lock" transform="translate(54 -86)"></g></svg>`;
const lock = () => { $("#lock").innerHTML = '<path class="lock" d="M-46-26v-20h20M26-46h20v20M46 26v20H26M-26 46h-20V26"/>'; };
if (still || !("IntersectionObserver" in window)) lock(); else new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); setTimeout(lock, 2200); } }, { threshold: .5 }).observe($("#scope"));
$("#endset").innerHTML = scenery("low", me);
document.querySelectorAll(".trace").forEach((b) => { b.onpointerenter = () => b.classList.add("hot"); b.onpointerleave = () => b.classList.remove("hot"); });
