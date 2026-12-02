import { a as PARK_SEASON, o as PARK_SEASON_STARTED, s as PARK_SEASON_ENDS } from "./season-BrQumfIM.js?release=40921c0adcb1";
import {
  B as hasPoles,
  E as isUnlocked,
  S as lensOf,
  T as isBoardBoot,
  U as HALLOWEEN_DROPS,
  W as halloweenValue,
  Z as RANK_ITEM_VALUES,
  _ as SKI_ITEMS,
  a as GLOVE_ITEMS,
  c as HELMET_ITEMS,
  h as POLE_ITEMS,
  i as DEFAULT_OUTFIT,
  l as JACKET_ITEMS,
  m as PANTS_ITEMS,
  n as BOARD_ITEMS,
  nt as ALPINE_JACKET_VALUES,
  o as GOGGLE_ITEMS,
  r as BOOT_ITEMS,
  s as HEAD_ITEMS,
  t as BINDING_ITEMS,
} from "./rider-appearance-Cs5aq3V7.js?release=40921c0adcb1";
var STREET_TWO_PANTS = new Set([`drift-denim`, `orbit-nylon`, `transit-wide`, `soft-neck`]),
  HALLOWEEN_CREATOR_ITEMS = /^hw-(?:jack-o|nightfang|joker-cut|ghosted|bone-yard|grave-form|blue-hour|moth-eaten|wrap-sheet)-/;
