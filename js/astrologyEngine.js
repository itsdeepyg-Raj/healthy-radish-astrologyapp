const SIGNS = [
  "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
];

const SIGN_LORDS = [
  "Mars", "Venus", "Mercury", "Moon", "Sun", "Mercury",
  "Venus", "Mars", "Jupiter", "Saturn", "Saturn", "Jupiter"
];

const NAKSHATRAS = [
  { name: "Ashwini", lord: "Ketu", yoni: "Ashwa (Horse)", gana: "Deva", nadi: "Adi", varna: "Vaishya", tatva: "Earth" },
  { name: "Bharani", lord: "Venus", yoni: "Gaja (Elephant)", gana: "Manushya", nadi: "Madhya", varna: "Mleccha", tatva: "Earth" },
  { name: "Krittika", lord: "Sun", yoni: "Mesha (Sheep)", gana: "Rakshasa", nadi: "Antya", varna: "Brahmin", tatva: "Earth" },
  { name: "Rohini", lord: "Moon", yoni: "Sarpa (Serpent)", gana: "Manushya", nadi: "Antya", varna: "Shudra", tatva: "Earth" },
  { name: "Mrigashira", lord: "Mars", yoni: "Sarpa (Serpent)", gana: "Deva", nadi: "Madhya", varna: "Servant", tatva: "Earth" },
  { name: "Ardra", lord: "Rahu", yoni: "Shwana (Dog)", gana: "Manushya", nadi: "Adi", varna: "Butcher", tatva: "Water" },
  { name: "Punarvasu", lord: "Jupiter", yoni: "Marjara (Cat)", gana: "Deva", nadi: "Adi", varna: "Vaishya", tatva: "Water" },
  { name: "Pushya", lord: "Saturn", yoni: "Mesha (Sheep)", gana: "Deva", nadi: "Madhya", varna: "Kshatriya", tatva: "Water" },
  { name: "Ashlesha", lord: "Mercury", yoni: "Marjara (Cat)", gana: "Rakshasa", nadi: "Antya", varna: "Mleccha", tatva: "Water" },
  { name: "Magha", lord: "Ketu", yoni: "Mushaka (Rat)", gana: "Rakshasa", nadi: "Antya", varna: "Shudra", tatva: "Water" },
  { name: "Purva Phalguni", lord: "Venus", yoni: "Mushaka (Rat)", gana: "Manushya", nadi: "Madhya", varna: "Brahmin", tatva: "Water" },
  { name: "Uttara Phalguni", lord: "Sun", yoni: "Gau (Cow)", gana: "Manushya", nadi: "Adi", varna: "Kshatriya", tatva: "Fire" },
  { name: "Hasta", lord: "Moon", yoni: "Mahisha (Buffalo)", gana: "Deva", nadi: "Adi", varna: "Vaishya", tatva: "Fire" },
  { name: "Chitra", lord: "Mars", yoni: "Vyaghra (Tiger)", gana: "Rakshasa", nadi: "Madhya", varna: "Servant", tatva: "Fire" },
  { name: "Swati", lord: "Rahu", yoni: "Mahisha (Buffalo)", gana: "Deva", nadi: "Antya", varna: "Butcher", tatva: "Fire" },
  { name: "Vishakha", lord: "Jupiter", yoni: "Vyaghra (Tiger)", gana: "Rakshasa", nadi: "Antya", varna: "Mleccha", tatva: "Fire" },
  { name: "Anuradha", lord: "Saturn", yoni: "Mriga (Deer)", gana: "Deva", nadi: "Madhya", varna: "Shudra", tatva: "Fire" },
  { name: "Jyeshtha", lord: "Mercury", yoni: "Mriga (Deer)", gana: "Rakshasa", nadi: "Adi", varna: "Servant", tatva: "Air" },
  { name: "Mula", lord: "Ketu", yoni: "Shwana (Dog)", gana: "Rakshasa", nadi: "Adi", varna: "Butcher", tatva: "Air" },
  { name: "Purva Ashadha", lord: "Venus", yoni: "Vanara (Monkey)", gana: "Manushya", nadi: "Madhya", varna: "Brahmin", tatva: "Air" },
  { name: "Uttara Ashadha", lord: "Sun", yoni: "Nakula (Mongoose)", gana: "Manushya", nadi: "Antya", varna: "Kshatriya", tatva: "Air" },
  { name: "Shravana", lord: "Moon", yoni: "Vanara (Monkey)", gana: "Deva", nadi: "Antya", varna: "Mleccha", tatva: "Air" },
  { name: "Dhanishta", lord: "Mars", yoni: "Simha (Lion)", gana: "Rakshasa", nadi: "Madhya", varna: "Servant", tatva: "Ether" },
  { name: "Shatabhisha", lord: "Rahu", yoni: "Ashwa (Horse)", gana: "Rakshasa", nadi: "Adi", varna: "Butcher", tatva: "Ether" },
  { name: "Purva Bhadrapada", lord: "Jupiter", yoni: "Simha (Lion)", gana: "Manushya", nadi: "Adi", varna: "Brahmin", tatva: "Ether" },
  { name: "Uttara Bhadrapada", lord: "Saturn", yoni: "Gau (Cow)", gana: "Manushya", nadi: "Madhya", varna: "Kshatriya", tatva: "Ether" },
  { name: "Revati", lord: "Mercury", yoni: "Gaja (Elephant)", gana: "Deva", nadi: "Antya", varna: "Shudra", tatva: "Ether" }
];

