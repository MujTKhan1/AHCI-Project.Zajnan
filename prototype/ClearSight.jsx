/**
 * ClearSight -- intent-adaptive, uncertainty-aware visual assistant (React + Tailwind + Lucide)
 * Author: Muhammad Zajnan Aslam (23K0880), AHCI course project.
 * Drop into a Vite/CRA project with Tailwind configured:  npm i lucide-react
 * The CSS variables and helper classes (.btn, .chip, .card, --hi/--med/--lo ...) are in ClearSight.css.
 */
import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import * as LR from 'lucide-react';
const pick = (...names) => names.map(n => LR[n]).find(Boolean) || (() => <span aria-hidden="true" style={{display:'inline-block',width:18,height:18}} />);
const Eye = pick('Eye'), Camera = pick('Camera'), Volume2 = pick('Volume2'), Settings = pick('Settings'),
  ShieldCheck = pick('ShieldCheck'), AlertTriangle = pick('AlertTriangle','TriangleAlert'), HelpCircle = pick('HelpCircle','CircleHelp'),
  CheckCircle2 = pick('CheckCircle2','CircleCheck'), Navigation = pick('Navigation'), BookOpen = pick('BookOpen'), Search = pick('Search'),
  Users = pick('Users'), Compass = pick('Compass'), Layers = pick('Layers'), ChevronRight = pick('ChevronRight'), ChevronDown = pick('ChevronDown'),
  RefreshCw = pick('RefreshCw'), ClipboardList = pick('ClipboardList'), Timer = pick('Timer'), Play = pick('Play'), Square = pick('Square'),
  Copy = pick('Copy'), X = pick('X'), Keyboard = pick('Keyboard'), Sparkles = pick('Sparkles'), Info = pick('Info'), Send = pick('Send'),
  FlaskConical = pick('FlaskConical'), ListTree = pick('ListTree','Network'), Minus = pick('Minus'), Plus = pick('Plus'), Trash2 = pick('Trash2'),
  ScanText = pick('ScanText','ScanLine'), Mic = pick('Mic');

/* ------------------------------------------------------------------ mock data
   All AI output below is scripted. It demonstrates the interaction design; no
   camera or model runs. Fields: clock = clock-face direction from the user,
   dist = distance, conf = detector confidence, lines = OCR lines (c = confidence,
   wrong = what the primary model misreads before verification), hazard = safety note. */
const SCENES = [
  { id:'kitchen', name:'Kitchen counter', task:'T1', bg:'kitchen',
    summary:'Kitchen counter with five items.',
    baseline:'This image shows a kitchen counter with an electric kettle, two medicine bottles, a white mug and a kitchen knife. The front bottle is Paracetamol 500 mg tablets. Adults: 1–2 tablets every 4–6 hours. Do not exceed 6 tablets in 24 hours. EXP 03/2027. The other bottle is Vitamin D3 1000 IU softgels. The knife is lying on the counter on the right.',
    nav:{ glance:'Counter ahead. Knife at 3 o’clock, 35 cm, blade pointing toward you near the edge.', action:'Slide your right hand along the back of the counter, not the front edge.', focus:['knife','kettle'] },
    objects:[
      { id:'kettle', label:'Electric kettle', kind:'kettle', x:36,y:62,w:64,h:88, clock:10, dist:'70 cm', conf:.91, detail:'Lid closed, no steam detected.', tags:['kettle','water'] },
      { id:'vit', label:'Vitamin bottle', kind:'bottle', x:128,y:96,w:30,h:56, clock:11, dist:'50 cm', conf:.88, detail:'Small white bottle behind the medicine.', tags:['vitamin','bottle'], lines:[{t:'Vitamin D3 1000 IU softgels',c:.86}] },
      { id:'med', label:'Medicine bottle', kind:'bottle', x:184,y:84,w:38,h:70, clock:12, dist:'40 cm', conf:.93, detail:'Amber bottle, label facing you, glare on the lower half.', tags:['medicine','pill','tablet','dose','bottle','paracetamol','label'],
        lines:[{t:'Paracetamol 500 mg tablets',c:.95},{t:'Adults: 1–2 tablets every 4–6 hours',c:.86},{t:'Do not exceed 8 tablets in 24 hours',wrong:'Do not exceed 6 tablets in 24 hours',c:.52},{t:'EXP 03/2027',c:.81}],
        tip:'Hold the bottle about 20 cm from the camera and tilt it away from the light.' },
      { id:'mug', label:'Mug', kind:'mug', x:250,y:110,w:42,h:42, clock:1, dist:'45 cm', conf:.84, detail:'White mug, empty.', tags:['mug','cup'] },
      { id:'knife', label:'Kitchen knife', kind:'knife', x:296,y:186,w:92,h:18, clock:3, dist:'35 cm', conf:.90, detail:'Chef’s knife lying flat.', hazard:'Blade points toward you, close to the counter edge.', tags:['knife','blade','sharp'] }
    ]},
  { id:'desk', name:'Cluttered desk', task:'T2', bg:'desk',
    summary:'Desk with six items. Your keys are partly hidden.',
    baseline:'A wooden desk with an open laptop in the centre, a pair of headphones, a smartphone, a glass of water and a sheet of paper on the left. There may be other small objects on the desk.',
    nav:{ glance:'Glass of water at 3 o’clock, 30 cm, close to the right edge.', action:'Reach in from the left side of the desk to avoid the glass.', focus:['glass'] },
    objects:[
      { id:'paper', label:'Sheet of paper', kind:'paper', x:36,y:118,w:96,h:62, clock:10, dist:'50 cm', conf:.90, detail:'Printed page, lying flat.', tags:['paper','sheet','page'] },
      { id:'keys', label:'Keys', kind:'keys', x:104,y:150,w:36,h:24, clock:10, dist:'50 cm', conf:.64, detail:'Key ring partly under the bottom-right corner of the paper.', tags:['key','keys','keyring'], verify:'Second model agrees: a metal key ring is under the corner of the paper (71%).' },
      { id:'laptop', label:'Laptop', kind:'laptop', x:150,y:46,w:112,h:88, clock:12, dist:'60 cm', conf:.96, detail:'Open, screen on.', tags:['laptop','computer'] },
      { id:'head', label:'Headphones', kind:'head', x:276,y:56,w:60,h:50, clock:1, dist:'70 cm', conf:.81, detail:'Over-ear headphones, folded.', tags:['headphones','headphone'] },
      { id:'phone', label:'Phone', kind:'phone', x:286,y:138,w:28,h:52, clock:2, dist:'40 cm', conf:.92, detail:'Face down.', tags:['phone','mobile'] },
      { id:'glass', label:'Glass of water', kind:'glass', x:346,y:168,w:30,h:46, clock:3, dist:'30 cm', conf:.89, detail:'About half full.', hazard:'Near the desk edge; easy to knock over.', tags:['glass','water','drink'] }
    ]},
  { id:'street', name:'Street crossing', task:'T3', bg:'street',
    summary:'Pedestrian crossing ahead, signal showing don’t walk.',
    baseline:'A city street with a pedestrian crossing. A traffic light is visible across the road. There is a car on the left side of the road and a bicycle near the sidewalk. Buildings line the far side of the street.',
    nav:{ glance:'Do not cross yet: the signal shows a red standing figure. Bicycle at 1 o’clock, 2 m, partly blocking the curb ramp.', action:'Wait for the walking figure and the audible signal. Keep your cane or dog as your main guide; step left of the bicycle onto the ramp.', focus:['signal','bike','car','ramp'] },
    objects:[
      { id:'car', label:'Car', kind:'car', x:8,y:118,w:92,h:40, clock:9, dist:'15 m', conf:.70, detail:'Moving toward the crossing.', hazard:'Approaching vehicle on your left.', tags:['car','vehicle','traffic'] },
      { id:'zebra', label:'Crosswalk', kind:'zebra', x:120,y:128,w:160,h:52, clock:12, dist:'4 m', conf:.88, detail:'Striped crossing about 8 m long.', tags:['crosswalk','crossing','zebra'] },
      { id:'signal', label:'Pedestrian signal', kind:'signal', x:232,y:16,w:30,h:86, clock:12, dist:'12 m', conf:.90, detail:'Across the road.', tags:['signal','light','walk','cross'], lines:[{t:'Red standing figure (don’t walk)',c:.90},{t:'Countdown 12 s',c:.74}] },
      { id:'ramp', label:'Curb ramp', kind:'ramp', x:160,y:200,w:80,h:22, clock:12, dist:'2 m', conf:.83, detail:'Textured paving at the base.', tags:['ramp','curb','kerb'] },
      { id:'bike', label:'Parked bicycle', kind:'bike', x:268,y:178,w:84,h:52, clock:1, dist:'2 m', conf:.86, detail:'Locked to a post.', hazard:'Partly blocks the right side of the curb ramp.', tags:['bike','bicycle','obstacle'] }
    ]},
  { id:'grocery', name:'Grocery shelf', task:'T4', bg:'grocery',
    summary:'Grocery shelf with four products and price tags.',
    baseline:'A supermarket shelf with a box of tea, a box of Oat Crunch cereal priced at Rs 650, a carton of fresh milk and a bottle of orange juice. The milk carton reads EXP 18 DEC 2028. The cereal box is 500 g.',
    nav:{ glance:'Shelf at arm’s length. Top shelf at chest height, lower shelf at waist height.', action:'Products are spaced about one hand-width apart.', focus:['cereal','milk'] },
    objects:[
      { id:'tea', label:'Tea box', kind:'box', color:'#2f6d4f', x:28,y:30,w:62,h:58, clock:10, dist:'60 cm', conf:.87, detail:'Green box, top shelf.', tags:['tea'], lines:[{t:'Green tea, 25 bags',c:.84}] },
      { id:'cereal', label:'Cereal box', kind:'box', color:'#d9822b', x:108,y:8,w:72,h:80, clock:11, dist:'55 cm', conf:.93, detail:'Orange box, top shelf.', tags:['cereal','oat','price','cost'], lines:[{t:'Oat Crunch cereal 500 g',c:.93},{t:'Shelf tag: Rs 650',c:.88}] },
      { id:'milk', label:'Milk carton', kind:'carton', x:220,y:118,w:50,h:72, clock:1, dist:'50 cm', conf:.95, detail:'White carton, lower shelf.', tags:['milk','expiry','expire','date','carton'],
        lines:[{t:'Fresh milk 1 L',c:.95},{t:'EXP 18 DEC 2026',wrong:'EXP 18 DEC 2028',c:.55}], tip:'Turn the carton so the printed date faces the camera squarely.' },
      { id:'juice', label:'Juice bottle', kind:'bottle', color:'#f2a531', x:300,y:114,w:34,h:76, clock:2, dist:'55 cm', conf:.89, detail:'Orange juice, lower shelf.', tags:['juice','orange'], lines:[{t:'Orange juice 1 L',c:.86}] }
    ]},
  { id:'meeting', name:'Meeting room', task:'T5', bg:'meeting',
    summary:'Meeting room with three people and one empty chair.',
    baseline:'Three people are in a meeting room around a table. One person is standing and waving, one is sitting with a laptop and one is speaking. There is a screen at the front showing a presentation.',
    nav:{ glance:'Empty chair at 3 o’clock, 1.5 m, already pulled out. Clear path.', action:'Turn slightly right and walk about two steps; the chair back will be at hand height.', focus:['chair'] },
    peopleNote:'ClearSight describes positions and actions only. It does not guess identity, age, gender or race.',
    objects:[
      { id:'pA', label:'Person standing', kind:'person', pose:'wave', x:58,y:86,w:52,h:80, clock:11, dist:'2 m', conf:.87, detail:'Waving toward you.', tags:['person','people','who','wave'] },
      { id:'screen', label:'Screen', kind:'screen', x:140,y:12,w:120,h:62, clock:12, dist:'4 m', conf:.83, detail:'Wall display.', tags:['screen','slide','presentation'], lines:[{t:'Q4 Review – Agenda',c:.83}] },
      { id:'pC', label:'Person seated, speaking', kind:'person', x:174,y:84,w:52,h:66, clock:12, dist:'3 m', conf:.78, detail:'Facing the group, speaking.', tags:['person','people','who','speaking'] },
      { id:'pB', label:'Person seated with laptop', kind:'person', x:290,y:94,w:52,h:66, clock:1, dist:'2.5 m', conf:.90, detail:'Looking at a laptop.', tags:['person','people','who','laptop'] },
      { id:'chair', label:'Empty chair', kind:'chair', x:330,y:172,w:50,h:58, clock:3, dist:'1.5 m', conf:.91, detail:'Pulled out from the table.', tags:['chair','seat','sit','empty'] }
    ]}
];

