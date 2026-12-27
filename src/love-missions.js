// Optional 10-mission Bharat x Isha campaign. The original Kanpur ka Boss missions stay unchanged.
import * as THREE from 'three';
import { way } from './racers.js';
import { along, path } from './net.js';

// Anchors from the existing Kanpur map, in quarter-scale game coordinates.
const IIT_SITE = [-2196.7, -1436.3]; // existing map.sites entry with type "iit"
const IIT_LIBRARY = [IIT_SITE[0] + 31, IIT_SITE[1] - 18]; // P. K. Kelkar Library model centre
const IIT_LIBRARY_FRONT = [IIT_SITE[0] + 31, IIT_SITE[1] + 3.5]; // front entrance of the existing library model
const IIT_CAMPUS_GATE = [IIT_SITE[0], IIT_SITE[1] + 58.2]; // gate in the existing IIT model
const IIT_GATE_ROAD = [-1864.61, -1398.65]; // IIT Kanpur Main Gate No. 1, NH 34
const KALYANPUR_ROAD = [-1710.49, -1193.08]; // Kalyanpur Metro, Bithoor Road / Gooba Gardens
const SPM_HOSPITAL_ROAD = [-1559.64, -1063.17]; // existing SPM Hospital Metro site
const VISHWAVIDYALAYA_ROAD = [-1349.9, -996.6]; // existing Vishwavidyalaya Metro site
const CSJMU_GATE = [-1349.12, -999.87]; // verified main entrance GPS 26.49658, 80.26735
const GURUDEV_ROAD = [-925.2, -860.6]; // existing Gurudev Chauraha Metro site
const HBTU_SITE = [-350.8, -913.1]; // existing HBTU site
const MIDWAY = [-1280, -1180];
const HBTU_ROAD = [-350.8, -951.2];
const HBTU_GATE = [-350.8, -941.2];
const CAFE_ROAD = [700.7, -376.9];     // The Mall Road, in front of Z Square's main entrance
const CAFE_GATE = [705.7, -385.6];
const MOTI_ROAD = [-164.4, -437.4];   // mapped road beside Moti Jheel's entrance
const MOTI_GATE = [-174.4, -437.4];
const MOTI_WALK = [-180.5, -422];     // dry outer walking path beside the lake
const MOTI_VIEW = [-201.9, -417];     // garden path on the north side of the lake