const RASHMI_CONFIG = {
  Sun:     { max: 10, exaltDeg: 10 },
  Moon:    { max: 9,  exaltDeg: 33 },
  Mars:    { max: 5,  exaltDeg: 298 },
  Mercury: { max: 5,  exaltDeg: 165 },
  Jupiter: { max: 7,  exaltDeg: 95 },
  Venus:   { max: 8,  exaltDeg: 357 },
  Saturn:  { max: 5,  exaltDeg: 200 }
};

const norm360 = (deg) => ((deg % 360) + 360) % 360;

// Accurate Chitrapaksha (Lahiri) Ayanamsa (23.853° at J2000.0 + precession)
function getLahiriAyanamsa(date) {
  const jd = (date.getTime() / 86400000) + 2440587.5;
  const t = (jd - 2451545.0) / 36525.0;
  return 23.8530556 + (1.396971278 * t) + (0.0003088 * t * t);
}

function getNakshatraDetails(siderealDeg) {
  const deg = norm360(siderealDeg);
  const nakSpan = 360 / 27;
  const nakIndex = Math.floor(deg / nakSpan);
  const pada = Math.floor((deg % nakSpan) / (nakSpan / 4)) + 1;
  return { ...NAKSHATRAS[nakIndex], pada };
}

function getNavamsaDetails(siderealDeg) {
  const d9Lon = norm360(siderealDeg * 9);
  const d9SignIndex = Math.floor(d9Lon / 30);
  const d9DegInSign = d9Lon % 30;
  const d9Nakshatra = getNakshatraDetails(d9Lon);
  return {
    sign: SIGNS[d9SignIndex],
    signIndex: d9SignIndex,
    degree: d9DegInSign.toFixed(2),
    nakshatra: d9Nakshatra.name,
    pada: d9Nakshatra.pada,
    nakshatraLord: d9Nakshatra.lord
  };
}

// Verified Eastern Horizon Ascendant (Lagna) & Midheaven (MC)
function getAngles(date, lat, lon) {
  const gmstHours = Astronomy.SiderealTime(date);
  const ramcDeg = norm360(gmstHours * 15 + lon);
  const rad = Math.PI / 180;
  const eps = 23.4392911 * rad;
  const ramc = ramcDeg * rad;
  const phi = lat * rad;

  // Midheaven (MC)
  let mc = Math.atan2(Math.sin(ramc), Math.cos(ramc) * Math.cos(eps)) / rad;
  mc = norm360(mc);

  // Ascendant (Eastern Horizon intersection with Ecliptic)
  const y = Math.cos(ramc);
  const x = -(Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps));
  let asc = norm360(Math.atan2(y, x) / rad);

  // Ensure Ascendant is in the eastern hemisphere (90° ahead of MC in zodiacal order)
  if (norm360(asc - mc) > 180) {
    asc = norm360(asc + 180);
  }

  return { ascTropical: asc, mcTropical: mc };
}

