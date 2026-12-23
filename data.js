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
    text: "Tohle léto jsme jeli taky na dovolenou s Dvorákama. Nebylo to úplně poprvé co jste se potkali? Vyšlápli jsme si na Praděd, podívali se na Dlouhý stráně a zahráli si laser game v Šumperku. Byl jsem rád, že jsi jela se mnou, líbilo se mi, jak se s nimi hned bavíš a bylo to moc fajn.            P.S.: Držím palce na pohovor!."
  },
  8: {
    image: "img/8.jpg",
    title: "Osmý den",
    text: "Začali jsme venčit v Doksech a přemýšlet o pejskovi. Vzali jsme na procházku Arthura a tím to začalo. Už nad ním jsme přemýšleli, ale husky do bytu? Potom nám dali Tonyho, nad kterým už jsme vážně přemýšleli, byl boží. Vzali jsme ho asi dvakrát i na výlet a koupili mu pelíšek, ale pořád tam bylo něco, proč jsme si tím nebyli úplně jistý. Hlavně asi to, že se nemusel se psama a člověk ho tak tak udržel když na ně startoval, nebo chtěl lovit. Doufám, že se mají teď někde jinde oba dobře."
  },
  9: {
    image: "img/9.jpg",
    title: "Devátý den",
    text: "Tohle byl můj první den u mých nových páníčků. To jsem se jich ještě docela bála a snažila jsem se neusnout, aby mě zase nikam dlouho nevezli. Všude na podlaze ležely nějaký směšný bílý koberečky a ležela jsem na pelíšku, kam bych se vešla tak pětkrát. Rychle jsem si na ně zvykla, protože mi dávali dobrůtky do mističky. Na oplátku, že se o mě starali, jsem jim ty koberečky nepočůrala. Nejdivnější na tom bylo, že mluvili nějakou jinou řečí, který jsem skoro nerozuměla. Dokonce mi říkali jinak než jsem se doteď jmenovala. Od tý doby jsme toho spoustu zažili a taky jeli na nějaký dovolený. Je s nima celkem sranda, hlavně když je můžu kousat a štěkat na ně. Teď tu vedle páníčka ležím na gauči, on mě drbe za uchem a já si říkám, že se mám báječně!" 
  },
  10: {
    image: "img/10.jpg",
    title: "Desátý den",
    text: "Ještě nikdy jsem nebyl takhle dlouho v zahraničí. Ještě nikdy jsem nebyl takhle dlouho bez tebe. Pokud to teda počítám od toho, odkdy jsme spolu. Byl to skvělej pocit se vrátit za tebou i jen na pár dní. Jela jsi za mnou přes půl republiky. Udělali jsme si z toho výlet do Ostravy a bylo to moc fajn... teda až na to píchlý kolo. Pak jsme si to ale vynahradili top snídaní a cestou se ještě stavili na Bouzově. Vůbec se mi nechtělo zpátky, ale věděl jsem, že už jsem v půlce a že to celkem rychle utíká. A taky jsem se mohl těšit až ty přiletíš za mnou do Girony."
  },
  11: {
    image: "img/11.jpg",
    title: "Jedenáctý den",
    text: "A tady už jsi přiletěla za mnou! Tentokrát jsem na letišti čekal já na tebe. A byl to hezkej pocit. Vždycky jsem lehce nervózní a těším se až tě obejmu. Udělali jsme si výlet do Barcelony, na Montserrat, ale taky k moři a procházky po Gironě. Konečně zase po chvíli spolu."
  },
  12: {
    image: "img/12.jpg",
    title: "Dvanáctý den",
    text: "Další výlet do hor. Tentokrát do Slovinska a už ve třech. Půjčili jsme si auto našich a že v tom zkusíme spát. I s Lesie. No a ono to bylo překvapivě pohodlný. Počasí jsme měli zase proměnlivý jako v Rakousku a začalo to pěkným slejvákem večer na pizze. Jeden den nám dokonce pršelo celej, tak jsme si vzali i ubytko. Jinak bylo ale hezky, dokonce na koupačku asi tak v pětistupňový vodě. Highlight byl hike na chatu v sedle, kam jsme ani nevěděli, jestli dojdeme. Pod vrcholem byla celkem přísná cesta s řetězema a schůdkama, ale Lesie jsme podceňovali zbytečně a zapomněli, že v minulým životě byla horská koza. Mám tyhle výlety rád a zbožňuju, že se mnou jedeš i když spíme v autě nebo ve stanu. Když teda není v tom autě total kosa, ale o tom až příště."
  },
  13: {
    image: "img/13.jpg",
    title: "Třetí adventní neděle",
    text: "Tohle byl zážitek!! Sice jsem o tom možná někdy mluvil, ale nikdy jsem si nebyl jistý, že bych do toho fakt šel. To samý bungee jump. Takže to byl celkem odvážnej dárek. Ale skvělej!! Ten pocit koukat pod sebe do tří kilometrů prázdnoty a pak skočit…"
  },
  14: {
    image: "img/14.jpg",
    title: "Čtrnáctý den",
    text: "Tohle byl skvělej silvestr! A nemyslím jen ten večer, ale oba dny. Na samotě s kamarády, zasypaní sněhem. Deskovky, sauna, vířivka a chlazení ve sněhu. Prošvihnutej odpočet a ospalý ráno. A co budeme dělat letos?"
  },
  15: {
    image: "img/15.jpg",
    title: "Patnáctý den",
    text: "A tady je vzpomínka na naši další cestu. Tentokrát hodně daleko.. Bylo to poprvé, co jsem byl mimo Evropu a co jsem letěl letadlem přes noc. Vždycky si vybavím ten moment, kdy nás vyhodil Grab ve špinavý uličce uprostřed old town a my jsme si řekli OH SHIT. Jako teleport do jinýho světa. Dali jsme si první Pho a od tý doby už jsme neměli k jídlu nic špatnýho. Dokonce sis oblíbila Bum Bo Nam Bo. Začali jsme v Ninh Binhu na skútrech, spali jsme na výletní lodi, jeli jsme do hor na Ha Giang loop a ztráceli jsme se v uličkách Hanoje. Taky jsme spolu poprvé zkusili surf. Mám na to fakt pěkný vzpomínky a s tebou to bylo boží!"
  },
  16: {
    image: "img/16.jpg",
    title: "Šestnáctý den",
    text: "Tak ještě zpět k tomu Vietnamu. Highlight celýho tripu byl Ha Giang loop. Vietnam byl úplně jinej svět, ale Ha Giang byl ještě další level. Projíždět na motorce krásný odlehlý hory s políčky rýže a kukuřice v kontrastu s chudými vesnicemi, kde všichni choděj bosi a obdělávaj si pár metrů čtverečných svýho políčka je silnej zážitek. Jeli jsme v malý skupince travellerů (ne turistů) a přespávali jsme na místech, která by nás jinak ani nenapadlo navštívit. Ochutnali jsme zas něco nového, a poslední den jsme jedli v bistru, kam by se člověk skoro bál i vkročit. Jen jsme asi byli už na to vše zvyklí. Potkávali jsme cestou děti, který šli několik kilometrů do kopce ze školy, staré paní, které nesly tolik dříví, že ani přes tu kupu nebyly vidět, nebo nádrže na vodu, který ani nechápu jak si hodily na záda. Člověk si pak uvědomí, v jak odlišným světě žije a na chvíli se jeho problémy rozplynou a scvrknou v úplně nevýznamný maličkosti. Kéž by tohle vydrželo o trochu víc, nebo i změnilo pohled na ten uspěchanej svět tady v Evropě. Byl to neskutečnej zážitek se vším všudy. A to jsem nemluvil o tom, že jsme ani nevěděli, jestli nás vyzvedne bus na pochybný zastávce v Hanoji s hodinovým zpožděním a jestli týpek co opakoval DUFEK MONEY, MONEY MONEY MONEY nás vezme i cestou zpět. Je až fascinující co všechno v tom chaosu funguje."
  },
  17: {
    image: "img/17.jpg",
    title: "Sedmnáctý den",
    text: "Zjistil jsem, že fotky, na kterých jsme spolu, nebo fotky, kde jsi aspoň ty mám skoro jenom z výletů a dovolených. Takže další vzpomínka opět o výletu. Tentokrát to bylo ale napůl pracovní. Stihli jsme si ale udělat výlety po okolí. Do Bergama, který bylo krásný, k jezerům Como a Garda, u kterých jsme byli asi v ne moc zajímavých městečkách a do Verony, která byla zase parádní. Se snídaní v pekárně a takovouhle pizzoškou k obědu."
  },
  18: {
    image: "img/18.jpg",
    title: "Osmnáctý den",
    text: "Další dovča s Dvorákama. Tentokrát na celý týden. Přes den nějaké ty výlety a večery propařený při Bangu. Grilování, pinpongový turnaj a humor klasicky občas až moc lowkey. Měli jsme parádní počasí, takže byla i koupačka s paddleboardem. Musím říct, že ta chata ale má něco do sebe. Není to to naše klasický cestování a objevování, ale dost si takhle odpočinu. Bylo to letos moc fajn."
  },
  19: {
    image: "img/19.jpg",
    title: "Devatenáctý den",
    text: "Opět spolu na svatbě. Byla to naše čtvrtá, kde jsme byli spolu a letos jsme dokonce stihli hned dvě po sobě. Připravovali jsme i program, jako tenkrát na bráchový, ale povedlo se nám to. Vždycky mi přijde škoda, jak ty svatební dny tak utečou. Byl to ale moc hezký den."
  },
  20: {
    image: "img/20.jpg",
    title: "Čtvrtá adventní neděle",
    text: "A tady jsme si byli převzít byt. Nevím, co to bylo za náhodu, nebo smůlu, ale když mi Borůvka volal, že se nám provrtali do bytu, celkem ve mně hrklo. Naštěstí se to ale rychle vyřešilo a my jsme do týdne už měli prohlídky a dokonce jsme i vybrali nájemce. Byl to celkem velkej krok ho koupit, ale tak nějak jsem si tím byl po celou dobu toho zařizování jistej a jsem rád, že jsme do toho šli."
  },
  21: {
    image: "img/21.jpg",
    title: "Dvacátý první den",
    text: "Dnešní čokoládička bude místo vzpomínky malé přáníčko, protože máš narozeninyy! A chci ti popřát všechno krásné v životě, hodně zdravíčka, mnohem více dnů s úsměvem, než těch bez něj, strávené s lidmi které máš ráda a ať tě ani já, ani Lesinka nezlobíme. Dnešní den si užij a uvidíme se večer :*"
  },
  22: {
    image: "img/22.jpg",
    title: "Dvacátý druhý den",
    text: "Naše zatím poslední dovča. Dolomity. Dlouho jsme o tom mluvili a každý rok odkládali, až jsme tak trochu spontánně vyrazili. Měli jsme slibnou předpověď a bylo fakt krásně. S tím je ale spojená kosa v noci a spaní v autě bylo náročnější než ve Slovinsku. Všude tam jsou tak boží místa a my jsme navštívili jen maličkou část. Seceda, Tre Cime, Cinque Torri. Každý den jsme chodili na poměrně náročný túry až toho Lesie měla plný zuby :D Je to ale náš parťák do hor!"
  },
  23: {
    image: "img/23.jpg",
    title: "Dvacátý třetí den",
    text: "Tohle je úplně první fotka, která má v sobě vzpomínku spojenou s tebou. POřád se mi vybaví ty pocity, když jsme stáli na Ještědu nad tou mlhou a koukali na město, co prosvítá skrz. Naše randíčka v autě, na kolejích, ranní "čaj" a večerní procházka pro balíček do špatnýho Zboxu. Tenkrát v BB jsem netušil, jak se mi změní život. Když jsme pak prokecali noc do dvou do rána, říkal jsem si, jak si rozumíme a že chci s tebou trávit co nejvíc času, než mi odletíš do Athén. V tu dobu jsem ještě nevěděl, že za tebou poletím a že se budeš vracet za mnou. Jsem rád, že jsme na sebe počkali. Miluju tě <3"
  },
  24: {
    image: "img/24.jpg",
    title: "Štědrý den",
    text: "A jsme u konce. Letos ten advent nějak utekl... Jak se ti líbil adventní kalendář? Užij si Štědrý den a moc se na tebe těším až přijedeš za mnou :*"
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