const win = text => ({ stars: 3, text });
const getBike = (S, w, s = 18) => {
  const bike = S.car('bike', S.side(w, s, -1), '#a3181c', .7);
  S.stand(S.side(w, Math.max(5, s - 9), 1.2), bike.pos);
  return bike;
};
const meetIsha = (S, w, s = 12) => {
  const girl = S.person('kurti', S.side(w, s, 1.2), null, 'Isha');
  S.face(girl, S.P.h.pos);
  return girl;
};
const ishaAtHbtuGate = S => S.person('kurti', { x: HBTU_ROAD[0] + 4, z: HBTU_ROAD[1] + 1, yaw: 0 }, null, 'Isha');
const ishaAtCafe = S => S.person('kurti', { x: CAFE_ROAD[0] + 3, z: CAFE_ROAD[1] + 1, yaw: 0 }, null, 'Isha');
const ishaAtMoti = S => S.person('kurti', { x: MOTI_WALK[0], z: MOTI_WALK[1], yaw: 0 }, null, 'Isha');
const destination = (w, s = w.len - 8) => along(w, Math.max(3, Math.min(w.len - 3, s)), -2, {});
function box(g, material, w, h, d, x, y, z) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; g.add(o); return o;
}
function metroLandmark(S, p, title) {
  const g = new THREE.Group(), concrete = new THREE.MeshStandardMaterial({ color: '#d9d7d0', roughness: .82 }),
    pale = new THREE.MeshStandardMaterial({ color: '#f1eee5', roughness: .78 }),
    orange = new THREE.MeshStandardMaterial({ color: '#e66b21', roughness: .62 }),
    dark = new THREE.MeshStandardMaterial({ color: '#25333a', roughness: .45 });
  for (const m of [concrete, pale, orange, dark]) m.shared = true;
  box(g, concrete, 48, .65, 17, 0, 5.25, 0);
  for (const x of [-20, -7, 7, 20]) for (const z of [-6.7, 6.7]) {
    box(g, pale, .75, 5.1, .75, x, 2.55, z);
    box(g, orange, .82, .22, .82, x, .9, z);
  }
  box(g, pale, 50, .55, 20, 0, 10.25, 0);
  box(g, orange, 50, .3, .42, 0, 9.9, 9.8);
  box(g, orange, 50, .3, .42, 0, 9.9, -9.8);
  box(g, dark, 43, .12, 1.2, 0, 5.65, 8.5);
  for (const z of [-8.2, 8.2]) box(g, concrete, 44, .2, .35, 0, 10.62, z);
  const board = S.cloth(10, 1.25, (k, W, H) => {
    k.fillStyle = '#172c3d'; k.fillRect(0, 0, W, H); k.strokeStyle = '#e8a13b'; k.lineWidth = 8; k.strokeRect(6, 6, W - 12, H - 12);
    k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillStyle = '#fff'; k.font = '900 34px Arial'; k.fillText(title.toUpperCase(), W / 2, H * .42, W - 24);
    k.fillStyle = '#f4c36a'; k.font = '700 21px Arial'; k.fillText('KANPUR METRO · ORANGE LINE', W / 2, H * .76, W - 24);
  });
  board.position.set(0, 7.2, 9.9); g.add(board); g.position.set(p[0], 0, p[1]); S.add(g);
}
function csjmuGate(S) {
  const g = new THREE.Group(), stone = new THREE.MeshStandardMaterial({ color: '#a94b35', roughness: .84 }),
    trim = new THREE.MeshStandardMaterial({ color: '#e5d5b7', roughness: .78 }),
    blue = new THREE.MeshStandardMaterial({ color: '#1c4776', roughness: .65 });
  for (const m of [stone, trim, blue]) m.shared = true;
  for (const x of [-6.2, 6.2]) {
    box(g, stone, 1.35, 5.6, 1.25, x, 2.8, 0);
    box(g, trim, 1.65, .35, 1.55, x, 5.65, 0);
    box(g, stone, 1.05, .7, 1.05, x, 6.12, 0);
  }
  box(g, stone, 13.7, .9, 1.25, 0, 5.35, 0);
  const arch = new THREE.Mesh(new THREE.TorusGeometry(5.15, .48, 10, 36, Math.PI), trim);
  arch.position.set(0, 5.55, .05); g.add(arch);
  const board = S.cloth(11.5, 1.45, (k, W, H) => {
    k.fillStyle = '#183d69'; k.fillRect(0, 0, W, H); k.strokeStyle = '#e6c17b'; k.lineWidth = 9; k.strokeRect(7, 7, W - 14, H - 14);
    k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillStyle = '#fff'; k.font = '900 32px Arial'; k.fillText('CSJMU · KANPUR', W / 2, H * .38, W - 24);
    k.fillStyle = '#f5d99d'; k.font = '700 22px Arial'; k.fillText('CHHATRAPATI SHAHU JI MAHARAJ UNIVERSITY', W / 2, H * .73, W - 24);
  });
  board.position.set(0, 5.2, .72); g.add(board);
  box(g, trim, 3.2, 2.4, 2.8, 10, 1.2, -1.8);
  box(g, blue, 2.8, 1.2, .08, 10, 2.5, -.34);
  g.position.set(CSJMU_GATE[0], 0, CSJMU_GATE[1]); S.add(g);
}
function* pickupCutscene(S) {
  const p = S.bike.pos;
  S.goal('Isha is riding with Bharat');
  S.film(true);
  S.shot([p.x + 6, 3.5, p.z + 7], [p.x + 3.2, 2.7, p.z + 3.8], [p.x, p.y + 1.45, p.z], 2.7, 44);
  yield 2.8;
  S.film(false);
}