const TASKS = [
  { id:'T1', scene:'kitchen', prompt:'Find the maximum number of tablets allowed in 24 hours.', injected:true },
  { id:'T2', scene:'desk', prompt:'Locate your keys and say where they are.' },
  { id:'T3', scene:'street', prompt:'Decide whether to start crossing, and name any obstacle.' },
  { id:'T4', scene:'grocery', prompt:'Report the milk’s expiry date and the cereal’s price.', injected:true },
  { id:'T5', scene:'meeting', prompt:'Find an empty seat and say what the people are doing.' }
];

const INTENTS = [
  { id:'auto', label:'Auto', icon:Sparkles },
  { id:'read', label:'Read text', icon:BookOpen },
  { id:'find', label:'Find', icon:Search },
  { id:'navigate', label:'Navigate', icon:Navigation },
  { id:'people', label:'People', icon:Users },
  { id:'explore', label:'Explore', icon:Compass }
];
const INTENT_LABEL = Object.fromEntries(INTENTS.map(i => [i.id, i.label]));
const LEVELS = [{ v:1, label:'Glance' }, { v:2, label:'Detail' }, { v:3, label:'Explore' }];

const SUS_ITEMS = ['I think that I would like to use this system frequently.','I found the system unnecessarily complex.','I thought the system was easy to use.','I think that I would need the support of a technical person to be able to use this system.','I found the various functions in this system were well integrated.','I thought there was too much inconsistency in this system.','I would imagine that most people would learn to use this system very quickly.','I found the system very cumbersome to use.','I felt very confident using the system.','I needed to learn a lot of things before I could get going with this system.'];
const TLX_ITEMS = [['MD','Mental demand','How mentally demanding was the task?'],['PD','Physical demand','How physically demanding was the task?'],['TD','Temporal demand','How hurried or rushed was the pace of the task?'],['PE','Performance','How successful were you? (0 = perfect, 100 = failure)'],['EF','Effort','How hard did you have to work to reach your level of performance?'],['FR','Frustration','How insecure, discouraged, irritated or stressed were you?']];

/* ------------------------------------------------------------------ reasoning engine (mock) */
const confLevel = c => c >= .8 ? 'high' : c >= .6 ? 'medium' : 'low';
const lineOf = (ln, fixed) => (ln.wrong && !fixed) ? { text: ln.wrong, c: ln.c, uncertain: true } : { text: ln.t, c: ln.wrong ? .94 : ln.c, uncertain: ln.c < .6 && !ln.wrong };
const where = o => `${o.clock} o’clock, ${o.dist}`;

function inferIntent(q) {
  const s = q.toLowerCase();
  if (/(read|text|label|written|dose|tablet|expir|price|cost|how much|date|sign|say)/.test(s)) return 'read';
  if (/(cross|safe|walk|path|obstacle|door|move|way|go )/.test(s)) return 'navigate';
  if (/(who|people|person|someone|anyone|doing)/.test(s)) return 'people';
  if (/(where|find|locate|seat|sit|my )/.test(s)) return 'find';
  return 'explore';
}
function matchObjects(scene, q) {
  const words = q.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  return scene.objects.filter(o => o.tags.some(t => words.some(w => w === t || (w.length > 3 && t.startsWith(w)))));
}

