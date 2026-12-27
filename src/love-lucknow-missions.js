// Ten-mission Lucknow edition of the Bharat x Isha story.
// All mission starts and destinations are positioned on, or beside, roads in the combined city map.
import { way } from './racers.js';
import { along } from './net.js';

const IIT_ROAD = [-2296.57, -1145.06];
const IIT_GATE = [-2196.7, -1378.1];
const TOLL_ROAD = [2774.04, 7.35];
const TOLL_SITE = [2774, 7.3];

// These are the nearest mapped road points to the named Lucknow places.
const HAZRATGANJ_ROAD = [6330.44, -3564.63];
const HAZRATGANJ_SITE = [6351.63, -3594.08];
const AMINABAD_ROAD = [5901.27, -3503.87];
const RUMI_ROAD = [5444.29, -4248.48];
const RUMI_SITE = [5444.3, -4248.5];
const BARA_ROAD = [5580, -4189.1];
const BARA_SITE = [5570.7, -4124.3];
const POWER_ROAD = [6888.57, -3633.52];
const POWER_SITE = [6887, -3603.5];
const MARINE_ROAD = [7018.93, -3515.97];
const MARINE_SITE = [6992.3, -3519.3];
const JANESHWAR_ROAD = [7366.9, -3272.8];
const JANESHWAR_SITE = [7379.4, -3214.1];

const win = text => ({ stars: 3, text });
const destination = (w, s = w.len - 8) =>
  along(w, Math.max(3, Math.min(w.len - 3, s)), -2, {});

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

function* pickupCutscene(S) {
  const p = S.bike.pos;
  S.goal('Isha is riding with Bharat');
  S.film(true);
  S.shot(
    [p.x + 6, 3.5, p.z + 7],
    [p.x + 3.2, 2.7, p.z + 3.8],
    [p.x, p.y + 1.45, p.z],
    2.7,
    44
  );
  yield 2.8;
  S.film(false);
}

