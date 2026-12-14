// MENU DEL RISTORANTE
// Incolla qui, fra gli apici, l'indirizzo del foglio Google pubblicato come CSV (vedi LEGGIMI.txt).
const FOGLIO_GOOGLE = '';

// Copia di riserva: si vede subito, e resta se il foglio Google non risponde.
const MENU_RISERVA = `Sezione,Piatto,Descrizione,Prezzo,Allergeni,Disponibile,In home
Antipasti,Crostone del Cochino,"Uno con lardo di Colonnata, uno al fegatino",13,,sì,
Antipasti,Tortino di verdure con crema di parmigiano,"Verdure di stagione, uova, formaggio, sale e pepe",12,,sì,
Antipasti,Tagliere del Cochino,"Affettati misti con coccole, formaggio e miele",13,,sì,
Antipasti,Tartare di manzo,Tritata al coltello con uovo cotto a bassa temperatura,14,,sì,
Antipasti,Coccole e prosciutto,Coccole fritte con prosciutto e stracchino,10,,sì,
Antipasti,Mousse di baccalà su crostone,Baccalà mantecato su crostone grigliato con olio all'aglio,12,,sì,
Antipasti,Tartare di gamberi,Tritati al coltello con spezie di stagione e frutti di bosco,15,,sì,
Primi,Pici al ragù di cinta,"Pasta fresca, ragù bianco",12,,sì,sì
Primi,Tortello tricolore,"Ripieno di pappa al pomodoro, con burrata e granella di pistacchi",12,,sì,
Primi,Pacchero al ragù d'anatra,"Pasta fresca, ragù rosso",13,,sì,
Primi,Spaghetto alle vongole,Pasta fresca con vongole veraci,15,,sì,
Primi,Tagliatelle al gambero,Pasta fresca con pomodorini ciliegino e gamberi,15,,sì,
Secondi,Bistecca su costola,Carne italiana,50 al kg,,sì,sì
Secondi,Bistecca su filetto,Carne italiana,60 al kg,,sì,
Secondi,Tagliata di manzo,,18,,sì,
Secondi,Filetto di manzo,"Griglia, pepe verde, gorgonzola, aceto balsamico, in umido con olive",25,,sì,
Secondi,Tartare di manzo 200 g,Con quenelle al pecorino,20,,sì,
Secondi,Tagliata di petto d'anatra all'arancia,Con ristretto all'arancia,16,,sì,
Secondi,Fritto misto,"Calamari, gamberi e verdure di stagione",18,,sì,
Secondi,Filetto d'orata all'isolana,"Gratinato con patate, pomodorini e cipolla",15,,sì,
Contorni,Patate fritte,,5,,sì,
Contorni,Patate arrosto,,5,,sì,
Contorni,Insalata mista,,5,,sì,
Contorni,Verdure del giorno,,5,,sì,
Contorni,Fagioli al fiasco,,5,,sì,
Speciali,Tagliere di cervo,"Salame e prosciutto di cervo, pecorino senese",15,,sì,
Speciali,Pacchero al ragù di scampi,Con crema di burrata e tartufo nero,15,,sì,
Speciali,Risotto con crema di baccalà,E bottarga di muggine,15,,sì,
Speciali,Baccalà alla mediterranea,"Con pomodorini, olive e capperi",15,,sì,
Speciali,Zuppetta di polpo,Con crostone grigliato,15,,sì,
Pizze,Margherita,"Olio al basilico fresco, pomodoro, fior di latte",8,,sì,
Pizze,Marinara,"Pomodoro, aglio, capperi, olio, origano e prezzemolo",9,,sì,
Pizze,Napoli,"Mozzarella, pomodoro, acciughe e capperi",9,,sì,
Pizze,Ai 4 formaggi,"Mozzarella, gorgonzola, grana e pecorino",10,,sì,
Pizze,Calzone classico,"Pomodoro, mozzarella e prosciutto cotto",10,,sì,
Pizze,Vegetariana,"Pomodoro, mozzarella, melanzane, zucchini, peperoni",12,,sì,
Pizze,Calabrese,"Pomodoro, mozzarella, spianata calabra",12,,sì,
Pizze,Ricca,"Mozzarella, burrata, mortadella, granella di pistacchi",12,,sì,
Pizze,Baccalà,"Impasto 7 cereali, mozzarella, crema di ceci e mousse",15,,sì,
Pizze,Panuozzo,"Pane arabo, lampredotto e salsa verde",10,,sì,
Pizze,Primavera,"Pomodorini, crudo e rucola",11,,sì,
Pizze,Gambero,"Impasto alla curcuma, gamberi, zucchine, mozzarella, pomodorini",14,,sì,
Pizze,Golosa,"Mozzarella, gorgonzola, pere, speck",12,,sì,
Pizze,La Greca,"Impasto alla curcuma, peperoni, olive nere, cipolle e feta",12,,sì,
Pizze,Tartare di carne,"Tartare di manzo, sale, pepe, olio, mozzarella",14,,sì,
Pizze,Tartare di pesce,"Tartare di gamberi, scorza di lime, olio, mozzarella",15,,sì,
Dolci,Nuvola golosa,Cestino di pasta biscottata con crema di frutti di bosco,7,,sì,
Dolci,Tiramisù del Cochino,"Crema al mascarpone, savoiardi e cacao in polvere",7,,sì,
Dolci,Millefoglie scomposta,Pasta sfoglia con crema chantilly e frutti di bosco,7,,sì,
Dolci,Cheesecake basca,"Con salsa di frutta fresca, caramello o cioccolato",7,,sì,
Dolci,Tagliata di frutta con gelato,,7,,sì,
Dolci,Cantucci e vinsanto,I dolci li facciamo noi,7,,sì,sì
`;

