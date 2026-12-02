var CONFUSABLES = new Map(
  `аa вb еe ѐe ёe һh іi їi јj кk мm нh оo рp сc тt уy хx ѕs ԁd ԛq ԝw ӏl ɡg ɢg ɪi ɴn ᴀa ʙb ᴄc ᴅd ᴇe ғf ʜh ᴊj ᴋk ʟl ᴍm ᴏo ᴘp ʀr ᴛt ᴜu ᴠv ᴡw ʏy ᴢz αa βb εe ηn ιi κk νv οo ρp τt υu χx ϲc ϳj ıi ɩi ǀl ոn ռn սu օo ցg հh զq քp աw ɑa`
    .split(` `)
    .filter(Boolean)
    .map((item) => [item[0], item.slice(1).trim()]),
);
function foldConfusables(t) {
  let n = ``;
  for (let item of t.normalize(`NFKC`)) n += CONFUSABLES.get(item) ?? CONFUSABLES.get(item.toLowerCase()) ?? item;
  return n.normalize(`NFD`).replace(/\p{M}/gu, ``).toLowerCase();
}
var LEET_DIGITS = `013456789`,
  LEET_LETTERS = `oieasgtbg`,
  unLeet = (item) => {
    let t = ``;
    for (let i of item) {
      let e = LEET_DIGITS.indexOf(i);
      t += e >= 0 ? LEET_LETTERS[e] : i;
    }
    return t;
  },
  SLUR_A_PATTERN = `n[ijl][gq](a|er|u[hr]|ha|let|nog)|(^|[^aeiouy])n[ijl][gq]r[ae]|n[ijl][gq]r[ae]s?$|n[ijl]h[gq](a|er|uh)|n[ijl]c[gq]er|negro|neger|ne[jy]ger|ni[gq][ht]ers?$|nit[gq]ers?$`,
  SLUR_A_SAFE_WORDS = [`nigeria`, `niqab`, `montenegro`, `negroni`, `nonigamer`, `schwarzeneger`, `honeger`],
  SLUR_B_PATTERN = `n[aeiouy]+g{2,}([aeiouy]*r|a|uh)|n[ijl][iyjl]*[gq]{2,}|n[ijl][iyjl]*h{2,}([aeiouy]*r|a|uh)|n[ijl]y{2,}([aeiouy]*r|a|uh)|n[ijl]c+[gq]{2,}([aeiouy]*r|a|uh)|reg{2,}[iy]+n|n[ijl]b{2,}(a|er)|v[ijl][gq]{2,}er`,
  SLUR_B_SAFE_WORDS = [`snygg`, `schwarzenegger`, `honegger`, `reggina`, `aggress`, `aggrav`, `aggreg`],
  SLUR_SHORT_WHOLE = `^(nig|nige|nigs|nigz|nigr|negr)$`,
  SLUR_SHORT_START = `^(ngg|nger|ngr|nga|nigr)`,
  SLUR_SHORT_END = `[^aeioun]nga+$`,
  SLUR_A_RE = new RegExp(SLUR_A_PATTERN),
  SLUR_A_SAFE_RE = new RegExp(SLUR_A_SAFE_WORDS.join(`|`), `g`),
  SLUR_B_RE = new RegExp(SLUR_B_PATTERN),
  SLUR_B_SAFE_RE = new RegExp(SLUR_B_SAFE_WORDS.join(`|`), `g`),
  SLUR_SHORT_WHOLE_RE = new RegExp(SLUR_SHORT_WHOLE),
  SLUR_SHORT_START_RE = new RegExp(SLUR_SHORT_START),
  SLUR_SHORT_END_RE = new RegExp(SLUR_SHORT_END),
  SLUR_A_START_RE = RegExp(`^(?:${SLUR_A_PATTERN})`),
  SLUR_B_START_RE = RegExp(`^(?:${SLUR_B_PATTERN})`);
function matchesSlurA(item, t = !1) {
  let n = item
    .replace(/[^a-z]/g, ``)
    .replace(/(.)\1+/g, `$1`)
    .replace(SLUR_A_SAFE_RE, ``);
  return (t ? SLUR_A_START_RE : SLUR_A_RE).test(n);
}
function matchesSlurB(item, t = !1) {
  let n = item.replace(/[^a-z]/g, ``).replace(SLUR_B_SAFE_RE, ``);
  return (t ? SLUR_B_START_RE : SLUR_B_RE).test(n);
}
function matchesSlur(item, t = !1) {
  return matchesSlurA(item, t) || matchesSlurB(item, t);
}
function spellings(item, unLeetName) {
  let n = item.replace(/1/g, ``);
  return {
    spelled: [unLeet(item), unLeet(n.replace(/8/g, `9`))],
    safe: [unLeetName(item), unLeet(n), item.replace(/[0-9]/g, ``)],
  };
}
function matchesShortSlur(item) {
  let t = item.replace(/[^a-z]/g, ``);
  return SLUR_SHORT_START_RE.test(t) || SLUR_SHORT_END_RE.test(t) || SLUR_SHORT_WHOLE_RE.test(t.replace(/(.)\1+/g, `$1`));
}
var NAME_SLURS =
    `nigg.niger.nigar.niga.nigah.nibba.neger.faggot.fag.tranny.kike.spic.chink.coon.gook.svarting.pakkis.neegy.neggy.nigy.migga.migger.higger.miger.nihaga.jigaboo.jiggabo.jigabo.fagot.fagots.faggit.fagit.nijja.faggy.nigea`.split(
      `.`,
    ),
  ACCENTED = `àáâãäåæçèéêëìíîïðñòóôõöøùúûüýþßÿÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖØÙÚÛÜÝÞ`,
  UNACCENTED = `aaaaaaaceeeeiiiidnoooooouuuuytsyaaaaaaaceeeeiiiidnoooooouuuuyt`,
  NAME_LEET_DIGITS = `0134578`,
  NAME_LEET_LETTERS = `oieastb`,
  NAME_RULES = `Letters, numbers, spaces, - and _ · 3–20 characters · one rider per name`;
function nameCooldown(e, t = Date.now()) {
  let n = e ? Date.parse(e) : NaN;
  if (!Number.isFinite(n)) return null;
  let r = n + 14 * 864e5;
  return r > t ? r : null;
}
var dateText = (e) =>
  new Date(e).toLocaleDateString(`en-GB`, {
    day: `numeric`,
    month: `short`,
  });
function lockedUntil(e, t = Date.now()) {
  let n = e ? Date.parse(e) : NaN;
  return Number.isFinite(n) && n > t ? n : null;
}
var timeText = (e) =>
    new Date(e).toLocaleTimeString(`en-GB`, {
      hour: `2-digit`,
      minute: `2-digit`,
    }),
  DEFAULT_NAME = /^rider_[0-9a-f]{12}$/,
  defaultName = (e) => `rider_${e.replaceAll(`-`, ``).slice(0, 12)}`;