function itemIconUrl(e, value) {
  let n = /^alpine-drift-cc-(black|blue)$/.test(value)
    ? `creator-pants-2`
    : value.startsWith(`alpine-`)
      ? `alpine-10`
      : value.startsWith(`ranked-s01-`)
        ? `ranked-print-3`
        : value.startsWith(`sd-`)
          ? /-(top|pants)$/.test(value)
            ? `street-2`
            : `street-1`
          : HALLOWEEN_CREATOR_ITEMS.test(value)
            ? `costume-1`
            : value.startsWith(`hw-`)
              ? `park-ink-5`
              : STREET_TWO_PANTS.has(value)
                ? `park-ink-2`
                : null;
  return n ? `${e}${e.includes(`?`) ? `&` : `?`}rev=${n}` : e;
}
var runXp = (e, t) => (t?.baseXp ?? 50) + Math.floor(e / (t?.pointsPerXp ?? 1e3)),
  osloDate = (e = Date.now()) =>
    new Date(e).toLocaleDateString(`sv-SE`, {
      timeZone: `Europe/Oslo`,
    }),
  osloDay = (e) => Date.parse(`${osloDate(e)}T00:00:00Z`) / 864e5,
  dailyXpCap = (e, t = Date.now()) => (e.fullXpPerDay ? e.fullXpPerDay * (osloDay(t) - osloDay(Date.parse(e.starts)) + 2) : null),
  cappedXp = (e, t, n = Date.now()) => {
    let r = dailyXpCap(e, n);
    return r === null ? null : Math.max(0, r - t);
  },
  passProgress = (e, t, n, r = Date.now()) => {
    let i = runXp(t, e),
      a = cappedXp(e, n.xp - (n.over ?? 0), r);
    return a === null
      ? e.dailyXpCap
        ? Math.min(i, Math.max(0, e.dailyXpCap - n.today))
        : i
      : Math.min(i, a) + Math.floor((Math.max(0, i - a) * (e.overRatePct ?? 0)) / 100);
  },
  overRateLabel = (e) => {
    let t = e.overRatePct ?? 0;
    return t > 0 && 100 % t == 0 ? `1/${100 / t}` : `${t}%`;
  },
  passTier = (e, t) => Math.min(e.tiers, 1 + Math.floor(t / e.tierXp)),
  freeReward = (tier, t) => ({
    tier: tier,
    track: `free`,
    ...t,
  }),
  paidReward = (tier, t) => ({
    tier: tier,
    track: `paid`,
    ...t,
  }),
  FREE_ITEM_TIERS = {
    10: `high-back-white`,
    15: `flip-lock`,
    20: `woodie`,
    30: `double-knee-sand`,
  },
  FREE_POW_TIERS = {
    1: 50,
    8: 200,
    18: 200,
    28: 200,
  },
  PAID_POW_TIERS = {
    5: 200,
    11: 200,
    17: 200,
    23: 200,
    29: 200,
  },
  FREE_TEE_TIERS = [
    1, 4, 8, 11, 13, 16, 19, 22, 25, 27, 32, 35, 38, 41, 44, 47, 51, 53, 57, 62, 66, 68, 73, 77, 81, 83, 87, 91, 94, 97,
  ],
  PAID_TEE_TIERS = [
    2, 5, 9, 12, 14, 17, 21, 23, 26, 31, 33, 36, 39, 43, 45, 48, 52, 56, 59, 63, 67, 71, 76, 78, 82, 86, 89, 92, 96, 99,
  ],
  SEASON_PASSES = [
    {
      id: `pass-2026-10`,
      name: `Season Pass 01`,
      starts: `2026-10-01T00:00:00+02:00`,
      ends: PARK_SEASON_STARTED,
      pow: 1200,
      tiers: 30,
      tierXp: 200,
      rewards: [
        ...Array.from(
          {
            length: 30,
          },
          (e, t) => t + 1,
        ).flatMap((item) =>
          FREE_ITEM_TIERS[item]
            ? [
                freeReward(item, {
                  item: FREE_ITEM_TIERS[item],
                }),
              ]
            : FREE_POW_TIERS[item]
              ? [
                  freeReward(item, {
                    pow: FREE_POW_TIERS[item],
                  }),
                ]
              : [],
        ),
        paidReward(1, {
          item: `tiles`,
        }),
        paidReward(4, {
          item: `high-back-teal`,
        }),
        paidReward(7, {
          item: `teal-crackle`,
        }),
        paidReward(10, {
          item: `spartan-white`,
        }),
        paidReward(13, {
          item: `high-back-orange`,
        }),
        paidReward(16, {
          item: `psyche`,
        }),
        paidReward(19, {
          item: `spartan-olive`,
        }),
        paidReward(22, {
          item: `gradient-seven`,
        }),
        paidReward(25, {
          item: `freeride-shell`,
        }),
        paidReward(28, {
          item: `honeycomb`,
        }),
        paidReward(30, {
          item: `spartan-red`,
        }),
        ...Object.entries(PAID_POW_TIERS).map(([e, pow]) =>
          paidReward(Number(e), {
            pow: pow,
          }),
        ),
      ],
    },
    {
      id: `pass-2026-10-18`,
      name: `Season Pass 02`,
      theme: `STEEZ PARK`,
      starts: PARK_SEASON_STARTED,
      ends: `2027-01-01T00:00:00+10:00`,
      pow: 1500,
      tiers: 100,
      tierXp: 500,
      baseXp: 25,
      pointsPerXp: 3e3,
      fullXpPerDay: 1500,
      overRatePct: 20,
      rewards: [
        freeReward(7, {
          item: `balaclava-grey`,
        }),
        freeReward(18, {
          item: `park-mocha`,
        }),
        freeReward(24, {
          item: `bonk`,
        }),
        freeReward(34, {
          item: `broadcast-tee`,
        }),
        freeReward(50, {
          item: `grey-baggy-long`,
        }),
        freeReward(100, {
          item: `grey-tee`,
        }),
        ...FREE_TEE_TIERS.map((freeTeeTier) =>
          freeReward(freeTeeTier, {
            pow: 25,
          }),
        ),
        paidReward(1, {
          item: `black-tee`,
        }),
        paidReward(3, {
          item: `balaclava-white`,
        }),
        paidReward(6, {
          item: `park-fluo`,
        }),
        paidReward(10, {
          item: `four-buckle-race`,
        }),
        paidReward(15, {
          item: `heli-grey`,
        }),
        paidReward(20, {
          item: `white-tee`,
        }),
        paidReward(30, {
          item: `balaclava-black`,
        }),
        paidReward(40, {
          item: `two-buckle-gold`,
        }),
        paidReward(65, {
          item: `black-baggy-long`,
        }),
        paidReward(85, {
          item: `white-baggy-long`,
        }),
        paidReward(28, {
          item: `high-back-black`,
        }),
        paidReward(58, {
          item: `high-back-sand`,
        }),
        paidReward(72, {
          item: `high-back-blue`,
        }),
        paidReward(46, {
          item: `broadcast-pants`,
        }),
        paidReward(64, {
          item: `pit-lane`,
        }),
        paidReward(54, {
          item: `send-it`,
        }),
        paidReward(88, {
          item: `yard-sale`,
        }),
        paidReward(55, {
          item: `heli-black`,
        }),
        paidReward(60, {
          item: `park-baggy-sand`,
        }),
        paidReward(70, {
          item: `mismatch`,
        }),
        paidReward(75, {
          item: `blue-fork`,
        }),
        paidReward(80, {
          item: `grey-baggy-tee`,
        }),
        paidReward(90, {
          item: `black-baggy-tee`,
        }),
        paidReward(95, {
          item: `park-baggy`,
        }),
        paidReward(98, {
          item: `cc-rec-white`,
        }),
        paidReward(100, {
          item: `white-baggy-tee`,
        }),
        ...PAID_TEE_TIERS.map((paidTeeTier) =>
          paidReward(paidTeeTier, {
            pow: 25,
          }),
        ),
      ],
    },
  ],
  DEBUG_PASS_TIME = (() => {
    if (![`localhost`, `127.0.0.1`, `[::1]`].includes(window.location?.hostname ?? ``)) return null;
    let parse = Date.parse(new URLSearchParams(window.location.search).get(`now`) ?? ``);
    return Number.isFinite(parse) ? parse : null;
  })(),
  currentPass = (e = DEBUG_PASS_TIME ?? Date.now()) => SEASON_PASSES.find((seasonPasse) => Date.parse(seasonPasse.starts) <= e && e < Date.parse(seasonPasse.ends)) ?? null,
  passById = (e) => SEASON_PASSES.find((seasonPasse) => seasonPasse.id === e) ?? null,
  PASS_ITEMS = new Set(SEASON_PASSES.flatMap((seasonPasse) => seasonPasse.rewards.flatMap((reward) => (reward.item ? [reward.item] : [])))),
  BOARD_POW_PRIZES = [2500, 1500, 750, 250, 250, 250, 250, 250, 250, 250],
  boardPrizes = (e = []) =>
    BOARD_POW_PRIZES.map((boardPowPrize, index) =>
      e[index]
        ? {
            place: index + 1,
            item: e[index],
            pow: boardPowPrize,
          }
        : {
            place: index + 1,
            pow: boardPowPrize,
          },
    ),
  BOARD_PRIZES = {
    "park-2026-10": boardPrizes([`ink-melt`, `sticker-club`, `sticker-bomb`]),
    "apex-2026-10": boardPrizes(),
    "bigair-2026-10": boardPrizes(),
    "park-2026-10-18": boardPrizes(),
    "apex-2026-10-18": boardPrizes(),
    "bigair-2026-10-18": boardPrizes(),
    "forestline-2026-10-18": boardPrizes(),
  },
  BOARD_SEASON_NAMES = {
    "park-2026-10": `The Yard S01`,
    "apex-2026-10": `APEX S01`,
    "bigair-2026-10": `BIG AIR S01`,
    "park-2026-10-18": `The Yard S02`,
    "apex-2026-10-18": `APEX S02`,
    "bigair-2026-10-18": `BIG AIR S02`,
    "forestline-2026-10-18": `FOREST LINE S02`,
  },
  boardPrize = (e, t) => BOARD_PRIZES[e]?.find((item) => item.place === t) ?? null,
  prizePlaces = (e) => Math.max(0, ...(BOARD_PRIZES[e] ?? []).map((item) => item.place)),
  ITEM_PRICES = {
    jacket: {
      rare: 800,
      epic: 1e3,
      legendary: 1200,
    },
    pants: {
      rare: 600,
      epic: 800,
      legendary: 1e3,
    },
    skis: {
      rare: 600,
      epic: 800,
      legendary: 1e3,
    },
    bindings: {
      rare: 200,
      epic: 400,
      legendary: 600,
    },
    poles: {
      rare: 200,
      epic: 400,
      legendary: 600,
    },
    snowboard: {
      rare: 600,
      epic: 800,
      legendary: 1e3,
    },
    helmet: {
      rare: 600,
      epic: 800,
      legendary: 1e3,
    },
    gloves: {
      rare: 200,
      epic: 400,
      legendary: 600,
    },
    boots: {
      rare: 200,
      epic: 400,
      legendary: 600,
    },
    goggles: {
      rare: 200,
      epic: 400,
      legendary: 600,
    },
  },
  NOT_FOR_SALE = new Set([
    ...ALPINE_JACKET_VALUES,
    `bare-body`,
    `boxers`,
    `silver-pro`,
    `starline`,
    `slow-burn`,
    `hot-head-cobalt`,
    `deck-tape-violet`,
    `haze-lid`,
    `cc-rec`,
    `cc-rec-blue`,
    `cc-rec-red`,
    `team`,
    `cork7-cup-winner`,
    `ink-melt`,
    `sticker-club`,
    `sticker-bomb`,
    `bubble`,
    `pro-model`,
    `chrome`,
    `cream-beanie`,
    ...RANK_ITEM_VALUES,
  ]),
  STARTER_BUNDLES = [
    {
      id: `olive-starter`,
      name: `Olive Starter Pack`,
      items: [`hooded-olive`, `park-camo`],
      pow: 1e3,
    },
    {
      id: `haze-set`,
      name: `Haze Set`,
      items: [`haze-tee`, `haze-pants`],
      pow: 1600,
    },
    {
      id: `ridge-set`,
      name: `Ridge Set`,
      items: [`ridge-08-long`, `smoke-08-pants`],
      pow: 1600,
    },
    {
      id: `cobalt-set`,
      name: `Cobalt Set`,
      items: [`dead-air-cobalt`, `night-shift-cobalt`],
      pow: 1600,
    },
  ],
  BUNDLE_ITEMS = new Set(STARTER_BUNDLES.flatMap((starterBundle) => starterBundle.items)),
  ITEM_GROUPS = [
    [GOGGLE_ITEMS, `goggles`],
    [HELMET_ITEMS, `helmet`],
    [PANTS_ITEMS, `pants`],
    [POLE_ITEMS, `poles`],
    [JACKET_ITEMS, `jacket`],
    [SKI_ITEMS, `skis`],
    [BINDING_ITEMS, `bindings`],
    [HEAD_ITEMS, `head`],
    [BOOT_ITEMS, `boots`],
    [GLOVE_ITEMS, `gloves`],
    [BOARD_ITEMS, `snowboard`],
  ];
