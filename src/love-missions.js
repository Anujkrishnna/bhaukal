// Optional 10-mission Bharat x Isha campaign. The original Kanpur ka Boss missions stay unchanged.
import { way } from './racers.js';
import { along } from './net.js';

// Bharat starts at the IIT Kanpur landmark; travel begins from its nearest mapped approach road.
const IIT_LANDMARK = [-2197.47, -1435.51]; // IIT Kanpur place marker from the city map
const IIT_ROAD = [-1983.54, -1569.43]; // nearest connected drivable road to the IIT Kanpur landmark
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
    at: IIT_LANDMARK, look: IIT_LANDMARK, time: 'day', cars: .85,
    intro: 'Bharat is at the IIT Kanpur landmark. Isha messages him, and he gets his bike ready for the journey to meet her at HBTU.',
    setup(S) {
      S.w = way(IIT_ROAD, HBTU_ROAD);
      S.bike = getBike(S, S.w, 18);
    },
    *run(S) {
      yield S.say('Isha', 'Kya kar rahe ho?');
      yield S.say('Bharat', 'Bas tumhara intezaar, aur kya!');
      yield S.say('Isha', 'Toh milne aa jao na.');
      yield S.say('Bharat', 'Madam, bas 5 minute mein nikal raha hoon!');
      S.goal('Take your bike and leave IIT Kanpur');
      S.tell('Walk up to the bike and press E', 'Walk up to the bike and tap Take', 8);
      yield* S.getIn(S.bike, 'Take your bike', 'the bike');
      S.up = true;
      yield* S.reach(destination(S.w, 110), { r: 9, stop: 3, name: 'IIT campus exit' });
      return win('Bharat is out of the hostel area. The Kanpur road trip to Isha begins.');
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
