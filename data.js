const customDays = {
  1: {
    image: "img/1.jpg",
    title: "První adventní den",
    text: "Vítej ve svém adventním kalendáři! Místo čokoládiček tady ale najdeš vzpomínky, které můžou být dokonce i sladší! Jestli to bude správně fungovat, tak se ti každý den odemkne jedna vzpomínka. Takže tady nejde podvádět a vyjíst si kalendář na celý advent dopředu. Zpětně ale budou odemčené a můžeš se k nim vracet. Tak zase zítra :*"
  },
  2: {
    image: "img/2.jpg",
    title: "Druhý den",
    text: "Tohle je asi první naše společná fotka, vtipný. Byl to tak trochu spontánní výlet s Milim, ale chtěl jsem tě v tu dobu hrozně vidět. Byl to boží týden! Vůbec jsem na začátku nevěděl, jestli se po Athénách vůbec budeme vídat, ale tady tady už jsem si byl jistej a byl jsem v tom až po uši. Rád bych se tam s tebou zas někdy vrátil na rande na rooftopu."
  },
  3: {
    image: "img/3.jpg",
    title: "Třetí den",
    text: "První jídlo v našem bytě. Neskutečně to letí a už tady budeme bydlet 3 roky :o Byl to první byt, na který jsme se byli podívat a hned to klaplo. Vím, že jsem přemýšlel, jestli to není moc rychlý, ale po tom co jsme spolu bydleli na kolejích jsem se toho vůbec nebál a byl jsem rád."
  },
  4: {
    image: "img/4.jpg",
    title: "Čtvrtý den",
    text: "Náš první výlet letadlem na capuccino do Bari! Slunce. Moře. Nejlepší focaccia. Od tý doby jsme toho docela pocestovali co? Hrozně mě to vždycky s tebou baví a těším se, až spolu zase někam vyrazíme (třeba do tý Indonésie)."
  },
  5: {
    image: "img/5.jpg",
    title: "Pátý den",
    text: "Vždycky jsem chtěl na vodu s partou, protože mám rád tu vodáckou atmosféru. Byl jsem sice předtím nervózní, protože jsem všechny viděl předtím asi jen jednou, ale byl to super zážitek."
  },
  6: {
    image: "img/6.jpg",
    title: "Druhá adventní neděle",
    text: "Před vodou jsme vytáhli ovečku do Rakouska. Kempování, hory, jezera, všechno co mám rád. Byl jsem tam rok předtím, když jsi byla na Kypru, volal s tebou u Mondsee a říkal jsem si, že tě sem musím vzít. Výšlap na Schafberg za ten štrůdl s vanilkovým přelivem stál a ty propršený dny za tu dovču taky. Taky jsme kousek stopovali a podívali se k pánovi na farmu."
  },
  7: {
    image: "img/7.jpg",
    title: "Sedmý den",
    text: "text"
  },
  8: {
    image: "img/8.jpg",
    title: "Osmý den",
    text: "text"
  },
  9: {
    image: "img/9.jpg",
    title: "Devátý den",
    text: "text"
  },
  10: {
    image: "img/10.jpg",
    title: "Desátý den",
    text: "text"
  },
};

const calendarData = Array.from({ length: 24 }, (_, i) => {
  const day = i + 1;
  return {
    day,
    image: customDays[day]?.image || `img/${day}.jpg`,
    title: customDays[day]?.title || `Den ${day}.`,
    text: customDays[day]?.text || `Připravuji překvapení pro ${day}. prosince...`
  };
});