function findItem(e) {
  for (let [itemGroup, kind] of ITEM_GROUPS) {
    let item = itemGroup.find((item) => item.value === e);
    if (item)
      return {
        item: item,
        kind: kind,
      };
  }
  return null;
}
function itemPrice(value) {
  let item = findItem(value);
  if (!item || !(`granted` in item.item.unlock) || NOT_FOR_SALE.has(value) || PASS_ITEMS.has(value) || !(item.kind in ITEM_PRICES)) return null;
  let { rarity } = item.item;
  return rarity === `rare` || rarity === `epic` || rarity === `legendary` ? ITEM_PRICES[item.kind][rarity] : null;
}
var bundlePrice = (items, t) => Math.floor((items.reduce((total, item) => total + (itemPrice(item) ?? 0), 0) * (100 - t)) / 1e4) * 100,
  LOOK_SLOTS = [`helmet`, `top`, `pants`, `gloves`, `goggles`, `skis`, `poles`, `boots`, `board`, `snowboots`],
  LOOKS = HALLOWEEN_DROPS.map((halloweenDrop) => {
    let items = LOOK_SLOTS.map((lookSlot) => halloweenValue(halloweenDrop.id, lookSlot)),
      n = items.slice(0, 3);
    return {
      id: `hw-${halloweenDrop.id}`,
      name: halloweenDrop.name,
      collection: `Halloween`,
      items: items,
      look: {
        id: `hw-${halloweenDrop.id}-look`,
        items: n,
        name: `${halloweenDrop.name} Look`,
        pow: bundlePrice(n, 20),
      },
      full: {
        id: `hw-${halloweenDrop.id}-full`,
        items: items,
        name: `${halloweenDrop.name} Set`,
        pow: bundlePrice(items, 30),
      },
      color: halloweenDrop.shell,
      accent: halloweenDrop.accent,
    };
  }),
  LOOK_BY_ITEM = new Map(LOOKS.flatMap((look) => [look.id, ...look.items, look.look.id, look.full.id].map((item) => [item, look]))),
  lookOf = (e) => LOOK_BY_ITEM.get(e) ?? null;