function getBhavaChalitHouse(planetSidereal, ascSidereal, mcSidereal) {
  const icSidereal = norm360(mcSidereal + 180);
  const dscSidereal = norm360(ascSidereal + 180);
  const span10to1 = norm360(ascSidereal - mcSidereal);
  const span1to4 = norm360(icSidereal - ascSidereal);

  const cusps = [
    ascSidereal,
    norm360(ascSidereal + span1to4 / 3),
    norm360(ascSidereal + (2 * span1to4) / 3),
    icSidereal,
    norm360(icSidereal + span10to1 / 3),
    norm360(icSidereal + (2 * span10to1) / 3),
    dscSidereal,
    norm360(dscSidereal + span1to4 / 3),
    norm360(dscSidereal + (2 * span1to4) / 3),
    mcSidereal,
    norm360(mcSidereal + span10to1 / 3),
    norm360(mcSidereal + (2 * span10to1) / 3)
  ];

  const sandhis = cusps.map((c, i) => {
    const prev = cusps[(i + 11) % 12];
    const diff = norm360(c - prev);
    return norm360(prev + diff / 2);
  });

  for (let h = 0; h < 12; h++) {
    const start = sandhis[h];
    const end = sandhis[(h + 1) % 12];
    if (start < end) {
      if (planetSidereal >= start && planetSidereal < end) return h + 1;
    } else {
      if (planetSidereal >= start || planetSidereal < end) return h + 1;
    }
  }
  return 1;
}

function calculateRashmiBala(planets) {
  let total = 0;
  const breakdown = {};
  for (const [name, cfg] of Object.entries(RASHMI_CONFIG)) {
    const p = planets[name];
    if (!p) continue;
    let diff = Math.abs(norm360(p.siderealLon - cfg.exaltDeg));
    if (diff > 180) diff = 360 - diff;
    let rays = cfg.max * (1 - diff / 180);
    if (p.isRetrograde) rays *= 1.15;
    rays = Math.min(cfg.max, Math.max(0, rays));
    breakdown[name] = Number(rays.toFixed(2));
    total += rays;
  }
  return { totalRashmi: Number(total.toFixed(2)), maxPossible: 49, breakdown };
}

function detectRajaYogas(planets, ascSignIndex) {
  const yogas = [];
  const kendraHouses = [1, 4, 7, 10];
  const trikonaHouses = [1, 5, 9];

  const houseLords = {};
  for (let h = 1; h <= 12; h++) {
    houseLords[h] = SIGN_LORDS[(ascSignIndex + h - 1) % 12];
  }

  const mahapurusha = {
    Mars: { name: "Ruchaka Raja Yoga", strongSigns: [0, 7, 9] },
    Mercury: { name: "Bhadra Raja Yoga", strongSigns: [2, 5] },
    Jupiter: { name: "Hamsa Raja Yoga", strongSigns: [3, 8, 11] },
    Venus: { name: "Malavya Raja Yoga", strongSigns: [1, 6, 11] },
    Saturn: { name: "Shasha Raja Yoga", strongSigns: [6, 9, 10] }
  };

  for (const [pName, rule] of Object.entries(mahapurusha)) {
    const p = planets[pName];
    if (p && kendraHouses.includes(p.rashiHouse) && rule.strongSigns.includes(p.signIndex)) {
      yogas.push(`${rule.name} (${pName} strong in House ${p.rashiHouse})`);
    }
  }

  const checkedPairs = new Set();
  for (const k of kendraHouses) {
    for (const t of trikonaHouses) {
      if (k === t) continue;
      const lordK = houseLords[k];
      const lordT = houseLords[t];
      if (lordK === lordT) {
        yogas.push(`Yogakaraka Raja Yoga (${lordK} rules Kendra H${k} & Trikona H${t})`);
        continue;
      }
      const pairKey = [lordK, lordT].sort().join("-");
      if (!checkedPairs.has(pairKey) && planets[lordK]?.signIndex === planets[lordT]?.signIndex) {
        checkedPairs.add(pairKey);
        yogas.push(`Kendra–Trikona Raja Yoga (${lordK} [H${k}] + ${lordT} [H${t}] conjunct in ${planets[lordK].sign})`);
      }
    }
  }

  return yogas.length ? yogas : ["No major classical Raja Yoga formed—personalized Dasha & transit activation applies."];
}

function getTropicalLongitude(body, date) {
  if (body === "Moon") {
    return Astronomy.EclipticGeoMoon(date).lon;
  }
  const vec = Astronomy.GeoVector(body, date, true);
  return Astronomy.Ecliptic(vec).elon;
}