export const LOVE_LUCKNOW_MISSIONS = [
  {
    name: 'Operation Lucknow',
    at: IIT_ROAD,
    look: IIT_GATE,
    time: 'day',
    cars: .85,
    intro: 'IIT Kanpur. Bharat gets a message from Isha and decides to surprise her in Lucknow. The ride begins at the edge of campus.',
    setup(S) {
      S.w = way(IIT_ROAD, TOLL_ROAD);
      S.bike = getBike(S, S.w, 18);
    },
    *run(S) {
      yield S.say('Isha', 'Aaj Lucknow aa rahe ho ya sirf promises karoge?');
      yield S.say('Bharat', 'Madam, aaj toh Lucknow mein entry hone wali hai!');
      yield S.say('Isha', 'Achha ji, jaldi aana!');
      S.goal('Start your vehicle and head towards Lucknow');
      S.tell('Walk up to the bike and press E', 'Walk up to the bike and tap Take', 8);
      yield* S.getIn(S.bike, 'Start the ride to Lucknow', 'the bike');
      S.up = true;
      yield* S.reach(destination(S.w, S.w.len * .52), {
        r: 12, stop: 3, name: 'Kanpur–Lucknow Expressway'
      });
      return win('Bharat has left IIT Kanpur and reached the expressway. Lucknow is calling.');
    }
  },
  {
    name: 'Highway Ka Bhaukaal',
    at: TOLL_ROAD,
    look: TOLL_SITE,
    time: 'day',
    cars: 1,
    intro: 'The expressway stretches ahead. Music on, the highway under the wheels and one destination in mind — Isha in Lucknow.',
    setup(S) {
      S.w = way(TOLL_ROAD, HAZRATGANJ_ROAD);
      S.bike = getBike(S, S.w, 18);
    },
    *run(S) {
      yield S.say('Bharat', 'Kanpur se Lucknow ka safar hai boss, aaj toh full adventure hoga!');
      yield S.say('Bharat', 'Bas Isha mil jaaye, phir poora Lucknow explore karenge.');
      S.goal('Cross the highway and enter Lucknow');
      S.tell('Drive along the expressway and follow the route', 'Follow the route into Lucknow', 9);
      yield* S.getIn(S.bike, 'Continue towards Lucknow', 'the bike');
      S.up = true;
      yield* S.reach(destination(S.w, S.w.len * .5), {
        r: 13, stop: 3, name: 'Banthara highway checkpoint'
      });
      yield* S.reach(destination(S.w), {
        r: 12, stop: 3, name: 'Lucknow city entry · Hazratganj'
      });
      return win('Bharat has crossed the highway and entered Nawabon Ka Sheher.');
    }
  },
  {
    name: 'The Grand Meetup',
    at: HAZRATGANJ_ROAD,
    look: HAZRATGANJ_SITE,
    time: 'day',
    cars: .8,
    intro: 'Bharat reaches Hazratganj. Isha is waiting outside her college. The city adventure can finally begin.',
    setup(S) {
      S.w = way(HAZRATGANJ_ROAD, AMINABAD_ROAD);
      S.isha = S.person('kurti', {
        x: HAZRATGANJ_ROAD[0] + 3,
        z: HAZRATGANJ_ROAD[1] + 2,
        yaw: 0
      }, null, 'Isha');
      S.bike = getBike(S, S.w, 22);
      S.stand(S.side(S.w, 6, 1.5, -1), S.isha.h.pos);
      S.face(S.isha, S.P.h.pos);
    },
    *run(S) {
      S.goal('Meet Isha outside her college in Hazratganj');
      yield* S.reach(S.isha.h.pos, { r: 3.5, name: "Isha's college" });
      yield S.say('Isha', 'Finally! Kitna wait karwaya tumne!');
      yield S.say('Bharat', 'Lucknow ka traffic tha madam, warna hum toh VIP entry maar dete!');
      yield S.say('Isha', 'Chalo, ab pehle kahaan?');
      yield S.say('Bharat', 'Aaj ka din tumhare naam!');
      S.goal('Pick up Isha and start the day together');
      S.tell('Get on your bike. Isha will ride with you', 'Take the bike. Isha will ride with you', 7);
      yield* S.getIn(S.bike, 'Pick up Isha', 'the bike');
      S.board(S.isha, S.bike);
      yield* pickupCutscene(S);
      S.up = true;
      return win('Isha is with Bharat. Their Lucknow day out begins.');
    }
  },
  {
    name: 'Coffee At Hazratganj',
    at: HAZRATGANJ_ROAD,
    look: HAZRATGANJ_SITE,
    time: 'golden',
    cars: .75,
    intro: 'Their first stop is a stylish café in Hazratganj. Cold coffee, sandwiches and snacks — and a familiar question about who is paying.',
    setup(S) {
      S.w = way(HAZRATGANJ_ROAD, AMINABAD_ROAD);
      S.isha = meetIsha(S, S.w, 9);
      S.bike = getBike(S, S.w, 22);
      S.stand(S.side(S.w, 5, 1.5, -1), S.isha.h.pos);
      S.face(S.isha, S.P.h.pos);
    },
    *run(S) {
      yield S.say('Isha', 'Mujhe cold coffee chahiye!');
      yield S.say('Bharat', 'Aur humare liye?');
      yield S.say('Isha', 'Tum bill pay karo.');
      yield S.say('Bharat', 'Madam ka order hai, payment bhi humari zimmedari!');
      S.goal('Ride with Isha to the Hazratganj café');
      yield* S.getIn(S.bike, 'Head to the café', 'the bike');
      S.board(S.isha, S.bike);
      yield* pickupCutscene(S);
      S.up = true;
      yield* S.reach(destination(S.w, 145), {
        r: 9, stop: 2.5, name: 'Hazratganj café stop'
      });
      return win('Coffee and snacks are sorted. The next stop is shopping.');
    }
  },
  {
    name: 'Hazratganj Shopping',
    at: HAZRATGANJ_ROAD,
    look: HAZRATGANJ_SITE,
    time: 'golden',
    cars: .6,
    intro: 'Coffee done. Isha wants to explore Lucknow’s shopping streets, so Bharat takes the ride towards the lively market area.',
    setup(S) {
      S.w = way(HAZRATGANJ_ROAD, AMINABAD_ROAD);
      S.isha = meetIsha(S, S.w, 11);
      S.bike = getBike(S, S.w, 22);
      S.stand(S.side(S.w, 5, 1.5, -1), S.isha.h.pos);
      S.face(S.isha, S.P.h.pos);
    },
    *run(S) {
      yield S.say('Isha', 'Ab thodi shopping ho jaaye?');
      yield S.say('Bharat', 'Lucknow aaye hain, shopping toh banti hai!');
      yield S.say('Isha', 'Chalo, Aminabad bhi dekhte hain.');
      S.goal('Take Isha through the market streets');
      yield* S.getIn(S.bike, 'Ride towards the market', 'the bike');
      S.board(S.isha, S.bike);
      yield* pickupCutscene(S);
      S.up = true;
      yield* S.reach(destination(S.w), {
        r: 10, stop: 2.5, name: 'Aminabad market'
      });
      return win('The market run is complete. Time to see the old city.');
    }
  },
  {
    name: 'Nawabon Ki Shaan',
    at: AMINABAD_ROAD,
    time: 'day',
    cars: .7,
    intro: 'From the busy market, Bharat and Isha head towards the old city and the grand architecture of Lucknow.',
    setup(S) {
      S.w1 = way(AMINABAD_ROAD, RUMI_ROAD);
      S.w = way(AMINABAD_ROAD, RUMI_ROAD, BARA_ROAD);
      S.isha = meetIsha(S, S.w, 12);
      S.bike = getBike(S, S.w, 22);
      S.stand(S.side(S.w, 5, 1.5, -1), S.isha.h.pos);
      S.face(S.isha, S.P.h.pos);
    },
    *run(S) {
      yield S.say('Bharat', 'Ab tumhe Lucknow ki asli shaan dikhate hain.');
      yield S.say('Isha', 'Rumi Darwaza aur Bara Imambara?');
      yield S.say('Bharat', 'Bilkul! Nawabon ka sheher hai, boss.');
      S.goal('Explore Rumi Darwaza and Bara Imambara');
      yield* S.getIn(S.bike, 'Ride to the old city', 'the bike');
      S.board(S.isha, S.bike);
      yield* pickupCutscene(S);
      S.up = true;
      yield* S.reach(destination(S.w1), {
        r: 11, stop: 2.5, name: 'Rumi Darwaza'
      });
      yield S.say('Isha', 'Yeh jagah kitni khoobsurat hai!');
      yield* S.reach(destination(S.w), {
        r: 11, stop: 2.5, name: 'Bara Imambara'
      });
      return win('The old city tour is complete. Lucknow’s heritage has made the day special.');
    }
  },
  {
    name: '1090 Chauraha Ride',
    at: BARA_ROAD,
    look: BARA_SITE,
    time: 'golden',
    cars: .8,
    intro: 'The old city tour is complete. The couple rides towards 1090 Chauraha and the modern side of Lucknow.',
    setup(S) {
      S.w = way(BARA_ROAD, POWER_ROAD);
      S.isha = meetIsha(S, S.w, 10);
      S.bike = getBike(S, S.w, 22);
      S.stand(S.side(S.w, 5, 1.5, -1), S.isha.h.pos);
      S.face(S.isha, S.P.h.pos);
    },
    *run(S) {
      yield S.say('Isha', 'Ab thoda city lights wala Lucknow dekhte hain.');
      yield S.say('Bharat', 'Seat belt nahi, helmet pehno madam. Chalte hain!');
      S.goal('Ride together to 1090 Chauraha');
      yield* S.getIn(S.bike, 'Ride to 1090 Chauraha', 'the bike');
      S.board(S.isha, S.bike);
      yield* pickupCutscene(S);
      S.up = true;
      yield* S.reach(destination(S.w), {
        r: 10, stop: 2.5, name: '1090 Chauraha'
      });
      return win('1090 Chauraha unlocked. The evening ride continues.');
    }
  },
  {
    name: 'Gomti Riverfront Sunset',
    at: POWER_ROAD,
    look: MARINE_SITE,
    time: 'golden',
    cars: .65,
    intro: 'The sun is going down. Bharat and Isha take the road towards Marine Drive and the Gomti Riverfront for a sunset view.',
    setup(S) {
      S.w = way(POWER_ROAD, MARINE_ROAD);
      S.isha = meetIsha(S, S.w, 9);
      S.bike = getBike(S, S.w, 20);
      S.stand(S.side(S.w, 5, 1.5, -1), S.isha.h.pos);
      S.face(S.isha, S.P.h.pos);
    },
    *run(S) {
      yield S.say('Isha', 'Gomti Riverfront ka sunset miss nahi karna!');
      yield S.say('Bharat', 'Tum saath ho toh sunset bhi special hai.');
      S.goal('Reach Marine Drive at the Gomti Riverfront');
      yield* S.getIn(S.bike, 'Ride to the riverfront', 'the bike');
      S.board(S.isha, S.bike);
      yield* pickupCutscene(S);
      S.up = true;
      yield* S.reach(destination(S.w), {
        r: 10, stop: 2.5, name: 'Gomti Riverfront · Marine Drive'
      });
      return win('The sunset over the Gomti Riverfront becomes a memory to keep.');
    }
  },
  {
    name: 'Janeshwar Mishra Park',
    at: MARINE_ROAD,
    look: JANESHWAR_SITE,
    time: 'golden',
    cars: .55,
    intro: 'After the riverfront, Isha suggests one peaceful stop at Janeshwar Mishra Park. The ride follows the city roads.',
    setup(S) {
      S.w = way(MARINE_ROAD, JANESHWAR_ROAD);
      S.isha = meetIsha(S, S.w, 11);
      S.bike = getBike(S, S.w, 22);
      S.stand(S.side(S.w, 5, 1.5, -1), S.isha.h.pos);
      S.face(S.isha, S.P.h.pos);
    },
    *run(S) {
      yield S.say('Isha', 'Thodi der park mein walk karte hain?');
      yield S.say('Bharat', 'Aaj ka plan tumhara, toh chalo!');
      S.goal('Take Isha to Janeshwar Mishra Park');
      yield* S.getIn(S.bike, 'Ride to the park', 'the bike');
      S.board(S.isha, S.bike);
      yield* pickupCutscene(S);
      S.up = true;
      yield* S.reach(destination(S.w), {
        r: 11, stop: 2.5, name: 'Janeshwar Mishra Park'
      });
      return win('The park brings a peaceful pause to their busy Lucknow adventure.');
    }
  },
  {
    name: 'The Last Goodbye',
    at: JANESHWAR_ROAD,
    look: HAZRATGANJ_SITE,
    time: 'night',
    cars: .65,
    intro: 'The day is almost over. Bharat promises to drop Isha safely back at her college in Hazratganj.',
    setup(S) {
      S.w = way(JANESHWAR_ROAD, HAZRATGANJ_ROAD);
      S.isha = meetIsha(S, S.w, 10);
      S.bike = getBike(S, S.w, 22);
      S.stand(S.side(S.w, 5, 1.5, -1), S.isha.h.pos);
      S.face(S.isha, S.P.h.pos);
    },
    *run(S) {
      yield S.say('Isha', 'Ab mujhe college wapas drop kar do.');
      yield S.say('Bharat', 'Madam, aaj ka din toh yaad rahega!');
      S.goal('Drop Isha safely at her college in Hazratganj');
      yield* S.getIn(S.bike, 'Start the ride back to college', 'the bike');
      S.board(S.isha, S.bike);
      yield* pickupCutscene(S);
      S.up = true;
      yield* S.reach(destination(S.w, S.w.len - 26), {
        r: 11, stop: 2.5, name: 'Hazratganj college approach'
      });
      S.alight(S.isha, S.side(S.w, S.w.len - 17, 1.2));
      yield* S.reach(destination(S.w), {
        r: 10, stop: 2, name: 'Isha’s college'
      });
      yield S.say('Isha', 'Aaj ka din bahut achha tha. Thank you!');
      yield S.say('Bharat', 'Lucknow ki yaadein aur tumhari smile, dono saath le jaa raha hoon.');
      yield S.say('Isha', 'Next time phir milenge!');
      return win('Bharat has dropped Isha safely. A full day in Nawabon Ka Sheher, remembered by two hearts.');
    }
  }
];