function remainingLook(e, t) {
  let items = e.items.filter((item) => !t.includes(item));
  return items.length === e.items.length
    ? e.full
    : items.length
      ? {
          ...e.full,
          items: items,
          pow: bundlePrice(items, 30),
        }
      : null;
}
var lookItems = (e, t, n = !1) =>
    t === e.full.id
      ? [...e.items.slice(0, 5), ...(n ? e.items.slice(8, 10) : e.items.slice(5, 8))]
      : t
        ? [t]
        : e.look.items,
  SHOP_ITEMS = ITEM_GROUPS.flatMap(([e]) =>
    e.flatMap((item) => {
      let pow = BUNDLE_ITEMS.has(item.value) ? null : itemPrice(item.value);
      return pow === null
        ? []
        : [
            {
              id: item.value,
              items: [item.value],
              pow: pow,
            },
          ];
    }),
  ),
  ALL_OFFERS = [...SHOP_ITEMS, ...STARTER_BUNDLES, ...LOOKS.flatMap((look) => [look.look, look.full])],
  OFFER_BY_ID = new Map(ALL_OFFERS.map((allOffer) => [allOffer.id, allOffer])),
  RETURN_OFFERS = [
    ...SHOP_ITEMS.filter((shopItem) => !LOOK_BY_ITEM.has(shopItem.id)).map((item) => {
      let t = findItem(item.id);
      return {
        id: item.id,
        kind: t.kind,
        name: t.item.name,
        items: item.items,
        pow: item.pow,
      };
    }),
    ...STARTER_BUNDLES.map((starterBundle) => ({
      id: starterBundle.id,
      kind: `pack`,
      name: starterBundle.name ?? starterBundle.id,
      items: starterBundle.items,
      pow: starterBundle.pow,
    })),
    ...LOOKS.map((look) => ({
      id: look.id,
      kind: `set`,
      name: look.name,
      items: look.items,
      pow: look.look.pow,
    })),
  ],
  RETURN_BY_ID = new Map(RETURN_OFFERS.map((returnOffer) => [returnOffer.id, returnOffer])),
  returnOffer = (e) => RETURN_BY_ID.get(e) ?? null,
  BUNDLE_BY_ITEM = new Map(STARTER_BUNDLES.flatMap((starterBundle) => starterBundle.items.map((item) => [item, starterBundle]))),
  offerIdOf = (e) => LOOK_BY_ITEM.get(e)?.id ?? BUNDLE_BY_ITEM.get(e)?.id ?? e;