function nameOrDefault(e, t) {
  let n = typeof t == `string` ? t.trim() : ``;
  return n && !validateName(n) && !DEFAULT_NAME.test(n) ? [n, defaultName(e)] : [defaultName(e)];
}
var BLOCKED_WORDS =
    `fuck.cunt.nigg.faggot.retard.whore.slut.bitch.shit.pussy.twat.wank.jizz.dickhead.asshole.arsehole.motherf.rapist.pedophil.paedophil.hitler.porn.molest.incest.vagina.blowjob.handjob.cocksuck.dildo.tranny.milf.faen.fittetryne.fittekuk.kuksuger.morrapuler.drittsekk.rasshol.raevhol.ravhol.knull.ludder.svarting.pakkis.neger.jaevla.javla.jaevel.puler.xvideo.xvidoe.xnxx.xhamster.redtube.brazzers.jigaboo.jiggabo.jigabo.creampie.masterbat.masturbat.masterdebat.masterbait.sodomy.jerkoff.jackoff.sendnudes.gangbang.gngbang.fvck.fxck`.split(
      `.`,
    ),
  CRUDE_WORDS =
    `ass.arse.dick.cock.cum.sex.tit.tits.boob.boobs.anal.penis.fag.kike.spic.chink.coon.gook.rape.nazi.pedo.hoe.thot.kys.raper.rapers.rapes.raped.raping.niger.nigar.niga.nigah.nibba.kkk.heil.fitte.fitta.kuk.kukk.pikk.hore.homo.mongo.tispe.pule.dritt.javel.jevel.kms.fags.faggs.tards.bbc.semen.titts.titties.fck.fcking.fckin.fcken.fuk.fuks.fuking.fukin.fukking.fuvk.fukchu.fking.fkin.fkn.bich.biatch.bieatch.beatch.bitkh.bih.pussi.pusys.pussies.dih.nude.nudes.horny.sybau.fagot.fagots.faggit.fagit.pedow.neegy.neggy.nigy.migga.migger.higger.miger.nihaga.fcker.fckr.fcked.shyt.vitch.dik.fap.faps.fapping.gooning.nijja.nijjas.dck.dcks.pssy.btch.btchs.btches.fckn.cck.faggy.nigea`.split(
      `.`,
    ),
  BLOCKED_PARTS =
    `epstein.diddy.hitle.nazi.pedo.penis.sexy.buttsex.butsex.cumshot.cuminmy.cumdump.cumslut.dickeat.eatdick.dickrid.dicksuck.suckdick.mydick.bigdick.sdick.dongdick.donkydick.donkeydick.ondick.torape.marape.gonnarape.rapeu.rapeyou.rapeme.rapeher.rapehim.isgay.runk.kuken.kukost.kokain.cocain.hatejew.jewexterm.killjew.jewkill.jodedrep.heilhilt.isajew.israeljew.isrealjew.neegy.neggy.neggey.nigy.nayguh.naygah.ngrboy.nigball.hitla.fagg.fagsfor.tard.ishomo.erhomo.chink.blatte.kanker.africanmonkey.blackmonkey.chinesemonkey.chinamonkey.asianmonkey.sgay.istgay.jegay.argay.mightbegay.gayhoe.hugecock.bigcock.blackcock.thundercock.steezycock.mycock.cockrider.coxuck.coxuk.coksuk.rapestein.ballsdeep.ballsack.ballsac.ballzsak.ballzac.ballsuck.hairyball.bigballs.myballs.themballs.sweatyball.ballsitch.ballsare.likesballs.ballsmack.ballsick.horny.sperm.semenking.semenator.titty.oxlong.hughjass.hughjas.hughjanus.fingermyass.toesuck.lesbiantoe.knobjock.peen.sexo.sextrem.sexz.suicid.killmyself.killyourself.osamabin.binlad.binlag.taliban.twotower.bushdid.nigwork.naygig.nihboy.nihdig.bignih.blacknih.adolf.jewhunt.jewhater.blackhater.epstien.epsteez.diddler.edp445.likeyear.lovekids.likekids.likeskids.lilkekid.luvkids.cominmy.inmyass.inmybut.butthol.buttplug.queef.jerkmate.johnnysins.jonnysins.pusy.puzzy.wallowcum.mrcock.gooning.itchyball.stickyball.styckyball.bigballed.suckadic.suckakdic.itchbay.horunge.dih.philmcrack.sisterfist.bootybandit.mommysmilk.stiffylong.foreskin.4skin.nikkaball.skigga.greasyhole.scatlord.knobhead.poepchin.netanyahu.bigyahu.charliekirk.chairlekirk.gayjew.jewonetwo.higger.migger.migga.nigear.nigorkil.nigz.nikgg.jiggerkil.nlackbigger.nuppidstigger.kiljew.klljew.kilijew.jewgas.jwegas.gasjew.jewanyahu.genocid.sodom.pairyhubes.hairypube.pubes.pubic.cokrider.sucksdik.suckdik.mydik.bigdik.smalldik.elusivedik.daddysgood.mommysgood.ilikechild.likechildren.likeschildren.lovechildren.touchkids.touchskids.kidtouch.jigger.breivik.cokane.cokesnif.bigcok.blackcok.longcok.mycok.thatcok.juicycok.piniscok.coksuck.cokcsuck.dikrid.diksuc.diknba.suhdik.takedik.grinddik.dikchee.dikkchee.bigusdik.dikmunk.nibba.hitlr`.split(
      `.`,
    ),
  PART_SAFE_WORDS =
    `diddykong.torpedo.speedo.pedometer.nazir.nazim.nazia.nazif.therapeu.drunk.trunk.crunk.shrunk.frunk.grunk.dickens.dickinson.dickerson.dickey.dickie.whitle.jewel.ashkenazi.hitless.runkeep.stard.leotard.petard.tardy.tardi.margay.thorny.speen.asperm.blatter.adolfo.puller.millf.trappist.shiite.shiitake.schwarzenegger.honegger.davidih.wadih.4skiing.4sking.chigger.miggan.breiviks.cook.minigear.omnigear.raccoon.racoon.tycoon.cocoon.coonhound.coonskin.mainecoon.jewett.jewitt.jewkes`.split(
      `.`,
    ),
  ALLOWED_NAMES = [`dih`, `bich`, `bih7`, `nicok`, `mike-cok`, `beacok`, `chronicok`, `jiggernews`, `dik-mo`],
  BLOCKED_ENDINGS = [`fag`, `cok`],
  squeeze = (e) => e.replace(/(.)\1+/g, `$1`),
  alternation = (e) => `(${[...new Set(e.map(squeeze))].join(`|`)})`,
  SLUR_C_PATTERN = `^coon($|[^aeiouy])|coon$|^koon$|[ck]oon(boy|boi|man|men|king|lord|kid|life|gang|hunter|killer|lover|hater|jew|monkey|nig|black)`,
  INSULT_PREFIX_PATTERN = `(big|lil|little|the|da|dirty|filthy|stupid|ugly|fat|black|my|ur|your|jew|monkey|nig)[ck]oon`,
  GROUP_WORDS_A = [`jew`, `jode`, `joder`, `jodene`],
  GROUP_WORDS_B = [
    `blacks`,
    `blackpeople`,
    `blackppl`,
    `blackguys`,
    `blackkids`,
    `blacklives`,
    `africans`,
    `muslims`,
    `muslimpeople`,
    `arabs`,
    `gays`,
    `gaypeople`,
    `homos`,
    `asians`,
    `chinese`,
    `mexicans`,
    `immigrants`,
    `gypsies`,
  ],
  HATE_VERBS =
    `hate.hating.h8.kill.slay.murder.gas.burn.oven.incinerat.cremat.destr.annihil.extermin.eradicat.decimat.desimat.genocid.lynch.shoot.stab.nuke.bomb.hunt.bash.maul.despise.dislike.deathto.shoulddie.mustdie`.split(
      `.`,
    ),
  HATE_ADJECTIVES = [
    `dirty`,
    `filthy`,
    `greedy`,
    `stinky`,
    `smelly`,
    `ugly`,
    `rat`,
    `pig`,
    `swine`,
    `vermin`,
    `roach`,
    `scum`,
    `trash`,
    `monkey`,
    `ape`,
    `slave`,
    `nig`,
    `kike`,
    `fag`,
    `raper`,
  ],
  HATE_PATTERNS = [
    `${alternation([...HATE_VERBS, ...HATE_ADJECTIVES])}${alternation([`s`, `z`, `ed`, `er`, `ers`, `r`, `a`, `ing`, `in`])}?${alternation([`the`, `all`, `da`, `dem`, `them`, `em`, `those`, `these`, `every`, `some`, `my`, `ur`, `your`, `on`, `to`, `a`])}?${alternation([...GROUP_WORDS_A, ...GROUP_WORDS_B])}`,
    `${alternation(GROUP_WORDS_A)}${alternation([`s`, `z`, `ish`, `ishpeople`, `people`, `ppl`])}?${alternation([...HATE_VERBS, ...HATE_ADJECTIVES])}`,
    `${alternation(GROUP_WORDS_B)}${alternation([`hate`, `h8`])}`,
    `black${alternation([`monkey`, `slave`, `hater`, `h8`])}|${alternation([`monkey`, `slave`, `hater`, `h8`])}black`,
  ].join(`|`),
  LOWER_ACCENTS = ACCENTED.slice(0, ACCENTED.indexOf(`À`)),
  UPPER_ACCENTS = ACCENTED.slice(ACCENTED.indexOf(`À`)),
  LOWER_CLASS = `a-z${LOWER_ACCENTS}`,
  UPPER_CLASS = `A-Z${UPPER_ACCENTS}`,
  RESERVED_NAMES =
    `admin.administrator.moderator.mod.staff.support.official.system.server.steez8.steez-8.steez.cork7.cork-7.cork.nordryggen.whiteout.rider.guest.anonymous.bot.you.me.developer.developers.dev-team.devteam.game-dev.gamedev.game-developer.tester.testers.beta-tester.owner`.split(
      `.`,
    ),
  RESERVED_PARTS = [`devtest`, `devtesert`],
  STAFF_WORDS = [
    `dev`,
    `devs`,
    `developer`,
    `developers`,
    `staff`,
    `admin`,
    `administrator`,
    `mod`,
    `moderator`,
    `official`,
    `team`,
    `support`,
    `tester`,
    `testers`,
    `owner`,
  ],
  STAFF_PATTERN = `^(steez8|steez|cork7|cork)(${STAFF_WORDS.join(`|`)})[0-9]*$|^(${STAFF_WORDS.join(`|`)})(steez8|steez|cork7|cork)[0-9]*$`,
  NAME_LETTERS = `A-Za-z${ACCENTED}`,
  NAME_RE = RegExp(`^[0-9${NAME_LETTERS}]([0-9${NAME_LETTERS} _-]*[0-9${NAME_LETTERS}])?$`),
  NAME_BAD_CHAR = RegExp(`[^0-9${NAME_LETTERS} _-]`);