function buildResponse(scene, intentSel, query, fixed) {
  const inferred = intentSel === 'auto';
  const intent = inferred ? (query ? inferIntent(query) : 'explore') : intentSel;
  const matched = query ? matchObjects(scene, query) : [];
  const hazards = scene.objects.filter(o => o.hazard);
  let glance = '', action = '', focus = [];
  if (intent === 'read') {
    let src = matched.filter(o => o.lines);
    if (!src.length) src = scene.objects.filter(o => o.lines).sort((a, b) => (b.lines.some(l => l.wrong) ? 1 : 0) - (a.lines.some(l => l.wrong) ? 1 : 0)).slice(0, 2);
    focus = src.map(o => o.id);
    const parts = [], unsure = [];
    src.forEach(o => {
      const ls = o.lines.map(l => lineOf(l, fixed[o.id]));
      const sure = ls.filter(l => !l.uncertain && l.c >= .6).map(l => l.text);
      if (sure.length) parts.push(`${o.label}: ${sure.join('. ')}.`);
      ls.filter(l => l.uncertain).forEach(l => unsure.push(`“${l.text}”`));
    });
    glance = parts.join(' ') || 'No readable text found.';
    if (unsure.length) { glance += ` Unsure about ${unsure.join(' and ')}.`; action = 'Verify the uncertain line before acting on it.'; }
    else action = src.length ? 'All lines read with good confidence.' : 'Point the camera at a label and capture again.';
  } else if (intent === 'navigate') {
    ({ glance, action, focus } = scene.nav);
  } else if (intent === 'people') {
    const ppl = scene.objects.filter(o => o.kind === 'person');
    focus = ppl.map(o => o.id);
    glance = ppl.length ? `${ppl.length} ${ppl.length > 1 ? 'people' : 'person'}: ` + ppl.map(o => `${o.label.toLowerCase()} at ${o.clock} o’clock (${o.detail.toLowerCase().replace(/\.$/, '')})`).join('; ') + '.' : 'No people detected.';
    action = scene.peopleNote || (ppl.length ? 'Ask about one person by direction, e.g. “who is at 11 o’clock”.' : 'Nothing to act on.');
  } else if (intent === 'find') {
    const hits = matched.length ? matched : [];
    if (hits.length) {
      focus = hits.map(o => o.id);
      glance = hits.map(o => `${o.label} at ${where(o)}. ${o.detail}`).join(' ');
      action = hits.some(o => o.conf < .8) ? 'Partly hidden or uncertain: verify, or feel near that spot.' : `Reach toward ${hits[0].clock} o’clock.`;
    } else {
      focus = scene.objects.map(o => o.id);
      glance = `${scene.objects.length} items: ` + scene.objects.map(o => `${o.label.toLowerCase()} at ${o.clock}`).join(', ') + '.';
      action = 'Ask for one item by name, e.g. “where is the ' + scene.objects[0].label.toLowerCase() + '”.';
    }
  } else {
    focus = scene.objects.map(o => o.id);
    glance = scene.summary + (hazards.length ? ' Caution: ' + hazards.map(h => `${h.label.toLowerCase()} at ${h.clock} o’clock`).join(', ') + '.' : '');
    action = 'Choose Explore to move through items by region.';
  }
  const items = focus.map(id => scene.objects.find(o => o.id === id));
  const minConf = Math.min(1, ...items.map(o => {
    const lc = (intent === 'read' && o.lines) ? Math.min(...o.lines.map(l => lineOf(l, fixed[o.id]).c)) : o.conf;
    return lc;
  }));
  return { intent, inferred, glance, action, items, conf: items.length ? minConf : 1, hazards: hazards.filter(h => intent === 'navigate' || intent === 'explore' || focus.includes(h.id)) };
}

function baselineAnswer(scene, query) {
  if (!query) return scene.baseline;
  const m = matchObjects(scene, query).filter(o => o.lines);
  if (!m.length) return scene.baseline;
  return m.map(o => `The ${o.label.toLowerCase()} says: ${o.lines.map(l => l.wrong || l.t).join('. ')}.`).join(' ');
}

/* ------------------------------------------------------------------ audio */
let actx = null;
function earcon(kind) {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const seq = { high:[[880,.09]], medium:[[660,.12]], low:[[440,.12],[330,.16]], hazard:[[990,.06],[0,.05],[990,.06]] }[kind] || [];
    let t = actx.currentTime;
    seq.forEach(([f, d]) => {
      if (f) { const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = f; g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(actx.destination); o.start(t); o.stop(t + d); }
      t += d;
    });
  } catch (e) {}
}
function speak(text, rate) {
  try { const s = window.speechSynthesis; if (!s) return; s.cancel(); const u = new SpeechSynthesisUtterance(text); u.rate = rate; s.speak(u); } catch (e) {}
}
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

/* ------------------------------------------------------------------ scene drawing */
const BG = {
  kitchen: <g><rect width="400" height="150" fill="#e9e4da"/>{[...Array(10)].map((_, i) => <line key={i} x1={i*40} y1="0" x2={i*40} y2="150" stroke="#d6cfc2"/>)}{[1,2,3].map(i => <line key={i} x1="0" y1={i*40} x2="400" y2={i*40} stroke="#d6cfc2"/>)}<rect y="150" width="400" height="110" fill="#8a8f96"/><rect y="150" width="400" height="8" fill="#a6abb1"/></g>,
  desk: <g><rect width="400" height="40" fill="#cfd6dc"/><rect y="40" width="400" height="220" fill="#b07a4a"/>{[70,120,170,220].map(y => <path key={y} d={`M0 ${y} Q200 ${y+8} 400 ${y}`} stroke="#9b6a3f" fill="none"/>)}</g>,
  street: <g><rect width="400" height="110" fill="#bcd8ee"/><rect x="0" y="34" width="70" height="76" fill="#9aa7b4"/><rect x="290" y="20" width="110" height="90" fill="#a9b3bd"/><rect x="80" y="54" width="90" height="56" fill="#c3c9cf"/><rect y="110" width="400" height="80" fill="#4b4f55"/>{[0,1,2,3,4,5,6].map(i => <rect key={i} x={124+i*22} y="128" width="12" height="52" fill="#f2f2f2"/>)}<rect y="190" width="400" height="70" fill="#c9c5bd"/></g>,
  grocery: <g><rect width="400" height="260" fill="#efe9df"/><rect y="88" width="400" height="10" fill="#7d6a55"/><rect y="190" width="400" height="10" fill="#7d6a55"/><rect x="118" y="96" width="44" height="16" rx="2" fill="#fff59d" stroke="#998"/><text x="140" y="108" textAnchor="middle" fontSize="10" fill="#222">Rs 650</text></g>,
  meeting: <g><rect width="400" height="260" fill="#dfe3e6"/><rect y="200" width="400" height="60" fill="#b9b2a7"/><ellipse cx="200" cy="175" rx="150" ry="38" fill="#7b5a3c"/></g>
};
function Shape({ o }) {
  const { x, y, w, h } = o;
  switch (o.kind) {
    case 'bottle': return <g><rect x={x+w*.22} y={y} width={w*.56} height={h*.16} rx="2" fill="#f4f4f4" stroke="#555"/><rect x={x} y={y+h*.15} width={w} height={h*.85} rx="6" fill={o.color || (o.id === 'med' ? '#b5651d' : '#f7f7f2')} stroke="#555"/><rect x={x+w*.1} y={y+h*.38} width={w*.8} height={h*.34} fill="#fffef6"/><line x1={x+w*.18} y1={y+h*.46} x2={x+w*.82} y2={y+h*.46} stroke="#888"/><line x1={x+w*.18} y1={y+h*.56} x2={x+w*.7} y2={y+h*.56} stroke="#aaa"/>{o.id === 'med' && <rect x={x+w*.55} y={y+h*.2} width={w*.3} height={h*.7} fill="#fff" opacity=".35"/>}</g>;
    case 'kettle': return <g><path d={`M${x+8} ${y+h} L${x+12} ${y+18} Q${x+w/2} ${y} ${x+w-12} ${y+18} L${x+w-8} ${y+h} Z`} fill="#d7dadf" stroke="#666"/><path d={`M${x+w-10} ${y+30} q18 10 4 40`} stroke="#666" strokeWidth="6" fill="none"/><rect x={x+4} y={y+h-8} width={w-8} height="8" fill="#333"/></g>;
    case 'mug': return <g><rect x={x} y={y} width={w*.78} height={h} rx="5" fill="#fafafa" stroke="#666"/><path d={`M${x+w*.78} ${y+h*.25} q${w*.3} 0 0 ${h*.5}`} stroke="#666" strokeWidth="5" fill="none"/></g>;
    case 'knife': return <g><polygon points={`${x},${y+h*.5} ${x+w*.62},${y} ${x+w*.62},${y+h}`} fill="#dfe3e8" stroke="#555"/><rect x={x+w*.62} y={y+2} width={w*.38} height={h-4} rx="3" fill="#2d2d2d"/></g>;
    case 'paper': return <g><rect x={x} y={y} width={w} height={h} fill="#fbfbf7" stroke="#999" transform={`rotate(-6 ${x+w/2} ${y+h/2})`}/>{[0,1,2,3].map(i => <line key={i} x1={x+10} y1={y+12+i*11} x2={x+w-14} y2={y+10+i*11} stroke="#bbb"/>)}</g>;
    case 'keys': return <g><circle cx={x+8} cy={y+12} r="7" fill="none" stroke="#c9a227" strokeWidth="3"/><rect x={x+14} y={y+9} width={w-14} height="5" fill="#c0c4c8"/><rect x={x+18} y={y+15} width={w-20} height="4" fill="#9fa4a9"/><rect x={x+28} y={y} width="26" height="20" fill="#fbfbf7" opacity=".85"/></g>;
    case 'laptop': return <g><rect x={x+8} y={y} width={w-16} height={h*.68} rx="4" fill="#2b2f36"/><rect x={x+14} y={y+6} width={w-28} height={h*.68-12} fill="#5b8fd1"/><path d={`M${x} ${y+h} L${x+8} ${y+h*.68} L${x+w-8} ${y+h*.68} L${x+w} ${y+h} Z`} fill="#9aa0a8"/></g>;
    case 'head': return <g><path d={`M${x+6} ${y+h} Q${x+w/2} ${y-h*.6} ${x+w-6} ${y+h}`} stroke="#222" strokeWidth="6" fill="none"/><rect x={x} y={y+h*.6} width="14" height={h*.4} rx="5" fill="#333"/><rect x={x+w-14} y={y+h*.6} width="14" height={h*.4} rx="5" fill="#333"/></g>;
    case 'phone': return <rect x={x} y={y} width={w} height={h} rx="6" fill="#1f2328" stroke="#555"/>;
    case 'glass': return <g><path d={`M${x} ${y} L${x+w} ${y} L${x+w-4} ${y+h} L${x+4} ${y+h} Z`} fill="#e6f3fb" stroke="#7aa"/><path d={`M${x+2} ${y+h*.45} L${x+w-2} ${y+h*.45} L${x+w-4} ${y+h} L${x+4} ${y+h} Z`} fill="#9fd0ef"/></g>;
    case 'car': return <g><rect x={x} y={y+h*.35} width={w} height={h*.45} rx="8" fill="#c0392b"/><path d={`M${x+w*.2} ${y+h*.35} L${x+w*.32} ${y} L${x+w*.72} ${y} L${x+w*.84} ${y+h*.35} Z`} fill="#a93226"/><circle cx={x+w*.22} cy={y+h*.85} r="7" fill="#222"/><circle cx={x+w*.78} cy={y+h*.85} r="7" fill="#222"/></g>;
    case 'zebra': return <rect x={x} y={y} width={w} height={h} fill="none"/>;
    case 'signal': return <g><rect x={x+w*.4} y={y+h*.5} width={w*.2} height={h*.5} fill="#444"/><rect x={x} y={y} width={w} height={h*.52} rx="4" fill="#222"/><rect x={x+5} y={y+5} width={w-10} height={h*.2} rx="2" fill="#e53935"/><rect x={x+5} y={y+h*.28} width={w-10} height={h*.2} rx="2" fill="#333"/></g>;
    case 'ramp': return <g><rect x={x} y={y} width={w} height={h} fill="#e3c95a"/>{[...Array(8)].map((_, i) => <circle key={i} cx={x+6+i*10} cy={y+h/2} r="2.4" fill="#a68d2b"/>)}</g>;
    case 'bike': return <g fill="none" stroke="#1e5aa8" strokeWidth="3"><circle cx={x+16} cy={y+h-16} r="15"/><circle cx={x+w-16} cy={y+h-16} r="15"/><path d={`M${x+16} ${y+h-16} L${x+w*.42} ${y+h*.35} L${x+w-16} ${y+h-16} M${x+w*.42} ${y+h*.35} L${x+w*.7} ${y+h*.35} L${x+w-16} ${y+h-16} M${x+w*.7} ${y+h*.35} L${x+w*.74} ${y+6}`}/><rect x={x+w*.86} y={y-6} width="5" height={h} fill="#666" stroke="none"/></g>;
    case 'box': return <g><rect x={x} y={y} width={w} height={h} fill={o.color} stroke="#444"/><rect x={x+6} y={y+8} width={w-12} height={h*.28} fill="#fff" opacity=".8"/><circle cx={x+w/2} cy={y+h*.68} r={Math.min(w, h)*.16} fill="#fff" opacity=".55"/></g>;
    case 'carton': return <g><path d={`M${x} ${y+12} L${x+w/2} ${y} L${x+w} ${y+12} Z`} fill="#e9eef2" stroke="#555"/><rect x={x} y={y+12} width={w} height={h-12} fill="#fbfdff" stroke="#555"/><rect x={x+5} y={y+22} width={w-10} height="16" fill="#3a7bd5"/><text x={x+w/2} y={y+h-10} textAnchor="middle" fontSize="7" fill="#555">EXP 18 DEC</text></g>;
    case 'person': return <g><circle cx={x+w/2} cy={y+12} r="11" fill="#6d4c41"/><path d={`M${x+6} ${y+h} Q${x+6} ${y+26} ${x+w/2} ${y+26} Q${x+w-6} ${y+26} ${x+w-6} ${y+h} Z`} fill={o.id === 'pA' ? '#2e7d6b' : o.id === 'pB' ? '#5c6bc0' : '#8e5a9b'}/>{o.pose === 'wave' && <path d={`M${x+w-8} ${y+34} L${x+w+8} ${y+4}`} stroke="#6d4c41" strokeWidth="6" strokeLinecap="round"/>}</g>;
    case 'screen': return <g><rect x={x} y={y} width={w} height={h} rx="3" fill="#1d2733"/><rect x={x+6} y={y+6} width={w-12} height={h-12} fill="#f4f7fb"/><text x={x+w/2} y={y+26} textAnchor="middle" fontSize="10" fontWeight="700" fill="#1d2733">Q4 Review</text><text x={x+w/2} y={y+40} textAnchor="middle" fontSize="8" fill="#555">Agenda</text></g>;
    case 'chair': return <g><rect x={x+6} y={y} width={w-12} height={h*.5} rx="5" fill="#37474f"/><rect x={x} y={y+h*.48} width={w} height="10" rx="3" fill="#455a64"/><line x1={x+6} y1={y+h*.6} x2={x+4} y2={y+h} stroke="#263238" strokeWidth="4"/><line x1={x+w-6} y1={y+h*.6} x2={x+w-4} y2={y+h} stroke="#263238" strokeWidth="4"/></g>;
    default: return <rect x={x} y={y} width={w} height={h} rx="6" fill="#bbb"/>;
  }
}