new Map([
  ...`hooded-powder.hooded-blackout.storm-shell.fingerprint.pro-red.wavelength.paint-splash.lime-pipe.nordlys.olive-starter.haze-set.ridge-set.cobalt-set.onyx-mag.grab-tab.olive-groove.blackout-cargo.double-knee.nordic-box.tartan-06-pants.high-back.high-back-red.high-back-army.afterimage-08.moon-ritual-14.slush.knuckle`
    .split(`.`)
    .map((item) => [item, `rotation`]),
  ...[
    `harvest`,
    `jack-o`,
    `witching`,
    `ossuary`,
    `hex`,
    `bloodmoon`,
    `phantom`,
    `wildcard`,
    `last-laugh`,
    `dead-press`,
    `grave-shift`,
    `ghost-lap`,
    `bail-notice`,
  ].map((item) => [`hw-${item}`, `event`]),
  ...`drift-denim.orbit-nylon.transit-wide.goggle-prism-aurora.goggle-prism-sunset.goggle-prism-black.goggle-prism-silver.goggle-prism-clear.stomp.tweaked.white-room.team-issue-03.lift-rats-06.bad-reception-10.hot-lap-12.whiteout-09-pants.static-09-long.bone-yard-violet.off-axis-violet.after-hours-pants.slow-burn-pants.after-hours-tee.slow-burn-tee.jester.attack.turntable.jerry-black.jerry-white.hooded-race-red.outline-art.spray`
    .split(`.`)
    .map((item) => [item, `never`]),
]);
var POW_PACKS = [
    {
      id: `pow-600`,
      pow: 600,
      nok: 2900,
    },
    {
      id: `pow-1200`,
      pow: 1200,
      nok: 5900,
    },
    {
      id: `pow-2600`,
      pow: 2600,
      nok: 11900,
      bonus: 200,
    },
  ],
  packFor = (e, t) => (e > t ? (POW_PACKS.find((powPack) => t + powPack.pow >= e) ?? POW_PACKS[POW_PACKS.length - 1]) : null),
  powValue = (e) => Math.max(0, (e / 200) * 1e3 - 100),
  offerById = (e) => OFFER_BY_ID.get(e) ?? null,
  moneyText = (e) => `${e % 100 ? (e / 100).toFixed(2).replace(`.`, `,`) : e / 100} kr`,
  DKK_PRICES = {
    900: 600,
    1900: 1300,
    2900: 1900,
    3900: 2500,
    4900: 3500,
    5900: 3900,
    11900: 7900,
  },
  localPrice = (e, t) =>
    t === `nok` || t === `sek`
      ? e
      : t === `dkk`
        ? (DKK_PRICES[e] ?? Math.round((e * 0.69) / 100) * 100)
        : (e / 100 + 1) * 10 - 1,
  priceText = (e, t) => (t === `eur` || t === `usd` ? `${t === `eur` ? `€` : `$`}${(e / 100).toFixed(2)}` : moneyText(e)),
  EUR_ZONES = new Set([`Atlantic/Reykjavik`, `Atlantic/Canary`, `Atlantic/Madeira`, `Atlantic/Azores`]),
  DKK_ZONES = new Set([`Europe/Copenhagen`, `Atlantic/Faroe`, `America/Nuuk`, `America/Godthab`]);