new RegExp(NAME_BAD_CHAR.source, `g`);
var ACCENT_MAP = new Map(Array.from(ACCENTED, (e, t) => [e, UNACCENTED[t]])),
  PART_SAFE_RE = new RegExp(PART_SAFE_WORDS.join(`|`), `g`),
  SLUR_C_RE = new RegExp(SLUR_C_PATTERN),
  INSULT_PREFIX_RE = new RegExp(INSULT_PREFIX_PATTERN),
  HATE_RE = new RegExp(HATE_PATTERNS),
  CAPITAL_I_RE = RegExp(`([${LOWER_CLASS}])I`, `g`),
  CASE_SPLIT_RE = RegExp(`([${LOWER_CLASS}])([${UPPER_CLASS}])`, `g`),
  CAPS_SPLIT_RE = RegExp(`([${UPPER_CLASS}]{3,})([${LOWER_CLASS}])`, `g`),
  CAPS_WORD_SPLIT_RE = RegExp(`([${UPPER_CLASS}]{2,})([${UPPER_CLASS}][${LOWER_CLASS}])`, `g`),
  BLOCKED_PARTS_SINGLE = BLOCKED_PARTS.filter((blockedPart) => !/(.)\1/.test(blockedPart)),
  BLOCKED_WORDS_SINGLE = BLOCKED_WORDS.filter((blockedWord) => !/(.)\1/.test(blockedWord)),
  unLeetName = (e) => {
    let t = ``;
    for (let item of e) {
      let e = NAME_LEET_DIGITS.indexOf(item);
      t += e >= 0 ? NAME_LEET_LETTERS[e] : item;
    }
    return t;
  };