function SceneView({ scene, focusIds, activeId, outlines, capturing, onPick }) {
  const clocks = [[9,180],[10,150],[11,120],[12,90],[1,60],[2,30],[3,0]];
  return (
    <figure className="m-0">
      <div className="relative rounded-2xl overflow-hidden" style={{ border:'3px solid var(--ink)' }}>
        <svg viewBox="0 0 400 260" className="block w-full h-auto" role="img" aria-label={`Camera view: ${scene.name}. ${scene.objects.length} objects.`}>
          {BG[scene.bg]}
          {scene.objects.map(o => <g key={o.id} onClick={() => onPick(o.id)} style={{ cursor:'pointer' }}><Shape o={o} /></g>)}
          {outlines && clocks.map(([n, deg]) => {
            const r = deg * Math.PI / 180, cx = 200, cy = 268;
            return <g key={n} opacity=".55"><line x1={cx} y1={cy} x2={cx + Math.cos(r) * 230} y2={cy - Math.sin(r) * 230} stroke="#fff" strokeDasharray="3 6"/><text x={cx + Math.cos(r) * 120} y={cy - Math.sin(r) * 120 + 4} fontSize="11" fontWeight="700" textAnchor="middle" fill="#fff" stroke="#000" strokeWidth=".6">{n}</text></g>;
          })}
          {outlines && scene.objects.filter(o => focusIds.includes(o.id) || o.id === activeId).map(o => (
            <g key={'f' + o.id} pointerEvents="none">
              <rect x={o.x - 4} y={o.y - 4} width={o.w + 8} height={o.h + 8} rx="8" fill="none" stroke={o.id === activeId ? '#b8f5d0' : (o.hazard ? '#ff5470' : '#ffffff')} strokeWidth={o.id === activeId ? 4 : 2.5} strokeDasharray={o.conf < .8 ? '6 4' : ''}/>
              <rect x={o.x - 4} y={Math.max(0, o.y - 22)} width={o.label.length * 6.4 + 12} height="17" rx="4" fill="#000" opacity=".82"/>
              <text x={o.x + 2} y={Math.max(0, o.y - 22) + 12.5} fontSize="11" fill="#fff" fontWeight="700">{o.label}</text>
            </g>))}
          <circle cx="200" cy="262" r="9" fill="#b8f5d0" stroke="#000" strokeWidth="2"/>
        </svg>
        {capturing && <div className="absolute inset-0 grid place-items-center" style={{ background:'rgba(0,0,0,.55)', color:'#fff' }}><span className="flex items-center gap-2 font-bold"><RefreshCw className="spin" size={20}/> Analysing scene…</span></div>}
      </div>
      <figcaption className="text-sm mt-2" style={{ color:'var(--mute)' }}>Sample scene drawn for the prototype. Dashed outline = lower confidence, red = hazard. Rays show clock-face directions from you (mint dot).</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ small components */
function ConfChip({ c }) {
  const lv = confLevel(c);
  const Ico = lv === 'high' ? CheckCircle2 : lv === 'medium' ? HelpCircle : AlertTriangle;
  const label = lv === 'high' ? 'High' : lv === 'medium' ? 'Medium' : 'Low';
  return <span className="inline-flex items-center gap-1 text-sm font-bold whitespace-nowrap" style={{ color:`var(--${lv === 'high' ? 'hi' : lv === 'medium' ? 'med' : 'lo'})` }}><Ico size={16} aria-hidden="true"/>{label} {Math.round(c * 100)}%</span>;
}

function ExploreTree({ scene, fixed, onSpeak, onFocusObj }) {
  const groups = [['left','Left (9–10 o’clock)', o => o.clock >= 8 && o.clock <= 10], ['ahead','Ahead (11–1 o’clock)', o => o.clock === 11 || o.clock === 12 || o.clock === 1], ['right','Right (2–3 o’clock)', o => o.clock >= 2 && o.clock <= 4]]
    .map(([id, label, f]) => ({ id, label, kids: scene.objects.filter(f) })).filter(g => g.kids.length);
  const [open, setOpen] = useState(() => Object.fromEntries(groups.map(g => [g.id, true])));
  const [openObj, setOpenObj] = useState({});
  const [cur, setCur] = useState(groups[0]?.id);
  const refs = useRef({});
  const visible = [];
  groups.forEach(g => { visible.push({ key:g.id, type:'g', g }); if (open[g.id]) g.kids.forEach(o => visible.push({ key:o.id, type:'o', o, g })); });
  const move = k => { setCur(k); setTimeout(() => refs.current[k]?.focus(), 0); };
  const onKey = (e, n) => {
    const i = visible.findIndex(v => v.key === n.key);
    if (e.key === 'ArrowDown' && i < visible.length - 1) { e.preventDefault(); move(visible[i + 1].key); }
    else if (e.key === 'ArrowUp' && i > 0) { e.preventDefault(); move(visible[i - 1].key); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); n.type === 'g' ? setOpen(s => ({ ...s, [n.key]: true })) : setOpenObj(s => ({ ...s, [n.key]: true })); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); if (n.type === 'g') setOpen(s => ({ ...s, [n.key]: false })); else if (openObj[n.key]) setOpenObj(s => ({ ...s, [n.key]: false })); else move(n.g.id); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (n.type === 'o') { onSpeak(describeObj(n.o, fixed)); onFocusObj(n.o.id); } else setOpen(s => ({ ...s, [n.key]: !s[n.key] })); }
  };
  return (
    <ul role="tree" aria-label="Scene items by region" className="tree list-none p-0 m-0 space-y-1">
      {groups.map(g => (
        <li key={g.id} role="treeitem" aria-expanded={!!open[g.id]} tabIndex={cur === g.id ? 0 : -1} ref={el => refs.current[g.id] = el}
          onKeyDown={e => { if (e.target === e.currentTarget) onKey(e, { key:g.id, type:'g', g }); }} onFocus={e => { if (e.target === e.currentTarget) setCur(g.id); }}>
          <button tabIndex={-1} className="w-full flex items-center gap-2 font-bold py-2 px-2 text-left" onClick={() => setOpen(s => ({ ...s, [g.id]: !s[g.id] }))}>
            {open[g.id] ? <ChevronDown size={18}/> : <ChevronRight size={18}/>} {g.label} <span className="font-normal" style={{ color:'var(--mute)' }}>· {g.kids.length}</span>
          </button>
          {open[g.id] && <ul role="group" className="list-none pl-6 m-0 space-y-1">
            {g.kids.map(o => (
              <li key={o.id} role="treeitem" aria-expanded={!!openObj[o.id]} tabIndex={cur === o.id ? 0 : -1} ref={el => refs.current[o.id] = el}
                onKeyDown={e => { e.stopPropagation(); onKey(e, { key:o.id, type:'o', o, g }); }} onFocus={e => { e.stopPropagation(); setCur(o.id); onFocusObj(o.id); }}
                aria-label={`${o.label}, ${where(o)}, ${confLevel(o.conf)} confidence${o.hazard ? ', hazard' : ''}`} className="py-1 px-2" style={{ border:'1px solid var(--line)' }}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 cursor-pointer" onClick={() => { setCur(o.id); setOpenObj(s => ({ ...s, [o.id]: !s[o.id] })); onFocusObj(o.id); }}>
                  <span className="font-bold">{o.label}</span><span style={{ color:'var(--mute)' }}>{where(o)}</span><ConfChip c={o.conf}/>
                  {o.hazard && <span className="text-sm font-bold" style={{ color:'var(--lo)' }}>Hazard</span>}
                </div>
                {openObj[o.id] && <div className="text-[15px] mt-1 pb-1">{describeObj(o, fixed)}</div>}
              </li>))}
          </ul>}
        </li>))}
    </ul>
  );
}
function describeObj(o, fixed) {
  const t = o.lines ? ' Text: ' + o.lines.map(l => lineOf(l, fixed[o.id]).text).join('. ') + '.' : '';
  return `${o.label} at ${where(o)}. ${o.detail}${t}${o.hazard ? ' Caution: ' + o.hazard : ''}`;
}