function currencyFor(e) {
  return !e || e === `Europe/Oslo` || e === `Arctic/Longyearbyen`
    ? `nok`
    : DKK_ZONES.has(e)
      ? `dkk`
      : e === `Europe/Stockholm`
        ? `sek`
        : e.startsWith(`Europe/`) || EUR_ZONES.has(e)
          ? `eur`
          : `usd`;
}
var powText = (e) => `${e.pow.toLocaleString(`en-US`)} POW`,
  RARITY_NAMES = {
    standard: `Standard`,
    rare: `Rare`,
    epic: `Epic`,
    legendary: `Legendary`,
    mythic: `Mythic`,
  },
  scoreUnlock = (item) => (`score` in item.unlock ? item.unlock.score : null),
  bigNumber = (e) => (e >= Number.MAX_SAFE_INTEGER / 2 ? `∞` : e.toLocaleString(`en-US`)),
  shortNumber = (season01) => (season01 >= 1e3 ? `${Math.round(season01 / 1e3)}K` : String(season01)),
  isPantsItem = (item) => PANTS_ITEMS.includes(item),
  isPoleItem = (item) => POLE_ITEMS.includes(item),
  isJacketItem = (item) => JACKET_ITEMS.includes(item),
  isSkiItem = (item) => SKI_ITEMS.includes(item),
  isBindingItem = (item) => BINDING_ITEMS.includes(item),
  isHeadItem = (item) => HEAD_ITEMS.includes(item),
  isBootItem = (item) => BOOT_ITEMS.includes(item),
  isGloveItem = (item) => GLOVE_ITEMS.includes(item),
  isGoggleItem = (item) => GOGGLE_ITEMS.includes(item),
  isBoardItem = (item) => BOARD_ITEMS.includes(item),
  FEMININE_ICONS = new Set([`grey-beanie`, `cream-beanie`, `short-hair`, `bald`, `goggle-none`, `none`]),
  itemIcon = (item, t = `classic`) =>
    itemIconUrl(
      `/items/icons/${t === `feminine` && FEMININE_ICONS.has(item.value) ? `feminine/` : ``}${isPantsItem(item) ? `pants` : isPoleItem(item) ? `poles` : isJacketItem(item) ? `jacket` : isSkiItem(item) ? `skis` : isBindingItem(item) ? `bindings` : isHeadItem(item) ? `head` : isBootItem(item) ? `boots` : isGloveItem(item) ? `gloves` : isBoardItem(item) ? `board` : isGoggleItem(item) ? `goggles` : `helmet`}-${item.value}.webp`,
      item.value,
    ),
  prizeUnlock = (item) => (`prize` in item.unlock ? item.unlock.prize : null),
  placeText = (prize) => [`1ST`, `2ND`, `3RD`][prize - 1] ?? `${prize}TH`,
  seasonEndText = () =>
    new Date(Date.parse(PARK_SEASON_ENDS) - 1).toLocaleDateString(`en-GB`, {
      day: `numeric`,
      month: `short`,
      timeZone: `Europe/Oslo`,
    });
function prizeItems(e, t) {
  return [...HELMET_ITEMS.filter((helmetItem) => helmetItem.value !== `park` && helmetItem.value !== `none`), ...HEAD_ITEMS.filter((headItem) => (scoreUnlock(headItem) ?? 0) > 0)]
    .filter((item) => (scoreUnlock(item) !== null || prizeUnlock(item) !== null) && !NOT_FOR_SALE.has(item.value) && !PASS_ITEMS.has(item.value))
    .map((item) => {
      let score = scoreUnlock(item),
        a = prizeUnlock(item),
        o = isUnlocked(item, e, t);
      return {
        id: item.value,
        item: item,
        score: score,
        place: a,
        state: o ? `owned` : a === null ? (score === null ? `secret` : `locked`) : `prize`,
        progress: o ? 1 : score ? Math.min(1, e / score) : 0,
      };
    });
}
var YARD_NAME = `The Yard`,
  RANK_ITEMS = new Set(RANK_ITEM_VALUES);