export function generateFullChart(birthDateUTC, lat, lon) {
  const ayanamsa = getLahiriAyanamsa(birthDateUTC);
  const { ascTropical, mcTropical } = getAngles(birthDateUTC, lat, lon);
  const ascSidereal = norm360(ascTropical - ayanamsa);
  const mcSidereal = norm360(mcTropical - ayanamsa);
  const ascSignIndex = Math.floor(ascSidereal / 30);

  const bodies = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn"];
  const planets = {};

  bodies.forEach((body) => {
    const eclNow = getTropicalLongitude(body, birthDateUTC);
    const eclPrev = getTropicalLongitude(body, new Date(birthDateUTC.getTime() - 3600000));
    const isRetrograde = body !== "Sun" && body !== "Moon" && norm360(eclNow - eclPrev) > 180;

    const siderealLon = norm360(eclNow - ayanamsa);
    const signIndex = Math.floor(siderealLon / 30);
    const rashiHouse = ((signIndex - ascSignIndex + 12) % 12) + 1;
    const chalitHouse = getBhavaChalitHouse(siderealLon, ascSidereal, mcSidereal);

    planets[body] = {
      westernSign: SIGNS[Math.floor(eclNow / 30)],
      westernDegree: (eclNow % 30).toFixed(2),
      siderealLon,
      sign: SIGNS[signIndex],
      signIndex,
      degree: (siderealLon % 30).toFixed(2),
      rashiHouse,
      chalitHouse,
      isRetrograde,
      nakshatra: getNakshatraDetails(siderealLon),
      navamsa: getNavamsaDetails(siderealLon)
    };
  });

  const jd = (birthDateUTC.getTime() / 86400000) + 2440587.5;
  const rahuTrop = norm360(125.04452 - 0.0529537648 * (jd - 2451545.0));
  const rahuSid = norm360(rahuTrop - ayanamsa);
  const ketuSid = norm360(rahuSid + 180);

  [["Rahu", rahuTrop, rahuSid], ["Ketu", norm360(rahuTrop + 180), ketuSid]].forEach(([name, trop, sid]) => {
    const sIdx = Math.floor(sid / 30);
    planets[name] = {
      westernSign: SIGNS[Math.floor(trop / 30)],
      westernDegree: (trop % 30).toFixed(2),
      siderealLon: sid,
      sign: SIGNS[sIdx],
      signIndex: sIdx,
      degree: (sid % 30).toFixed(2),
      rashiHouse: ((sIdx - ascSignIndex + 12) % 12) + 1,
      chalitHouse: getBhavaChalitHouse(sid, ascSidereal, mcSidereal),
      isRetrograde: true,
      nakshatra: getNakshatraDetails(sid),
      navamsa: getNavamsaDetails(sid)
    };
  });

  const now = new Date();
  const nowAyanamsa = getLahiriAyanamsa(now);
  const jupTropNow = getTropicalLongitude("Jupiter", now);
  const satTropNow = getTropicalLongitude("Saturn", now);
  const jupSidNow = norm360(jupTropNow - nowAyanamsa);
  const satSidNow = norm360(satTropNow - nowAyanamsa);

  const vedicJupHouseFromMoon = ((Math.floor(jupSidNow / 30) - planets.Moon.signIndex + 12) % 12) + 1;
  const vedicSatHouseFromMoon = ((Math.floor(satSidNow / 30) - planets.Moon.signIndex + 12) % 12) + 1;

  return {
    ascendant: {
      western: `${SIGNS[Math.floor(ascTropical / 30)]} ${(ascTropical % 30).toFixed(2)}°`,
      vedic: `${SIGNS[ascSignIndex]} ${(ascSidereal % 30).toFixed(2)}°`,
      nakshatra: getNakshatraDetails(ascSidereal),
      navamsa: getNavamsaDetails(ascSidereal)
    },
    planets,
    rashmiBala: calculateRashmiBala(planets),
    rajaYogas: detectRajaYogas(planets, ascSignIndex),
    shortTransitForecasts: {
      vedicGochar: `Transit Jupiter in ${SIGNS[Math.floor(jupSidNow / 30)]} activates your ${vedicJupHouseFromMoon}th house from natal Moon (expansion & opportunities), while Transit Saturn in ${SIGNS[Math.floor(satSidNow / 30)]} asks for steady discipline in your ${vedicSatHouseFromMoon}th house.`,
      westernTransit: `Current Tropical Jupiter in ${SIGNS[Math.floor(jupTropNow / 30)]} expands your ${SIGNS[Math.floor(jupTropNow / 30)]} life sector, while Tropical Saturn in ${SIGNS[Math.floor(satTropNow / 30)]} builds lasting foundations.`
    }
  };
}