export const LOVE_LUCKNOW_ENDING = {
  at: HAZRATGANJ_ROAD,
  look: HAZRATGANJ_SITE,
  time: 'night',
  setup(S) {
    S.w = way(HAZRATGANJ_ROAD, AMINABAD_ROAD);
    S.isha = S.person('kurti', {
      x: HAZRATGANJ_ROAD[0] + 3,
      z: HAZRATGANJ_ROAD[1] + 2,
      yaw: 0
    }, null, 'Isha');
    S.stand(S.side(S.w, 5, 2, -1), S.isha.h.pos);
    S.face(S.isha, S.P.h.pos);
  },
  *run(S) {
    const p = S.P.pos, q = S.isha.h.pos;
    S.shot(
      [p.x + 8, 4.5, p.z + 10],
      [p.x + 4, 3.2, p.z + 5],
      [q.x, 1.5, q.z],
      4.2,
      42
    );
    yield 4.3;
    S.G.cine = null;
    yield S.say('Isha', 'Pahuch kar message karna!');
    yield S.say('Bharat', 'Tum bhi apna dhyan rakhna.');
    yield S.say('Isha', 'Aaj ka din hamesha yaad rahega.');
    yield S.say('Bharat', 'Lucknow phir aayenge. Promise!');
  }
};