function leggiCSV(testo) {
  const righe = []; let riga = [], campo = '', dentro = false;
  for (let i = 0; i < testo.length; i++) {
    const c = testo[i];
    if (dentro) { if (c === '"') { if (testo[i + 1] === '"') { campo += '"'; i++; } else dentro = false; } else campo += c; }
    else if (c === '"') dentro = true;
    else if (c === ',') { riga.push(campo); campo = ''; }
    else if (c === '\n') { riga.push(campo); righe.push(riga); riga = []; campo = ''; }
    else if (c !== '\r') campo += c;
  }
  if (campo || riga.length) { riga.push(campo); righe.push(riga); }
  return righe;
}

const norma = s => (s || '').trim().toLowerCase().replace('ì', 'i');

// Restituisce i piatti da mostrare. Lista vuota se il testo non e' un menu valido.
function leggiMenu(testo) {
  const [testa = [], ...righe] = leggiCSV(testo.replace(/^\uFEFF/, ''));
  const col = n => testa.findIndex(t => norma(t) === n);
  const [iS, iP, iD, iE, iA, iV, iH] = ['sezione', 'piatto', 'descrizione', 'prezzo', 'allergeni', 'disponibile', 'in home'].map(col);
  if (iS < 0 || iP < 0 || iE < 0) return [];
  const v = (r, i) => (r[i] || '').trim();
  return righe.filter(r => v(r, iS) && v(r, iP) && norma(r[iV]) !== 'no').map(r => ({
    sezione: v(r, iS), piatto: v(r, iP), descrizione: v(r, iD), prezzo: v(r, iE).replace(/€/g, '').trim().replace(/^(\d+(?:[.,]\d+)?)/, '$1 €'),
    allergeni: v(r, iA), home: norma(r[iH]) === 'si',
  }));
}

if (typeof module !== 'undefined') module.exports = { leggiMenu, MENU_RISERVA };
else {
  const el = (tag, testo, classe) => { const e = document.createElement(tag); if (testo) e.textContent = testo; if (classe) e.className = classe; return e; };
  const voce = p => {
    const li = el('li'), sx = el('span');
    sx.append(el('b', p.piatto));
    if (p.descrizione) sx.append(el('small', p.descrizione));
    if (p.allergeni) sx.append(el('small', 'Allergeni: ' + p.allergeni));
    li.append(sx, el('i', p.prezzo));
    return li;
  };
  const disegna = piatti => {
    const casa = document.getElementById('menu-home'), carta = document.getElementById('carta-piatti');
    if (casa) casa.replaceChildren(...piatti.filter(p => p.home).map(voce));
    if (!carta) return;
    const sezioni = [...new Set(piatti.map(p => p.sezione))];
    carta.replaceChildren(...sezioni.map((s, i) => {
      const box = el('section'), ul = el('ul', '', 'menu');
      box.id = 'sez-' + i;
      ul.append(...piatti.filter(p => p.sezione === s).map(voce));
      box.append(el('h2', s), ul);
      return box;
    }));
    document.getElementById('carta-indice').replaceChildren(...sezioni.map((s, i) => { const a = el('a', s); a.href = '#sez-' + i; return a; }));
  };
  disegna(leggiMenu(MENU_RISERVA));
  if (FOGLIO_GOOGLE) fetch(FOGLIO_GOOGLE).then(r => r.ok ? r.text() : Promise.reject(r.status)).then(t => {
    const piatti = leggiMenu(t);
    if (piatti.length) disegna(piatti); else console.warn('Foglio Google non valido: resta il menu di riserva.');
  }).catch(e => console.warn('Foglio Google non raggiungibile: resta il menu di riserva.', e));
}