function unlockText(e, t = !1) {
  if (RANK_ITEMS.has(e.value)) return t ? `Ranked S01` : `Ranked Season 01 reward`;
  if (`score` in e.unlock) {
    let score = e.unlock.score;
    return score === 0
      ? t
        ? `Free`
        : `Free for every rider`
      : t
        ? `${shortNumber(score)} Yard run`
        : `Earned with a ${shortNumber(score)} run on ${YARD_NAME}`;
  }
  return `season01` in e.unlock
    ? t
      ? `S01 ${shortNumber(e.unlock.season01)} run`
      : `Earned with a ${shortNumber(e.unlock.season01)} run in Season 01`
    : `prize` in e.unlock
      ? t
        ? `${placeText(e.unlock.prize)} place`
        : `Won with ${placeText(e.unlock.prize).toLowerCase()} place in a season`
      : t
        ? `Team`
        : `Given by Team STEEZ8`;
}
var itemTitle = (e) => {
    let [t = e.name, ...n] = e.name.split(` · `);
    return {
      name: t,
      won: n.length ? n.join(` · `) : null,
    };
  },
  prizeItem = (t, n = PARK_SEASON) => {
    let r = boardPrize(n, t)?.item;
    return r ? (HELMET_ITEMS.find((helmetItem) => helmetItem.value === r) ?? null) : null;
  },
  unlockedHelmets = (e, t) => HELMET_ITEMS.filter((helmetItem) => isUnlocked(helmetItem, e, t)),
  unlockedPants = (e, t) => PANTS_ITEMS.filter((pantsItem) => isUnlocked(pantsItem, e, t)),
  unlockedPoles = (e, t) => POLE_ITEMS.filter((poleItem) => isUnlocked(poleItem, e, t)),
  unlockedJackets = (e, t) => JACKET_ITEMS.filter((jacketItem) => isUnlocked(jacketItem, e, t)),
  unlockedSkis = (e, t) => SKI_ITEMS.filter((skiItem) => isUnlocked(skiItem, e, t)),
  unlockedBindings = (e, t) => BINDING_ITEMS.filter((bindingItem) => isUnlocked(bindingItem, e, t)),
  unlockedHeadwear = (e, t) => BOOT_ITEMS.filter((bootItem) => !isBoardBoot(bootItem) && isUnlocked(bootItem, e, t)),
  unlockedBoards = (e, t) => BOARD_ITEMS.filter((boardItem) => isUnlocked(boardItem, e, t)),
  unlockedBoardBoots = (e = 0, t = []) => BOOT_ITEMS.filter((bootItem) => isBoardBoot(bootItem) && isUnlocked(bootItem, e, t)),
  unlockedGloves = (e, t) => GLOVE_ITEMS.filter((gloveItem) => isUnlocked(gloveItem, e, t)),
  unlockedGoggles = (e, t) => GOGGLE_ITEMS.filter((goggleItem) => isUnlocked(goggleItem, e, t)),
  unlockedBoots = (e, t) => HEAD_ITEMS.filter((headItem) => isUnlocked(headItem, e, t)),
  RARITY_ORDER = {
    standard: 0,
    rare: 1,
    epic: 2,
    legendary: 3,
    mythic: 4,
  },
  byRarity = (e) => [...e].sort((a, b) => RARITY_ORDER[a.rarity] - RARITY_ORDER[b.rarity]);
function bundleState(price, t, n) {
  let items = price.items.map((item) => findItem(item).item),
    i = items.every((item) => t.includes(item.value)),
    a = items.reduce((total, item) => (RARITY_ORDER[item.rarity] > RARITY_ORDER[total.rarity] ? item : total));
  return {
    id: price.id,
    item: a,
    ...(items.length > 1
      ? {
          items: items,
          name: price.name,
        }
      : {}),
    price: price,
    score: null,
    place: null,
    state: i ? `owned` : `pow`,
    progress: i ? 1 : Math.min(1, n / price.pow),
  };
}
function itemSlot(item) {
  return isGoggleItem(item)
    ? {
        key: `goggleItem`,
        focus: `goggles`,
      }
    : isHeadItem(item)
      ? {
          key: `headItem`,
          focus: `head`,
        }
      : isPantsItem(item)
        ? {
            key: `pantsItem`,
            focus: `pants`,
          }
        : isPoleItem(item)
          ? {
              key: `polesItem`,
              focus: `poles`,
            }
          : isJacketItem(item)
            ? {
                key: `jacketItem`,
                focus: `jacket`,
              }
            : isSkiItem(item)
              ? {
                  key: `skiItem`,
                  focus: `skis`,
                }
              : isBindingItem(item)
                ? {
                    key: `bindingItem`,
                    focus: `bindings`,
                  }
                : isBootItem(item)
                  ? {
                      key: `bootItem`,
                      focus: `boots`,
                    }
                  : isGloveItem(item)
                    ? {
                        key: `gloveItem`,
                        focus: `gloves`,
                      }
                    : isBoardItem(item)
                      ? {
                          key: `boardItem`,
                          focus: `board`,
                        }
                      : {
                          key: `helmetItem`,
                          focus: `helmet`,
                        };
}
var itemRide = (item) => (isSkiItem(item) || isBindingItem(item) || isPoleItem(item) || (isBootItem(item) && !isBoardBoot(item)) ? `skis` : isBoardItem(item) || isBoardBoot(item) ? `board` : null),
  tryItems = (e, ...t) =>
    t.reduce(
      (total, item) => {
        let { key } = itemSlot(item),
          ride = itemRide(item) ?? total.ride;
        if (key === `goggleItem`) {
          let n = {
            ...total,
            goggleItem: item.value,
          };
          return {
            ...n,
            goggles: lensOf(n),
          };
        }
        return key === `headItem`
          ? {
              ...total,
              headItem: item.value,
              helmetItem: `none`,
            }
          : {
              ...total,
              [key]: item.value,
              ride: ride,
            };
      },
      hasPoles(e)
        ? e
        : {
            ...e,
            polesItem: DEFAULT_OUTFIT.polesItem,
          },
    ),
  wearItems = (e, ...t) =>
    t.reduce((total, item) => {
      let n = {
        ...total,
        [itemSlot(item).key]: item.value,
      };
      return isGoggleItem(item)
        ? {
            ...n,
            goggles: lensOf(n),
          }
        : n;
    }, e),
  SHOP_SECTIONS = new Set([`event`, `featured`, `daily`, `always`]),
  shopDay = (e = Date.now()) => new Date(e).toISOString().slice(0, 10),
  nextShopDay = (e = Date.now()) => {
    let date = new Date(e);
    return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + 1);
  };
