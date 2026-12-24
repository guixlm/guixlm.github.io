"use strict";
/* Personalizar Agente: roles, favourite agents and the avatar. Original art, drawn in paths. */
const RR = (x, y, w, h, r) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1-${r} ${r}h-${w - 2 * r}a${r} ${r} 0 0 1-${r}-${r}v-${h - 2 * r}a${r} ${r} 0 0 1 ${r}-${r}z`;
const blend = (hex, to, k) => '#' + [1, 3, 5].map((i) => { const a = parseInt(hex.slice(i, i + 2), 16), b = parseInt(to.slice(i, i + 2), 16); return Math.round(a + (b - a) * k).toString(16).padStart(2, '0'); }).join('');
const DARK = '#1c1218';
/* Peças originais. H cabelo, S pele, B roupa; h, s, b sombra; i, t, c luz. */
const AV_HAIR = {
  Lâmina: { back: [[RR(86, 82, 228, 146, 66), 'h']], front: [['M88 178Q78 40 206 38Q322 40 314 172L296 122L276 160L252 104L222 144L208 100L156 166L146 122L112 182Z', 'H'], ['M120 92Q152 54 214 54Q176 68 150 104Z', 'i'], ['M314 172Q318 98 276 62Q292 92 296 122Z', 'h']] },
  Cauda: { back: [['M232 44Q352-22 376 92Q392 196 336 292Q326 262 338 212Q344 140 286 112Z', 'h'], ['M250 44Q336-4 356 92Q366 160 338 212Q336 130 280 104Z', 'H'], [RR(90, 86, 220, 130, 64), 'h']], front: [['M90 166Q84 46 200 44Q316 46 310 166Q300 112 246 92Q222 132 156 130Q108 132 90 166Z', 'H'], ['M122 88Q156 58 206 58Q172 74 150 102Z', 'i'], ['M238 34L276 54L262 84L226 62Z', 'red']] },
  Crista: { back: [], front: [['M98 146Q98 62 200 62Q302 62 302 146Q262 104 200 104Q138 104 98 146Z', 'h'], ['M160 100L142 34L172 50L176-8L204 32L232-10L230 46L264 28L242 100Q200 82 160 100Z', 'H'], ['M176 90L168 50L184 58L190 16L204 48L200 86Z', 'i']] },
  Capuz: { back: [['M66 262Q48 22 200 18Q352 22 334 262L300 286L100 286Z', 'h']], front: [['M66 262Q48 22 200 18Q352 22 334 262L292 278Q316 92 200 88Q84 92 108 278Z', 'H'], ['M96 128Q112 44 200 38Q150 60 124 128Z', 'i'], ['M108 278Q84 92 200 88Q316 92 292 278L282 270Q300 106 200 102Q100 106 118 270Z', 'h'], ['M118 122Q138 96 200 96L186 140L160 128L142 158Z', DARK]] }
};
const AV_EYES = [[RR(136, 160, 30, 42, 14), DARK, 'eye'], [RR(234, 160, 30, 42, 14), DARK, 'eye'], [RR(152, 167, 9, 12, 4), '#fff', 'eye'], [RR(250, 167, 9, 12, 4), '#fff', 'eye']];
const AV_BROWS = [['M128 140L172 150L170 160L128 151Z', DARK], ['M272 140L228 150L230 160L272 151Z', DARK]];
const AV_CHEEK = [[RR(112, 206, 30, 12, 6), 's'], [RR(258, 206, 30, 12, 6), 's']];
const AV_FACE = {
  Focado: [...AV_CHEEK, ...AV_EYES, ...AV_BROWS, [RR(184, 220, 32, 6, 3), DARK]],
  Visor: [[RR(94, 152, 212, 52, 22), DARK], [RR(108, 162, 184, 32, 14), '#ff4a5f'], ['M122 194L148 162H176L150 194Z', '#ffb3bc'], ['M186 194L212 162H220L194 194Z', '#ffb3bc'], [RR(186, 220, 28, 6, 3), DARK]],
  Máscara: [...AV_EYES, ...AV_BROWS, ['M102 196Q150 216 200 206Q250 216 298 196Q302 262 200 264Q98 262 102 196Z', '#26262e'], ['M200 206Q250 216 298 196Q302 262 200 264Z', '#1b1b21'], [RR(150, 226, 26, 6, 3), '#ff4a5f'], [RR(150, 238, 26, 6, 3), '#ff4a5f'], [RR(224, 226, 26, 6, 3), '#ff4a5f'], [RR(224, 238, 26, 6, 3), '#ff4a5f']],
  Marcas: [...AV_CHEEK, ...AV_EYES, ...AV_BROWS, ['M108 194L130 206L126 214L106 203Z', '#ff4a5f'], ['M108 210L126 220L121 228L109 220Z', '#ff4a5f'], ['M182 218Q204 232 226 212L229 219Q206 242 180 226Z', DARK]]
};
const AV_LEGS = [[RR(150, 354, 44, 62, 12), '#26262e'], [RR(206, 354, 44, 62, 12), '#1f1f26'], [RR(140, 402, 56, 34, 13), '#f6f5f7'], [RR(204, 402, 56, 34, 13), '#dcdae0'], [RR(140, 424, 56, 12, 6), '#ff4a5f'], [RR(204, 424, 56, 12, 6), '#ff4a5f']];
const AV_HANDS = [[RR(98, 338, 36, 34, 16), 'S'], [RR(266, 338, 36, 34, 16), 's']];
const AV_ARMS = [['M146 262Q108 270 100 346H136Q140 308 158 300Z', 'B'], ['M254 262Q292 270 300 346H264Q260 308 242 300Z', 'b']];
const AV_TORSO = 'M150 252H250Q268 312 256 376H144Q132 312 150 252Z';
const AV_BODY = {
  Jaqueta: { back: [], front: [...AV_LEGS, ...AV_HANDS, ...AV_ARMS, [AV_TORSO, 'B'], ['M176 252H224L214 376H186Z', '#f6f5f7'], ['M176 252L200 288L172 306L156 254Z', 'c'], ['M224 252L200 288L228 306L244 254Z', 'b'], [RR(144, 364, 44, 12, 4), 'b'], [RR(212, 364, 44, 12, 4), 'b'], ['M106 312L140 318L138 328L104 322Z', '#fff'], ['M294 312L260 318L262 328L296 322Z', '#fff']] },
  Manto: { back: [['M136 256H264L326 424L286 408L250 432L200 410L150 432L114 408L74 424Z', 'b']], front: [...AV_LEGS, ...AV_HANDS, [AV_TORSO, '#26262e'], ['M140 252Q200 238 260 252L304 372L252 350L200 372L148 350L96 372Z', 'B'], ['M200 244Q234 243 260 252L304 372L252 350L200 372Z', 'b'], ['M200 262L218 280L200 298L182 280Z', '#fff'], ['M200 270L210 280L200 290L190 280Z', '#ff4a5f']] },
  Colete: { back: [], front: [...AV_LEGS, ...AV_HANDS, ['M146 262Q108 270 100 346H136Q140 308 158 300Z', '#33333d'], ['M254 262Q292 270 300 346H264Q260 308 242 300Z', '#26262e'], [AV_TORSO, '#33333d'], [RR(142, 260, 116, 92, 14), 'B'], [RR(200, 260, 58, 92, 14), 'b'], [RR(154, 316, 28, 28, 5), 'c'], [RR(186, 316, 28, 28, 5), 'c'], [RR(218, 316, 28, 28, 5), 'B'], [RR(154, 272, 44, 9, 4), '#fff'], [RR(154, 286, 28, 6, 3), '#fff']] },
  Técnico: { back: [], front: [...AV_LEGS, ...AV_HANDS, ...AV_ARMS, [AV_TORSO, '#33333d'], ['M152 254H248L258 330L200 352L142 330Z', 'B'], ['M200 254H248L258 330L200 352Z', 'b'], [RR(96, 254, 58, 50, 18), 'c'], [RR(246, 254, 58, 50, 18), 'B'], [RR(178, 278, 44, 44, 22), DARK], [RR(186, 286, 28, 28, 14), '#ff4a5f', 'core'], [RR(193, 290, 9, 9, 4), '#fff']] }
};
const AV_HEAD = [[RR(82, 150, 26, 46, 12), 's'], [RR(292, 150, 26, 46, 12), 's'], [RR(96, 64, 208, 196, 78), 's'], [RR(96, 64, 208, 186, 78), 'S']];
const AV_COLORS = {
  rosto: ['Tom de pele', [['Claro', '#f3c9ae'], ['Médio claro', '#dba27c'], ['Médio', '#b87650'], ['Escuro', '#80492f'], ['Profundo', '#55301f']]],
  cabelo: ['Cor', [['Preto', '#33303c'], ['Castanho', '#7a452c'], ['Prata', '#cfd2dc'], ['Vermelho', '#e0344c'], ['Violeta', '#7d5bd6']]],
  corpo: ['Cor', [['Grafite', '#4a4b58'], ['Vermelho', '#d41f39'], ['Areia', '#c9a878'], ['Petróleo', '#1f7f86'], ['Violeta', '#6a49c2']]]
};

const AV_PARTS = [["rosto", "Rosto", AV_FACE, "76 48 248 226"], ["cabelo", "Cabelo", AV_HAIR, "40 -20 350 320"], ["corpo", "Corpo", AV_BODY, "66 236 268 208"]];
const ME_ROLES = [["Duelista", "Abre espaço e pega o first blood"], ["Iniciador", "Pega info e prepara a entrada"], ["Controlador", "Smoka, corta a visão e dita o ritmo"], ["Sentinela", "Segura o bomb e o flank"]];
const ME_STEPS = [["funcao", "Função"], ["agentes", "Agentes"], ["avatar", "Avatar"]];
const pickKey = (set, i) => Object.keys(set)[i];
/* Layers from back to front. */
function avLayers(me) {
  const [f, h, b] = me.parts, face = AV_FACE[pickKey(AV_FACE, f)], hair = AV_HAIR[pickKey(AV_HAIR, h)], body = AV_BODY[pickKey(AV_BODY, b)];
  return [["corpo", body.back], ["cabelo", hair.back], ["corpo", body.front], ["rosto", [...AV_HEAD, ...face]], ["cabelo", hair.front]];
}
function avPaint(me, list) {
  const at = (k, i) => AV_COLORS[k][1][me.colors[i]][1], S = at("rosto", 0), H = at("cabelo", 1), B = at("corpo", 2);
  const tone = { S, s: blend(S, "#5a1022", .24), H, h: blend(H, "#12060c", .34), i: blend(H, "#ffffff", .28), B, b: blend(B, "#12060c", .3), c: blend(B, "#ffffff", .2), red: "#ff4a5f" };
  return list.map(([d, f, c]) => `<path d="${d}" fill="${tone[f] ?? f}" fill-rule="evenodd"${c ? ` class="${c}"` : ""}/>`).join("");
}
const avatar = (me, box, cls = "") => `<svg class="${cls}" viewBox="${box}" aria-hidden="true">${avLayers(me).map(([, l]) => avPaint(me, l)).join("")}</svg>`;
const PORTAL = `<g class="port"><ellipse class="core" cx="280" cy="310" rx="236" ry="286" fill="#ff93a0" opacity=".34"/><ellipse cx="280" cy="310" rx="206" ry="256" fill="#25030b"/><g transform="translate(280 310) scale(.8 1)">
  <g class="r1"><circle r="272" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="190 34 22 34"/></g><g class="r2"><circle r="250" fill="none" stroke="#ff8492" stroke-width="16" stroke-dasharray="120 26 260 40"/></g><g class="r3"><circle r="214" fill="none" stroke="#d41f39" stroke-width="7" stroke-dasharray="80 60 14 30"/></g><g class="r2"><circle r="176" fill="none" stroke="#7d1024" stroke-width="22" stroke-dasharray="230 50"/></g><g class="r1"><circle r="128" fill="none" stroke="#5a0918" stroke-width="16" stroke-dasharray="70 40"/></g></g>
  ${[70, 130, 190, 250, 320, 380, 440, 480, 100].map((x, i) => `<path class="spark" d="M${x} ${430 + (i * 37) % 120}l7 9-7 9-7-9z" fill="#ffd3d8"/>`).join("")}</g>
  <path d="M126 600h308l34 26-34 26H126l-34-26z" fill="#fff"/><path d="M140 610h280l22 16-22 16H140l-22-16z" fill="#d41f39"/><ellipse class="shade" cx="280" cy="608" rx="92" ry="11" fill="#1a0207" opacity=".6"/>`;
/* The player's own avatar, completely lost, beside the mission. Only for fun: it teaches nothing.
   Original art; the rifle is ours and copies no weapon of the game. Movement lives in style.css (.z-*). */
const SC_GUN = '<path d="M-26 -5h14l4 -4h42v5h30v4h-30v3h-12l-3 14h-8l2 -14h-8l-5 12h-8l3 -12h-7l-14 6z" fill="#454552"/><path d="M-4 -13h16v4h-16z" fill="#8b8b98"/><path d="M-10 -9h42v3h-42z" fill="#5d5d6b"/>';
const SC_FLASH = '<g class="g-fl"><path d="M66 -4l24 -13l-9 11l21 2l-21 4l9 11z" fill="#ffd56b"/><path d="M68 -4l12 -5l-3 5l3 5z" fill="#fff"/></g>';
const SC_SWEAT = '<g class="g-sw"><path d="M322 96q14 20 0 26q-14 -6 0 -26z" fill="#7cc8ff"/><path d="M346 134q10 14 0 19q-10 -5 0 -19z" fill="#7cc8ff"/><path d="M70 104q12 17 0 23q-12 -6 0 -23z" fill="#7cc8ff"/></g>';
const SC_SHADOW = '<ellipse class="g-sh" cx="228" cy="272" rx="74" ry="9" fill="#0a0204"/>';
const SC_MOUTH = {
  o: '<ellipse cx="204" cy="226" rx="14" ry="13" fill="#4a1420"/><path d="M194 219h20v6h-20z" fill="#fff"/>',
  wave: '<path d="M178 226q7 -10 14 0t14 0t14 0t14 0" fill="none" stroke="#1c1218" stroke-width="7" stroke-linecap="round"/>',
  yell: '<path d="M172 212h64q-4 34 -32 34t-32 -34z" fill="#4a1420"/><path d="M178 212h52v9h-52z" fill="#fff"/>',
  flat: '<path d="M190 226h26" stroke="#1c1218" stroke-width="7" stroke-linecap="round"/>',
};
/* Wide eyes looking at (x, y). */
const scFace = (mouth, x = 0, y = 0) => `<ellipse cx="164" cy="182" rx="25" ry="27" fill="#fff"/><ellipse cx="248" cy="182" rx="25" ry="27" fill="#fff"/><g transform="translate(${x} ${y})"><g class="g-pu"><circle cx="164" cy="182" r="9" fill="#1c1218"/><circle cx="248" cy="182" r="9" fill="#1c1218"/></g></g><path d="M136 150L178 136L181 145L140 159Z" fill="#1c1218"/><path d="M276 150L234 136L231 145L272 159Z" fill="#1c1218"/>${mouth ? SC_MOUTH[mouth] : ""}`;
/* The parts chosen in Personalizar Agente, without the arms and the calm face. */
function scParts(me) {
  const [f, h, b] = me.parts, hair = AV_HAIR[pickKey(AV_HAIR, h)], body = AV_BODY[pickKey(AV_BODY, b)], face = AV_FACE[pickKey(AV_FACE, f)];
  const arms = new Set([...AV_ARMS, ...AV_HANDS].map(([d]) => d)), calm = new Set([...AV_EYES, ...AV_BROWS].map(([d]) => d));
  const loose = (d) => arms.has(d) || /^M(106|294) 312/.test(d), mouth = (d) => /^M(182 218|187 220|189 220)/.test(d);
  const sleeve = ["B", "#26262e", "#33333d", "B"][b], under = ["b", "#1f1f26", "#26262e", "b"][b], tint = (key) => /fill="([^"]+)"/.exec(avPaint(me, [["M0 0", key]]))[1];
  return { back: avPaint(me, hair.back), body: avPaint(me, [...body.back, ...body.front].filter(([d]) => !loose(d))), head: avPaint(me, [...AV_HEAD, ...face.filter(([d]) => !calm.has(d) && !mouth(d))]), hair: avPaint(me, hair.front), masked: pickKey(AV_FACE, f) === "Máscara", sleeve: tint(sleeve), under: tint(under), skin: tint("S") };
}
const scArms = (p) => `<path d="M-22 2L-4 14L6 8L2 0L-14 -8z" fill="${p.under}"/><circle cx="4" cy="7" r="6.5" fill="${p.skin}"/><path d="M-34 0L0 20L26 8L22 -1L0 7L-22 -10z" fill="${p.sleeve}"/><circle cx="27" cy="3" r="6.5" fill="${p.skin}"/>`;
const scHold = (p) => `<g transform="translate(200 300) scale(2.75)"><path d="M-24 -10L-34 16L-16 26L-10 18L-20 12L-14 -8z" fill="${p.sleeve}"/><circle cx="-12" cy="22" r="6.5" fill="${p.skin}"/><path d="M24 -10L34 16L16 26L10 18L20 12L14 -8z" fill="${p.under}"/><circle cx="12" cy="22" r="6.5" fill="${p.skin}"/></g>`;
function scHero(p, { mouth = "o", look = [0, 0], at = [74, 0], hold = false, gun = SC_GUN, flash = SC_FLASH } = {}) {
  const tool = hold ? scHold(p) : `<g transform="translate(${126 + at[0]} ${300 + at[1]})"><g class="g-gn"><g transform="scale(2.75)">${gun}${scArms(p)}${flash}</g></g></g>`;
  return `<g class="g-bd"><g transform="translate(118 30) scale(.55)"><g class="g-hd">${p.back}</g>${p.body}<g class="g-hd">${p.head}${scFace(p.masked ? "" : mouth, ...look)}${p.hair}${SC_SWEAT}</g>${tool}</g></g>`;
}
const scBot = (cls) => `<g class="${cls}"><circle r="24" fill="#b9b9cc"/><path d="M-19 -6h38v10h-38z" fill="#ff4a5f"/><path d="M-22 26h44l7 60h-58z" fill="#6b6b7a"/></g>`;
const SC_WALL = '<path d="M322 -260h400v542h-400z" fill="#2b1016"/><path d="M322 -260h9v542h-9z" fill="#7a2433"/><path d="M331 0h391v4h-391zM331 74h391v4h-391zM331 148h391v4h-391zM331 222h391v4h-391zM392 4h4v70h-4zM366 78h4v70h-4zM420 152h4v70h-4zM380 226h4v56h-4z" fill="#1c090d"/>';
const SC_DUCK = '<g class="g-dk"><path d="M-22 6q0 -13 14 -12q-2 -16 12 -16t13 14q-1 6 -5 8q8 14 -10 16h-10q-13 0 -14 -10z" fill="#ffd23f"/><circle cx="7" cy="-12" r="2.6" fill="#1c1218"/><path d="M15 -11h12l-3 6h-9z" fill="#ff8a3d"/><path d="M-12 4q8 7 14 -1q-1 12 -14 1z" fill="#e6b422"/></g>';
const SC_ASK = [[120, 70, 40], [330, 60, 48], [88, 130, 30]].map(([x, y, s], n) => `<text class="g-q g-q${n} d" x="${x}" y="${y}" fill="#ffd56b" font-size="${s}">?</text>`).join("");
const SC_DUST = `<g class="g-du">${[300, 322, 282].map((x, n) => `<circle class="g-d${n}" cx="${x}" cy="268" r="9" fill="#c98a92"/>`).join("")}</g>`;
const SC_CAN = '<g class="g-can"><path d="M-10 -18h20v34h-20z" fill="#5a6b7d"/><path d="M-10 -6h20v7h-20z" fill="#ff4a5f"/><path d="M-6 -26h12v8h-12z" fill="#8b8b98"/></g>';
const SC_PUFF = `<g class="g-pf">${[[228, 150, 64, "#9a9aae"], [172, 170, 46, "#85859a"], [288, 166, 50, "#a9a9bc"], [204, 104, 44, "#b4b4c6"], [262, 108, 46, "#9a9aae"]].map(([x, y, r, c]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join("")}</g>`;
const SC_STARS = `<g class="g-st">${[[-74, 0], [0, -16], [74, 0], [0, 16]].map(([x, y]) => `<path d="M${x} ${y - 13}l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" fill="#ffd56b"/>`).join("")}</g>`;
const SC_WEED = `<g class="g-tw"><g class="g-tr">${[0, 36, 72, 108, 144].map((a) => `<ellipse rx="27" ry="13" transform="rotate(${a})" fill="none" stroke="#c9966a" stroke-width="3"/>`).join("")}</g></g>`;
const SC_CLOCK = '<g class="g-ck"><path d="M-30 -36a13 13 0 0 1 22 -9zM30 -36a13 13 0 0 0 -22 -9z" fill="#ffd56b"/><path d="M-24 28l-9 13M24 28l9 13" stroke="#d41f39" stroke-width="7" stroke-linecap="round"/><circle r="36" fill="#d41f39"/><circle r="28" fill="#f6f5f7"/><path class="g-h1" d="M0 3V-21" stroke="#1c1218" stroke-width="5" stroke-linecap="round"/><path class="g-h2" d="M0 3V-14" stroke="#ff4a5f" stroke-width="4" stroke-linecap="round"/></g>';
const SC_PEEL = '<g class="g-pl"><path d="M-22 6q8 -18 20 -17l2 -10h6l2 10q13 0 19 17q-10 -6 -15 -5l3 12q-10 -4 -12 -11q-5 6 -13 10l2 -11q-7 0 -14 5z" fill="#ffd23f"/><path d="M0 -21h6v6h-6z" fill="#7a5a1e"/></g>';
const SC_ARROW = '<g class="g-ar"><path d="M-16 -54h32v30h20l-36 38l-36 -38h20z" fill="#ffd56b"/><path d="M-16 -54h32v7h-32z" fill="#fff0c2"/></g>';
const SC_TOY = '<path d="M-20 -4h54v13h-34l-4 15h-12l2 -15h-6z" fill="#36b37e"/><path d="M2 -20h24v16h-24z" fill="#7cc8ff"/><path d="M34 -2h12v8h-12z" fill="#ff8a3d"/><path d="M8 -26h12v6h-12z" fill="#ff8a3d"/>';
const SC_SQUIRT = `<g class="g-wt">${[0, 1, 2, 3].map((n) => `<circle class="g-w${n}" cx="50" cy="2" r="3.4" fill="#7cc8ff"/>`).join("")}</g>`;
/* scene: what is drawn, back to front. */
const SCENES = {
  sky: (p) => SC_SHADOW + scHero(p, { look: [4, -9], at: [86, -6] }) + SC_DUCK,
  floor: (p) => SC_SHADOW + SC_DUST + scHero(p, { mouth: "yell", look: [5, 9], at: [88, 6] }),
  spray: (p) => SC_SHADOW + scHero(p, { mouth: "yell", at: [80, 0] }),
  wall: (p) => scBot("g-bt") + SC_SHADOW + scHero(p, { mouth: "wave", look: [9, 0], at: [62, 0] }) + SC_WALL,
  lost: (p) => SC_SHADOW + scHero(p, { mouth: "wave", at: [78, 0] }) + SC_ASK,
  smoke: (p) => SC_SHADOW + scHero(p, { mouth: "flat", look: [0, 9], hold: true }) + SC_CAN + SC_PUFF,
  slip: (p) => SC_SHADOW + SC_PEEL + scHero(p, { mouth: "yell", at: [80, 0] }),
  jiggle: (p) => SC_SHADOW + scHero(p, { mouth: "flat", look: [-9, 0], at: [70, 0], flash: "" }) + SC_WALL,
  two: (p) => scBot("g-b1") + scBot("g-b2") + SC_SHADOW + scHero(p, { mouth: "yell", at: [78, 0] }),
  target: (p) => SC_SHADOW + scHero(p, { mouth: "flat", at: [76, 0], flash: "" }) + SC_ARROW,
  desert: (p) => SC_SHADOW + scHero(p, { mouth: "wave", at: [76, 0], flash: "" }) + SC_WEED,
  clock: (p) => SC_SHADOW + scHero(p, { mouth: "yell", look: [-8, 5], at: [80, 0], flash: "" }) + SC_CLOCK,
  toy: (p) => SC_SHADOW + scHero(p, { mouth: "flat", look: [7, 6], at: [80, 0], gun: SC_TOY, flash: SC_SQUIRT }),
  dizzy: (p) => SC_SHADOW + scHero(p, { mouth: "wave", at: [76, 10], flash: "" }) + SC_STARS,
};
const SCENE_OF = { low: "sky", aim: "floor", past: "lost", fair: "lost", spray: "spray", corner: "wall", move: "slip", peek: "jiggle", angle: "two", less: "two", spot: "target", alone: "desert", time: "clock", gun: "toy", kit: "smoke", prep: "dizzy" };
/* The training shed: it is the card's own background until it reaches the avatar. */
function scenery(cause, me) {
  const name = SCENE_OF[cause] ?? "lost";
  return `<svg class="set z-${name}" viewBox="0 0 900 460" preserveAspectRatio="xMaxYMax slice" aria-hidden="true"><defs><radialGradient id="sc-glow" cx=".72" cy=".56" r=".5"><stop offset="0" stop-color="#c4203a"/><stop offset=".45" stop-color="#6d1020"/><stop offset="1" stop-color="#26080f"/></radialGradient><linearGradient id="sc-floor" x2="0" y2="1"><stop offset="0" stop-color="#3a0b15"/><stop offset="1" stop-color="#16070b"/></linearGradient></defs>
    <g><path d="M0 0h900v460H0z" fill="url(#sc-glow)"/><path d="M420 0h70l-120 372h-70zM780 0h120v60l-100 312h-120z" fill="#1a0409" opacity=".38"/><path d="M560 0h14l-120 372h-14z" fill="#ff7d8c" opacity=".16"/>
    <path d="M250 236h74v136h-74zM336 206h52v166h-52zM820 190h80v182h-80zM770 246h40v126h-40z" fill="#1f060c" opacity=".55"/><path d="M250 236h74v7h-74zM336 206h52v7h-52zM820 190h80v7h-80zM770 246h40v7h-40z" fill="#ff4a5f" opacity=".28"/><path d="M0 92h900M640 0v92M470 0v92M810 0v92" stroke="#ff8492" stroke-opacity=".2"/>
    <path d="M0 372h900v88H0z" fill="url(#sc-floor)"/><path d="M0 372h900" stroke="#ff4a5f" stroke-opacity=".55" stroke-width="2"/><path d="M640 372v88M590 372l-70 88M690 372l70 88M530 372l-140 88M750 372l140 88M460 372l-220 88M0 398h900M0 430h900" stroke="#ff8492" stroke-opacity=".16"/>
    ${[[430, 330], [520, 350], [790, 340], [850, 300], [705, 356], [600, 346]].map(([x, y], n) => `<path class="g-em g-e${n}" d="M${x} ${y}l4 5-4 5-4-5z" fill="#ffb3bc"/>`).join("")}</g>
    <svg x="418" y="98" width="476" height="300" viewBox="0 0 460 290" overflow="visible">${SCENES[name](scParts(me))}</svg></svg>`;
}