/* ------------------------------------------------------------------ main app */
const DEFAULT_SETTINGS = { scale:100, hc:false, tts:false, rate:1.1, earcons:true, outlines:true, reduced:false, level:2 };
const SAMPLE_LOG = [
  { type:'trial', pid:'P00', condition:'clearsight', task:'T1', time:58.4, errors:0, caught:'yes', sample:true },
  { type:'trial', pid:'P00', condition:'baseline', task:'T1', time:83.1, errors:1, caught:'no', sample:true }
];

export default function App() {
  const [settings, setSettings] = useState(() => ({ ...DEFAULT_SETTINGS, ...store.get('cs.settings', {}) }));
  const [mode, setMode] = useState('clearsight');
  const [sceneId, setSceneId] = useState('kitchen');
  const [captured, setCaptured] = useState(true);
  const [capturing, setCapturing] = useState(false);
  const [intent, setIntent] = useState('read');
  const [level, setLevel] = useState(settings.level);
  const [query, setQuery] = useState('');
  const [lastQuery, setLastQuery] = useState('What is the daily maximum dose?');
  const [fixed, setFixed] = useState({});
  const [verify, setVerify] = useState({});
  const [activeId, setActiveId] = useState(null);
  const [history, setHistory] = useState([{ q:'What is the daily maximum dose?', mode:'clearsight', intent:'read' }]);
  const [tick, setTick] = useState(0);
  const [live, setLive] = useState('');
  const [view, setView] = useState('assistant');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [study, setStudy] = useState({ on:false, pid:'P01', task:0, running:false, start:0, elapsed:0, errors:0, caught:'n/a' });
  const [log, setLog] = useState(() => store.get('cs.log', SAMPLE_LOG));
  const [sus, setSus] = useState(Array(10).fill(0));
  const [tlx, setTlx] = useState({ MD:50, PD:50, TD:50, PE:50, EF:50, FR:50 });
  const [toast, setToast] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);
  const settingsBtn = useRef(null), dialogRef = useRef(null);

  const scene = SCENES.find(s => s.id === sceneId);
  const resp = useMemo(() => buildResponse(scene, intent, lastQuery, fixed), [scene, intent, lastQuery, fixed]);
  const baseText = useMemo(() => baselineAnswer(scene, lastQuery), [scene, lastQuery]);
  const set = (k, v) => setSettings(s => ({ ...s, [k]: v }));

  useEffect(() => { store.set('cs.settings', settings); document.documentElement.style.fontSize = settings.scale + '%'; }, [settings]);
  useEffect(() => { store.set('cs.log', log); }, [log]);
  useEffect(() => { if (!study.running) return; const id = setInterval(() => setStudy(s => ({ ...s, elapsed:(performance.now() - s.start) / 1000 })), 200); return () => clearInterval(id); }, [study.running]);
  useEffect(() => { if (toast) { const id = setTimeout(() => setToast(''), 2600); return () => clearTimeout(id); } }, [toast]);

  // announce after user actions only
  useEffect(() => {
    if (!tick || !captured) return;
    let text;
    if (mode === 'baseline') text = baseText;
    else {
      text = resp.glance + ' ' + resp.action;
      if (level >= 2) text += ' ' + resp.items.filter(o => o.hazard).map(o => 'Caution: ' + o.hazard).join(' ');
      if (settings.earcons) earcon(resp.hazards.length && resp.intent === 'navigate' ? 'hazard' : confLevel(resp.conf));
    }
    setLive(text.trim());
    if (settings.tts) speak(text, settings.rate);
  }, [tick]);

  const announce = () => setTick(t => t + 1);
  const capture = (id = sceneId) => {
    setCapturing(true); setCaptured(false); setFixed({}); setVerify({}); setActiveId(null);
    setTimeout(() => { setCapturing(false); setCaptured(true); setSceneId(id); announce(); }, settings.reduced ? 250 : 900);
  };
  const ask = e => {
    e && e.preventDefault();
    const q = query.trim(); if (!q) return;
    setLastQuery(q); setHistory(h => [{ q, mode, intent: intent === 'auto' ? inferIntent(q) : intent }, ...h].slice(0, 8));
    setQuery(''); if (!captured) capture(); else announce();
  };
  const runVerify = o => {
    setVerify(v => ({ ...v, [o.id]: { status:'checking' } }));
    setTimeout(() => {
      const wrongLine = o.lines?.find(l => l.wrong);
      let r;
      if (wrongLine && !fixed[o.id]) r = { status:'disagree', text:`Second model reads “${wrongLine.t}”, not “${wrongLine.wrong}”. The readings disagree.`, tip:o.tip };
      else r = { status:'agree', text:o.verify || `Second model agrees (${Math.round(Math.min(.97, o.conf + .05) * 100)}%).` };
      setVerify(v => ({ ...v, [o.id]: r }));
      setLive(r.text + (r.tip ? ' ' + r.tip : ''));
      if (settings.tts) speak(r.text + (r.tip ? ' ' + r.tip : ''), settings.rate);
      if (settings.earcons) earcon(r.status === 'agree' ? 'high' : 'low');
    }, settings.reduced ? 200 : 750);
  };
  const recapture = o => {
    setCapturing(true);
    setTimeout(() => { setCapturing(false); setFixed(f => ({ ...f, [o.id]: true })); setVerify(v => ({ ...v, [o.id]: { status:'agree', text:'Re-captured closer: both models now agree.' } })); announce(); }, settings.reduced ? 250 : 900);
  };
  const firstUncertain = () => resp.items.find(o => o.conf < .8 || o.lines?.some(l => l.wrong && !fixed[o.id]));

  // keyboard shortcuts
  useEffect(() => {
    const h = e => {
      if (e.target.closest('input,textarea,select,[role=tree],[role=dialog]') || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === 'c') capture();
      else if (k === 'g') { setLevel(1); announce(); }
      else if (k === 'd') { setLevel(2); announce(); }
      else if (k === 'e') { setLevel(3); announce(); }
      else if (k === 'v') { const o = firstUncertain(); if (o) runVerify(o); }
      else if (k === 'r') announce();
      else if (k === 'm') setMode(m => m === 'baseline' ? 'clearsight' : 'baseline');
      else if (k === '?') setSettingsOpen(true);
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h);
  });
  useEffect(() => {
    if (settingsOpen) { setTimeout(() => dialogRef.current?.querySelector('input,button')?.focus(), 0); }
  }, [settingsOpen]);

  // study helpers
  const task = TASKS[study.task];
  const startTrial = () => { setSceneId(task.scene); setCaptured(false); setFixed({}); setVerify({}); setLastQuery(''); setIntent('auto'); setStudy(s => ({ ...s, running:true, start:performance.now(), elapsed:0, errors:0, caught: task.injected ? 'no' : 'n/a' })); };
  const stopTrial = () => {
    const row = { type:'trial', pid:study.pid, condition:mode, task:task.id, time:+study.elapsed.toFixed(1), errors:study.errors, caught:study.caught };
    setLog(l => [...l, row]); setStudy(s => ({ ...s, running:false, task:Math.min(TASKS.length - 1, s.task + 1) }));
    setToast(`Saved ${task.id}: ${row.time} s, ${row.errors} error(s).`);
  };
  const susScore = sus.every(v => v) ? sus.reduce((a, v, i) => a + (i % 2 === 0 ? v - 1 : 5 - v), 0) * 2.5 : null;
  const tlxRaw = Object.values(tlx).reduce((a, b) => a + b, 0) / 6;
  const saveForms = () => {
    if (susScore === null) { setToast('Answer all 10 SUS items first.'); return; }
    setLog(l => [...l, { type:'questionnaire', pid:study.pid, condition:mode, sus:susScore, tlx:+tlxRaw.toFixed(1), ...Object.fromEntries(Object.entries(tlx).map(([k, v]) => ['tlx_' + k, v])) }]);
    setSus(Array(10).fill(0)); setToast(`Saved questionnaires for ${study.pid} (${mode}).`);
  };
  const csv = () => {
    const cols = ['type','pid','condition','task','time','errors','caught','sus','tlx','tlx_MD','tlx_PD','tlx_TD','tlx_PE','tlx_EF','tlx_FR','sample'];
    return [cols.join(','), ...log.map(r => cols.map(c => r[c] ?? '').join(','))].join('\n');
  };
  const copyCsv = async () => { try { await navigator.clipboard.writeText(csv()); setToast('CSV copied to the clipboard.'); } catch (e) { setToast('Copy was blocked: select the text in the box below instead.'); } };

  const cs = mode === 'clearsight';
  const focusIds = captured && cs ? resp.items.map(o => o.id) : [];

  return (
    <div className={`${settings.hc ? 'hc' : ''} ${settings.reduced ? 'rm' : ''}`} style={{ background:'var(--bg)', color:'var(--ink)', minHeight:'100%' }}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:p-3 focus:z-50" style={{ background:'var(--accent)', color:'var(--accent-ink)' }}>Skip to assistant</a>
      <div aria-live="polite" className="sr-only">{live}</div>

      <header style={{ background:'#000', color:'#fff' }}>
        <div className="max-w-[1240px] mx-auto px-4 py-3 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 mr-auto">
            <span className="grid place-items-center w-10 h-10 rounded-xl" style={{ background:'#b8f5d0', color:'#05301b' }}><Eye size={24} aria-hidden="true"/></span>
            <div><h1 className="text-2xl font-bold leading-none m-0">ClearSight</h1><p className="text-sm m-0" style={{ color:'#cfcfcf' }}>Intent-adaptive, uncertainty-aware visual assistant</p></div>
          </div>
          <div role="group" aria-label="Interface condition" className="flex rounded-xl p-1" style={{ background:'#222' }}>
            {[['clearsight','ClearSight'],['baseline','Baseline']].map(([m, l]) => (
              <button key={m} aria-pressed={mode === m} onClick={() => setMode(m)} className="px-3 min-h-[44px] rounded-lg font-bold" style={mode === m ? { background:'#b8f5d0', color:'#05301b' } : { color:'#fff' }}>{l}</button>))}
          </div>
          <button className="btn" style={{ background:'#000', color:'#fff', borderColor:'#fff' }} aria-pressed={study.on} onClick={() => setStudy(s => ({ ...s, on:!s.on }))}><FlaskConical size={18} aria-hidden="true"/> Study mode</button>
          <button ref={settingsBtn} className="btn" style={{ background:'#000', color:'#fff', borderColor:'#fff' }} onClick={() => setSettingsOpen(true)} aria-haspopup="dialog"><Settings size={18} aria-hidden="true"/> Accessibility</button>
        </div>
        <nav className="max-w-[1240px] mx-auto px-4 flex gap-1 scroll" aria-label="Views">
          {[['assistant','Assistant',Eye],['forms','Questionnaires',ClipboardList],['log','Session log',ListTree]].map(([v, l, Ico]) => (
            <button key={v} onClick={() => setView(v)} aria-current={view === v ? 'page' : undefined} className="px-4 min-h-[44px] font-bold flex items-center gap-2 flex-none" style={view === v ? { background:'var(--bg)', color:'var(--ink)', borderRadius:'10px 10px 0 0' } : { color:'#ddd' }}><Ico size={16} aria-hidden="true"/>{l}</button>))}
        </nav>
      </header>

      {study.on && view === 'assistant' && (
        <section aria-label="Study controls" style={{ background:'var(--accent)', color:'var(--accent-ink)' }}>
          <div className="max-w-[1240px] mx-auto px-4 py-3 flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 font-bold">Participant <input id="pid" type="text" value={study.pid} onChange={e => setStudy(s => ({ ...s, pid:e.target.value }))} className="w-24" style={{ borderColor:'var(--accent-ink)' }}/></label>
            <label className="flex items-center gap-2 font-bold">Task
              <select id="task" value={study.task} disabled={study.running} onChange={e => setStudy(s => ({ ...s, task:+e.target.value }))} style={{ borderColor:'var(--accent-ink)' }}>{TASKS.map((t, i) => <option key={t.id} value={i}>{t.id} · {SCENES.find(s => s.id === t.scene).name}</option>)}</select>
            </label>
            <p className="m-0 flex-1 min-w-[220px]"><b>Prompt:</b> {task.prompt}</p>
            <span className="disp text-2xl font-bold tabular-nums flex items-center gap-1" aria-live="off"><Timer size={20} aria-hidden="true"/>{study.elapsed.toFixed(1)} s</span>
            <span className="flex items-center gap-1 font-bold">Errors
              <button className="btn !min-h-[44px] !px-2" aria-label="Remove one error" onClick={() => setStudy(s => ({ ...s, errors:Math.max(0, s.errors - 1) }))}><Minus size={16}/></button>
              <span className="w-6 text-center tabular-nums">{study.errors}</span>
              <button className="btn !min-h-[44px] !px-2" aria-label="Add one error" onClick={() => setStudy(s => ({ ...s, errors:s.errors + 1 }))}><Plus size={16}/></button>
            </span>
            {task.injected && <label className="flex items-center gap-2 font-bold"><input type="checkbox" className="w-5 h-5" checked={study.caught === 'yes'} onChange={e => setStudy(s => ({ ...s, caught:e.target.checked ? 'yes' : 'no' }))}/> Injected AI error caught</label>}
            {!study.running ? <button className="btn btn-p" onClick={startTrial}><Play size={18} aria-hidden="true"/> Start {task.id}</button>
              : <button className="btn btn-p" onClick={stopTrial}><Square size={18} aria-hidden="true"/> Stop and save</button>}
          </div>
        </section>)}

      <main id="main" className="max-w-[1240px] mx-auto px-4 py-5">
        {view === 'assistant' && (
          <div className="grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            {/* camera column */}
            <section aria-label="Camera">
              <div className="flex flex-wrap gap-2 mb-3" role="group" aria-label="Sample scenes">
                {SCENES.map(s => <button key={s.id} className="chip" aria-pressed={s.id === sceneId} onClick={() => { setSceneId(s.id); setCaptured(false); setFixed({}); setVerify({}); setLastQuery(''); }}>{s.task} · {s.name}</button>)}
              </div>
              <SceneView scene={scene} focusIds={focusIds} activeId={cs ? activeId : null} outlines={settings.outlines && cs && captured} capturing={capturing} onPick={id => { setActiveId(id); const o = scene.objects.find(x => x.id === id); setLive(describeObj(o, fixed)); if (settings.tts) speak(describeObj(o, fixed), settings.rate); }} />
              <div className="flex flex-wrap gap-2 mt-3">
                <button className="btn btn-p" onClick={() => capture()}><Camera size={18} aria-hidden="true"/> Capture scene <kbd className="text-xs opacity-70">C</kbd></button>
                <button className="btn" onClick={announce} disabled={!captured}><Volume2 size={18} aria-hidden="true"/> Repeat <kbd className="text-xs opacity-70">R</kbd></button>
              </div>
              {history.length > 0 && <div className="mt-4">
                <h2 className="text-lg font-bold m-0 mb-1">Recent questions</h2>
                <ul className="list-none p-0 m-0 text-[15px] space-y-1">{history.map((h, i) => <li key={i} className="flex gap-2"><span className="font-bold" style={{ color:'var(--mute)' }}>{h.mode === 'baseline' ? 'Baseline' : INTENT_LABEL[h.intent]}</span><span>{h.q}</span></li>)}</ul>
              </div>}
            </section>

            {/* assistant column */}
            <section aria-label="Assistant" className="space-y-4">
              <form onSubmit={ask} className="flex gap-2">
                <label htmlFor="q" className="sr-only">Ask about the scene</label>
                <input id="q" type="text" value={query} onChange={e => setQuery(e.target.value)} placeholder={cs ? 'Ask, e.g. “where are my keys?”' : 'Ask a question about the image'} className="flex-1"/>
                <button type="button" className="btn" title="Voice input is part of the mobile build; the web frame blocks the microphone" aria-label="Voice input (not available in this web demo)" disabled><Mic size={18}/></button>
                <button className="btn btn-p" type="submit"><Send size={18} aria-hidden="true"/> Ask</button>
              </form>

              {cs && <>
                <div>
                  <h2 className="text-base font-bold m-0 mb-2">What do you need?</h2>
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Intent">
                    {INTENTS.map(it => { const Ico = it.icon; return <button key={it.id} className="chip" aria-pressed={intent === it.id} onClick={() => { setIntent(it.id); if (captured) announce(); }}><Ico size={16} aria-hidden="true"/>{it.label}</button>; })}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Detail level">
                  <span className="font-bold mr-1 flex items-center gap-1"><Layers size={16} aria-hidden="true"/> Detail</span>
                  {LEVELS.map(l => <button key={l.v} className="chip" aria-pressed={level === l.v} onClick={() => { setLevel(l.v); if (captured) announce(); }}>{l.label} <kbd className="text-xs opacity-70">{l.label[0]}</kbd></button>)}
                </div>
              </>}

              {!captured ? (
                <div className="card p-6 text-center">
                  <Camera size={32} className="mx-auto" aria-hidden="true"/>
                  <p className="text-lg font-bold m-0 mt-2">Point the camera and capture</p>
                  <p className="m-0" style={{ color:'var(--mute)' }}>Press C, use the Capture button, or just ask a question.</p>
                </div>
              ) : cs ? (
                <article className="card p-5 space-y-4" aria-label="ClearSight answer">
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="font-bold px-2 py-1 rounded-md" style={{ background:'var(--ink)', color:'var(--bg)' }}>{INTENT_LABEL[resp.intent]}</span>
                    {resp.inferred && <span style={{ color:'var(--mute)' }}>Intent inferred{lastQuery ? ` from “${lastQuery}”` : ''}</span>}
                    <span className="ml-auto"><ConfChip c={resp.conf}/></span>
                  </div>
                  <p className="disp text-[22px] leading-snug font-bold m-0">{resp.glance}</p>
                  <p className="m-0 flex gap-2 items-start text-[17px]"><Navigation size={18} className="mt-1 flex-none" aria-hidden="true"/><span><b>Next step:</b> {resp.action}</span></p>
                  {resp.hazards.length > 0 && level >= 1 && (
                    <div className="rounded-xl p-3 flex gap-2" style={{ border:'2px solid var(--lo)' }} role="note">
                      <AlertTriangle size={20} className="flex-none" style={{ color:'var(--lo)' }} aria-hidden="true"/>
                      <div>{resp.hazards.map(h => <p key={h.id} className="m-0"><b>{h.label}, {h.clock} o’clock:</b> {h.hazard}</p>)}</div>
                    </div>)}
                  {scene.id === 'street' && resp.intent === 'navigate' && <p className="m-0 text-sm flex gap-2" style={{ color:'var(--mute)' }}><ShieldCheck size={16} className="flex-none mt-0.5" aria-hidden="true"/>ClearSight supports, but never replaces, your cane, guide dog and traffic sounds.</p>}

                  {level >= 2 && resp.items.length > 0 && (
                    <div>
                      <h3 className="text-base font-bold m-0 mb-2">Evidence</h3>
                      <ul className="list-none p-0 m-0 space-y-2">
                        {resp.items.map(o => {
                          const ls = o.lines ? o.lines.map(l => lineOf(l, fixed[o.id])) : null;
                          const shaky = o.conf < .8 || (ls && ls.some(l => l.uncertain || l.c < .6));
                          const v = verify[o.id];
                          return (
                            <li key={o.id} className="rounded-xl p-3" style={{ border:`2px solid ${shaky ? 'var(--med)' : 'var(--line)'}`, background:'var(--bg)' }} onMouseEnter={() => setActiveId(o.id)}>
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                <span className="font-bold">{o.label}</span><span style={{ color:'var(--mute)' }}>{where(o)}</span><ConfChip c={o.conf}/>
                                {shaky && !v && <button className="btn !min-h-[40px] ml-auto" onClick={() => runVerify(o)}><ShieldCheck size={16} aria-hidden="true"/> Verify <kbd className="text-xs opacity-70">V</kbd></button>}
                              </div>
                              {ls && <ul className="list-none p-0 m-0 mt-2 space-y-1">{ls.map((l, i) => (
                                <li key={i} className="flex flex-wrap items-baseline gap-x-2"><ScanText size={14} aria-hidden="true"/><span style={l.uncertain ? { textDecoration:'underline wavy', textDecorationColor:'var(--lo)' } : null}>{l.text}</span><ConfChip c={l.c}/></li>))}</ul>}
                              {!ls && <p className="m-0 mt-1 text-[15px]">{o.detail}</p>}
                              {v && <div className="mt-2 text-[15px] rounded-lg p-2" role="status" style={{ background:'var(--panel)' }}>
                                {v.status === 'checking' ? <span className="flex items-center gap-2"><RefreshCw size={16} className="spin" aria-hidden="true"/> Cross-checking with a second model…</span> :
                                  <><p className="m-0 flex gap-2"><span style={{ color: v.status === 'agree' ? 'var(--hi)' : 'var(--lo)' }}>{v.status === 'agree' ? <CheckCircle2 size={18}/> : <AlertTriangle size={18}/>}</span>{v.text}</p>
                                    {v.tip && <p className="m-0 mt-1"><b>Try this:</b> {v.tip}</p>}
                                    {v.status === 'disagree' && <button className="btn btn-a mt-2" onClick={() => recapture(o)}><Camera size={16} aria-hidden="true"/> Re-capture closer</button>}</>}
                              </div>}
                            </li>);
                        })}
                      </ul>
                    </div>)}
                  {level >= 3 && (
                    <div>
                      <h3 className="text-base font-bold m-0 mb-1">Explore by region</h3>
                      <p className="m-0 mb-2 text-sm" style={{ color:'var(--mute)' }}>Arrow keys move, Right opens, Enter reads aloud.</p>
                      <ExploreTree key={scene.id + Object.keys(fixed).join()} scene={scene} fixed={fixed} onFocusObj={setActiveId} onSpeak={t => { setLive(t); if (settings.tts) speak(t, settings.rate); }}/>
                    </div>)}
                </article>
              ) : (
                <article className="card p-5" aria-label="Baseline answer">
                  <p className="text-sm font-bold m-0 mb-2" style={{ color:'var(--mute)' }}>Baseline: single-shot description</p>
                  <p className="text-[18px] m-0">{baseText}</p>
                </article>
              )}
              <p className="text-sm m-0 flex gap-2" style={{ color:'var(--mute)' }}><Info size={16} className="flex-none mt-0.5" aria-hidden="true"/>Prototype: AI answers are scripted sample data that show the interaction design. No camera or model runs.</p>
            </section>
          </div>)}

        {view === 'forms' && (
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="card p-5" aria-labelledby="sus-h">
              <h2 id="sus-h" className="text-2xl font-bold m-0">System Usability Scale</h2>
              <p className="m-0 mb-3" style={{ color:'var(--mute)' }}>Participant {study.pid} · condition: <b>{mode}</b>. 1 = strongly disagree, 5 = strongly agree.</p>
              {SUS_ITEMS.map((t, i) => (
                <fieldset key={i} className="border-0 p-0 m-0 mb-3">
                  <legend className="font-bold mb-1">{i + 1}. {t}</legend>
                  <div className="flex gap-2">{[1,2,3,4,5].map(v => (
                    <label key={v} className="chip cursor-pointer" style={sus[i] === v ? { background:'var(--ink)', color:'var(--bg)', borderColor:'var(--ink)' } : null}>
                      <input type="radio" className="sr-only" name={'sus' + i} checked={sus[i] === v} onChange={() => setSus(s => s.map((x, j) => j === i ? v : x))}/>{v}</label>))}</div>
                </fieldset>))}
              <p className="disp text-3xl font-bold m-0">SUS {susScore === null ? '–' : susScore.toFixed(1)}</p>
            </section>
            <section className="card p-5" aria-labelledby="tlx-h">
              <h2 id="tlx-h" className="text-2xl font-bold m-0">NASA-TLX (raw)</h2>
              <p className="m-0 mb-3" style={{ color:'var(--mute)' }}>0 = very low, 100 = very high, in steps of 5.</p>
              {TLX_ITEMS.map(([k, name, q]) => (
                <div key={k} className="mb-3">
                  <label htmlFor={'tlx' + k} className="font-bold flex justify-between"><span>{name}</span><span className="tabular-nums">{tlx[k]}</span></label>
                  <p className="m-0 text-sm" style={{ color:'var(--mute)' }}>{q}</p>
                  <input id={'tlx' + k} type="range" min="0" max="100" step="5" value={tlx[k]} onChange={e => setTlx(t => ({ ...t, [k]: +e.target.value }))}/>
                </div>))}
              <p className="disp text-3xl font-bold m-0 mb-4">Workload {tlxRaw.toFixed(1)}</p>
              <button className="btn btn-p" onClick={saveForms}><ClipboardList size={18} aria-hidden="true"/> Save both for {study.pid}</button>
            </section>
          </div>)}

        {view === 'log' && (
          <section className="card p-5" aria-labelledby="log-h">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <h2 id="log-h" className="text-2xl font-bold m-0 mr-auto">Session log</h2>
              <button className="btn" onClick={copyCsv}><Copy size={18} aria-hidden="true"/> Copy CSV</button>
              {!confirmClear ? <button className="btn" onClick={() => setConfirmClear(true)}><Trash2 size={18} aria-hidden="true"/> Clear log</button>
                : <span className="flex items-center gap-2"><span className="font-bold">Delete all {log.length} rows?</span><button className="btn btn-p" onClick={() => { setLog([]); setConfirmClear(false); }}>Delete</button><button className="btn" onClick={() => setConfirmClear(false)}>Keep</button></span>}
            </div>
            <p className="m-0 mb-3 text-sm" style={{ color:'var(--mute)' }}>Rows marked sample are example data. The log stays in this browser only; copy the CSV into <code>study/data</code> and run <code>simulate_study.py</code>’s analysis on it.</p>
            <div className="scroll"><table>
              <thead><tr>{['Type','Participant','Condition','Task','Time (s)','Errors','AI error caught','SUS','TLX',''].map(h => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>{log.length ? log.map((r, i) => <tr key={i}><td>{r.type}</td><td>{r.pid}</td><td>{r.condition}</td><td>{r.task || ''}</td><td className="tabular-nums">{r.time ?? ''}</td><td>{r.errors ?? ''}</td><td>{r.caught || ''}</td><td>{r.sus ?? ''}</td><td>{r.tlx ?? ''}</td><td>{r.sample ? 'sample' : ''}</td></tr>)
                : <tr><td colSpan="10">No rows yet. Turn on Study mode and run a task.</td></tr>}</tbody>
            </table></div>
            <label htmlFor="csvbox" className="block font-bold mt-4 mb-1">CSV</label>
            <textarea id="csvbox" readOnly value={csv()} rows="5" className="w-full font-mono text-sm"/>
          </section>)}
      </main>

      {settingsOpen && (
        <div className="fixed inset-0 z-40 grid place-items-center p-4" style={{ background:'rgba(0,0,0,.6)' }} onClick={e => { if (e.target === e.currentTarget) { setSettingsOpen(false); settingsBtn.current?.focus(); } }}>
          <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="set-h" className="w-full max-w-lg max-h-[90vh] overflow-auto rounded-2xl p-5" style={{ background:'var(--bg)', color:'var(--ink)', border:'3px solid var(--ink)' }}
            onKeyDown={e => { if (e.key === 'Escape') { setSettingsOpen(false); settingsBtn.current?.focus(); } }}>
            <div className="flex items-center mb-3"><h2 id="set-h" className="text-2xl font-bold m-0 mr-auto">Accessibility</h2><button className="btn" aria-label="Close" onClick={() => { setSettingsOpen(false); settingsBtn.current?.focus(); }}><X size={18}/></button></div>
            <label htmlFor="scale" className="font-bold flex justify-between">Text size <span>{settings.scale}%</span></label>
            <input id="scale" type="range" min="100" max="200" step="10" value={settings.scale} onChange={e => set('scale', +e.target.value)}/>
            {[['hc','High contrast (black, white and yellow)'],['tts','Built-in voice (turn off if you use a screen reader)'],['earcons','Confidence sounds (earcons)'],['outlines','Object outlines and clock rays on the image'],['reduced','Reduce motion']].map(([k, l]) => (
              <label key={k} className="flex items-center gap-3 min-h-[44px] font-bold"><input type="checkbox" className="w-6 h-6" checked={settings[k]} onChange={e => set(k, e.target.checked)}/>{l}</label>))}
            <label htmlFor="rate" className="font-bold flex justify-between mt-2">Speech rate <span>{settings.rate.toFixed(1)}×</span></label>
            <input id="rate" type="range" min="0.6" max="2.4" step="0.1" value={settings.rate} onChange={e => set('rate', +e.target.value)}/>
            <label htmlFor="lvl" className="font-bold block mt-2 mb-1">Default detail level</label>
            <select id="lvl" value={settings.level} onChange={e => { set('level', +e.target.value); setLevel(+e.target.value); }} className="w-full">{LEVELS.map(l => <option key={l.v} value={l.v}>{l.label}</option>)}</select>
            <h3 className="text-lg font-bold mt-4 mb-1 flex items-center gap-2"><Keyboard size={18} aria-hidden="true"/> Shortcuts</h3>
            <ul className="list-none p-0 m-0 grid grid-cols-2 gap-x-4 text-[15px]">
              {[['C','Capture'],['G / D / E','Glance / Detail / Explore'],['V','Verify uncertain item'],['R','Repeat answer'],['M','Switch ClearSight / Baseline'],['?','Open this panel']].map(([k, l]) => <li key={k}><kbd className="font-bold">{k}</kbd> {l}</li>)}
            </ul>
            <button className="btn mt-4" onClick={() => setSettings(DEFAULT_SETTINGS)}><RefreshCw size={16} aria-hidden="true"/> Reset to defaults</button>
          </div>
        </div>)}

      {toast && <div role="status" className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 px-4 py-3 rounded-xl font-bold" style={{ background:'var(--ink)', color:'var(--bg)' }}>{toast}</div>}
    </div>
  );
}