function timeLeftText(e, t = Date.now()) {
  let n = Math.max(0, Math.floor((e - t) / 1e3)),
    r = Math.floor(n / 3600),
    i = Math.floor((n % 3600) / 60);
  return r >= 48 ? `${Math.floor(r / 24)} DAYS` : r > 0 ? `${r}H ${i}M` : i > 0 ? `${i}M` : `${n}S`;
}
function parseShopDay(e) {
  if (!e || typeof e != `object`) return null;
  let t = e,
    ends = typeof t.ends_at == `string` ? Date.parse(t.ends_at) : NaN;
  if (typeof t.day != `string` || !/^\d{4}-\d{2}-\d{2}$/.test(t.day) || !Number.isFinite(ends) || !Array.isArray(t.cards))
    return null;
  let event = t.event,
    i = typeof event?.ends_at == `string` ? Date.parse(event.ends_at) : NaN,
    a =
      event && typeof event.name == `string` && event.name && Number.isFinite(i)
        ? {
            name: event.name,
            ends: i,
          }
        : null,
    cards = t.cards.flatMap((card) =>
      card && typeof card.card == `string` && typeof card.section == `string` && SHOP_SECTIONS.has(card.section)
        ? [
            {
              card: card.card,
              section: card.section,
              fresh: card.fresh === !0,
            },
          ]
        : [],
    );
  return {
    day: t.day,
    ends: ends,
    event: a,
    cards: cards,
  };
}
export {
  prizePlaces as $,
  shortNumber as A,
  itemPrice as B,
  unlockedPoles as C,
  scoreUnlock as D,
  prizeItem as E,
  POW_PACKS as F,
  powValue as G,
  offerById as H,
  RETURN_OFFERS as I,
  remainingLook as J,
  localPrice as K,
  returnOffer as L,
  tryItems as M,
  wearItems as N,
  seasonEndText as O,
  NOT_FOR_SALE as P,
  boardPrize as Q,
  offerIdOf as R,
  unlockedPants as S,
  bigNumber as T,
  packFor as U,
  priceText as V,
  powText as W,
  findItem as X,
  lookItems as Y,
  BOARD_SEASON_NAMES as Z,
  unlockedGloves as _,
  RARITY_NAMES as a,
  passById as at,
  unlockedHelmets as b,
  unlockText as c,
  cappedXp as ct,
  bundleState as d,
  PASS_ITEMS as et,
  placeText as f,
  unlockedHeadwear as g,
  unlockedBoards as h,
  timeLeftText as i,
  overRateLabel as it,
  itemSlot as j,
  prizeItems as k,
  itemIcon as l,
  runXp as lt,
  unlockedBoardBoots as m,
  parseShopDay as n,
  currentPass as nt,
  YARD_NAME as o,
  passProgress as ot,
  unlockedBindings as p,
  lookOf as q,
  shopDay as r,
  osloDate as rt,
  byRarity as s,
  passTier as st,
  nextShopDay as t,
  SEASON_PASSES as tt,
  itemTitle as u,
  itemIconUrl as ut,
  unlockedGoggles as v,
  unlockedSkis as w,
  unlockedJackets as x,
  unlockedBoots as y,
  currencyFor as z,
};