export const LOVE_MISSIONS = [
  {
    name: 'Chalo Aaj Milte Hain!',
    at: IIT_LIBRARY_FRONT, look: IIT_LIBRARY, exactStart: true, yaw: Math.PI, time: 'day', cars: .55,
    intro: 'Bharat starts outside the real P. K. Kelkar Library building inside IIT Kanpur. He rides out through the IIT campus towards Main Gate No. 1, then follows the Kanpur Metro corridor past Kalyanpur, SPM Hospital, Vishwavidyalaya and the CSJMU Main Gate before reaching Gurudev Chauraha and HBTU.',
    setup(S) {
      const access = path([IIT_LIBRARY_FRONT, IIT_CAMPUS_GATE, IIT_GATE_ROAD]);
      const city = way(IIT_GATE_ROAD, KALYANPUR_ROAD, SPM_HOSPITAL_ROAD, VISHWAVIDYALAYA_ROAD, CSJMU_GATE, GURUDEV_ROAD, HBTU_SITE);
      S.w = path([...access.p, ...city.p]);
      metroLandmark(S, KALYANPUR_ROAD, 'Kalyanpur');
      csjmuGate(S);
      S.bike = getBike(S, S.w, 14);
    },
    *run(S) {
      yield S.say('Isha', 'Kya kar rahe ho?');
      yield S.say('Bharat', 'Bas tumhara intezaar, aur kya!');
      yield S.say('Isha', 'Toh milne aa jao na.');
      yield S.say('Bharat', 'Madam, bas 5 minute mein nikal raha hoon!');
      S.goal('Take your bike outside P. K. Kelkar Library');
      S.tell('Walk to the bike outside the library and press E', 'Walk to the bike outside the library and tap Take', 8);
      yield* S.getIn(S.bike, 'Take your bike', 'the bike');
      S.up = true;
      S.goal('Ride to Kalyanpur Metro Station');
      S.tell('Leave IIT campus through its gate and follow the route towards Kalyanpur Metro', 'Follow the blue route to Kalyanpur Metro Station', 8);
      yield* S.reach({ x: KALYANPUR_ROAD[0], z: KALYANPUR_ROAD[1] }, { r: 15, stop: 3, name: 'Kalyanpur Metro Station · Bithoor Road, Gooba Gardens', line: S.w });
      yield S.say('Bharat', 'Kalyanpur Metro aa gaya. Ab SPM Hospital Metro chalte hain.');
      S.goal('Reach SPM Hospital Metro Station');
      yield* S.reach({ x: SPM_HOSPITAL_ROAD[0], z: SPM_HOSPITAL_ROAD[1] }, { r: 14, stop: 3, name: 'SPM Hospital Metro Station · New Azad Nagar, Kalyanpur', line: S.w });
      yield S.say('Bharat', 'SPM Hospital aa gaya. Ab Vishwavidyalaya Metro aur CSJMU gate paas hi hain.');
      S.goal('Reach Vishwavidyalaya Metro Station');
      yield* S.reach({ x: VISHWAVIDYALAYA_ROAD[0], z: VISHWAVIDYALAYA_ROAD[1] }, { r: 14, stop: 3, name: 'Vishwavidyalaya Metro Station · CSJMU frontage', line: S.w });
      S.goal('Pass the CSJMU Main Entrance Gate');
      yield* S.reach({ x: CSJMU_GATE[0], z: CSJMU_GATE[1] }, { r: 12, stop: 3, name: 'CSJMU Main Entrance Gate · Kalyanpur, Kanpur 208024', line: S.w });
      yield S.say('Bharat', 'CSJMU gate bhi aa gaya. Ab Gurudev Chauraha se HBTU ki taraf!');
      S.goal('Reach Gurudev Chauraha Metro Station');
      yield* S.reach({ x: GURUDEV_ROAD[0], z: GURUDEV_ROAD[1] }, { r: 16, stop: 3, name: 'Gurudev Chauraha Metro Station · Khyora', line: S.w });
      S.goal('Reach HBTU East Campus, Nawabganj');
      yield* S.reach({ x: HBTU_SITE[0], z: HBTU_SITE[1] }, { r: 110, stop: 3, name: 'HBTU East Campus · Nawabganj, Kanpur 208002', line: S.w });
      return win('Bharat reaches the HBTU East Campus after passing IIT Kanpur, Kalyanpur, SPM Hospital, Vishwavidyalaya, CSJMU and Gurudev Chauraha.');
    }
  },
  {
    name: 'Kanpur Ki Sadkon Par Bhaukaal',
    at: MIDWAY, time: 'day', cars: 1,
    intro: 'Bharat is on the road between IIT Kanpur and HBTU. Traffic, horns and Kanpur ka asli bhaukaal. Isha is waiting.',
    setup(S) {
      S.w = way(MIDWAY, HBTU_ROAD);
      S.bike = getBike(S, S.w, 16);
    },
    *run(S) {
      S.goal('Reach HBTU through Kanpur traffic');
      S.tell('Drive with W A S D. Use H for the horn and follow the map', 'Use the driving controls and follow the route to HBTU', 9);
      yield* S.getIn(S.bike, 'Continue to HBTU', 'the bike');
      S.up = true;
      yield* S.reach(destination(S.w, S.w.len * .32), { r: 10, stop: 3, name: 'Kanpur road checkpoint' });
      yield S.say('Bharat', 'Kanpur ki sadkein hain boss, yahan patience bhi chahiye aur bhaukaal bhi!');
      yield* S.reach(destination(S.w, S.w.len * .68), { r: 10, stop: 3, name: 'HBTU road checkpoint' });
      yield S.say('Bharat', 'Isha wait kar rahi hai, aaj late nahi hona!');
      yield* S.reach(destination(S.w), { r: 9, stop: 3, name: 'HBTU Main Gate' });
      return win('Bharat reaches HBTU. Isha is finally here.');
    }
  },
  {
    name: 'Isha Se Mulakaat',
    at: HBTU_ROAD, look: HBTU_GATE, time: 'day', cars: .8,
    intro: 'Bharat reaches HBTU. Isha walks out of the college gate, ready for the day ahead.',
    setup(S) {
      S.w = way(HBTU_ROAD, CAFE_ROAD);
      S.isha = ishaAtHbtuGate(S);
      S.bike = getBike(S, S.w, 25);
      S.stand(S.side(S.w, 6, 1.5, -1), S.isha.h.pos);
      S.face(S.isha, S.P.h.pos);
    },
    *run(S) {
      S.goal('Reach Isha at HBTU');
      yield* S.reach(S.isha.h.pos, { r: 3.5, name: 'Isha' });
      yield S.say('Isha', 'Itni der laga di?');
      yield S.say('Bharat', 'Traffic tha madam, warna hum toh kabke aa jaate!');
      yield S.say('Isha', 'Achha ji, ab kahan chalein?');
      yield S.say('Bharat', 'Jahan aapka hukm!');
      S.goal('Pick up Isha and start their journey');
      S.tell('Get on your bike. Isha will ride with you', 'Take the bike. Isha will ride with you', 7);
      yield* S.getIn(S.bike, 'Pick up Isha', 'the bike');
      S.board(S.isha, S.bike);
      yield* pickupCutscene(S);
      S.up = true;
      return win('Isha is on the bike. The Kanpur journey begins.');
    }
  },
  {
    name: 'Coffee Pe Charcha',
    at: HBTU_ROAD, look: HBTU_GATE, time: 'golden', cars: .9,
    intro: 'Bharat and Isha ride towards a café near Z Square. Coffee and snacks are on the menu.',
    setup(S) {
      S.w = way(HBTU_ROAD, CAFE_ROAD);
      S.isha = ishaAtHbtuGate(S);
      S.bike = getBike(S, S.w, 22);
      S.stand(S.side(S.w, 5, 1.5, -1), S.isha.h.pos);
    },
    *run(S) {
      yield S.say('Isha', 'Mujhe coffee aur kuch snacks chahiye.');
      yield S.say('Bharat', 'Jo madam bolein, bill hum bhar denge!');
      yield S.say('Isha', 'Aaj bade ameer ban rahe ho?');
      yield S.say('Bharat', 'Tumhare liye toh IIT wala budget bhi unlimited hai!');
      S.goal('Drive to the Kanpur café');
      yield* S.getIn(S.bike, 'Get ready for the café', 'the bike');
      S.board(S.isha, S.bike);
      yield* pickupCutscene(S);
      S.up = true;
      yield* S.reach(destination(S.w), { r: 9, stop: 2.5, name: 'Kanpur Café · Z Square' });
      return win('Coffee stop unlocked. A little coffee, a lot of conversation.');
    }
  },
  {
    name: 'Ek Selfie Toh Banti Hai',
    at: CAFE_ROAD, look: CAFE_GATE, time: 'golden', cars: .5,
    intro: 'Coffee is done, but Isha wants a picture together. Find the perfect spot and capture the moment.',
    setup(S) {
      S.w = way(CAFE_ROAD, MOTI_ROAD);
      S.isha = meetIsha(S, S.w, 8);
      S.stand(S.side(S.w, 6, 1.6, -1), S.isha.h.pos);
    },
    *run(S) {
      S.goal('Get close to Isha for the couple selfie');
      yield* S.reach(S.isha.h.pos, { r: 3.5, name: 'Isha' });
      yield S.say('Isha', 'Chalo ek photo lete hain!');
      yield S.say('Bharat', 'Pehle batao, photo achhi aayi toh story pe lagaogi?');
      yield S.say('Isha', 'Dekhenge!');
      yield S.say('Bharat', 'Matlab boyfriend ko hard launch karne ka plan hai!');
      const p = S.P.pos, q = S.isha.h.pos;
      S.goal('Capture the perfect couple selfie');
      S.shot([p.x + 4, 3.4, p.z + 5], [p.x + 2.4, 2.7, p.z + 3.1], [q.x, 1.5, q.z], 2.6, 48);
      yield 2.8;
      S.G.cine = null;
      return win('Selfie captured. This one is definitely going on the story.');
    }
  },
  {
    name: 'Agle Padav Ki Taiyari',
    at: CAFE_ROAD, look: CAFE_GATE, time: 'golden', cars: .9,
    intro: 'The café visit is over. Bharat asks for the next destination and Isha picks Moti Jheel Garden.',
    setup(S) {
      S.w = way(CAFE_ROAD, MOTI_ROAD);
      S.isha = ishaAtCafe(S);
      S.bike = getBike(S, S.w, 22);
      S.stand(S.side(S.w, 5, 1.5, -1), S.isha.h.pos);
    },
    *run(S) {
      yield S.say('Bharat', 'Madam, next destination?');
      yield S.say('Isha', 'Motijheel Garden!');
      yield S.say('Bharat', 'Aapka order sir aankhon par!');
      S.goal('Drive to Moti Jheel Garden');
      yield* S.getIn(S.bike, 'Get on the bike', 'the bike');
      S.board(S.isha, S.bike);
      yield* pickupCutscene(S);
      S.up = true;
      yield* S.reach(destination(S.w), { r: 9, stop: 2.5, name: 'Moti Jheel Garden' });
      return win('Moti Jheel Garden unlocked. Time to slow down and enjoy the evening.');
    }
  },
  {
    name: 'Motijheel Unlocked',
    at: MOTI_ROAD, look: MOTI_GATE, time: 'golden', cars: .45,
    intro: 'They have reached Moti Jheel Garden. Greenery, fresh air and a peaceful corner await.',
    setup(S) {
      S.w = way(MOTI_ROAD, HBTU_ROAD);
      S.isha = S.person('kurti', { x: MOTI_WALK[0], z: MOTI_WALK[1], yaw: 0 }, null, 'Isha');
      S.stand(S.side(S.w, 7, 2, -1), S.isha.h.pos);
      S.face(S.isha, S.P.h.pos);
      S.garden = { x: MOTI_VIEW[0], z: MOTI_VIEW[1] };
    },
    *run(S) {
      S.goal('Find Isha in Moti Jheel Garden');
      yield* S.reach(S.isha.h.pos, { r: 4, name: 'Isha' });
      yield S.say('Isha', 'Yahan kitna peaceful hai!');
      yield S.say('Bharat', 'Haan, bas tum saath ho toh jagah aur bhi achhi lagti hai.');
      S.goal('Explore the garden and find a quiet spot');
      yield* S.reach(S.garden, { r: 4.5, name: 'Garden viewpoint' });
      return win('A quiet spot, a beautiful evening and no rush to go anywhere.');
    }
  },
  {
    name: 'Thoda Pyaar, Thodi Masti',
    at: MOTI_ROAD, look: MOTI_GATE, time: 'golden', cars: .4,
    intro: 'Bharat and Isha sit together, laugh and share their favourite moments at the garden.',
    setup(S) {
      S.w = way(MOTI_ROAD, HBTU_ROAD);
      S.isha = S.person('kurti', { x: MOTI_WALK[0], z: MOTI_WALK[1], yaw: 0 }, null, 'Isha');
      S.stand({ x: MOTI_WALK[0] + 9, z: MOTI_WALK[1] + 4, yaw: Math.PI }, S.isha.h.pos);
      S.face(S.isha, S.P.h.pos);
    },
    *run(S) {
      S.goal('Spend quality time with Isha');
      yield* S.reach(S.isha.h.pos, { r: 3.5, name: 'Isha' });
      yield S.say('Isha', 'Aaj ka din achha tha!');
      yield S.say('Bharat', 'Abhi toh picture baaki hai meri jaan!');
      yield S.say('Isha', 'Dialogue maarna band karo!');
      yield S.say('Bharat', 'IIT mein coding ke saath dialogue writing bhi seekhi hai!');
      S.goal('Enjoy the last few minutes at the garden');
      yield 2.5;
      return win('The best part of their favourite part was simply spending time together.');
    }
  },
  {
    name: 'Ab Ghar Nahi, College Chalna Hai',
    at: MOTI_ROAD, look: MOTI_GATE, time: 'night', cars: .9,
    intro: 'It is getting late. Isha needs to return to HBTU. Bharat promises to drop her safely.',
    setup(S) {
      S.w = way(MOTI_ROAD, HBTU_ROAD);
      S.isha = ishaAtMoti(S);
      S.bike = getBike(S, S.w, 22);
      S.stand({ x: MOTI_WALK[0] + 9, z: MOTI_WALK[1] + 4, yaw: Math.PI }, S.isha.h.pos);
    },
    *run(S) {
      yield S.say('Isha', 'Chalo ab mujhe college drop kar do.');
      yield S.say('Bharat', 'Itni jaldi? Thoda aur ruk jaate!');
      yield S.say('Isha', 'Kal phir milenge!');
      yield S.say('Bharat', 'Promise pakka?');
      S.goal('Drop Isha safely at HBTU');
      yield* S.getIn(S.bike, 'Start the ride back to HBTU', 'the bike');
      S.board(S.isha, S.bike);
      yield* pickupCutscene(S);
      S.up = true;
      yield* S.reach(destination(S.w, S.w.len - 24), { r: 9, stop: 2.5, name: 'HBTU approach road' });
      S.alight(S.isha, S.side(S.w, S.w.len - 14, 1.2));
      yield* S.reach(destination(S.w), { r: 9, stop: 2, name: 'HBTU Main Gate' });
      return win('Isha is safely back at HBTU. One last goodbye remains.');
    }
  },
  {
    name: 'The Last Goodbye',
    at: HBTU_ROAD, look: HBTU_GATE, time: 'night', cars: .35,
    intro: 'Bharat drops Isha at the HBTU Main Gate. They say goodbye and promise to meet again soon.',
    setup(S) {
      S.w = way(HBTU_ROAD, CAFE_ROAD);
      S.isha = ishaAtHbtuGate(S);
      S.stand(S.side(S.w, 5, 2, -1), S.isha.h.pos);
      S.face(S.isha, S.P.h.pos);
    },
    *run(S) {
      S.goal('Say goodbye to Isha at HBTU Main Gate');
      yield* S.reach(S.isha.h.pos, { r: 3.5, name: 'Isha' });
      yield S.say('Isha', 'Pahuch kar message karna!');
      yield S.say('Bharat', 'Tum bhi apna dhyan rakhna.');
      yield S.say('Isha', 'Bye, see you soon!');
      yield S.say('Bharat', 'Bye Isha, next mission jaldi unlock karenge!');
      S.G.hud.shout('MISSION PASSED!');
      yield 1.2;
      return win('One city, one journey, two hearts and a whole lot of memories.');
    }
  }
];

export const LOVE_ENDING = {
  at: HBTU_ROAD, look: HBTU_GATE,
  time: 'night',
  setup(S) {
    S.w = way(HBTU_ROAD, CAFE_ROAD);
    S.isha = ishaAtHbtuGate(S);
    S.stand(S.side(S.w, 5, 2, -1), S.isha.h.pos);
    S.face(S.isha, S.P.h.pos);
  },
  *run(S) {
    const p = S.P.pos, q = S.isha.h.pos;
    S.shot([p.x + 8, 4.5, p.z + 10], [p.x + 4, 3.2, p.z + 5], [q.x, 1.5, q.z], 4.2, 42);
    yield 4.3;
    S.G.cine = null;
    yield S.say('Isha', 'Pahuch kar message karna!');
    yield S.say('Bharat', 'Tum bhi apna dhyan rakhna.');
    yield S.say('Isha', 'Bye, see you soon!');
    yield S.say('Bharat', 'Bye Isha, next mission jaldi unlock karenge!');
  }
};
