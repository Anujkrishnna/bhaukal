// One short memory at each chauraha, told in free play when you get there.
import { SPOTS } from './net.js';
const TALES = {
  'Bada Chauraha': 'Papa parked the scooter here and said, five minutes. You ate two plates of chaat waiting.',
  'Tatmill Chauraha': 'The longest red light of your childhood. You learned every film poster by heart.',
  'Vijay Nagar': 'Where the whole gang met before a gedi. Someone was always late. Usually you.',
  'Rawatpur': 'Coaching classes, one samosa, four friends and big plans.',
  'Jarib Chowki': 'The railway gate shut, engines went off, and the gup-shup began.',
  'P Road': 'Diwali shopping with Mummy: ten shops, one dupatta.',
  'Gumti No. 5': 'Juice after tuition, and a long lecture for reaching home late.',
  'Yashoda Nagar': 'Your cousin\'s terrace: kites by day, ghost stories by night.',
  'Govind Nagar': 'Gully cricket. The uncle upstairs still has your ball.',
  'Kidwai Nagar': 'First cycle, first fall, first ice gola to stop the crying.',
  'Hazratganj': 'Ganjing: walk up, walk down, buy nothing, go home happy.',
  'Aminabad': 'Nani bargained so hard that the shopkeeper offered her tea.',
  'Kaiserbagh': 'You asked who lived behind the old gates. Grandpa made up a new nawab every time.',
  'Polytechnic': 'Bags on your back, waiting for the bus home for the holidays.'
};
export function chaurahaStories(G) {
  const box = document.createElement('div'); box.setAttribute('role', 'status'); box.hidden = true;
  box.style.cssText = 'position:fixed;z-index:4;left:50%;top:22%;transform:translateX(-50%);width:min(440px,86vw);padding:12px 18px;border-radius:8px;background:#1a0d08e6;border-left:4px solid #ffc22e;color:#fff6e2;line-height:1.45;pointer-events:none';
  document.body.append(box);
  let here = null, left = 0;
  setInterval(() => {
    if (!G.live || G.story.on) { box.hidden = true; return; }
    const p = G.player.h.pos, s = SPOTS.find(q => TALES[q.n] && Math.hypot(q.x - p.x, q.z - p.z) < 60);
    if (s && s.n !== here) { box.textContent = `${s.n}: ${TALES[s.n]}`; box.hidden = false; left = 18; }
    here = s?.n ?? null; if (left > 0 && --left === 0) box.hidden = true;
  }, 500);
}