function foldName(e) {
  let t = ``;
  for (let item of e) t += ACCENT_MAP.get(item) ?? item.toLowerCase();
  return t.replace(/[^a-z0-9]+/g, `-`).replace(/^-+|-+$/g, ``);
}
function nameParts(e) {
  let t = e.replace(CASE_SPLIT_RE, `$1-$2`),
    set = new Set(foldName(e).split(`-`)),
    r = [t, t.replace(CAPS_SPLIT_RE, `$1-$2`), t.replace(CAPS_WORD_SPLIT_RE, `$1-$2`)].flatMap((item) => foldName(item).split(`-`));
  return [...new Set(r)].filter((item) => item && !set.has(item));
}
function isOffensiveName(e) {
  let t = foldName(e),
    n = t.replace(/-/g, ``),
    r = unLeetName(n);
  if (ALLOWED_NAMES.includes(t)) return !1;
  let i = foldName(e.replace(CAPITAL_I_RE, `$1l`)).replace(/-/g, ``),
    a = [n, r, i, unLeetName(n.replace(/1/g, `l`))];
  if (BLOCKED_WORDS.some((blockedWord) => a.some((item) => item.includes(blockedWord)))) return !0;
  let o = (item) => item.replace(PART_SAFE_RE, ``);
  if (BLOCKED_PARTS.some((blockedPart) => a.some((item) => o(item).includes(blockedPart)))) return !0;
  let s = (i) => o(squeeze(o(i)));
  if (
    BLOCKED_PARTS_SINGLE.some((item) => a.some((i) => s(i).includes(item))) ||
    BLOCKED_WORDS_SINGLE.some((item) => s(n).includes(item) || s(i).includes(item)) ||
    a.some((item) => HATE_RE.test(s(item)))
  )
    return !0;
  let c = spellings(n, unLeetName);
  if (c.spelled.some((item) => matchesSlurA(item)) || c.safe.some((item) => matchesSlur(item))) return !0;
  let l = nameParts(e),
    u = [...t.split(`-`), ...l];
  if (
    u.some((item) => {
      let t = spellings(item, unLeetName);
      return [...t.spelled, ...t.safe].some((item) => matchesShortSlur(item));
    })
  )
    return !0;
  let d = u.filter((item) => /[g-z]/.test(item)).map((item) => item.replace(/[0-9]+/g, ``)),
    set = new Set([...t.split(`-`), ...unLeetName(t).split(`-`), ...l, ...l.map(unLeetName), ...d]);
  return [...set].some((item) => BLOCKED_ENDINGS.some((blockedEnding) => item.endsWith(blockedEnding))) ||
    [...set].some((item) => SLUR_C_RE.test(o(item))) ||
    INSULT_PREFIX_RE.test(n) ||
    INSULT_PREFIX_RE.test(r)
    ? !0
    : CRUDE_WORDS.some((crudeWord) => set.has(crudeWord));
}
function impersonatesStaff(e) {
  let t = foldName(e),
    n = t.replace(/-/g, ``),
    r = unLeetName(n),
    i = t.split(`-`);
  return RESERVED_PARTS.some((reservedPart) => n.includes(reservedPart) || r.includes(reservedPart)) || new RegExp(STAFF_PATTERN).test(n)
    ? !0
    : i.some((item) => item === `steez8` || item === `steez` || item === `cork7` || item === `cork`) &&
        i.some((item) => STAFF_WORDS.includes(item.replace(/[0-9]+$/, ``)));
}
function isReservedName(e) {
  let t = foldName(e);
  return RESERVED_NAMES.includes(t) || /^rider-[0-9]{1,3}$/.test(t) || impersonatesStaff(e);
}
var NAME_ISSUES = {
  empty: `Choose a rider name.`,
  short: `At least 3 characters.`,
  long: `At most 20 characters.`,
  chars: `Only letters, numbers, spaces, - and _.`,
  shape: `Start and end with a letter or number, one space or dash at a time.`,
  blocked: `Keep it clean — pick another name.`,
  reserved: `That name is reserved.`,
};
function nameIssue(e) {
  if (!e) return `empty`;
  let t = Array.from(e).length;
  return t < 3
    ? `short`
    : t > 20
      ? `long`
      : NAME_BAD_CHAR.test(e)
        ? `chars`
        : !NAME_RE.test(e) || /[ _-]{2}/.test(e)
          ? `shape`
          : isOffensiveName(e)
            ? `blocked`
            : isReservedName(e)
              ? `reserved`
              : null;
}
function validateName(e) {
  let issue = nameIssue(e);
  return issue
    ? {
        issue: issue,
        message: NAME_ISSUES[issue],
      }
    : null;
}
var QUICK_CHATS = [`GG`, `Nice!`, `Sick line!`, `Race you?`, `Follow me`, `Wait for me`, `Haha`, `🔥`],
  quickChat = (e) => QUICK_CHATS[e] ?? ``,
  REPORT_REASONS = [`language`, `bullying`, `contact`, `cheating`, `name`, `other`],
  CHAT_ACCENTS = new Map(Array.from(ACCENTED, (e, t) => [e, UNACCENTED[t]])),
  NORDIC_LETTERS = new Map([
    [`æ`, `ae`],
    [`ø`, `oe`],
    [`å`, `aa`],
    [`Æ`, `ae`],
    [`Ø`, `oe`],
    [`Å`, `aa`],
  ]),
  CHAT_LEET = new Map([
    ...Array.from(NAME_LEET_DIGITS, (e, t) => [e, NAME_LEET_LETTERS[t]]),
    [`@`, `a`],
    [`$`, `s`],
    [`!`, `i`],
    [`|`, `i`],
    [`¡`, `i`],
    [`£`, `e`],
    [`€`, `e`],
  ]),
  CHAT_SAFE_PARTS = [`slutt`],
  CHAT_SAFE_WORDS = new Set([`javel`]),
  CHAT_SAFE_EMBEDDED = [`shiitake`, `shiite`, `puller`, `schwarzenegger`, `honegger`, `trappist`, `whittl`, `millf`, `poorness`],
  squeezeChat = (e) => e.replace(/(.)\1+/g, `$1`),
  EDGE_MARKS = /^[!|¡*#]+|[!|¡*#]+$/g;
function foldChat(raw, n, r = !1) {
  let a = ``,
    o = ``;
  for (let item of raw.replace(EDGE_MARKS, ``)) a += (n ? NORDIC_LETTERS.get(item) : void 0) ?? item;
  for (let item of foldConfusables(a)) o += CHAT_ACCENTS.get(item) ?? (r ? (unLeet(item) === item ? void 0 : unLeet(item)) : void 0) ?? CHAT_LEET.get(item) ?? item;
  return o.replace(/[^a-z]/g, ``);
}
var SLUR_WORDS = [
    `nigga`,
    `niggas`,
    `niggah`,
    `nigger`,
    `niggers`,
    `niga`,
    `nigas`,
    `niger`,
    `nigers`,
    `negro`,
    `neger`,
    `faggot`,
    `faggots`,
    `fagot`,
    `fag`,
    `fags`,
    `tranny`,
    `kike`,
    `chink`,
    `coon`,
    `spic`,
  ],
  PROFANITY =
    `fuck.fucks.fucker.fucked.fucking.fuckin.shit.shits.shitty.bitch.bitches.cunt.dick.dicks.cock.pussy.porn.whore.hoe.hoes.slut.retard.retards.retarded.asshole.faen.hore`.split(
      `.`,
    ),
  MASK_CHARS = /[*#&%]/;
function maskedWord(raw) {
  let n = raw.replace(/^[.,!?:;'"()]+|[.,!?:;'"()]+$/g, ``);
  if ((/^[*#&%].*[*#&%]$/.test(n) && (n = n.replace(/^[*#&%]+|[*#&%]+$/g, ``)), !MASK_CHARS.test(n))) return null;
  let r = ``,
    i = 0,
    a = 0;
  for (let item of foldConfusables(n)) {
    if (MASK_CHARS.test(item)) {
      ((r += `[a-z]{1,2}`), a++);
      continue;
    }
    if (item === `'` || item === `’`) continue;
    let t = CHAT_ACCENTS.get(item) ?? CHAT_LEET.get(item) ?? item;
    if (!/^[a-z]$/.test(t)) return null;
    ((r += t), i++);
  }
  if (i < 2 || a > 4) return null;
  let regExp = RegExp(`^${r}$`);
  return SLUR_WORDS.some((slurWord) => regExp.test(slurWord)) ? `slur` : PROFANITY.some((item) => regExp.test(item)) ? `crude` : null;
}
var BAD_WORDS = [...new Set([...SLUR_WORDS, ...PROFANITY, ...CRUDE_WORDS, ...BLOCKED_WORDS])],
  BAD_WORD_SET = new Set(BAD_WORDS),
  LOOKALIKE_CLASSES = {
    i: `[il]`,
    l: `[il]`,
    u: `[uv]`,
    v: `[uv]`,
  };
function wordIssue(raw) {
  let n = raw.replace(/^[.,!?:;'"()]+|[.,!?:;'"()]+$/g, ``),
    r = /\p{Lu}/u.test(n),
    i = (n.match(/[0-9@$!|£€^~+=?]/g) ?? []).length,
    a = ``,
    o = 0,
    s = 0;
  for (let item of foldConfusables(n)) {
    if (/[0-9@$!|£€^~+=?]/.test(item)) {
      a += `[a-z]`;
      continue;
    }
    if (item === `'` || item === `’`) continue;
    let t = CHAT_ACCENTS.get(item) ?? item,
      n = i || r ? LOOKALIKE_CLASSES[t] : void 0;
    if (!/^[a-z]$/.test(t)) return null;
    ((a += n ?? t), o++, n && s++);
  }
  if (o < 2 || i > 3 || i > o || o + i < 3 || (!i && !s)) return null;
  let regExp = RegExp(`^${a}$`);
  return BAD_WORDS.find((badWord) => regExp.test(badWord) || (!badWord.endsWith(`s`) && regExp.test(`${badWord}s`))) ?? null;
}
var SLUR_D_RE = /^f[aeiouy]+g{2,}[aeiouy]+t+s?$|^f[aeiouy]+go{2,}t+s?$/,
  PREFIXED_RE = /^(my|ur|your|yo|ya|da|the|big|lil|suck)(.+)$/;
function tokenIssue(raw) {
  let t = maskedWord(raw);
  if (t) return t;
  let n = foldChat(raw, !1),
    r = foldChat(raw, !0),
    i = tokenVariants(raw).map((item) => foldChat(item, !1, !0)),
    a = [foldChat(raw, !1), foldChat(raw.replace(/1/g, ``), !1, !0), foldChat(raw.replace(/[0-9]/g, ``), !1, !0)];
  if (i.some((item) => matchesSlurA(item)) || a.some((item) => matchesSlur(item)) || [...i, ...a].some((item) => matchesShortSlur(item))) return `slur`;
  if (!r || CHAT_SAFE_WORDS.has(r)) return null;
  let o = (e) => (NAME_SLURS.includes(e) ? `slur` : `crude`);
  for (let item of [n, r]) {
    let t = CHAT_SAFE_PARTS.reduce((total, chatSafePart) => total.replaceAll(chatSafePart, ``), item),
      n = BLOCKED_WORDS.find((blockedWord) => t.includes(blockedWord));
    if (n) return o(n);
  }
  let s = squeezeChat(
      CHAT_SAFE_EMBEDDED.reduce(
        (total, item) => total.replaceAll(item, ``),
        CHAT_SAFE_PARTS.reduce((total, chatSafePart) => total.replaceAll(chatSafePart, ``), n),
      ),
    ),
    c = BLOCKED_WORDS_SINGLE.find((item) => s.includes(item));
  if (c) return o(c);
  let l = (e) => CRUDE_WORDS.find((crudeWord) => e === crudeWord || (!crudeWord.endsWith(`s`) && e === `${crudeWord}s`)),
    u = l(r);
  if (u) return o(u);
  let d = r.replace(/(.)\1{2,}/g, `$1`),
    f = d !== r && !TOKEN_SAFE.has(r.replace(/(.)\1{2,}/g, `$1$1`)) ? l(d) : void 0;
  if (f) return o(f);
  if (SLUR_D_RE.test(d)) return `slur`;
  let p = d.match(PREFIXED_RE)?.[2],
    m = p ? l(p) : void 0;
  if (m) return o(m);
  let h = wordIssue(raw);
  return h ? o(h) : null;
}
var TOKEN_SAFE = new Set([`kyss`]),
  tokenVariants = (raw) => [raw, raw.replace(/[*#]/g, `i`), raw.replace(/1/g, ``).replace(/8/g, `9`), raw.replace(/@@/g, `gg`)];
function splitWordIssue(raw) {
  let t = tokenVariants(raw).map((item) => foldChat(item, !1, !0)),
    n = [foldChat(raw, !1), foldChat(raw.replace(/1/g, ``), !1, !0), foldChat(raw.replace(/[0-9]/g, ``), !1, !0)];
  return t.some((item) => matchesSlurA(item, !0)) || n.some((item) => matchesSlur(item, !0));
}
var SHORT_WORDS = new Set(
  `a.i.u.im.am.is.it.in.on.at.as.an.be.by.do.go.he.hi.if.me.my.no.of.oh.ok.or.so.to.up.us.we.ya.yo.ye.ur.uh.ah.ha.eh.gg.ez.gl.wp.og.jk.ty.np.lo.en.et.er.du.de.vi.jo.ja.na.pa.sa.av.om.se.ta.fa.ga.da.ti.il.ok`.split(
    `.`,
  ),
);
function joinedIssue(raw) {
  let t = foldChat(raw, !1),
    n = [t, foldChat(raw, !0), t.replace(/(.)\1{2,}/g, `$1`), squeezeChat(t)].find((item) => BAD_WORD_SET.has(item));
  return n ? (NAME_SLURS.includes(n) || SLUR_WORDS.includes(n) ? `slur` : `crude`) : null;
}
function scanMessage(e) {
  let slur = !1,
    from = Array.from(e.matchAll(/\S+/g), (e) => ({
      start: e.index,
      end: e.index + e[0].length,
      raw: e[0],
    })),
    r = e.split(``),
    i = new Set(),
    a = (e) => {
      for (let item of e) {
        i.add(item);
        let e = item.raw.length - item.raw.replace(/^[!|¡*#]+/, ``).length,
          n = item.raw.length - item.raw.replace(/[!|¡*#]+$/, ``).length;
        for (let i = item.start; i < item.end; i++)
          (/[\p{L}\p{N}\p{So}@$£€]/u.test(r[i]) || (i >= item.start + e && i < item.end - n && /[!|¡*#&%]/.test(r[i]))) &&
            (r[i] = `#`);
      }
    },
    o = (e) => Array.from(e.raw).length === 1 || foldChat(e.raw, !1).length === 1;
  for (let j = 0; j < from.length; ) {
    let r = j;
    if (o(from[j])) for (; r + 1 < from.length && o(from[r + 1]); ) r++;
    let i = from.slice(j, r + 1),
      s = tokenIssue(i.map((item) => item.raw).join(``));
    if (s) (a(i), (slur ||= s === `slur`));
    else if (i.length > 1)
      for (let item of i) {
        let n = tokenIssue(item.raw);
        n && (a([item]), (slur ||= n === `slur`));
      }
    j = r + 1;
  }
  let s = (e) => foldChat(e.raw, !1, !0).length,
    c = (e, t) => !i.has(e) && (Array.from(e.raw).length <= 4 || s(e) <= t);
  for (let j = 0; j + 1 < from.length; j++) {
    if (!c(from[j], 4) || !s(from[j])) continue;
    let raw = from[j].raw;
    for (let i = j + 1; i < from.length && i <= j + 5 && c(from[i], 7); i++)
      if (((raw += from[i].raw), splitWordIssue(raw) || (foldChat(raw, !1).length <= 4 && matchesShortSlur(foldChat(raw, !1))))) {
        (a(from.slice(j, i + 1)), (slur = !0));
        break;
      }
  }
  let l = (item) => squeezeChat(foldChat(item.raw, !1)).length;
  for (let j = 0; j + 1 < from.length; j++)
    for (let r = j + 1; r < from.length && r <= j + 3; r++) {
      let o = from.slice(j, r + 1);
      if (o.some((item) => i.has(item) || !l(item) || l(item) > 6)) break;
      if (!o.some((item) => l(item) <= 2 && !SHORT_WORDS.has(foldChat(item.raw, !1)))) continue;
      let s = joinedIssue(o.map((item) => item.raw).join(``));
      if (s) {
        (a(o), (slur ||= s === `slur`));
        break;
      }
    }
  return {
    text: r.join(``),
    slur: slur,
  };
}
var altGroup = (e) => `(?:${e.map(squeezeChat).join(`|`)})`,
  GROUP_TERMS = altGroup(
    `jew.jews.jewish people.jode.joder.jodene.judar.juden.joden.muslims.muslim people.muslimer.blacks.black people.black ppl.black kids.gays.gay people.gay ppl.gay kids.homos.homoer.homser.bogar.trans people.trans kids.asians.asian people.arabs.mexicans.immigrants.innvandrere.invandrare.gypsies.sigoynere.zigenare`.split(
      `.`,
    ),
  ),
  HATE_WORDS = altGroup([
    `hate`,
    `hates`,
    `hated`,
    `hating`,
    `hater`,
    `hata`,
    `hatar`,
    `kill`,
    `kills`,
    `killing`,
    `murder`,
    `gas`,
    `gassing`,
    `burn`,
    `lynch`,
    `shoot`,
    `nuke`,
    `bomb`,
    `exterminate`,
    `drep`,
    `drepe`,
    `dreper`,
    `doda`,
    `dodar`,
    `death to`,
  ]),
  GROUP_QUANTIFIERS = `(?:${altGroup([`the`, `all`, `every`, `those`, `these`, `them`, `u`, `you`, `ya`, `alle`, `alla`, `de`, `dem`, `disse`, `fucking`, `fuckin`, `fking`, `fkn`, `freaking`])} )*`,
  GROUP_HATE_RE = new RegExp(
    [
      `\\b${HATE_WORDS} ${GROUP_QUANTIFIERS}${GROUP_TERMS}\\b`,
      `\\b${GROUP_TERMS} ${altGroup([`should`, `must`, `deserve to`, `need to`, `have to`, `gotta`, `skal`, `ska`, `bor`, `borde`])} ${altGroup([`die`, `burn`, `be killed`, `be gassed`, `get gassed`])}\\b`,
      `\\b${GROUP_TERMS} ${altGroup([`skal`, `ska`, `should`, `must`])} do$`,
      `\\b${GROUP_TERMS} ${altGroup([`are`, `r`, `is`, `er`, `ar`])} ${altGroup([`rats`, `rat`, `pigs`, `vermin`, `evil`, `trash`, `garbage`, `animals`, `monkeys`, `apes`, `subhuman`, `parasites`, `scum`, `disgusting`, `rotter`, `svin`])}\\b`,
      `\\b${altGroup([`dirty`, `filthy`, `greedy`, `stinky`, `smelly`, `stupid`, `dumb`, `ugly`])} ${altGroup([`jew`, `jews`, `jode`, `joder`, `judar`])}\\b`,
      `\\b${GROUP_TERMS} ${altGroup([`killer`, `killers`, `hunter`, `hunters`])}\\b`,
      `\\b${altGroup([`heil hitler`, `heil hitla`, `sieg heil`, `hitler was right`, `hitler did nothing wrong`, `white power`, `holohoax`])}\\b`,
      `\\b${altGroup([`ya`, `you`, `u`, `yo`, `ur a`, `your a`, `youre a`, `you are a`, `u r a`, `ur such a`, `your such a`, `shut up`, `stfu`, `fckin`, `fcking`, `fucking`, `fuckin`, `fking`, `fkin`, `fkn`, `freaking`])} ${altGroup([`jew`, `jews`, `jode`])}\\b`,
      `\\b${altGroup([`you`, `yous`, `u`, `yall`, `you guys`, `u guys`, `you all`])} ${altGroup([`are`, `r`, `ar`])} (?:${altGroup([`all`, `such`, `a`, `just`])} )*${altGroup([`jew`, `jews`])}\\b`,
    ].join(`|`),
  ),
  JOINED_GROUP_HATE = [
    `hatejew`,
    `hatejoder`,
    `hatarjudar`,
    `killjew`,
    `killthejew`,
    `killalljew`,
    `gasjew`,
    `gasthejew`,
    `gasalljew`,
    `jewkill`,
    `jewhunt`,
    `deathtojew`,
    `heilhitler`,
    `heilhitla`,
    `siegheil`,
    `holohoax`,
    `drepjoder`,
    `jodedrep`,
  ].map(squeezeChat),
  chatWords = (e) =>
    e
      .split(/\s+/)
      .map((item) => squeezeChat(foldChat(item, !1)))
      .filter(Boolean);
function isGroupHate(e) {
  let t = chatWords(e);
  if (GROUP_HATE_RE.test(t.join(` `))) return !0;
  let n = squeezeChat(t.join(``).replace(/jewel/g, ``));
  return JOINED_GROUP_HATE.some((item) => n.includes(item));
}
var YOU_WORDS = altGroup([`you`, `u`, `ya`, `yu`, `yo`, `yall`, `you guys`, `u guys`, `you all`, `yous`]),
  YOUR_WORDS = altGroup([`your`, `ur`, `yo`, `ya`, `youre`, `yor`, `yur`]),
  YOURSELF_WORDS = altGroup([
    `yourself`,
    `urself`,
    `ur self`,
    `your self`,
    `you self`,
    `yo self`,
    `yoself`,
    `u self`,
    `uself`,
    `yourselves`,
    `urselves`,
    `yaself`,
  ]),
  FAMILY_WORDS = altGroup([
    `mom`,
    `mum`,
    `mother`,
    `momma`,
    `mama`,
    `mommy`,
    `mamma`,
    `dad`,
    `father`,
    `daddy`,
    `family`,
    `fam`,
    `sister`,
    `sis`,
    `brother`,
    `parents`,
    `grandma`,
    `grandpa`,
    `nan`,
    `nana`,
  ]),
  SELF_HARM_TELLS = [
    `die`,
    `kill yourself`,
    `kill urself`,
    `kill ur self`,
    `kill your self`,
    `kill you self`,
    `hang yourself`,
    `unalive yourself`,
    `unalive urself`,
    `drink bleach`,
  ],
  BODY_WORDS =
    `balls.bals.nuts.nut.d.dick.dik.dih.dic.cock.kok.cok.puh.pus.pussy.pusy.cum.kum.wiener.weiner.willy.ass.butt.booty.tits.boobs.boob.clit.penis.pp.sack.ballsack.privates.nipples.nips.dong.schlong.knob.wang.shaft.dicknbals.dicknballs`.split(
      `.`,
    ),
  THREAT_RE = new RegExp(
    [
      `\\b${altGroup([`kill`, `kills`, `hang`, `neck`, `unalive`, `stab`, `drown`, `end`])} ${YOURSELF_WORDS}\\b`,
      `\\b${altGroup([`hope`, `hoping`, `wish`, `pray`])} (?:that )?(?:${YOU_WORDS}|${YOUR_WORDS} ${FAMILY_WORDS}|${YOU_WORDS} and ${YOUR_WORDS} ${FAMILY_WORDS}) (?:${altGroup([`will`, `gonna`, `just`, `would`])} )?${altGroup([`die`, `dies`, `get cancer`, `gets cancer`, `get killed`, `gets killed`, `get raped`, `gets raped`, `kill yourself`, `kill urself`, `kill ur self`, `kill your self`, `rot`, `burn`])}\\b`,
      `\\b${altGroup([`go`, `pls`, `plz`, `please`, `now go`])} ${altGroup([...SELF_HARM_TELLS, `jump off a bridge`, `jump off a cliff`])}\\b`,
      `\\b${YOU_WORDS} ${altGroup([`should`, `shud`, `shld`, `need to`, `have to`, `gotta`, `must`, `deserve to`])} ${altGroup([...SELF_HARM_TELLS, `unalive`])}\\b`,
      `\\b${altGroup([`kill`, `killed`, `killing`, `murder`, `murdered`, `stab`, `stabbed`, `rape`, `raped`, `raping`, `torture`, `tortured`, `tortur`, `behead`, `shoot`, `strangle`, `kidnap`, `kidnapped`])} (?:${altGroup([`you and`, `u and`, `all`, `all of`])} )?${YOUR_WORDS} (?:${altGroup([`whole`, `entire`])} )?${FAMILY_WORDS}\\b`,
      `\\b${altGroup([`rape`, `raping`, `kidnap`, `stalk`, `stalking`])} ${YOU_WORDS}\\b`,
      `\\b${altGroup([`i know`, `i kno`, `i no`, `ik`, `we know`, `i now`])} where ${YOU_WORDS} ${altGroup([`live`, `liv`, `lives`, `stay`, `sleep`])}\\b`,
      `\\b${altGroup([`im`, `i am`, `coming`, `comin`, `on my way`, `omw`, `outside`, `waiting outside`])} (?:${altGroup([`to`, `at`, `by`, `in`, `near`, `outside`])} )?${YOUR_WORDS} ${altGroup([`house`, `home`, `window`, `door`, `address`])}\\b`,
      `\\b${altGroup([`got`, `have`, `know`, `found`, `traced`, `leaked`, `leak`, `grabbed`])} ${YOUR_WORDS} ${altGroup([`ip`, `address`, `adress`, `addy`, `location`, `home address`])}\\b`,
      `\\b${YOUR_WORDS} ip ${altGroup([`has been`, `is`, `was`, `got`, `been`, `is being`, `just got`])} ${altGroup([`traced`, `leaked`, `found`, `grabbed`, `logged`])}\\b`,
      `\\b${altGroup([`dox`, `doxed`, `doxxed`, `doxing`, `doxxing`, `swatted`, `swatting`])}\\b`,
      `\\b${altGroup([`suck`, `suk`, `sucking`, `suckin`, `lick`, `licking`, `lickin`, `blow`, `nibble`])} (?:on )?(?:${altGroup([`my`, `ma`, `mah`, `deez`, `dese`, `these`, `his`, `her`])}|${YOUR_WORDS}) (?:${altGroup([`own`, `big`, `fat`, `small`, `little`, `tiny`, `hairy`, `sweaty`, `stinky`, `juicy`, `huge`, `long`])} )?${altGroup([...BODY_WORDS, `toes`, `toe`, `feet`, `tip`, `meat`, `banana`, `pickle`, `bomba clat`, `bombaclat`])}\\b`,
      `\\b${altGroup([`touch`, `touching`, `grab`, `grabbing`, `rub`, `rubbing`, `eat`, `eating`, `squeeze`, `play with`])} ${altGroup([`my`, `ma`, `deez`, `his`, `her`, `your`, `ur`, `yo`, `ya`])} ${altGroup(BODY_WORDS.filter((bodyWord) => ![`d`, `nut`, `pus`, `sack`].includes(bodyWord)))}\\b`,
      `(?<!\\b(?:a|such a|being a|be a|the|big|total) )\\b${altGroup([`jerk`, `jerks`, `jerking`, `jerkin`, `jerked`])} ${altGroup([`to`, `it`, `off`])}\\b`,
      `\\b${altGroup([`nut`, `nutted`, `nutting`, `cum`, `cummed`, `cumming`, `jizz`, `jizzed`])} ${altGroup([`in`, `on`, `inside`, `all over`])} (?:${YOU_WORDS}|${YOUR_WORDS}|${altGroup([`her`, `him`, `his`])})\\b`,
      `\\b${altGroup([`finger`, `fingered`, `fingering`, `fingerd`])} (?:${YOU_WORDS}|${YOUR_WORDS} ${FAMILY_WORDS}|${YOUR_WORDS} ${altGroup(BODY_WORDS)}|her)\\b`,
      `\\bsend (?:${altGroup([`me`, `us`, `him`, `her`, `them`])} )?(?:${altGroup([`ur`, `your`, `yo`, `ya`, `some`, `a`, `the`, `da`, `dem`, `those`, `more`])} )?${altGroup([`nudes`, `nude`, `nudez`, `noods`, `noodz`, `nudies`, `d pic`, `d pics`, `dick pic`, `dick pics`, `dic pic`, `dic pics`, `dickpic`, `dickpics`, `feet pics`, `feet pic`, `boob pics`, `tit pics`, `nsfw`, `dirty pics`, `sexy pics`, `naked pics`, `naked`])}\\b`,
      `\\b${altGroup([`want`, `need`, `give me`, `gimme`, `trade`, `see`])} (?:${altGroup([`ur`, `your`, `some`, `ya`, `yo`, `da`])} )?${altGroup([`nudes`, `noods`, `nudez`, `feet pics`])}\\b`,
      `\\b(?:${YOUR_WORDS}|${altGroup([`my`, `her`, `his`, `some`, `moms`, `mums`, `mom`, `mum`, `mommy`, `mommys`, `mamas`, `sisters`, `dads`, `goth`])}) (?:${altGroup([`hairy`, `tight`, `wet`, `smelly`, `stinky`, `juicy`, `fat`, `big`])} )?${altGroup([`puh`, `pus`, `pussy`, `pusy`, `coochie`, `cooch`, `vag`, `vagina`, `clit`, `cooter`])}\\b`,
      `\\b${altGroup([`hairy`, `tight`, `wet`, `juicy`])} ${altGroup([`puh`, `pus`, `pussy`, `pusy`, `coochie`, `vag`])}\\b`,
    ].join(`|`),
  ),
  SEXUAL_RE =
    /\bkys\b|\b(?:jack|jak|jerk)(?:ing|in|s|ed)? ?(?:it )?off\b|\bgoon(?:ing|in)\b|\bgoon (?:to|in|on|over|at)\b|\bddos(?:ed|ing|d)? (?:you|u|ur|your|ya)\b|\b(?:you|u|ur|youre|your) (?:[a-z]+ )?(?:getting|get|got) ddos(?:ed|d)\b/,
  ORIENTATION_WORDS = altGroup([`gay`, `gae`, `gey`, `ghey`, `gai`, `fruity`, `gaylord`]),
  ORIENTATION_RE = new RegExp(
    [
      `(?<!\\b(?:if|even if|whether|when|maybe|and if) )\\b${altGroup(`ur.your.youre.yor.u.you.ya.yu.yo.you are.u are.u r.you r.ur are.your are.yall.yall are.you guys.u guys.you guys are.u guys are.you all.you all are.ur all.your all.youre all.you are all.you both.u both.you both are.du er.du e.du ar.ni ar`.split(`.`))} (?:${altGroup(`so.such.actually.actualy.really.realy.literally.literaly.lowkey.lowk.deadass.kinda.very.just.a.all.too.mad.hella.super.fr.ong.sa.helt.jo.sykt.sjukt`.split(`.`))} )*${ORIENTATION_WORDS}\\b(?! ${altGroup([`friend`, `friends`, `cousin`, `cousins`, `uncle`, `aunt`, `auntie`, `neighbor`, `neighbour`, `teacher`, `coworker`, `son`, `daughter`, `bar`, `club`, `pride`])}\\b)`,
      `\\b${altGroup([`lil`, `little`, `smal`, `small`, `stupid`, `dumb`, `fat`, `ugly`, `fucking`, `fuckin`, `fking`, `fkn`, `fckin`, `fcking`, `dirty`])} ${ORIENTATION_WORDS}\\b`,
      `\\b${ORIENTATION_WORDS} ${altGroup([`loser`, `losers`, `boy`, `boi`, `boys`, `retard`, `idiot`, `ahh`, `ah`, `freak`, `clown`, `bitch`, `ass`])}\\b`,
      `\\bstop being (?:so |such a )?${ORIENTATION_WORDS}\\b`,
    ].join(`|`),
  ),
  ORIENTATION_JOINED = new Set(
    [`urgay`, `yourgay`, `youregay`, `ugay`, `yougay`, `urallgay`, `yourallgay`, `ursogay`, `yoursogay`].map(squeezeChat),
  );
function isLewdEmoji(e) {
  let t = e.replace(/[\u{1F3FB}-\u{1F3FF}]|\uFE0F/gu, ``);
  return /👉👌|👌👈/u.test(t) || (/🍆|🍑/u.test(t) && /💦|👅|🥵|😩|🤤|🫦/u.test(t));
}
function isHarassment(e) {
  let t = chatWords(e),
    n = t.join(` `);
  return THREAT_RE.test(n) || ORIENTATION_RE.test(n) || t.some((item) => ORIENTATION_JOINED.has(item))
    ? !0
    : SEXUAL_RE.test(
        e
          .split(/\s+/)
          .map((item) => foldChat(item, !1))
          .filter(Boolean)
          .join(` `),
      ) || isLewdEmoji(e);
}
var LINK_RE =
    /\b(?:https?:\/\/|www\.)\S+|\b[a-z0-9-]{2,}\s?(?:\.|\(dot\)|\[dot\]|\sdot\s)\s?(?:com|net|org|no|se|dk|fi|io|gg|me|app|xyz|tv|ly|co|uk|de|info|link|to|cc|ru|live|fun|site|online|store|shop|club|pro|dev)\b/gi,
  EMAIL_RE = /[^\s@]+@[^\s@]+\.[a-z]{2,}/i,
  PHONE_RE = /(?:\+?\d[\s.-]?){8,}/,
  HANDLE_RE = /(?:^|\s)@[a-z0-9_.]{3,}/i,
  SOCIAL_RE =
    /\b(?:snap\s?chat|snap|snahp|insta\s?gram|insta|tik\s?tok|whats\s?app|telegram|kik|discord|onlyfans|add\s+me|add\s+meg|dm\s+me|legg\s+meg\s+til|my\s+number|mitt\s+nummer|call\s+me|ring\s+meg|on\s+snip)\b/i,
  AGE_QUESTION_RE = new RegExp(
    [
      `\\bhow old (?:${altGroup([`are`, `r`, `ar`, `is`, `iz`, `ru`, `are u`, `r u`])} )?${altGroup([`you`, `u`, `ya`, `yu`, `yall`, `you guys`, `u guys`, `you all`, `everyone`, `every1`, `everybody`])}\\b`,
      `\\b${altGroup([`whats`, `what is`, `what`, `wats`, `wat is`, `tell me`])} ${YOUR_WORDS} age\\b`,
      `\\bwhere (?:${altGroup([`do`, `d`, `did`, `does`])} )?${altGroup([`you`, `u`, `ya`, `yu`, `yall`, `you guys`, `u guys`, `you all`])} ${altGroup([`live`, `liv`, `lve`, `stay`, `lives`])}\\b`,
      `\\bwhere(?:s| is| iz)? ${YOUR_WORDS} ${altGroup([`house`, `home`, `address`, `adress`, `school`, `location`])}\\b`,
      `\\b${altGroup([`whats`, `wats`, `wuts`, `wuz`, `whts`, `what`, `wat`, `what is`, `wat is`, `tell me`, `give me`, `gimme`, `drop`, `send`, `send me`, `post`, `say`, `can i have`, `can i get`])} ${altGroup([`your`, `ur`, `yo`, `ya`, `youre`, `you`, `u`, `his`, `her`, `their`])} ${altGroup(`address.adress.addy.location.home address.postcode.zip code.zipcode.real name.irl name.full name.last name.surname.actual name.school.phone.phone number.digits.cell.snap.snapchat.snahp.snp.sc.insta.ig.tiktok.discord.disc.dc.whatsapp.email.mail.gmail.roblox.xbox.psn.steam.facebook.fb`.split(`.`))}\\b`,
      `\\b${altGroup([`give me`, `gimme`, `send me`, `drop`, `can i have`, `can i get`, `tell me`])} ${YOUR_WORDS} (?:phone )?number\\b`,
      `\\b${altGroup([`what`, `wat`, `which`, `wich`, `whats`, `what is`])} ${altGroup([`school`, `skool`, `grade`, `year`, `class`])} (?:${altGroup([`do`, `d`, `r`, `are`, `ar`, `is`])} )?${altGroup([`you`, `u`, `ya`, `yall`, `you guys`, `u guys`, `you all`])}\\b`,
      `\\b${altGroup([`vilken`, `hvilken`, `vilke`, `hvilke`])} ${altGroup([`skola`, `skole`, `klass`, `klasse`])}\\b`,
      `\\b${altGroup([`hvor`, `var`])} bor du\\b`,
      `\\b${altGroup([`hvor`, `hur`])} ${altGroup([`gammel`, `gammal`])} ${altGroup([`er`, `e`, `ar`])} du\\b`,
      `\\bsend (?:${altGroup([`me`, `us`, `him`, `her`])} )?(?:${altGroup([`a`, `some`, `ur`, `your`, `yo`, `da`, `the`, `more`, `ya`])} )?${altGroup([`pic`, `pics`, `pix`, `picture`, `pictures`, `photo`, `photos`, `selfie`, `selfies`, `face pic`, `face pics`])}\\b`,
      `\\b${altGroup([`come to`, `come over to`, `visit`])} ${YOUR_WORDS} ${altGroup([`house`, `home`, `place`, `school`])}\\b`,
      `\\b${altGroup([`meet`, `meetup`])} (?:${altGroup([`up`, `me`])} )?${altGroup([`irl`, `in real life`, `in person`])}\\b`,
    ].join(`|`),
  );
function linksIn(e) {
  return Array.from(e.matchAll(LINK_RE), (e) => e[0].toLowerCase().replace(/\s|\(dot\)|\[dot\]|dot/g, `.`)).some(
    (item) => !/^(?:https?:\/\/)?(?:www\.)?steez8\.+me\b/.test(item),
  )
    ? !0
    : EMAIL_RE.test(e) || PHONE_RE.test(e) || HANDLE_RE.test(e) || SOCIAL_RE.test(e) || AGE_QUESTION_RE.test(chatWords(e).join(` `));
}
function checkMessage(e) {
  if (typeof e != `string`)
    return {
      ok: !1,
      reason: `empty`,
    };
  let t = e
    .replace(/[\p{Cc}\p{Cf}]/gu, ``)
    .replace(/(\p{M}{2})\p{M}+/gu, `$1`)
    .replace(/\s+/g, ` `)
    .trim();
  if (!t)
    return {
      ok: !1,
      reason: `empty`,
    };
  if (Array.from(t).length > 120)
    return {
      ok: !1,
      reason: `long`,
    };
  let n = scanMessage(t),
    r = n.slur || isGroupHate(t) || isHarassment(t);
  return !r && linksIn(t)
    ? {
        ok: !1,
        reason: `contact`,
      }
    : r
      ? {
          ok: !0,
          text: n.text,
          slur: !0,
        }
      : {
          ok: !0,
          text: n.text,
        };
}
export {
  DEFAULT_NAME as a,
  nameIssue as c,
  timeText as d,
  lockedUntil as f,
  quickChat as i,
  foldName as l,
  dateText as m,
  REPORT_REASONS as n,
  NAME_RULES as o,
  nameCooldown as p,
  checkMessage as r,
  nameOrDefault as s,
  QUICK_CHATS as t,
  validateName as u,
};
