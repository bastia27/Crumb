// CRUMB — database alimenti precaricato.
// Valori per 100 g di parte edibile (fonti: tabelle CREA / USDA, arrotondati).
// carboidrati_totali e fibra in g: i carboidrati NETTI (totali − fibra) non si scrivono, li calcola l'app. na = sodio in mg.
// unita: grammi per misura casalinga specifica dell'alimento (sovrascrive i default).
'use strict';

const ALIMENTI_BASE = [
  // — Carne bianca
  { id: 'pollo', nome: 'Petto di pollo', alias: ['pollo', 'petto pollo', 'petto di pollo', 'filetti di pollo', 'filetto di pollo', 'straccetti di pollo', 'bocconcini di pollo', 'fettine di pollo', 'fettina di pollo', 'pollo a cubetti', 'petti di pollo'], kcal: 100, p: 23.3, carboidrati_totali: 0, fibra: 0, na: 60, porz: 150, tag: ['carne-bianca'], unita: { fetta: 100 } },
  { id: 'tacchino', nome: 'Fesa di tacchino', alias: ['tacchino', 'fesa tacchino', 'petto di tacchino', 'fettine di tacchino', 'fettina di tacchino', 'straccetti di tacchino', 'bocconcini di tacchino'], kcal: 107, p: 24, carboidrati_totali: 0, fibra: 0, na: 50, porz: 150, tag: ['carne-bianca'], unita: { fetta: 100 } },
  { id: 'uova', nome: 'Uova', alias: ['uovo', 'uova', 'uova intere'], kcal: 128, p: 12.4, carboidrati_totali: 0, fibra: 0, na: 137, porz: 110, tag: [], unita: { pezzo: 55 } },
  { id: 'albume', nome: 'Albume', alias: ['albume', 'albumi', 'chiara d uovo'], kcal: 43, p: 10.7, carboidrati_totali: 0.7, fibra: 0, na: 179, porz: 100, tag: [], unita: { pezzo: 33 } },

  // — Pesce
  { id: 'merluzzo', nome: 'Merluzzo', alias: ['merluzzo', 'nasello', 'baccala dissalato'], kcal: 71, p: 17, carboidrati_totali: 0, fibra: 0, na: 77, porz: 200, tag: ['pesce'] },
  { id: 'platessa', nome: 'Platessa', alias: ['platessa', 'filetti di platessa'], kcal: 86, p: 18.8, carboidrati_totali: 0, fibra: 0, na: 100, porz: 200, tag: ['pesce'] },
  { id: 'branzino', nome: 'Branzino', alias: ['branzino', 'spigola'], kcal: 97, p: 18.4, carboidrati_totali: 0, fibra: 0, na: 70, porz: 250, tag: ['pesce'] },
  { id: 'orata', nome: 'Orata', alias: ['orata'], kcal: 121, p: 19.7, carboidrati_totali: 0, fibra: 0, na: 70, porz: 250, tag: ['pesce'] },
  { id: 'sgombro', nome: 'Sgombro', alias: ['sgombro', 'maccarello'], kcal: 170, p: 17, carboidrati_totali: 0, fibra: 0, na: 100, porz: 200, tag: ['pesce', 'pesce-azzurro'] },
  { id: 'alici', nome: 'Alici fresche', alias: ['alici', 'acciughe', 'acciuga', 'alice'], kcal: 96, p: 16.8, carboidrati_totali: 1.5, fibra: 0, na: 104, porz: 150, tag: ['pesce', 'pesce-azzurro'] },
  { id: 'sardine', nome: 'Sardine', alias: ['sardine', 'sarde', 'sardina'], kcal: 129, p: 20.8, carboidrati_totali: 0, fibra: 0, na: 100, porz: 150, tag: ['pesce', 'pesce-azzurro'] },
  { id: 'salmone-affumicato', nome: 'Salmone affumicato', alias: ['salmone affumicato', 'affumicato'], kcal: 147, p: 25.4, carboidrati_totali: 0, fibra: 0, na: 1880, porz: 100, tag: ['pesce', 'processato'], unita: { fetta: 15, confezione: 100 } },
  { id: 'salmone', nome: 'Salmone fresco', alias: ['salmone', 'salmone fresco', 'trancio di salmone', 'salmone norvegese', 'filetto di salmone', 'tartare di salmone'], kcal: 185, p: 20, carboidrati_totali: 0, fibra: 0, na: 59, porz: 150, tag: ['pesce'] },
  { id: 'tonno-naturale', nome: 'Tonno al naturale', alias: ['tonno', 'tonno al naturale', 'tonno in scatola'], kcal: 103, p: 23.3, carboidrati_totali: 0, fibra: 0, na: 320, porz: 80, tag: ['pesce', 'processato'], unita: { scatoletta: 56 } },
  { id: 'gamberi', nome: 'Gamberi', alias: ['gamberi', 'gamberetti', 'mazzancolle', 'gamberoni', 'gambero rosso', 'code di gambero'], kcal: 71, p: 13.6, carboidrati_totali: 0.9, fibra: 0, na: 146, porz: 150, tag: ['pesce'] },

  // — Carne rossa
  { id: 'macinato-manzo', nome: 'Macinato di manzo', alias: ['macinato', 'macinato di manzo', 'carne macinata', 'hamburger', 'burger', 'hamburger di scottona', 'hamburger di manzo', 'scottona', 'macinato di scottona'], kcal: 176, p: 20, carboidrati_totali: 0, fibra: 0, na: 66, porz: 150, tag: ['carne-rossa'] },
  { id: 'manzo', nome: 'Manzo magro (bistecca)', alias: ['manzo', 'bistecca', 'bistecca di manzo', 'fettina di manzo', 'fettina', 'fesa di manzo', 'girello', 'girello di manzo', 'noce di manzo', 'scamone', 'sottofesa', 'carne di manzo', 'manzo magro', 'carpaccio crudo'], kcal: 129, p: 21.5, carboidrati_totali: 0, fibra: 0, na: 60, porz: 180, tag: ['carne-rossa'], unita: { fetta: 120 } },

  // — Salumi (processati)
  { id: 'bresaola', nome: 'Bresaola', alias: ['bresaola'], kcal: 151, p: 32, carboidrati_totali: 0.4, fibra: 0, na: 1597, porz: 60, tag: ['carne-rossa', 'processato'], unita: { fetta: 8 } },
  { id: 'crudo', nome: 'Prosciutto crudo', alias: ['crudo', 'prosciutto crudo', 'prosciutto'], kcal: 224, p: 25.5, carboidrati_totali: 0, fibra: 0, na: 2578, porz: 50, tag: ['carne-rossa', 'processato'], unita: { fetta: 12 } },
  { id: 'cotto', nome: 'Prosciutto cotto', alias: ['cotto', 'prosciutto cotto'], kcal: 215, p: 19.8, carboidrati_totali: 0.9, fibra: 0, na: 648, porz: 50, tag: ['carne-rossa', 'processato'], unita: { fetta: 15 } },
  { id: 'speck', nome: 'Speck', alias: ['speck'], kcal: 303, p: 28.3, carboidrati_totali: 0.5, fibra: 0, na: 1810, porz: 50, tag: ['carne-rossa', 'processato'], unita: { fetta: 10 } },
  { id: 'mortadella', nome: 'Mortadella', alias: ['mortadella'], kcal: 317, p: 14.7, carboidrati_totali: 0.5, fibra: 0, na: 1000, porz: 50, tag: ['carne-rossa', 'processato'], unita: { fetta: 15 } },
  { id: 'salame', nome: 'Salame', alias: ['salame', 'salamino', 'salame piccante', 'spianata', 'soppressata', 'salame milano', 'salame napoli', 'finocchiona', 'cacciatorino'], kcal: 392, p: 26.7, carboidrati_totali: 1.5, fibra: 0, na: 1500, porz: 40, tag: ['carne-rossa', 'processato'], unita: { fetta: 8 } },
  { id: 'salsiccia', nome: 'Salsiccia', alias: ['salsiccia', 'salsicce', 'luganega', 'salamella', 'salsiccia di maiale'], kcal: 304, p: 15.4, carboidrati_totali: 0.6, fibra: 0, na: 800, porz: 150, tag: ['carne-rossa', 'processato'], unita: { pezzo: 100 } },

  // — Latticini
  { id: 'parmigiano', nome: 'Parmigiano', alias: ['parmigiano', 'parmigiano reggiano', 'grana', 'grana padano'], kcal: 392, p: 33.5, carboidrati_totali: 0, fibra: 0, na: 600, porz: 30, tag: ['latticino'], unita: { cucchiaio: 5, cucchiaino: 2 } },
  { id: 'pecorino', nome: 'Pecorino', alias: ['pecorino', 'pecorino romano'], kcal: 387, p: 28.5, carboidrati_totali: 0.2, fibra: 0, na: 1800, porz: 30, tag: ['latticino'], unita: { cucchiaio: 5, cucchiaino: 2 } },
  { id: 'asiago', nome: 'Asiago', alias: ['asiago'], kcal: 360, p: 30, carboidrati_totali: 0.5, fibra: 0, na: 1000, porz: 40, tag: ['latticino'], unita: { fetta: 20 } },
  { id: 'scamorza', nome: 'Scamorza', alias: ['scamorza', 'scamorza affumicata', 'provola'], kcal: 334, p: 25, carboidrati_totali: 1, fibra: 0, na: 800, porz: 80, tag: ['latticino'], unita: { fetta: 20 } },
  { id: 'mozzarella', nome: 'Mozzarella', alias: ['mozzarella', 'fior di latte'], kcal: 253, p: 18.7, carboidrati_totali: 0.7, fibra: 0, na: 196, porz: 125, tag: ['latticino'], unita: { pezzo: 125, fetta: 25 } },
  { id: 'bufala', nome: 'Mozzarella di bufala', alias: ['bufala', 'mozzarella di bufala', 'mozzarella bufala'], kcal: 288, p: 16.7, carboidrati_totali: 0.4, fibra: 0, na: 180, porz: 125, tag: ['latticino'], unita: { pezzo: 125, fetta: 25 } },
  { id: 'ricotta', nome: 'Ricotta', alias: ['ricotta', 'ricotta vaccina'], kcal: 146, p: 8.8, carboidrati_totali: 3.5, fibra: 0, na: 78, porz: 100, tag: ['latticino'], unita: { cucchiaio: 25 } },
  { id: 'stracchino', nome: 'Stracchino', alias: ['stracchino', 'crescenza'], kcal: 300, p: 18.5, carboidrati_totali: 0, fibra: 0, na: 600, porz: 80, tag: ['latticino'] },
  { id: 'jocca', nome: 'Jocca (fiocchi di latte)', alias: ['jocca', 'fiocchi di latte', 'cottage cheese', 'cottage'], kcal: 100, p: 11.5, carboidrati_totali: 3.3, fibra: 0, na: 350, porz: 175, tag: ['latticino'], unita: { vasetto: 175, pezzo: 175 } },
  { id: 'yogurt-greco', nome: 'Yogurt greco 2%', alias: ['yogurt greco', 'greco', 'yogurt', 'fage', 'yogurt greco 2'], kcal: 73, p: 9.9, carboidrati_totali: 3, fibra: 0, na: 37, porz: 170, tag: ['latticino'], unita: { vasetto: 170, pezzo: 170, cucchiaio: 20 } },
  { id: 'latte', nome: 'Latte parzialmente scremato', alias: ['latte', 'latte ps', 'latte parzialmente scremato'], kcal: 46, p: 3.5, carboidrati_totali: 5, fibra: 0, na: 44, porz: 200, tag: ['latticino'], unita: { tazza: 250, bicchiere: 200 } },
  { id: 'burro', nome: 'Burro', alias: ['burro'], kcal: 758, p: 0.8, carboidrati_totali: 1.1, fibra: 0, na: 7, porz: 10, tag: ['latticino', 'grasso'], unita: { cucchiaio: 12, cucchiaino: 5, noce: 10 } },

  // — Grassi, frutta secca
  { id: 'olio-evo', nome: 'Olio EVO', alias: ['olio', 'olio evo', 'evo', 'olio d oliva', 'olio extravergine', 'olio di oliva'], kcal: 899, p: 0, carboidrati_totali: 0, fibra: 0, na: 0, porz: 10, tag: ['grasso'], unita: { cucchiaio: 10, cucchiaino: 4, filo: 5 } },
  { id: 'avocado', nome: 'Avocado', alias: ['avocado'], kcal: 160, p: 2, carboidrati_totali: 8.5, fibra: 6.7, na: 7, porz: 100, tag: ['grasso'], unita: { pezzo: 150 } },
  { id: 'mandorle', nome: 'Mandorle', alias: ['mandorle', 'mandorla'], kcal: 579, p: 21.2, carboidrati_totali: 21.6, fibra: 12.5, na: 1, porz: 30, tag: ['frutta-secca'], unita: { pezzo: 1.2 } },
  { id: 'noci', nome: 'Noci', alias: ['noci', 'noce', 'gherigli'], kcal: 654, p: 15.2, carboidrati_totali: 13.7, fibra: 6.7, na: 2, porz: 30, tag: ['frutta-secca'], unita: { pezzo: 5 } },
  { id: 'burro-arachidi', nome: 'Burro di arachidi', alias: ['burro di arachidi', 'peanut butter', 'crema di arachidi'], kcal: 588, p: 25, carboidrati_totali: 20, fibra: 6, na: 17, porz: 20, tag: ['frutta-secca', 'grasso'], unita: { cucchiaio: 16, cucchiaino: 6 } },
  { id: 'olive', nome: 'Olive', alias: ['olive', 'oliva', 'olive verdi', 'olive nere'], kcal: 145, p: 1, carboidrati_totali: 3.8, fibra: 3.3, na: 1556, porz: 30, tag: ['grasso', 'processato'], unita: { pezzo: 4 } },

  // — Verdure
  { id: 'zucchine', nome: 'Zucchine', alias: ['zucchine', 'zucchina', 'zucchini'], kcal: 17, p: 1.2, carboidrati_totali: 3.1, fibra: 1, na: 8, porz: 200, tag: ['verdura'], unita: { pezzo: 200 } },
  { id: 'melanzane', nome: 'Melanzane', alias: ['melanzane', 'melanzana'], kcal: 25, p: 1, carboidrati_totali: 5.9, fibra: 3, na: 2, porz: 200, tag: ['verdura'], unita: { pezzo: 300 } },
  { id: 'cicoria', nome: 'Cicoria', alias: ['cicoria', 'catalogna', 'puntarelle'], kcal: 23, p: 1.7, carboidrati_totali: 4.7, fibra: 4, na: 45, porz: 200, tag: ['verdura'] },
  { id: 'spinaci', nome: 'Spinaci', alias: ['spinaci', 'spinacio', 'spinacini', 'spinaci novelli', 'baby spinaci'], kcal: 23, p: 2.9, carboidrati_totali: 3.6, fibra: 2.2, na: 79, porz: 200, tag: ['verdura'] },
  { id: 'broccoli', nome: 'Broccoli', alias: ['broccoli', 'broccolo', 'broccoletti', 'broccoletto', 'cimette di broccoli'], kcal: 34, p: 2.8, carboidrati_totali: 7, fibra: 2.6, na: 33, porz: 200, tag: ['verdura'] },
  { id: 'cavolfiore', nome: 'Cavolfiore', alias: ['cavolfiore', 'cavolfiori'], kcal: 25, p: 1.9, carboidrati_totali: 5, fibra: 2, na: 30, porz: 200, tag: ['verdura'] },
  { id: 'misticanza', nome: 'Misticanza', alias: ['misticanza', 'insalata', 'lattuga', 'valeriana', 'songino', 'lattuga romana', 'iceberg', 'gentilina', 'lattughino', 'canasta', 'insalata verde', 'foglie di insalata'], kcal: 17, p: 1.4, carboidrati_totali: 3, fibra: 1.8, na: 28, porz: 80, tag: ['verdura'] },
  { id: 'finocchio', nome: 'Finocchio', alias: ['finocchio', 'finocchi'], kcal: 31, p: 1.2, carboidrati_totali: 7.3, fibra: 3.1, na: 52, porz: 200, tag: ['verdura'], unita: { pezzo: 250 } },
  { id: 'pomodori', nome: 'Pomodori', alias: ['pomodori', 'pomodoro', 'pomodorini', 'ciliegini', 'datterini', 'cuore di bue', 'pomodori ramati', 'san marzano', 'pachino'], kcal: 19, p: 1, carboidrati_totali: 3.9, fibra: 1.2, na: 5, porz: 150, tag: ['verdura'], unita: { pezzo: 120 } },
  { id: 'peperoni', nome: 'Peperoni', alias: ['peperoni', 'peperone', 'peperone rosso', 'peperone giallo', 'peperone verde', 'peperoni rossi', 'peperoni gialli'], kcal: 26, p: 1, carboidrati_totali: 6, fibra: 2.1, na: 4, porz: 200, tag: ['verdura'], unita: { pezzo: 200 } },
  { id: 'funghi', nome: 'Funghi champignon', alias: ['funghi', 'fungo', 'champignon'], kcal: 22, p: 3.1, carboidrati_totali: 3.3, fibra: 1, na: 5, porz: 150, tag: ['verdura'] },
  { id: 'cavolo-nero', nome: 'Cavolo nero', alias: ['cavolo nero', 'cavolo', 'cavoli', 'kale'], kcal: 35, p: 2.9, carboidrati_totali: 8.5, fibra: 4.1, na: 53, porz: 200, tag: ['verdura'] },
  { id: 'asparagi', nome: 'Asparagi', alias: ['asparagi', 'asparago'], kcal: 20, p: 2.2, carboidrati_totali: 3.9, fibra: 2.1, na: 2, porz: 200, tag: ['verdura'] },
  { id: 'cetrioli', nome: 'Cetrioli', alias: ['cetrioli', 'cetriolo'], kcal: 15, p: 0.7, carboidrati_totali: 3.6, fibra: 0.5, na: 2, porz: 150, tag: ['verdura'], unita: { pezzo: 200 } },

  // — Legumi
  { id: 'lenticchie', nome: 'Lenticchie (cotte)', alias: ['lenticchie', 'lenticchie cotte', 'lenticchia'], kcal: 116, p: 9, carboidrati_totali: 20.1, fibra: 7.9, na: 2, porz: 150, tag: ['legume'] },
  { id: 'lenticchie-secche', nome: 'Lenticchie secche', alias: ['lenticchie secche', 'lenticchie crude'], kcal: 352, p: 24.6, carboidrati_totali: 63.4, fibra: 10.7, na: 6, porz: 50, tag: ['legume'] },
  { id: 'ceci', nome: 'Ceci (cotti)', alias: ['ceci', 'ceci cotti', 'cece'], kcal: 164, p: 8.9, carboidrati_totali: 27.4, fibra: 7.6, na: 7, porz: 150, tag: ['legume'] },
  { id: 'fagioli', nome: 'Fagioli (cotti)', alias: ['fagioli', 'fagioli cotti', 'borlotti', 'cannellini', 'fagiolo'], kcal: 127, p: 8.7, carboidrati_totali: 22.8, fibra: 6.4, na: 2, porz: 150, tag: ['legume'] },

  // — Cereali e sostituti
  { id: 'pasta', nome: 'Pasta (secca)', alias: ['pasta', 'spaghetti', 'penne', 'fusilli', 'rigatoni'], kcal: 353, p: 12, carboidrati_totali: 73.7, fibra: 2.7, na: 3, porz: 80, tag: ['cereale'] },
  { id: 'riso', nome: 'Riso (crudo)', alias: ['riso', 'riso basmati', 'risotto'], kcal: 360, p: 7, carboidrati_totali: 80, fibra: 1.3, na: 5, porz: 80, tag: ['cereale'] },
  { id: 'pane-integrale', nome: 'Pane integrale', alias: ['pane integrale', 'pane integrale a fette'], kcal: 224, p: 7.5, carboidrati_totali: 48.5, fibra: 6.5, na: 530, porz: 50, tag: ['cereale'], unita: { fetta: 35 } },
  { id: 'shirataki', nome: 'Konjac / shirataki', alias: ['konjac', 'shirataki', 'pasta konjac', 'pasta di konjac', 'noodles konjac'], kcal: 9, p: 0, carboidrati_totali: 3, fibra: 3, na: 5, porz: 200, tag: [], unita: { confezione: 200 } },

  // — Frutta e altro
  { id: 'mela', nome: 'Mela', alias: ['mela', 'mele'], kcal: 52, p: 0.3, carboidrati_totali: 13.8, fibra: 2.4, na: 1, porz: 180, tag: [], unita: { pezzo: 180 } },
  { id: 'frutti-bosco', nome: 'Frutti di bosco', alias: ['frutti di bosco', 'mirtilli', 'lamponi', 'fragole', 'more'], kcal: 43, p: 0.9, carboidrati_totali: 10, fibra: 3.5, na: 1, porz: 100, tag: [], unita: { manciata: 50 } },
  { id: 'fondente', nome: 'Cioccolato fondente 85%', alias: ['cioccolato', 'fondente', 'cioccolato fondente', 'cioccolata'], kcal: 580, p: 12.5, carboidrati_totali: 30, fibra: 11, na: 20, porz: 20, tag: [], unita: { quadratino: 5, pezzo: 5 } },
  { id: 'proteine-whey', nome: 'Proteine whey', alias: ['whey', 'proteine', 'proteine in polvere', 'shake proteico', 'proteine whey'], kcal: 380, p: 78, carboidrati_totali: 6, fibra: 0, na: 200, porz: 30, tag: ['latticino'], unita: { misurino: 30, pezzo: 30 } },
];

// — Estensione del database (stesso formato, forma compatta).
// [id, nome, alias, kcal, proteine, carbo netti, fibra, sodio mg, porzione g, tag, unità]
const _A = (id, nome, alias, kcal, p, carboidrati_totali, fibra, na, porz, tag = [], unita) => ({ id, nome, alias, kcal, p, carboidrati_totali, fibra, na, porz, tag, ...(unita ? { unita } : {}) });
ALIMENTI_BASE.push(
  // Carne bianca
  _A('cosce-pollo', 'Cosce di pollo (senza pelle)', ['cosce di pollo', 'coscia di pollo', 'sovracosce', 'sovracoscia', 'sovraccoscio', 'sovraccosce', 'sovraccoscia', 'sovraccoscio di pollo', 'sovracoscia di pollo', 'sovracosce di pollo', 'sovraccosce di pollo', 'fusi di pollo', 'fuso di pollo', 'coscia', 'cosce'], 121, 19.7, 0, 0, 95, 200, ['carne-bianca'], { pezzo: 120 }),
  _A('ali-pollo', 'Ali di pollo', ['ali di pollo', 'alette', 'alette di pollo'], 203, 18.3, 0, 0, 73, 200, ['carne-bianca'], { pezzo: 35 }),
  _A('macinato-tacchino', 'Macinato di tacchino', ['macinato di tacchino', 'macinato di pollo', 'macinato bianco', 'hamburger di pollo', 'hamburger di tacchino', 'burger di pollo', 'polpette di pollo'], 148, 19.7, 0, 0, 70, 150, ['carne-bianca']),
  _A('coniglio', 'Coniglio', ['coniglio'], 114, 21.2, 0, 0, 49, 200, ['carne-bianca']),
  _A('tacchino-affettato', 'Fesa di tacchino affettata', ['fesa di tacchino affettata', 'affettato di tacchino', 'petto di tacchino affettato'], 100, 20, 1, 0, 900, 50, ['carne-bianca', 'processato'], { fetta: 10 }),
  _A('cotoletta-pollo', 'Cotoletta di pollo impanata', ['cotoletta', 'cotoletta di pollo', 'cotoletta impanata', 'pollo impanato', 'nuggets'], 230, 16, 13, 1, 400, 150, ['carne-bianca'], { pezzo: 120 }),
  _A('wurstel', 'Würstel', ['wurstel', 'würstel', 'hot dog', 'wurstel di pollo'], 250, 13, 2, 0, 900, 100, ['processato'], { pezzo: 50 }),

  // Carne rossa
  _A('lonza', 'Lonza di maiale', ['lonza', 'arista', 'maiale', 'lombata di maiale', 'carre di maiale', 'arrosto di maiale', 'arista di maiale', 'lonza di maiale'], 146, 21, 0, 0, 55, 180, ['carne-rossa'], { fetta: 120 }),
  _A('vitello', 'Vitello (fesa)', ['vitello', 'fettina di vitello', 'scaloppine', 'fesa di vitello'], 109, 21, 0, 0, 80, 150, ['carne-rossa'], { fetta: 100 }),
  _A('agnello', 'Agnello', ['agnello', 'abbacchio', 'cosciotto di agnello', 'spalla di agnello', 'agnello al forno'], 159, 20, 0, 0, 70, 200, ['carne-rossa']),
  _A('cavallo', 'Carne di cavallo', ['cavallo', 'carne di cavallo', 'pesto di cavallo'], 133, 21.4, 0, 0, 53, 150, ['carne-rossa']),
  _A('fegato', 'Fegato di vitello', ['fegato', 'fegato di vitello'], 135, 20, 4, 0, 70, 150, ['carne-rossa']),
  _A('roast-beef', 'Roast beef', ['roast beef', 'roastbeef', 'rosbif'], 150, 26, 0.5, 0, 500, 80, ['carne-rossa', 'processato'], { fetta: 15 }),
  _A('pancetta', 'Pancetta', ['pancetta', 'pancetta affumicata', 'cubetti di pancetta', 'bacon'], 400, 14, 0, 0, 1500, 30, ['carne-rossa', 'processato'], { fetta: 10 }),
  _A('guanciale', 'Guanciale', ['guanciale'], 650, 9, 0, 0, 1500, 30, ['carne-rossa', 'processato'], { fetta: 10 }),
  _A('coppa', 'Coppa', ['coppa', 'capocollo'], 360, 24, 0.5, 0, 1800, 50, ['carne-rossa', 'processato'], { fetta: 10 }),
  _A('kebab', 'Kebab (piadina/pita)', ['kebab', 'doner', 'kebab piadina', 'gyros'], 215, 12, 19.5, 1.5, 600, 350, ['carne-rossa', 'processato', 'cereale'], { pezzo: 350 }),

  // Pesce
  _A('tonno-fresco', 'Tonno fresco', ['tonno fresco', 'trancio di tonno'], 130, 24, 0, 0, 40, 200, ['pesce', 'pesce-azzurro']),
  _A('tonno-olio', "Tonno sott'olio (sgocciolato)", ['tonno sott olio', 'tonno all olio', 'tonno in olio'], 192, 25, 0, 0, 300, 80, ['pesce', 'processato'], { scatoletta: 52 }),
  _A('pesce-spada', 'Pesce spada', ['pesce spada', 'spada'], 121, 19.8, 0, 0, 90, 200, ['pesce']),
  _A('sogliola', 'Sogliola', ['sogliola', 'sogliole'], 83, 17, 0, 0, 80, 200, ['pesce']),
  _A('trota', 'Trota', ['trota', 'salmerino'], 119, 20.5, 0, 0, 52, 200, ['pesce']),
  _A('rombo', 'Rombo', ['rombo', 'rombo chiodato'], 95, 16.3, 0, 0, 100, 200, ['pesce']),
  _A('polpo', 'Polpo', ['polpo', 'polipo', 'moscardini'], 57, 10.6, 1.4, 0, 220, 250, ['pesce']),
  _A('calamari', 'Calamari', ['calamari', 'calamaro', 'totani', 'totano'], 68, 12.6, 0.6, 0, 160, 200, ['pesce']),
  _A('seppie', 'Seppie', ['seppie', 'seppia', 'seppioline'], 72, 14, 0.7, 0, 370, 200, ['pesce']),
  _A('cozze', 'Cozze (sgusciate)', ['cozze', 'cozza', 'muscoli'], 84, 11.7, 3.4, 0, 290, 150, ['pesce']),
  _A('vongole', 'Vongole (sgusciate)', ['vongole', 'vongola', 'lupini di mare', 'telline', 'cannolicchi', 'fasolari', 'vongole veraci'], 72, 10.2, 2.2, 0, 400, 100, ['pesce']),
  _A('baccala', 'Baccalà ammollato', ['baccala', 'stoccafisso', 'baccala ammollato'], 95, 21.6, 0, 0, 300, 200, ['pesce']),
  _A('sardine-olio', "Sardine sott'olio", ['sardine sott olio', 'sardine in scatola'], 208, 24.6, 0, 0, 505, 90, ['pesce', 'pesce-azzurro', 'processato'], { scatoletta: 90 }),
  _A('sgombro-scatola', 'Sgombro in scatola', ['sgombro in scatola', 'sgombro sott olio', 'sgombro al naturale'], 200, 19, 0, 0, 380, 90, ['pesce', 'pesce-azzurro', 'processato'], { scatoletta: 90 }),
  _A('acciughe-olio', "Acciughe sott'olio", ['acciughe sott olio', 'filetti di acciuga', 'alici sott olio'], 206, 29, 0, 0, 3600, 20, ['pesce', 'pesce-azzurro', 'processato'], { pezzo: 4 }),
  _A('surimi', 'Surimi', ['surimi', 'bastoncini di surimi', 'polpa di granchio'], 99, 15, 6.9, 0, 700, 100, ['pesce', 'processato'], { pezzo: 17 }),
  _A('bastoncini-pesce', 'Bastoncini di pesce', ['bastoncini di pesce', 'bastoncini', 'fish sticks'], 205, 12, 18, 1, 400, 100, ['pesce', 'processato'], { pezzo: 25 }),
  _A('gyoza', 'Gyoza / ravioli giapponesi', ['gyoza', 'gyoza di pollo', 'gyoza di maiale', 'gyoza di verdure', 'gyoza di gamberi', 'ravioli giapponesi', 'ravioli cinesi', 'ravioli al vapore', 'dumplings', 'jiaozi'], 200, 8.5, 26.5, 1.5, 450, 150, ['cereale', 'processato'], { pezzo: 25 }),
  _A('involtini-primavera', 'Involtini primavera', ['involtini primavera', 'involtino primavera', 'spring roll'], 230, 5, 28, 2, 450, 100, ['cereale', 'processato'], { pezzo: 50 }),
  _A('riso-cantonese', 'Riso alla cantonese', ['riso alla cantonese', 'riso cantonese', 'riso fritto'], 170, 5, 26, 1, 400, 250, ['cereale']),
  _A('edamame-sale', 'Edamame salati (ristorante)', ['edamame salati'], 125, 11, 9, 5, 300, 100, ['legume']),
  _A('sushi', 'Sushi misto (nigiri/maki)', ['sushi', 'nigiri', 'maki', 'uramaki', 'sashimi e riso'], 150, 6, 28.5, 0.5, 400, 250, ['pesce', 'cereale'], { pezzo: 30 }),
  _A('salmone-scatola', 'Salmone in scatola', ['salmone in scatola', 'salmone al naturale'], 139, 23, 0, 0, 380, 100, ['pesce', 'processato'], { scatoletta: 100 }),

  // Latticini
  _A('latte-intero', 'Latte intero', ['latte intero'], 64, 3.3, 4.9, 0, 50, 200, ['latticino'], { tazza: 250, bicchiere: 200 }),
  _A('latte-scremato', 'Latte scremato', ['latte scremato', 'latte magro'], 34, 3.4, 5, 0, 52, 200, ['latticino'], { tazza: 250, bicchiere: 200 }),
  _A('yogurt-intero', 'Yogurt bianco intero', ['yogurt bianco', 'yogurt intero', 'yogurt naturale'], 66, 3.8, 4.3, 0, 48, 125, ['latticino'], { vasetto: 125, pezzo: 125 }),
  _A('greco-0', 'Yogurt greco 0%', ['yogurt greco 0', 'greco 0', 'yogurt greco magro', 'greco magro'], 54, 10, 3.5, 0, 36, 170, ['latticino'], { vasetto: 170, pezzo: 170, cucchiaio: 20 }),
  _A('greco-intero', 'Yogurt greco intero', ['yogurt greco intero', 'greco intero', 'greco 5%', 'greco 10%'], 97, 9, 3.8, 0, 35, 170, ['latticino'], { vasetto: 170, pezzo: 170, cucchiaio: 20 }),
  // Valori stimati da yogurt greco 0% aromatizzati simili: etichetta non ancora letta.
  { ..._A('zymil-greca-miele', 'Zymil Greca 0% miele e vaniglia', ['zymil greca miele e vaniglia', 'zymil greca', 'zymil miele e vaniglia', 'zymil', 'yogurt greco miele e vaniglia', 'greca zero miele e vaniglia', 'yogurt zymil'], 82, 8.5, 11, 0, 45, 150, ['latticino'], { vasetto: 150, pezzo: 150 }), stima: true },
  _A('skyr', 'Skyr', ['skyr'], 63, 11, 4, 0, 50, 150, ['latticino'], { vasetto: 150, pezzo: 150 }),
  _A('yogurt-proteico', 'Yogurt proteico', ['yogurt proteico', 'hipro', 'yogurt high protein'], 60, 10, 4, 0, 50, 160, ['latticino'], { vasetto: 160, pezzo: 160 }),
  _A('budino-proteico', 'Budino proteico', ['budino proteico', 'pudding proteico'], 80, 10, 7, 0, 100, 200, ['latticino'], { vasetto: 200, pezzo: 200 }),
  _A('kefir', 'Kefir', ['kefir'], 52, 3.4, 4.5, 0, 40, 200, ['latticino'], { bicchiere: 200 }),
  _A('emmental', 'Emmental', ['emmental', 'emmenthal', 'groviera', 'gruviera'], 380, 28.5, 0, 0, 200, 30, ['latticino'], { fetta: 20 }),
  _A('fontina', 'Fontina', ['fontina'], 343, 24.5, 0.8, 0, 600, 40, ['latticino'], { fetta: 20 }),
  _A('gorgonzola', 'Gorgonzola', ['gorgonzola', 'erborinato'], 324, 19.1, 0, 0, 1100, 40, ['latticino']),
  _A('taleggio', 'Taleggio', ['taleggio'], 315, 19, 0.9, 0, 800, 40, ['latticino']),
  _A('provolone', 'Provolone', ['provolone'], 374, 28, 1, 0, 900, 40, ['latticino'], { fetta: 20 }),
  _A('caciocavallo', 'Caciocavallo', ['caciocavallo'], 390, 30, 1, 0, 900, 40, ['latticino'], { fetta: 20 }),
  _A('feta', 'Feta', ['feta'], 264, 14.2, 4.1, 0, 1116, 50, ['latticino']),
  _A('burrata', 'Burrata', ['burrata', 'stracciatella'], 290, 15, 1, 0, 200, 125, ['latticino'], { pezzo: 125 }),
  _A('mozzarella-light', 'Mozzarella light', ['mozzarella light', 'mozzarella magra'], 163, 19, 1, 0, 200, 125, ['latticino'], { pezzo: 125 }),
  _A('robiola', 'Robiola', ['robiola'], 283, 16, 3, 0, 500, 50, ['latticino']),
  _A('spalmabile', 'Formaggio spalmabile', ['formaggio spalmabile', 'philadelphia', 'spalmabile', 'formaggio fresco spalmabile'], 235, 5.5, 4, 0, 320, 30, ['latticino'], { cucchiaio: 15 }),
  _A('mascarpone', 'Mascarpone', ['mascarpone'], 453, 7.6, 3.5, 0, 45, 30, ['latticino', 'grasso'], { cucchiaio: 20 }),
  _A('panna', 'Panna da cucina', ['panna', 'panna da cucina', 'panna fresca'], 200, 2.5, 3.5, 0, 40, 30, ['latticino', 'grasso'], { cucchiaio: 15 }),
  _A('gelato', 'Gelato (fior di latte)', ['gelato', 'coppetta gelato', 'cono gelato'], 200, 3.8, 24.7, 0.7, 70, 100, ['latticino'], { pallina: 50 }),

  // Grassi, frutta secca e semi
  _A('latte-cocco', 'Latte di cocco (in lattina)', ['latte di cocco', 'latte cocco', 'crema di cocco', 'coconut milk'], 197, 2, 2.8, 0, 13, 50, ['grasso'], { cucchiaio: 15, lattina: 400 }),
  _A('bevanda-cocco', 'Bevanda al cocco (da bere)', ['bevanda al cocco', 'bevanda di cocco', 'latte di cocco da bere', 'drink al cocco'], 20, 0.1, 2.7, 0, 52, 200, [], { bicchiere: 200, tazza: 250 }),
  _A('olio-semi', 'Olio di semi', ['olio di semi', 'olio di girasole', 'olio di arachidi', 'olio di mais'], 899, 0, 0, 0, 0, 10, ['grasso'], { cucchiaio: 10, cucchiaino: 4 }),
  _A('olio-cocco', 'Olio di cocco', ['olio di cocco'], 892, 0, 0, 0, 0, 10, ['grasso'], { cucchiaio: 10, cucchiaino: 4 }),
  _A('nocciole', 'Nocciole', ['nocciole', 'nocciola'], 628, 15, 16.7, 9.7, 0, 30, ['frutta-secca'], { pezzo: 1.3 }),
  _A('pistacchi', 'Pistacchi', ['pistacchi', 'pistacchio'], 562, 20.2, 27.7, 10.6, 1, 30, ['frutta-secca'], { pezzo: 0.7 }),
  _A('anacardi', 'Anacardi', ['anacardi', 'anacardo'], 553, 18.2, 30.3, 3.3, 12, 30, ['frutta-secca'], { pezzo: 1.5 }),
  _A('arachidi', 'Arachidi tostate', ['arachidi', 'noccioline', 'arachidi tostate'], 585, 24, 21.5, 8.5, 6, 30, ['frutta-secca'], { pezzo: 0.8 }),
  _A('noci-brasile', 'Noci del Brasile', ['noci del brasile', 'noce del brasile'], 659, 14.3, 11.7, 7.5, 3, 20, ['frutta-secca'], { pezzo: 5 }),
  _A('chia', 'Semi di chia', ['chia', 'semi di chia'], 486, 16.5, 42.1, 34.4, 16, 15, ['frutta-secca'], { cucchiaio: 12, cucchiaino: 4 }),
  _A('lino', 'Semi di lino', ['semi di lino', 'lino'], 534, 18.3, 28.9, 27.3, 30, 10, ['frutta-secca'], { cucchiaio: 10, cucchiaino: 4 }),
  _A('semi-zucca', 'Semi di zucca', ['semi di zucca'], 559, 30.2, 10.7, 6, 7, 30, ['frutta-secca'], { cucchiaio: 10 }),
  _A('semi-girasole', 'Semi di girasole', ['semi di girasole'], 584, 20.8, 20, 8.6, 9, 30, ['frutta-secca'], { cucchiaio: 10 }),
  _A('tahina', 'Tahina', ['tahina', 'tahini', 'crema di sesamo'], 595, 17, 21.2, 9.3, 115, 15, ['frutta-secca', 'grasso'], { cucchiaio: 15, cucchiaino: 5 }),
  _A('burro-mandorle', 'Burro di mandorle', ['burro di mandorle', 'crema di mandorle'], 614, 21, 18.8, 10.3, 7, 15, ['frutta-secca', 'grasso'], { cucchiaio: 16, cucchiaino: 6 }),
  _A('farina-mandorle', 'Farina di mandorle', ['farina di mandorle'], 600, 24, 19, 10, 1, 30, ['frutta-secca'], { cucchiaio: 8 }),
  _A('cocco', 'Cocco fresco', ['cocco', 'cocco fresco', 'cocco rape'], 354, 3.3, 15.2, 9, 20, 50, ['grasso']),
  _A('fondente-70', 'Cioccolato fondente 70%', ['cioccolato fondente 70%', 'fondente 70%', 'fondente al 70%'], 598, 7.8, 44.9, 10.9, 20, 20, [], { quadratino: 5, pezzo: 5 }),
  _A('maionese', 'Maionese', ['maionese'], 680, 1, 1, 0, 600, 15, ['grasso', 'processato'], { cucchiaio: 15, cucchiaino: 5 }),
  _A('pesto', 'Pesto alla genovese', ['pesto', 'pesto alla genovese', 'pesto genovese'], 480, 5, 6, 2, 1000, 30, ['grasso', 'processato'], { cucchiaio: 15 }),

  // Verdure
  _A('radicchio', 'Radicchio', ['radicchio', 'radicchio rosso', 'trevisano', 'radicchio di treviso', 'tardivo', 'radicchio variegato', 'castelfranco'], 23, 1.4, 4.5, 0.9, 22, 100, ['verdura']),
  _A('scarola', 'Scarola / indivia', ['scarola', 'indivia', 'riccia', 'belga'], 17, 1.3, 3.4, 3.1, 22, 200, ['verdura']),
  _A('bietola', 'Bietola', ['bietola', 'bietole', 'erbette', 'coste'], 19, 1.8, 3.7, 1.6, 213, 200, ['verdura']),
  _A('cavolini', 'Cavolini di Bruxelles', ['cavolini', 'cavolini di bruxelles', 'cavoletti'], 43, 3.4, 9, 3.8, 25, 200, ['verdura']),
  _A('cappuccio', 'Cavolo cappuccio', ['cavolo cappuccio', 'cappuccio', 'cavolo viola', 'cavolo rosso'], 25, 1.3, 5.8, 2.5, 18, 200, ['verdura']),
  _A('carciofi', 'Carciofi', ['carciofi', 'carciofo'], 47, 3.3, 10.5, 5.4, 94, 200, ['verdura'], { pezzo: 50 }),
  _A('carote', 'Carote', ['carote', 'carota'], 41, 0.9, 9.6, 2.8, 69, 100, ['verdura'], { pezzo: 80 }),
  _A('sedano', 'Sedano', ['sedano', 'costa di sedano'], 16, 0.7, 3, 1.6, 80, 100, ['verdura'], { pezzo: 40 }),
  _A('cipolla', 'Cipolla', ['cipolla', 'cipolle', 'cipollotto', 'scalogno'], 40, 1.1, 9.3, 1.7, 4, 50, ['verdura'], { pezzo: 100 }),
  _A('porri', 'Porri', ['porri', 'porro'], 61, 1.5, 14.2, 1.8, 20, 100, ['verdura'], { pezzo: 150 }),
  _A('fagiolini', 'Fagiolini', ['fagiolini', 'cornetti'], 31, 1.8, 7, 2.7, 6, 200, ['verdura']),
  _A('zucca', 'Zucca', ['zucca', 'zucca delica'], 26, 1, 6.5, 0.5, 1, 200, ['verdura']),
  _A('ravanelli', 'Ravanelli', ['ravanelli', 'ravanello'], 16, 0.7, 3.4, 1.6, 39, 100, ['verdura']),
  _A('germogli', 'Germogli di soia', ['germogli', 'germogli di soia'], 30, 3, 5.9, 1.8, 6, 100, ['verdura']),
  _A('barbabietola', 'Barbabietola cotta', ['barbabietola', 'barbabietole', 'rapa rossa'], 44, 1.7, 10, 2, 77, 100, ['verdura'], { pezzo: 100 }),
  _A('cetriolini', 'Cetriolini sottaceto', ['cetriolini', 'cetriolini sottaceto', 'sottaceti', 'giardiniera'], 12, 0.5, 2.5, 1, 900, 30, ['verdura', 'processato'], { pezzo: 10 }),
  _A('pomodori-secchi-olio', "Pomodori secchi sott'olio (sgocciolati)", ['pomodori secchi sott olio', 'pomodori secchi', 'pomodorini secchi'], 213, 5.1, 23.3, 5.8, 266, 30, ['verdura', 'grasso', 'processato'], { pezzo: 6 }),
  _A('crauti', 'Crauti', ['crauti'], 19, 0.9, 4.3, 2.9, 661, 100, ['verdura', 'processato']),
  _A('passata', 'Passata di pomodoro', ['passata', 'passata di pomodoro', 'sugo', 'sugo di pomodoro', 'pelati', 'polpa di pomodoro'], 24, 1.3, 4.9, 1.2, 10, 100, ['verdura'], { cucchiaio: 20 }),
  _A('minestrone', 'Minestrone di verdure', ['minestrone', 'zuppa di verdure', 'passato di verdure', 'vellutata'], 45, 2, 8.5, 2.5, 200, 250, ['verdura']),
  // Da etichetta Conad (100 g: 38 kcal, grassi 1,0, carboidrati 5,4, fibre 1,2, proteine 1,3, sale 0,68 g). Confezione 620 g = 2 porzioni da 310 g.
  _A('vellutata-carciofi-conad', 'Vellutata ai carciofi Conad', ['vellutata ai carciofi conad', 'vellutata di carciofi conad', 'vellutata ai carciofi', 'vellutata di carciofi', 'vellutata carciofi', 'crema di carciofi'], 38, 1.3, 6.6, 1.2, 272, 310, ['verdura'], { confezione: 620, porzione: 310 }),
  _A('verdure-grigliate', 'Verdure grigliate', ['verdure grigliate', 'grigliata di verdure', 'verdure miste'], 30, 1.3, 5.8, 2.3, 10, 200, ['verdura']),
  _A('parmigiana', 'Parmigiana di melanzane', ['parmigiana', 'parmigiana di melanzane'], 150, 6.5, 8.5, 2.5, 350, 250, ['verdura', 'latticino']),

  // Patate e tuberi
  _A('patate', 'Patate', ['patate', 'patata'], 77, 2, 17.5, 2.1, 6, 200, [], { pezzo: 150 }),
  _A('patate-dolci', 'Patate dolci', ['patate dolci', 'patata dolce', 'patata americana', 'batata'], 86, 1.6, 20.1, 3, 55, 200, [], { pezzo: 200 }),
  _A('patatine-fritte', 'Patatine fritte', ['patatine fritte', 'patate fritte', 'french fries'], 312, 3.4, 41.8, 3.8, 210, 150, ['processato']),
  _A('patatine-busta', 'Patatine in busta', ['patatine', 'patatine in busta', 'chips'], 527, 6.6, 53, 4, 500, 30, ['processato'], { confezione: 30 }),
  // Pizzoli Patasnella (surgelate, poco olio, per forno e friggitrice ad aria): voce cotta e voce surgelata.
  _A('patasnella', 'Patasnella Pizzoli (cotte)', ['patasnella', 'patatine patasnella', 'patasnella pizzoli', 'pizzoli patasnella', 'patatine friggitrice ad aria', 'patatine air fryer', 'patasnella cotte', 'patasnella in friggitrice'], 198, 3.8, 36.1, 3.8, 60, 120, ['processato'], { confezione: 100 }),
  _A('patasnella-surgelate', 'Patasnella Pizzoli (crude, surgelate)', ['patasnella surgelate', 'patasnella crude', 'patasnella congelate', 'patasnella dalla busta'], 129, 2.5, 23.5, 2.5, 40, 150, ['processato'], { confezione: 150 }),

  // Legumi
  _A('piselli', 'Piselli', ['piselli', 'pisellini'], 81, 5.4, 14.5, 5.1, 5, 100, ['legume']),
  _A('edamame', 'Edamame', ['edamame', 'fagioli di soia'], 121, 11.9, 8.9, 5.2, 6, 100, ['legume']),
  _A('tofu', 'Tofu', ['tofu'], 120, 12.5, 2.7, 1.5, 10, 150, ['legume']),
  _A('tempeh', 'Tempeh', ['tempeh'], 192, 20, 9, 3, 9, 100, ['legume']),
  _A('seitan', 'Seitan', ['seitan'], 120, 25, 4.5, 0.5, 300, 100, ['cereale', 'processato']),
  _A('fagioli-secchi', 'Fagioli secchi', ['fagioli secchi', 'borlotti secchi', 'cannellini secchi'], 333, 23.6, 60, 15.2, 12, 50, ['legume']),
  _A('ceci-secchi', 'Ceci secchi', ['ceci secchi', 'ceci crudi'], 364, 19.3, 60.7, 17.4, 24, 50, ['legume']),
  _A('lenticchie-rosse', 'Lenticchie rosse decorticate', ['lenticchie rosse', 'lenticchie decorticate'], 358, 24, 63.1, 10.7, 6, 50, ['legume']),
  _A('lupini', 'Lupini', ['lupini'], 119, 15.6, 9.9, 2.8, 400, 100, ['legume']),
  _A('hummus', 'Hummus', ['hummus', 'humus', 'crema di ceci'], 166, 7.9, 14.3, 6, 380, 50, ['legume', 'processato'], { cucchiaio: 20 }),
  _A('pasta-legumi', 'Pasta di legumi', ['pasta di legumi', 'pasta di lenticchie', 'pasta di ceci', 'pasta di piselli'], 340, 25, 55, 9, 10, 80, ['legume']),
  _A('latte-soia', 'Bevanda di soia', ['latte di soia', 'bevanda di soia', 'bevanda soia'], 33, 3.3, 0.9, 0.6, 35, 200, ['legume'], { tazza: 250, bicchiere: 200 }),
  _A('latte-mandorla', 'Bevanda di mandorla (senza zucchero)', ['latte di mandorla', 'bevanda di mandorla', 'bevanda alla mandorla'], 13, 0.4, 0.5, 0.2, 70, 200, [], { tazza: 250, bicchiere: 200 }),

  // Cereali, pane e derivati
  _A('pasta-integrale', 'Pasta integrale', ['pasta integrale', 'spaghetti integrali', 'penne integrali'], 348, 13.4, 67, 7, 8, 80, ['cereale']),
  _A('riso-integrale', 'Riso integrale', ['riso integrale', 'riso venere', 'riso rosso'], 362, 7.5, 76.2, 3.5, 4, 80, ['cereale']),
  _A('farro', 'Farro', ['farro'], 335, 15.1, 66.8, 6.8, 18, 80, ['cereale']),
  _A('orzo', 'Orzo perlato', ['orzo', 'orzo perlato'], 352, 9.9, 77.7, 15.6, 9, 80, ['cereale']),
  _A('quinoa', 'Quinoa', ['quinoa'], 368, 14.1, 64.2, 7, 5, 80, ['cereale']),
  _A('couscous', 'Cous cous', ['cous cous', 'couscous', 'cuscus'], 376, 12.8, 77.4, 5, 10, 80, ['cereale']),
  _A('grano-saraceno', 'Grano saraceno', ['grano saraceno', 'saraceno'], 343, 13.3, 71.5, 10, 1, 80, ['cereale']),
  _A('avena', "Fiocchi d'avena", ['fiocchi d avena', 'avena', 'fiocchi di avena'], 379, 13.2, 67.7, 10.1, 6, 40, ['cereale'], { cucchiaio: 8 }),
  _A('polenta', 'Polenta (farina di mais)', ['polenta', 'farina di mais'], 362, 8.7, 75.8, 3.8, 1, 80, ['cereale']),
  _A('gnocchi', 'Gnocchi di patate', ['gnocchi', 'gnocchi di patate'], 150, 3.5, 33.5, 1.5, 400, 200, ['cereale', 'processato']),
  _A('pasta-fresca', "Pasta fresca all'uovo", ['pasta fresca', 'pasta all uovo', 'tagliatelle', 'fettuccine', 'tortellini', 'ravioli'], 280, 11, 52, 2, 30, 125, ['cereale']),
  _A('pane', 'Pane bianco', ['pane', 'pane bianco', 'pane comune', 'fetta di pane', 'rosetta', 'baguette', 'pane casereccio'], 270, 8.5, 56, 3, 500, 50, ['cereale'], { fetta: 30, pezzo: 60 }),
  _A('pane-segale', 'Pane di segale', ['pane di segale', 'pane nero', 'segale'], 259, 8.5, 47.9, 5.8, 603, 50, ['cereale'], { fetta: 30 }),
  _A('pane-proteico', 'Pane proteico / low carb', ['pane proteico', 'pane low carb', 'pane keto'], 265, 23, 19, 12, 500, 70, ['cereale'], { fetta: 35 }),
  _A('fette-biscottate', 'Fette biscottate', ['fette biscottate', 'fetta biscottata', 'biscottate', 'biscottata'], 405, 11.3, 74.5, 3.5, 450, 20, ['cereale'], { pezzo: 9, fetta: 9 }),
  _A('crackers', 'Crackers', ['crackers', 'cracker', 'craker'], 428, 9.4, 69, 3, 700, 25, ['cereale', 'processato'], { pezzo: 6, confezione: 25 }),
  _A('gallette', 'Gallette di riso', ['gallette', 'gallette di riso', 'gallette di mais'], 387, 8, 81.5, 3, 20, 16, ['cereale'], { pezzo: 8 }),
  _A('grissini', 'Grissini', ['grissini', 'grissino'], 410, 12, 68.5, 3.5, 700, 20, ['cereale', 'processato'], { pezzo: 5 }),
  _A('piadina', 'Piadina', ['piadina', 'piada'], 316, 8, 51.5, 2.5, 800, 100, ['cereale'], { pezzo: 100 }),
  _A('wrap', 'Tortilla / wrap', ['wrap', 'tortilla', 'tortillas'], 306, 8.2, 50.5, 3.5, 600, 60, ['cereale'], { pezzo: 60 }),
  _A('pizza', 'Pizza margherita', ['pizza', 'pizza margherita', 'margherita'], 250, 11, 34, 2, 550, 350, ['cereale', 'latticino'], { pezzo: 350, fetta: 45 }),
  _A('lasagne', 'Lasagne alla bolognese', ['lasagne', 'lasagna', 'pasta al forno'], 160, 8.5, 16, 1, 400, 300, ['cereale', 'carne-rossa', 'latticino']),
  _A('cornflakes', 'Corn flakes', ['cornflakes', 'corn flakes', 'cereali', 'cereali colazione'], 360, 7.5, 83, 3, 660, 30, ['cereale', 'processato']),
  _A('muesli', 'Muesli', ['muesli', 'granola'], 360, 9.8, 66, 8, 15, 40, ['cereale']),
  _A('biscotti', 'Biscotti secchi', ['biscotti', 'biscotto', 'frollini'], 450, 7, 72.5, 2.5, 300, 30, ['cereale', 'processato'], { pezzo: 8 }),
  _A('cornetto', 'Cornetto semplice (vuoto)', ['cornetto', 'brioche', 'croissant', 'cornetto vuoto', 'cornetto semplice', 'brioche vuota'], 406, 8, 46, 2, 400, 60, ['cereale', 'processato'], { pezzo: 60 }),
  _A('pangrattato', 'Pangrattato', ['pangrattato', 'pan grattato', 'impanatura'], 395, 13, 75.5, 3.5, 700, 20, ['cereale'], { cucchiaio: 8 }),
  _A('focaccia', 'Focaccia', ['focaccia', 'focaccia genovese', 'focaccia all olio'], 300, 7, 45, 2, 800, 100, ['cereale'], { pezzo: 100, fetta: 80 }),
  _A('farina', 'Farina 00', ['farina', 'farina 00', 'farina bianca'], 340, 11, 76.2, 2.2, 1, 50, ['cereale'], { cucchiaio: 10 }),
  _A('barretta-proteica', 'Barretta proteica', ['barretta proteica', 'protein bar', 'barretta'], 360, 33, 20, 8, 300, 60, ['processato'], { pezzo: 60 }),

  // Frutta
  _A('banana', 'Banana', ['banana', 'banane'], 89, 1.1, 22.8, 2.6, 1, 120, [], { pezzo: 120 }),
  _A('arancia', 'Arancia', ['arancia', 'arance'], 47, 0.9, 11.8, 2.4, 0, 150, [], { pezzo: 150 }),
  _A('mandarino', 'Mandarino / clementina', ['mandarino', 'mandarini', 'clementina', 'clementine'], 53, 0.8, 13.3, 1.8, 2, 80, [], { pezzo: 80 }),
  _A('pera', 'Pera', ['pera', 'pere'], 57, 0.4, 15.2, 3.1, 1, 170, [], { pezzo: 170 }),
  _A('kiwi', 'Kiwi', ['kiwi'], 61, 1.1, 14.7, 3, 3, 80, [], { pezzo: 80 }),
  _A('pesca', 'Pesca', ['pesca', 'pesche', 'nettarina', 'nettarine'], 39, 0.9, 9.5, 1.5, 0, 150, [], { pezzo: 150 }),
  _A('albicocche', 'Albicocche', ['albicocche', 'albicocca'], 48, 1.4, 11.1, 2, 1, 40, [], { pezzo: 40 }),
  _A('uva', 'Uva', ['uva', 'acino', 'grappolo'], 69, 0.7, 18.1, 0.9, 2, 150, []),
  _A('ananas', 'Ananas', ['ananas'], 50, 0.5, 13.1, 1.4, 1, 150, [], { fetta: 80 }),
  _A('anguria', 'Anguria', ['anguria', 'cocomero'], 30, 0.6, 7.6, 0.4, 1, 300, [], { fetta: 300 }),
  _A('melone', 'Melone', ['melone'], 34, 0.8, 8.2, 0.9, 16, 200, [], { fetta: 150 }),
  _A('ciliegie', 'Ciliegie', ['ciliegie', 'ciliegia', 'amarene'], 63, 1.1, 16.1, 2.1, 0, 150, [], { pezzo: 7 }),
  _A('fichi', 'Fichi', ['fichi', 'fico'], 74, 0.8, 19.2, 2.9, 1, 100, [], { pezzo: 50 }),
  _A('cachi', 'Cachi', ['cachi', 'caco', 'kaki'], 70, 0.6, 18.6, 3.6, 1, 180, [], { pezzo: 180 }),
  _A('datteri', 'Datteri', ['datteri', 'dattero'], 282, 2.5, 75, 8, 2, 30, [], { pezzo: 8 }),
  _A('uvetta', 'Uvetta', ['uvetta', 'uva passa', 'uva sultanina'], 299, 3.1, 79, 3.7, 11, 20, [], { cucchiaio: 12 }),
  _A('prugne-secche', 'Prugne secche', ['prugne secche', 'prugne', 'prugna'], 240, 2.2, 63.6, 7.1, 2, 30, [], { pezzo: 8 }),

  // Condimenti, dolci, bevande
  _A('zucchero', 'Zucchero', ['zucchero', 'zucchero di canna'], 400, 0, 100, 0, 1, 5, [], { cucchiaino: 5, cucchiaio: 12, bustina: 5 }),
  _A('miele', 'Miele', ['miele'], 304, 0.3, 82.4, 0.2, 4, 10, [], { cucchiaino: 7, cucchiaio: 21 }),
  _A('marmellata', 'Marmellata / confettura', ['marmellata', 'confettura'], 250, 0.4, 62, 1, 20, 20, [], { cucchiaino: 10, cucchiaio: 20 }),
  _A('nutella', 'Crema spalmabile nocciole', ['nutella', 'crema di nocciole', 'crema spalmabile'], 539, 6.3, 57.8, 3.4, 41, 15, ['processato'], { cucchiaino: 8, cucchiaio: 20 }),
  _A('ketchup', 'Ketchup', ['ketchup'], 101, 1.2, 24.3, 0.3, 907, 15, ['processato'], { cucchiaio: 15, cucchiaino: 5 }),
  _A('salsa-soia', 'Salsa di soia', ['salsa di soia', 'soia', 'tamari'], 53, 8.1, 4.9, 0.8, 5493, 10, ['processato'], { cucchiaio: 15, cucchiaino: 5 }),
  _A('senape', 'Senape', ['senape', 'mostarda'], 66, 4, 5.3, 3.3, 1100, 10, [], { cucchiaino: 5, cucchiaio: 15 }),
  _A('aceto-balsamico', 'Aceto balsamico', ['aceto balsamico', 'balsamico', 'aceto'], 88, 0.5, 17, 0, 23, 10, [], { cucchiaio: 15, cucchiaino: 5 }),
  _A('sale', 'Sale', ['sale', 'sale fino', 'sale grosso'], 0, 0, 0, 0, 38700, 1, [], { pizzico: 0.5, cucchiaino: 6 }),
  _A('brodo', 'Brodo vegetale (dado)', ['brodo', 'brodo vegetale', 'dado', 'brodo di dado'], 5, 0.5, 0.5, 0, 300, 250, ['processato'], { tazza: 250 }),
  _A('caffe', 'Caffè espresso', ['caffe', 'espresso', 'caffe espresso', 'caffe amaro'], 9, 0.1, 1.7, 0, 14, 30, [], { pezzo: 30, tazzina: 30 }),
  _A('cappuccino', 'Cappuccino', ['cappuccino'], 40, 2.4, 3.4, 0, 35, 150, ['latticino'], { pezzo: 150, tazza: 150 }),
  _A('succo-arancia', "Succo d'arancia", ['succo d arancia', 'spremuta', 'succo di frutta', 'succo'], 45, 0.7, 10.4, 0.2, 1, 200, [], { bicchiere: 200 }),
  _A('cola', 'Cola / bibita zuccherata', ['coca cola', 'cola', 'bibita', 'aranciata', 'the freddo'], 42, 0, 10.6, 0, 4, 330, ['processato'], { pezzo: 330, lattina: 330, bicchiere: 200, bottiglia: 500 }),
  _A('cola-zero', 'Bibita zero', ['coca zero', 'cola zero', 'bibita zero', 'coca light', 'pepsi max'], 0.3, 0, 0, 0, 10, 330, [], { pezzo: 330, lattina: 330, bicchiere: 200, bottiglia: 500 }),
  _A('birra', 'Birra', ['birra', 'birre', 'birra chiara'], 43, 0.5, 3.6, 0, 4, 330, [], { pezzo: 330, bicchiere: 330, bottiglia: 330, lattina: 330, pinta: 500 }),
  _A('vino-rosso', 'Vino rosso', ['vino', 'vino rosso'], 85, 0.1, 2.6, 0, 4, 125, [], { pezzo: 125, bicchiere: 125, calice: 125 }),
  _A('vino-bianco', 'Vino bianco', ['vino bianco'], 82, 0.1, 2.6, 0, 5, 125, [], { pezzo: 125, bicchiere: 125, calice: 125 }),
  _A('prosecco', 'Prosecco / spumante', ['prosecco', 'spumante', 'bollicine', 'champagne'], 78, 0.1, 1.5, 0, 5, 125, [], { pezzo: 125, bicchiere: 125, calice: 125 }),
  _A('superalcolico', 'Superalcolico (40%)', ['gin', 'vodka', 'whisky', 'rum', 'grappa', 'amaro', 'superalcolico'], 231, 0, 0, 0, 1, 40, [], { pezzo: 40, bicchiere: 40, bicchierino: 40 }),
  _A('spritz', 'Spritz', ['spritz', 'aperol spritz', 'aperitivo'], 115, 0, 11, 0, 5, 200, [], { bicchiere: 200, pezzo: 200 }),
);

// — Carni: tagli specifici (valori per 100 g a crudo, parte edibile).
ALIMENTI_BASE.push(
  // Pollo e pollame
  _A('pollo-intero', 'Pollo intero (con pelle)', ['pollo intero', 'pollo con pelle', 'pollo arrosto', 'pollo allo spiedo', 'galletto', 'pollo ruspante'], 171, 19, 0, 0, 70, 250, ['carne-bianca']),
  _A('cosce-pollo-pelle', 'Cosce di pollo (con pelle)', ['cosce di pollo con pelle', 'coscia di pollo con pelle', 'fusi con pelle', 'sovracosce con pelle', 'cosce con pelle'], 200, 18, 0, 0, 80, 200, ['carne-bianca'], { pezzo: 150 }),
  _A('petto-pollo-pelle', 'Petto di pollo (con pelle)', ['petto di pollo con pelle', 'petto con pelle'], 172, 20.9, 0, 0, 63, 200, ['carne-bianca']),
  _A('fegatini', 'Fegatini di pollo', ['fegatini', 'fegatini di pollo', 'fegato di pollo'], 119, 16.9, 0.7, 0, 71, 100, ['carne-bianca']),
  _A('durelli', 'Durelli di pollo', ['durelli', 'ventrigli', 'durelli di pollo'], 94, 17.7, 0, 0, 69, 150, ['carne-bianca']),
  _A('coscia-tacchino', 'Coscia di tacchino', ['coscia di tacchino', 'fusello di tacchino', 'sovracoscia di tacchino', 'cosce di tacchino'], 120, 19.5, 0, 0, 80, 200, ['carne-bianca']),
  _A('faraona', 'Faraona', ['faraona'], 135, 20.6, 0, 0, 69, 250, ['carne-bianca']),
  _A('anatra', "Petto d'anatra", ['anatra', 'petto d anatra', 'petto di anatra', 'anatra all arancia'], 123, 23.5, 0, 0, 105, 200, ['carne-bianca']),
  _A('quaglia', 'Quaglia', ['quaglia', 'quaglie'], 134, 21.8, 0, 0, 53, 200, ['carne-bianca'], { pezzo: 100 }),
  _A('fagiano', 'Fagiano', ['fagiano'], 133, 23.6, 0, 0, 40, 200, ['carne-bianca']),
  _A('pollo-affettato', 'Petto di pollo affettato', ['petto di pollo affettato', 'affettato di pollo', 'pollo arrosto affettato', 'pollo affettato'], 105, 19, 1.5, 0, 900, 50, ['carne-bianca', 'processato'], { fetta: 10 }),
  _A('salsiccia-pollo', 'Salsiccia di pollo/tacchino', ['salsiccia di pollo', 'salsiccia di tacchino', 'salsiccia bianca'], 170, 16, 2, 0, 800, 150, ['carne-bianca', 'processato'], { pezzo: 80 }),
  _A('cordon-bleu', 'Cordon bleu', ['cordon bleu', 'cordon blue'], 250, 15, 17, 1, 600, 120, ['carne-bianca', 'processato'], { pezzo: 120 }),

  // Maiale
  _A('filetto-maiale', 'Filetto di maiale', ['filetto di maiale', 'filetto maiale', 'filettino di maiale', 'filetto di suino'], 120, 21, 0, 0, 50, 180, ['carne-rossa']),
  _A('braciola-maiale', 'Braciola / costoletta di maiale', ['braciola di maiale', 'braciole di maiale', 'costoletta di maiale', 'costolette di maiale', 'braciola', 'bistecca di maiale', 'nodino di maiale'], 172, 20, 0, 0, 55, 200, ['carne-rossa'], { pezzo: 200 }),
  _A('costine', 'Costine di maiale', ['costine', 'costine di maiale', 'costicine', 'spuntature', 'puntine', 'ribs', 'costolette di maiale alla griglia'], 277, 15.5, 0, 0, 81, 250, ['carne-rossa']),
  _A('spalla-maiale', 'Spalla di maiale', ['spalla di maiale', 'capocollo fresco', 'coppa di maiale fresca', 'arrosto di spalla'], 186, 17.2, 0, 0, 72, 200, ['carne-rossa']),
  _A('pancia-maiale', 'Pancia di maiale', ['pancia di maiale', 'pancetta fresca', 'pork belly', 'pancia'], 518, 9.3, 0, 0, 32, 150, ['carne-rossa', 'grasso']),
  _A('stinco', 'Stinco di maiale', ['stinco', 'stinco di maiale', 'stinco al forno'], 185, 18, 0, 0, 70, 300, ['carne-rossa']),
  _A('macinato-maiale', 'Macinato di maiale', ['macinato di maiale', 'carne trita di maiale', 'trito di maiale'], 263, 16.9, 0, 0, 56, 150, ['carne-rossa']),
  _A('macinato-misto', 'Macinato misto (manzo e maiale)', ['macinato misto', 'macinato manzo e maiale', 'carne macinata mista'], 220, 18.5, 0, 0, 60, 150, ['carne-rossa']),
  _A('cotechino', 'Cotechino / zampone', ['cotechino', 'zampone'], 320, 18, 1, 0, 900, 150, ['carne-rossa', 'processato']),
  _A('porchetta', 'Porchetta', ['porchetta', 'porchetta di ariccia', 'panino con porchetta'], 270, 22, 0, 0, 900, 100, ['carne-rossa', 'processato'], { fetta: 30 }),
  _A('lardo', 'Lardo', ['lardo', 'lardo di colonnata'], 800, 3, 0, 0, 1500, 15, ['carne-rossa', 'processato', 'grasso'], { fetta: 5 }),
  _A('culatello', 'Culatello', ['culatello', 'fiocco di prosciutto'], 260, 30, 0, 0, 1900, 50, ['carne-rossa', 'processato'], { fetta: 10 }),
  _A('nduja', "'Nduja", ['nduja', 'ndujia'], 480, 12, 1, 0, 1500, 20, ['carne-rossa', 'processato'], { cucchiaino: 8 }),

  // Manzo, vitello
  _A('filetto-manzo', 'Filetto di manzo', ['filetto di manzo', 'filetto', 'medaglione di manzo', 'tournedos', 'filetto di vitellone'], 127, 20.5, 0, 0, 52, 180, ['carne-rossa']),
  _A('controfiletto', 'Controfiletto / entrecôte', ['controfiletto', 'entrecote', 'lombata di manzo', 'roastbeef crudo', 'sirloin', 'tagliata', 'tagliata di manzo'], 165, 21, 0, 0, 55, 220, ['carne-rossa']),
  _A('costata', 'Costata / fiorentina', ['costata', 'costata di manzo', 'fiorentina', 'bistecca alla fiorentina', 't-bone', 'ribeye', 'bistecca con osso'], 220, 19, 0, 0, 55, 400, ['carne-rossa']),
  _A('manzo-spezzatino', 'Manzo da spezzatino / spalla', ['carne per spezzatino', 'spalla di manzo', 'cappello del prete', 'reale di manzo', 'polpa di manzo', 'brasato', 'arrosto di manzo', 'stracotto'], 150, 20, 0, 0, 60, 200, ['carne-rossa']),
  _A('muscolo-manzo', 'Muscolo / ossobuco', ['muscolo di manzo', 'muscolo', 'geretto', 'ossobuco', 'ossibuchi', 'stinco di vitello'], 120, 21, 0, 0, 60, 250, ['carne-rossa']),
  _A('biancostato', 'Biancostato / punta di petto', ['biancostato', 'punta di petto', 'brisket', 'carne da bollito', 'bollito', 'bollito misto', 'lesso di manzo'], 230, 18, 0, 0, 60, 250, ['carne-rossa']),
  _A('macinato-magro', 'Macinato di manzo magro (5%)', ['macinato magro', 'macinato di manzo magro', 'macinato 5%', 'macinato extra magro'], 137, 21.4, 0, 0, 66, 150, ['carne-rossa']),
  _A('costoletta-vitello', 'Costoletta / nodino di vitello', ['costoletta di vitello', 'nodino di vitello', 'lombata di vitello', 'braciola di vitello'], 140, 20, 0, 0, 80, 250, ['carne-rossa']),
  _A('trippa', 'Trippa', ['trippa', 'trippa alla romana', 'lampredotto'], 85, 12, 0, 0, 97, 200, ['carne-rossa']),
  _A('lingua', 'Lingua di manzo', ['lingua', 'lingua di manzo', 'lingua di vitello'], 224, 14.7, 0, 0, 69, 150, ['carne-rossa']),
  _A('carne-scatola', 'Carne in scatola', ['carne in scatola', 'simmenthal', 'manzo in gelatina'], 100, 16, 0.5, 0, 900, 90, ['carne-rossa', 'processato'], { scatoletta: 90 }),
  _A('spiedini', 'Spiedini di carne misti', ['spiedini', 'spiedino', 'spiedini di carne', 'spiedini misti'], 190, 20, 1.5, 0.5, 300, 150, ['carne-rossa'], { pezzo: 50 }),

  // Agnello, capretto, ovini
  _A('costolette-agnello', "Costolette d'agnello", ['costolette di agnello', 'costolette d agnello', 'scottadito', 'agnello scottadito', 'costine di agnello'], 230, 17, 0, 0, 70, 200, ['carne-rossa']),
  _A('capretto', 'Capretto', ['capretto'], 122, 20.6, 0, 0, 82, 200, ['carne-rossa']),
  _A('arrosticini', 'Arrosticini (pecora)', ['arrosticini', 'arrosticino', 'pecora', 'montone', 'castrato'], 220, 18, 0, 0, 70, 200, ['carne-rossa'], { pezzo: 25 }),

  // Selvaggina
  _A('cinghiale', 'Cinghiale', ['cinghiale', 'ragu di cinghiale crudo'], 122, 21.5, 0, 0, 70, 200, ['carne-rossa']),
  _A('cervo', 'Cervo / capriolo', ['cervo', 'capriolo', 'daino', 'selvaggina'], 120, 23, 0, 0, 50, 200, ['carne-rossa']),
  _A('lepre', 'Lepre', ['lepre'], 113, 21.8, 0, 0, 50, 200, ['carne-rossa']),
);

// — Pesce, molluschi e crostacei (valori per 100 g a crudo, parte edibile).
ALIMENTI_BASE.push(
  _A('dentice', 'Dentice', ['dentice'], 101, 20, 0, 0, 70, 250, ['pesce']),
  _A('cernia', 'Cernia', ['cernia'], 92, 19.4, 0, 0, 54, 250, ['pesce']),
  _A('ricciola', 'Ricciola', ['ricciola'], 146, 23, 0, 0, 40, 200, ['pesce', 'pesce-azzurro']),
  _A('palombo', 'Palombo', ['palombo', 'verdesca', 'smeriglio'], 80, 16, 0, 0, 80, 200, ['pesce']),
  _A('persico', 'Pesce persico', ['persico', 'pesce persico', 'filetti di persico', 'persico reale'], 91, 19.4, 0, 0, 62, 200, ['pesce']),
  _A('tilapia', 'Tilapia', ['tilapia'], 96, 20, 0, 0, 52, 200, ['pesce']),
  _A('pangasio', 'Pangasio', ['pangasio', 'pangasius'], 92, 15, 0, 0, 70, 200, ['pesce']),
  _A('triglia', 'Triglia', ['triglia', 'triglie'], 123, 15.8, 0, 0, 83, 200, ['pesce']),
  _A('pagello', 'Pagello / pagro', ['pagello', 'fragolino', 'pagro', 'sarago'], 90, 19, 0, 0, 70, 250, ['pesce']),
  _A('san-pietro', 'Pesce San Pietro', ['san pietro', 'pesce san pietro'], 89, 19, 0, 0, 75, 200, ['pesce']),
  _A('rana-pescatrice', 'Rana pescatrice', ['rana pescatrice', 'coda di rospo', 'pescatrice'], 76, 14.5, 0, 0, 18, 200, ['pesce']),
  _A('gallinella', 'Gallinella', ['gallinella', 'gallinella di mare', 'cappone di mare'], 86, 18, 0, 0, 70, 200, ['pesce']),
  _A('cefalo', 'Cefalo / muggine', ['cefalo', 'muggine'], 117, 19.4, 0, 0, 65, 200, ['pesce']),
  _A('lavarello', 'Lavarello / coregone', ['lavarello', 'coregone'], 115, 18, 0, 0, 50, 200, ['pesce']),
  _A('salmone-selvaggio', 'Salmone selvaggio', ['salmone selvaggio', 'salmone sockeye', 'salmone dell alaska'], 142, 19.8, 0, 0, 44, 150, ['pesce']),
  _A('trota-salmonata', 'Trota salmonata', ['trota salmonata'], 141, 20.5, 0, 0, 52, 200, ['pesce']),
  _A('trota-affumicata', 'Trota affumicata', ['trota affumicata'], 140, 22, 0, 0, 900, 80, ['pesce', 'processato']),
  _A('aringa', 'Aringa', ['aringa', 'aringhe'], 158, 18, 0, 0, 90, 150, ['pesce', 'pesce-azzurro']),
  _A('aringa-affumicata', 'Aringa affumicata', ['aringa affumicata', 'renga'], 217, 24.6, 0, 0, 900, 60, ['pesce', 'pesce-azzurro', 'processato']),
  _A('alici-marinate', 'Alici marinate', ['alici marinate', 'acciughe marinate', 'alici al limone'], 160, 20, 1, 0, 1000, 80, ['pesce', 'pesce-azzurro', 'processato']),
  _A('ventresca', 'Ventresca di tonno sott\'olio', ['ventresca', 'ventresca di tonno'], 270, 22, 0, 0, 350, 80, ['pesce', 'processato']),
  _A('anguilla', 'Anguilla', ['anguilla', 'capitone'], 236, 18.4, 0, 0, 51, 150, ['pesce']),
  _A('bottarga', 'Bottarga', ['bottarga', 'bottarga di muggine', 'bottarga di tonno'], 370, 40, 1, 0, 1600, 10, ['pesce', 'processato'], { cucchiaio: 7 }),
  _A('scampi', 'Scampi', ['scampi', 'scampo'], 90, 18.8, 0.5, 0, 180, 200, ['pesce'], { pezzo: 25 }),
  _A('astice', 'Astice / aragosta', ['astice', 'aragosta'], 90, 19, 0.5, 0, 300, 200, ['pesce']),
  _A('granchio', 'Granchio', ['granchio', 'granseola', 'king crab'], 87, 18, 0, 0, 290, 150, ['pesce']),
  _A('canocchie', 'Canocchie', ['canocchie', 'cicale di mare', 'pannocchie'], 80, 15, 1, 0, 200, 200, ['pesce']),
  _A('ostriche', 'Ostriche', ['ostriche', 'ostrica'], 68, 7, 3.9, 0, 210, 100, ['pesce'], { pezzo: 15 }),
  _A('capesante', 'Capesante', ['capesante', 'capasanta', 'cappesante', 'noci di mare'], 69, 12.1, 3.2, 0, 392, 120, ['pesce'], { pezzo: 25 }),
);

// — Verdure, ortaggi, funghi ed erbe (valori per 100 g a crudo).
ALIMENTI_BASE.push(
  _A('rucola', 'Rucola', ['rucola', 'rughetta'], 25, 2.6, 3.7, 1.6, 27, 50, ['verdura']),
  _A('cime-rapa', 'Cime di rapa / friarielli', ['cime di rapa', 'friarielli', 'rapini', 'broccoli di rapa'], 22, 3.2, 2.9, 2.7, 33, 250, ['verdura']),
  _A('romanesco', 'Broccolo romanesco', ['romanesco', 'broccolo romanesco', 'broccolo romano'], 31, 2.8, 5.8, 2.5, 20, 200, ['verdura']),
  _A('verza', 'Verza', ['verza', 'cavolo verza', 'cavolo verzotto'], 27, 2, 6.2, 3.1, 28, 200, ['verdura']),
  _A('cavolo-cinese', 'Cavolo cinese / pak choi', ['cavolo cinese', 'pak choi', 'bok choy', 'cavolo di napa'], 13, 1.5, 2.2, 1, 65, 200, ['verdura']),
  _A('cavolo-rapa', 'Cavolo rapa', ['cavolo rapa', 'cavolorapa'], 27, 1.7, 6.2, 3.6, 20, 200, ['verdura']),
  _A('sedano-rapa', 'Sedano rapa', ['sedano rapa', 'sedano di verona'], 42, 1.5, 9.2, 1.8, 100, 200, ['verdura']),
  _A('rapa', 'Rapa bianca', ['rapa', 'rape', 'rapa bianca'], 28, 0.9, 6.4, 1.8, 67, 200, ['verdura']),
  _A('topinambur', 'Topinambur', ['topinambur', 'carciofo di gerusalemme'], 73, 2, 17.6, 1.6, 4, 150, ['verdura']),
  _A('fiori-zucca', 'Fiori di zucca', ['fiori di zucca', 'fiori di zucchina'], 15, 1, 3.1, 0.9, 5, 60, ['verdura'], { pezzo: 10 }),
  _A('friggitelli', 'Friggitelli', ['friggitelli', 'peperoncini verdi dolci', 'peperoni friggitelli'], 20, 0.9, 4.6, 1.7, 3, 200, ['verdura']),
  _A('carciofini-olio', "Carciofini sott'olio", ['carciofini sott olio', 'carciofini', 'carciofi sott olio'], 110, 2, 7, 4, 500, 50, ['verdura', 'grasso', 'processato'], { pezzo: 15 }),
  _A('porcini', 'Funghi porcini', ['porcini', 'funghi porcini', 'porcino'], 26, 3.9, 3.5, 2.5, 6, 150, ['verdura']),
  _A('pleurotus', 'Funghi pleurotus / cardoncelli', ['pleurotus', 'cardoncelli', 'funghi ostrica', 'orecchioni'], 33, 3.3, 6.1, 2.3, 18, 150, ['verdura']),
  _A('finferli', 'Finferli / gallinacci', ['finferli', 'gallinacci', 'galletti funghi', 'cantarelli'], 38, 1.5, 6.8, 3.8, 9, 150, ['verdura']),
  _A('shiitake', 'Funghi shiitake', ['shiitake', 'funghi shiitake'], 34, 2.2, 6.8, 2.5, 9, 100, ['verdura']),
  _A('agretti', 'Agretti', ['agretti', 'barba di frate', 'roscano'], 17, 1.8, 3.5, 2, 100, 200, ['verdura']),
  _A('tarassaco', 'Tarassaco', ['tarassaco', 'cicoria selvatica', 'dente di leone', 'piscialetto'], 45, 2.7, 9.2, 3.5, 76, 150, ['verdura']),
  _A('cardi', 'Cardi', ['cardi', 'cardo', 'gobbi'], 17, 0.7, 3.8, 1.6, 170, 200, ['verdura']),
  _A('taccole', 'Taccole', ['taccole', 'piattoni', 'fagioli piattoni', 'snow peas'], 42, 2.8, 7.5, 2.6, 4, 150, ['verdura']),
  _A('fave', 'Fave fresche', ['fave', 'fave fresche', 'baccelli'], 72, 5.6, 11.7, 4.2, 25, 150, ['legume']),
  _A('mais', 'Mais dolce (in scatola, sgocciolato)', ['mais', 'mais dolce', 'mais in scatola', 'granturco'], 81, 2.9, 16.5, 2, 200, 80, ['cereale', 'processato']),
  _A('aglio', 'Aglio', ['aglio', 'spicchio d aglio', 'spicchio di aglio'], 149, 6.4, 33.1, 2.1, 17, 3, ['verdura'], { pezzo: 3 }),
  _A('prezzemolo', 'Prezzemolo', ['prezzemolo'], 36, 3, 6.6, 3.3, 56, 5, ['verdura'], { cucchiaio: 4 }),
  _A('basilico', 'Basilico', ['basilico', 'foglie di basilico'], 23, 3.2, 2.7, 1.6, 4, 5, ['verdura']),
  _A('capperi', 'Capperi', ['capperi', 'cappero'], 23, 2.4, 4.9, 3.2, 2350, 10, ['verdura', 'processato'], { cucchiaio: 9, cucchiaino: 3 }),
  _A('concentrato', 'Concentrato di pomodoro', ['concentrato di pomodoro', 'concentrato', 'pomodoro concentrato'], 82, 4.3, 18.9, 4.1, 59, 15, ['verdura'], { cucchiaio: 15, cucchiaino: 5 }),
  _A('verdure-surgelate', 'Verdure miste surgelate', ['verdure miste surgelate', 'verdure surgelate', 'verdure congelate', 'misto di verdure surgelate', 'misto per wok', 'verdure per wok', 'contorno di verdure surgelate'], 35, 2, 7.3, 2.8, 30, 200, ['verdura']),
);

// — Ingredienti per le cucine del mondo (valori per 100 g).
ALIMENTI_BASE.push(
  _A('pita', 'Pane pita', ['pita', 'pane pita', 'pita greca'], 275, 9, 55.2, 2.2, 530, 60, ['cereale'], { pezzo: 60 }),
  _A('naan', 'Pane naan', ['naan', 'pane naan', 'pane indiano'], 290, 9, 50, 2, 450, 90, ['cereale'], { pezzo: 90 }),
  _A('tortilla-mais', 'Tortillas di mais', ['tortillas di mais', 'tortilla di mais', 'gusci per tacos'], 218, 5.7, 44.3, 6.3, 45, 75, ['cereale'], { pezzo: 25 }),
  _A('bulgur', 'Bulgur', ['bulgur', 'burghul'], 342, 12.3, 75.9, 12.5, 17, 60, ['cereale']),
  _A('noodles-riso', 'Noodles di riso (secchi)', ['noodles di riso', 'spaghetti di riso', 'vermicelli di riso', 'tagliatelle di riso', 'rice noodles'], 360, 6, 80.6, 1.6, 50, 70, ['cereale']),
  _A('noodles-uovo', "Noodles all'uovo (secchi)", ['noodles', 'noodles all uovo', 'spaghetti cinesi', 'tagliolini cinesi', 'udon', 'soba'], 384, 14, 73.3, 3.3, 20, 80, ['cereale']),
  _A('kimchi', 'Kimchi', ['kimchi', 'kimchee'], 15, 1.1, 3.1, 1.6, 500, 50, ['verdura', 'processato']),
  _A('miso', 'Miso (pasta)', ['miso', 'pasta di miso'], 199, 12, 25, 5, 3700, 20, ['legume', 'processato'], { cucchiaio: 18, cucchiaino: 6 }),
  _A('tzatziki', 'Tzatziki', ['tzatziki', 'salsa tzatziki', 'salsa allo yogurt'], 80, 4, 3.3, 0.3, 300, 50, ['latticino'], { cucchiaio: 20 }),
  _A('falafel', 'Falafel', ['falafel', 'polpette di ceci'], 333, 13.3, 31, 5, 294, 120, ['legume', 'processato'], { pezzo: 20 }),
  _A('paneer', 'Paneer', ['paneer', 'formaggio indiano'], 321, 21, 3, 0, 20, 100, ['latticino']),
  _A('guacamole', 'Guacamole', ['guacamole'], 160, 2, 8.5, 6, 250, 60, ['grasso'], { cucchiaio: 20 }),
  _A('salsa-teriyaki', 'Salsa teriyaki', ['salsa teriyaki', 'teriyaki'], 89, 6, 15.1, 0.1, 3800, 20, ['processato'], { cucchiaio: 18 }),
);

// Pani e lievitati (valori medi per 100 g; carboidrati TOTALI, poi fibra).
ALIMENTI_BASE.push(
  // Pani
  _A('pane-tipo1', 'Pane di tipo 1 / semintegrale', ['pane tipo 1', 'pane di tipo 1', 'pane semintegrale', 'pane tipo 2', 'pane di tipo 2', 'pane di farina tipo 1'], 255, 8.8, 54, 4.5, 450, 50, ['cereale'], { fetta: 30, pezzo: 60 }),
  _A('pane-semola', 'Pane di semola (pugliese, Altamura)', ['pane di semola', 'pane pugliese', 'pane di altamura', 'pane di semola rimacinata', 'pane siciliano', 'pane di grano duro', 'pane cafone'], 265, 9, 57, 3.2, 500, 60, ['cereale'], { fetta: 50, pezzo: 80 }),
  _A('pane-toscano', 'Pane toscano (sciapo)', ['pane toscano', 'pane sciapo', 'pane sciocco', 'pane senza sale'], 270, 8.5, 59, 3, 15, 50, ['cereale'], { fetta: 35 }),
  _A('coppia-ferrarese', 'Coppia ferrarese', ['coppia ferrarese', 'pane ferrarese', 'ciupeta'], 285, 9, 62, 2.6, 500, 60, ['cereale'], { pezzo: 80 }),
  _A('ciabatta', 'Ciabatta', ['ciabatta', 'ciabattina', 'pane ciabatta'], 270, 8.8, 56, 2.5, 550, 80, ['cereale'], { pezzo: 80, fetta: 30 }),
  _A('pane-cereali', 'Pane ai cereali (multicereali)', ['pane ai cereali', 'pane multicereali', 'pane ai 5 cereali', 'pane ai 7 cereali', 'pane ai semi', 'pane con semi'], 250, 9.5, 52, 6.5, 470, 50, ['cereale'], { fetta: 35, pezzo: 70 }),
  _A('pane-farro', 'Pane di farro', ['pane di farro', 'pane al farro'], 250, 10, 55, 5.5, 450, 50, ['cereale'], { fetta: 35 }),
  _A('pane-kamut', 'Pane di grano Khorasan (Kamut)', ['pane di kamut', 'pane kamut', 'pane khorasan'], 255, 10.5, 55, 5, 450, 50, ['cereale'], { fetta: 35 }),
  _A('pane-olive', 'Pane alle olive', ['pane alle olive', 'pane con le olive'], 270, 8, 50, 3, 700, 60, ['cereale'], { fetta: 35 }),
  _A('pane-noci', 'Pane alle noci', ['pane alle noci', 'pane con le noci'], 300, 9.5, 48, 4.5, 450, 50, ['cereale'], { fetta: 35 }),
  _A('pane-senza-glutine', 'Pane senza glutine', ['pane senza glutine', 'pane gluten free'], 260, 3, 54, 6, 500, 50, ['cereale'], { fetta: 30 }),
  _A('pancarre', 'Pancarré / pane in cassetta', ['pancarre', 'pan carre', 'pane in cassetta', 'pane a cassetta', 'pane per tramezzini', 'pane da toast'], 280, 8.5, 53, 3, 520, 50, ['cereale'], { fetta: 25 }),
  _A('pancarre-integrale', 'Pancarré integrale', ['pancarre integrale', 'pan carre integrale', 'pane in cassetta integrale', 'pane da toast integrale'], 255, 9.5, 49, 6.5, 480, 50, ['cereale'], { fetta: 25 }),
  _A('panino-latte', 'Panini al latte', ['panini al latte', 'panino al latte', 'paninetti al latte'], 320, 9, 57, 2.5, 450, 60, ['cereale', 'latticino'], { pezzo: 30 }),
  _A('pane-hamburger', 'Panino da hamburger / hot dog', ['pane per hamburger', 'panino per hamburger', 'pane da hamburger', 'bun', 'buns', 'pane per hot dog', 'panino hot dog'], 280, 9.5, 52, 2.5, 480, 70, ['cereale'], { pezzo: 70 }),
  _A('pan-brioche', 'Pan brioche', ['pan brioche', 'pan brioscia', 'pane brioche'], 330, 8, 56, 2, 380, 60, ['cereale', 'processato'], { fetta: 30 }),
  _A('bagel', 'Bagel', ['bagel', 'bagels'], 257, 10, 52.5, 2.1, 450, 90, ['cereale'], { pezzo: 90 }),
  _A('pane-carasau', 'Pane carasau', ['pane carasau', 'carasau', 'carta da musica', 'pane guttiau', 'guttiau'], 375, 12, 78, 3.5, 600, 30, ['cereale'], { pezzo: 15 }),
  _A('pane-azzimo', 'Pane azzimo', ['pane azzimo', 'azzimo', 'matza', 'matzah'], 390, 11, 85, 3.5, 5, 30, ['cereale'], { pezzo: 30 }),
  _A('friselle', 'Friselle', ['friselle', 'frisella', 'frise', 'frisa', 'fresella'], 370, 11, 76, 4.5, 600, 40, ['cereale'], { pezzo: 40 }),
  _A('taralli', 'Taralli', ['taralli', 'tarallo', 'tarallini', 'taralli pugliesi'], 470, 10, 67, 3, 900, 30, ['cereale', 'processato'], { pezzo: 5 }),
  _A('tigelle', 'Tigelle / crescentine', ['tigelle', 'tigella', 'crescentine', 'crescentina'], 310, 8, 55, 2, 600, 70, ['cereale'], { pezzo: 35 }),
  _A('gnocco-fritto', 'Gnocco fritto / torta fritta', ['gnocco fritto', 'gnocchi fritti', 'torta fritta', 'pinzini'], 370, 7, 47, 1.5, 600, 75, ['cereale', 'processato'], { pezzo: 25 }),

  // Pizze e affini (pizza intera, al piatto)
  // Pizza romana (bassa e croccante) condita: 1 pizza ≈ 320 g = 800 kcal, 45 g proteine, 90 g carbo netti.
  _A('pizza-romana', 'Pizza romana condita', ['pizza romana', 'pizza romana condita', 'pizza alla romana', 'pizza sottile', 'pizza bassa', 'pizza scrocchiarella', 'pizze romane', 'pizza tonda romana'], 250, 14.1, 30, 1.9, 560, 320, ['cereale', 'latticino'], { pezzo: 320, fetta: 40 }),
  _A('pizza-marinara', 'Pizza marinara', ['pizza marinara', 'marinara'], 210, 6, 38, 2.5, 500, 300, ['cereale'], { pezzo: 300, fetta: 40 }),
  _A('pizza-diavola', 'Pizza diavola (salame piccante)', ['pizza diavola', 'diavola', 'pizza al salame piccante', 'pizza salamino'], 265, 11.5, 34, 2, 750, 350, ['cereale', 'latticino', 'processato'], { pezzo: 350, fetta: 45 }),
  _A('pizza-capricciosa', 'Pizza capricciosa', ['pizza capricciosa', 'capricciosa', 'pizza prosciutto e funghi', 'pizza cotto e funghi'], 235, 10.5, 32, 2.2, 650, 380, ['cereale', 'latticino', 'processato'], { pezzo: 380, fetta: 48 }),
  _A('pizza-4formaggi', 'Pizza quattro formaggi', ['pizza quattro formaggi', 'pizza 4 formaggi', 'pizza ai quattro formaggi'], 280, 13, 32, 1.8, 700, 350, ['cereale', 'latticino'], { pezzo: 350, fetta: 45 }),
  _A('pizza-verdure', 'Pizza alle verdure', ['pizza alle verdure', 'pizza vegetariana', 'pizza ortolana'], 200, 8, 32, 3, 500, 380, ['cereale', 'latticino', 'verdura'], { pezzo: 380, fetta: 48 }),
  _A('pizza-rossa-taglio', 'Pizza rossa al taglio', ['pizza rossa', 'pizza al taglio', 'pizza al pomodoro', 'pizzetta', 'pizzette'], 240, 6, 42, 2.5, 600, 150, ['cereale'], { pezzo: 120 }),
  _A('pizza-bianca', 'Pizza bianca (romana)', ['pizza bianca', 'pizza bianca romana', 'pizza al rosmarino', 'schiacciata', 'schiacciata toscana'], 300, 8, 52.5, 2.5, 700, 100, ['cereale'], { pezzo: 100 }),
  _A('pinsa', 'Pinsa romana (margherita)', ['pinsa', 'pinsa romana'], 245, 9.5, 37, 2.2, 550, 300, ['cereale', 'latticino'], { pezzo: 300 }),
  _A('calzone', 'Calzone al forno', ['calzone', 'calzone al forno', 'calzone farcito'], 265, 11, 34, 2, 650, 300, ['cereale', 'latticino', 'processato'], { pezzo: 300 }),
  _A('panzerotto', 'Panzerotto fritto', ['panzerotto', 'panzerotti', 'panzerotto fritto'], 300, 9, 33, 1.5, 550, 150, ['cereale', 'latticino'], { pezzo: 150 }),

  // Lievitati dolci
  _A('cornetto-crema', 'Cornetto alla crema', ['cornetto alla crema', 'cornetto crema', 'brioche alla crema', 'croissant alla crema'], 375, 7, 50, 1.5, 300, 80, ['cereale', 'processato'], { pezzo: 80 }),
  _A('cornetto-cioccolato', 'Cornetto al cioccolato / saccottino', ['cornetto al cioccolato', 'cornetto alla nutella', 'cornetto nutella', 'brioche al cioccolato', 'saccottino', 'saccottino al cioccolato', 'pain au chocolat', 'croissant al cioccolato'], 420, 7, 54, 2.5, 300, 80, ['cereale', 'processato'], { pezzo: 80 }),
  _A('cornetto-marmellata', 'Cornetto alla marmellata', ['cornetto alla marmellata', 'cornetto marmellata', 'cornetto all albicocca', 'brioche alla marmellata'], 380, 6.5, 55, 2, 300, 80, ['cereale', 'processato'], { pezzo: 80 }),
  _A('cornetto-integrale', 'Cornetto integrale', ['cornetto integrale', 'cornetto integrale al miele', 'brioche integrale', 'croissant integrale'], 390, 8, 52, 5, 350, 65, ['cereale', 'processato'], { pezzo: 65 }),
  _A('krapfen', 'Krapfen / bombolone', ['krapfen', 'bombolone', 'bomboloni', 'graffa', 'graffe', 'ciambella fritta', 'ciambella zuccherata', 'donut', 'donuts'], 380, 6.5, 48.5, 1.5, 300, 80, ['cereale', 'processato'], { pezzo: 80 }),
  _A('maritozzo', 'Maritozzo con la panna', ['maritozzo', 'maritozzi', 'maritozzo con la panna'], 360, 6, 41.5, 1.5, 150, 120, ['cereale', 'latticino', 'processato'], { pezzo: 120 }),
  _A('baba', 'Babà al rum', ['baba', 'baba al rum'], 270, 4.5, 47, 1, 150, 60, ['cereale', 'processato'], { pezzo: 60 }),
  _A('girella', 'Danese / girella', ['danese', 'girella', 'girelle', 'fagottino', 'treccia', 'treccina'], 390, 6, 54, 2, 300, 70, ['cereale', 'processato'], { pezzo: 70 }),
  _A('panettone', 'Panettone', ['panettone', 'fetta di panettone'], 365, 7, 57, 1.8, 200, 80, ['cereale', 'processato'], { fetta: 80 }),
  _A('pandoro', 'Pandoro', ['pandoro', 'fetta di pandoro'], 410, 8, 59.5, 1.2, 200, 80, ['cereale', 'processato'], { fetta: 80 }),
  _A('colomba', 'Colomba pasquale', ['colomba', 'colomba pasquale'], 380, 7.5, 57, 1.8, 200, 80, ['cereale', 'processato'], { fetta: 80 }),
);

// Pasta ripiena e al forno.
ALIMENTI_BASE.push(
  // Impasti sottili da forno (crudi, come escono dalla confezione). "foglio" = un foglio di fillo.
  _A('pasta-fillo', 'Pasta fillo', ['pasta fillo', 'fillo', 'pasta phyllo', 'phyllo', 'filo pastry', 'pasta filo', 'fogli di pasta fillo'], 299, 7.1, 52.6, 1.9, 480, 40, ['cereale', 'processato'], { fetta: 20 }),
  _A('pasta-sfoglia', 'Pasta sfoglia', ['pasta sfoglia', 'sfoglia', 'rotolo di pasta sfoglia', 'pasta sfoglia pronta'], 558, 7.4, 45.7, 1.5, 250, 50, ['cereale', 'processato', 'grasso']),
  _A('pasta-brisee', 'Pasta brisée', ['pasta brisee', 'brisee', 'pasta brise', 'pasta frolla salata', 'rotolo di pasta brisee'], 450, 6, 50, 2, 350, 50, ['cereale', 'processato', 'grasso']),
  _A('pasta-kataifi', 'Pasta kataifi', ['pasta kataifi', 'kataifi', 'kadaif', 'kadayif', 'pasta kadaif', 'pasta kataifi cruda'], 340, 9, 71, 2.5, 400, 40, ['cereale', 'processato']),
  _A('cannelloni', "Cannelloni di pasta all'uovo (secchi)", ['cannelloni', 'cannelloni secchi', 'cannelloni all uovo', 'tubi per cannelloni', 'manicotti'], 366, 13, 70.5, 2.5, 20, 80, ['cereale']),
  _A('cannelloni-carne', 'Cannelloni al forno (ripieni di carne)', ['cannelloni al forno', 'cannelloni ripieni', 'cannelloni di carne', 'cannelloni al ragu'], 165, 8.5, 15, 1, 380, 300, ['cereale', 'carne-rossa', 'latticino']),
  _A('cannelloni-ricotta', 'Cannelloni ricotta e spinaci', ['cannelloni ricotta e spinaci', 'cannelloni di magro', 'cannelloni alla ricotta'], 150, 7, 15.2, 1.2, 350, 300, ['cereale', 'latticino']),
);

// Dolci (valori medi per 100 g; carboidrati TOTALI, poi fibra). Tag "dolce" per le regole settimanali.
ALIMENTI_BASE.push(
  // Torte
  _A('torta-cioccolato', 'Torta al cioccolato', ['torta al cioccolato', 'torta cioccolato', 'torta caprese', 'caprese al cioccolato', 'tenerina', 'torta tenerina'], 400, 5.5, 54.5, 2.5, 300, 80, ['cereale', 'processato'], { fetta: 80 }),
  _A('crostata', 'Crostata alla marmellata', ['crostata', 'crostata alla marmellata', 'crostata di frutta', 'crostata alla frutta'], 380, 5, 61.5, 1.5, 150, 80, ['cereale', 'processato'], { fetta: 80 }),
  _A('torta-mele', 'Torta di mele', ['torta di mele', 'torta alle mele', 'apple pie'], 260, 4, 39.5, 1.5, 180, 100, ['cereale', 'processato'], { fetta: 100 }),
  _A('ciambellone', 'Ciambellone / torta margherita', ['ciambellone', 'ciambella', 'torta margherita', 'torta allo yogurt', 'torta paradiso', 'torta della colazione'], 380, 7, 56, 1, 250, 70, ['cereale', 'processato'], { fetta: 70 }),
  _A('pan-spagna', 'Pan di Spagna', ['pan di spagna', 'pandispagna'], 290, 8, 55.5, 0.5, 100, 50, ['cereale', 'processato'], { fetta: 50 }),
  _A('cheesecake', 'Cheesecake', ['cheesecake', 'cheese cake', 'torta al formaggio'], 321, 5.5, 26, 0.5, 300, 110, ['latticino', 'processato'], { fetta: 110 }),
  _A('sacher', 'Torta Sacher', ['sacher', 'torta sacher', 'sachertorte'], 380, 5, 53, 3, 150, 80, ['cereale', 'processato'], { fetta: 80 }),
  _A('torta-nonna', 'Torta della nonna', ['torta della nonna'], 350, 7, 46.5, 1.5, 120, 100, ['cereale', 'processato'], { fetta: 100 }),
  _A('torta-ricotta', 'Torta di ricotta', ['torta di ricotta', 'torta alla ricotta', 'crostata di ricotta'], 280, 9, 30.5, 0.5, 120, 100, ['latticino', 'processato'], { fetta: 100 }),
  _A('strudel', 'Strudel di mele', ['strudel', 'strudel di mele', 'strudel alle mele'], 270, 3.5, 42, 2, 150, 120, ['cereale', 'processato'], { fetta: 120 }),
  _A('castagnaccio', 'Castagnaccio', ['castagnaccio'], 250, 5, 44, 4, 10, 100, ['processato'], { fetta: 100 }),
  // Pasticceria
  _A('cannolo', 'Cannolo siciliano', ['cannolo', 'cannoli', 'cannolo siciliano', 'cannoli siciliani'], 370, 7, 41, 1, 150, 100, ['cereale', 'latticino', 'processato'], { pezzo: 100 }),
  _A('cassata', 'Cassata siciliana', ['cassata', 'cassata siciliana'], 360, 6, 51, 1, 120, 100, ['latticino', 'processato'], { fetta: 100 }),
  _A('sfogliatella', 'Sfogliatella', ['sfogliatella', 'sfogliatelle', 'sfogliatella riccia', 'frolla napoletana'], 360, 7, 46.5, 1.5, 200, 100, ['cereale', 'processato'], { pezzo: 100 }),
  _A('pastiera', 'Pastiera napoletana', ['pastiera', 'pastiera napoletana'], 330, 7, 46.5, 1.5, 150, 120, ['cereale', 'latticino', 'processato'], { fetta: 120 }),
  _A('zeppola', 'Zeppola di San Giuseppe', ['zeppola', 'zeppole', 'zeppola di san giuseppe'], 330, 5.5, 37, 1, 150, 90, ['cereale', 'processato'], { pezzo: 90 }),
  _A('bigne', 'Bignè alla crema', ['bigne', 'bigne alla crema', 'bigne al cioccolato', 'choux', 'eclair', 'eclairs'], 260, 6, 26.5, 0.5, 120, 40, ['cereale', 'processato'], { pezzo: 20 }),
  _A('profiterole', 'Profiterole', ['profiterole', 'profiteroles'], 300, 5, 31, 1, 100, 150, ['cereale', 'latticino', 'processato']),
  _A('millefoglie', 'Millefoglie alla crema', ['millefoglie', 'mille foglie'], 330, 5, 38.8, 0.8, 200, 100, ['cereale', 'processato'], { fetta: 100 }),
  _A('pasticcini', 'Pasticcini misti', ['pasticcini', 'pasticcino', 'pasticcini mignon', 'pasta mignon', 'cannoncini', 'cannoncino', 'diplomatico'], 380, 6, 46, 1, 100, 60, ['cereale', 'processato'], { pezzo: 20 }),
  _A('baklava', 'Baklava', ['baklava', 'baclava'], 430, 6.5, 52.5, 2.5, 250, 50, ['cereale', 'frutta-secca', 'processato'], { pezzo: 30 }),
  _A('kunafa', 'Kunafa (kataifi, formaggio e sciroppo)', ['kunafa', 'knafeh', 'kunefe', 'kadaif dolce'], 330, 7, 43, 1, 200, 120, ['cereale', 'latticino', 'processato']),
  // Al cucchiaio
  _A('tiramisu', 'Tiramisù', ['tiramisu', 'tiramisu classico'], 283, 5, 29, 0.5, 60, 120, ['latticino', 'processato']),
  _A('panna-cotta', 'Panna cotta', ['panna cotta', 'pannacotta'], 230, 3, 22, 0, 40, 120, ['latticino', 'processato'], { pezzo: 120 }),
  _A('creme-caramel', 'Crème caramel', ['creme caramel', 'crem caramel', 'flan'], 140, 4, 22, 0, 60, 120, ['latticino', 'processato'], { pezzo: 120 }),
  _A('budino', 'Budino (cioccolato o vaniglia)', ['budino', 'budino al cioccolato', 'budino alla vaniglia', 'pudding'], 120, 3, 19.5, 0.5, 120, 125, ['latticino', 'processato'], { pezzo: 125 }),
  _A('mousse-cioccolato', 'Mousse al cioccolato', ['mousse', 'mousse al cioccolato'], 280, 5, 24, 2, 60, 100, ['latticino', 'processato']),
  _A('semifreddo', 'Semifreddo', ['semifreddo', 'semifreddo al torrone', 'parfait'], 300, 4, 30.5, 0.5, 60, 100, ['latticino', 'processato']),
  _A('zabaione', 'Zabaione', ['zabaione', 'zabaglione'], 300, 7, 30, 0, 40, 80, ['processato']),
  _A('crema-pasticcera', 'Crema pasticcera', ['crema pasticcera', 'crema'], 160, 4, 25, 0, 60, 50, ['latticino', 'processato'], { cucchiaio: 20 }),
  _A('panna-montata', 'Panna montata zuccherata', ['panna montata', 'chantilly', 'panna spray'], 260, 2, 12, 0, 30, 30, ['latticino', 'grasso', 'processato'], { cucchiaio: 10 }),
  // Gelati e freddi
  _A('sorbetto', 'Sorbetto / gelato alla frutta', ['sorbetto', 'gelato alla frutta', 'gelato al limone', 'sorbetto al limone', 'gelato alla fragola'], 130, 0.5, 33, 1, 10, 100, ['processato']),
  _A('granita', 'Granita', ['granita', 'granita al limone', 'granita al caffe', 'granita alle mandorle'], 90, 0, 23, 0, 5, 200, ['processato']),
  _A('ghiacciolo', 'Ghiacciolo', ['ghiacciolo', 'ghiaccioli'], 80, 0, 20, 0, 5, 70, ['processato'], { pezzo: 70 }),
  _A('cono-gelato', 'Cono gelato confezionato', ['cornetto gelato', 'cono confezionato', 'cono gelato confezionato', 'gelato confezionato'], 290, 4, 37, 1, 80, 80, ['cereale', 'latticino', 'processato'], { pezzo: 80 }),
  _A('gelato-cioccolato', 'Gelato al cioccolato / creme', ['gelato al cioccolato', 'gelato alla nocciola', 'gelato al pistacchio', 'gelato stracciatella', 'gelato alla crema'], 230, 4, 28, 1.5, 70, 100, ['latticino', 'processato']),
  // Biscotti e piccoli
  _A('amaretti', 'Amaretti', ['amaretti', 'amaretto', 'amaretti di saronno'], 450, 8, 79.5, 2.5, 30, 20, ['frutta-secca', 'processato'], { pezzo: 6 }),
  _A('cantucci', 'Cantucci', ['cantucci', 'cantuccini', 'biscotti di prato'], 430, 10, 69, 3, 150, 30, ['cereale', 'frutta-secca', 'processato'], { pezzo: 10 }),
  _A('baci-dama', 'Baci di dama', ['baci di dama', 'bacio di dama'], 520, 8, 55, 3, 50, 20, ['cereale', 'frutta-secca', 'processato'], { pezzo: 10 }),
  _A('savoiardi', 'Savoiardi', ['savoiardi', 'savoiardo', 'pavesini'], 390, 8, 81, 1, 150, 30, ['cereale', 'processato'], { pezzo: 6 }),
  _A('wafer', 'Wafer', ['wafer', 'wafers'], 520, 6, 65, 2, 100, 30, ['cereale', 'processato'], { pezzo: 8 }),
  _A('cookies', 'Cookies con gocce di cioccolato', ['cookies', 'cookie', 'biscotti con gocce di cioccolato'], 490, 5, 67.5, 2.5, 350, 30, ['cereale', 'processato'], { pezzo: 15 }),
  _A('meringhe', 'Meringhe', ['meringhe', 'meringa', 'meringhette'], 390, 5, 92, 0, 120, 10, ['processato'], { pezzo: 8 }),
  _A('macarons', 'Macarons', ['macarons', 'macaron'], 410, 7, 60, 2, 60, 15, ['frutta-secca', 'processato'], { pezzo: 12 }),
  _A('torrone', 'Torrone', ['torrone', 'torroncino', 'torroncini'], 460, 10, 63, 3, 30, 30, ['frutta-secca', 'processato'], { pezzo: 10 }),
  // Merende e da colazione
  _A('merendina', 'Merendina confezionata', ['merendina', 'merendine', 'crostatina', 'tortina', 'snack dolce'], 430, 6, 59.5, 1.5, 250, 35, ['cereale', 'processato'], { pezzo: 35 }),
  _A('muffin', 'Muffin', ['muffin', 'muffins'], 400, 6, 53.5, 1.5, 350, 80, ['cereale', 'processato'], { pezzo: 80 }),
  _A('cupcake', 'Cupcake', ['cupcake', 'cupcakes'], 380, 4, 56, 1, 300, 70, ['cereale', 'processato'], { pezzo: 70 }),
  _A('plumcake', 'Plumcake', ['plumcake', 'plum cake', 'plumcake allo yogurt'], 410, 6, 52, 1, 300, 35, ['cereale', 'processato'], { pezzo: 35 }),
  _A('brownie', 'Brownie', ['brownie', 'brownies'], 466, 6, 61, 2, 290, 60, ['cereale', 'processato'], { pezzo: 60 }),
  _A('crepe-nutella', 'Crêpe alla crema di nocciole', ['crepe', 'crepes', 'crepe alla nutella', 'crepes alla nutella', 'crepe dolce'], 330, 7, 41.5, 1.5, 120, 120, ['cereale', 'processato'], { pezzo: 120 }),
  _A('waffle', 'Waffle', ['waffle', 'waffles', 'gaufre'], 290, 7, 34, 1, 500, 75, ['cereale', 'processato'], { pezzo: 75 }),
  _A('pancake-dolci', 'Pancake con sciroppo', ['pancake con sciroppo', 'pancake allo sciroppo', 'pancake americani', 'pancakes con sciroppo d acero'], 230, 5, 39, 1, 400, 150, ['cereale', 'processato']),
  _A('churros', 'Churros', ['churros', 'churro'], 420, 5, 52, 2, 300, 60, ['cereale', 'processato'], { pezzo: 20 }),
  // Fritti di carnevale e feste
  _A('chiacchiere', 'Chiacchiere / frappe', ['chiacchiere', 'frappe', 'bugie', 'crostoli', 'cenci', 'galani'], 480, 7, 56.5, 1.5, 100, 40, ['cereale', 'processato'], { pezzo: 8 }),
  _A('castagnole', 'Castagnole / frittelle', ['castagnole', 'castagnola', 'frittelle', 'frittelle dolci', 'tortelli di carnevale'], 400, 6, 51, 1, 120, 60, ['cereale', 'processato'], { pezzo: 15 }),
  _A('struffoli', 'Struffoli', ['struffoli', 'cicerchiata'], 420, 6, 61.5, 1.5, 50, 60, ['cereale', 'processato']),
  // Cioccolato
  _A('cioccolato-latte', 'Cioccolato al latte', ['cioccolato al latte', 'cioccolata al latte', 'tavoletta al latte'], 545, 7.5, 60.5, 1.5, 80, 20, ['latticino', 'processato'], { pezzo: 5 }),
  _A('cioccolato-bianco', 'Cioccolato bianco', ['cioccolato bianco', 'cioccolata bianca'], 539, 6, 59.2, 0.2, 90, 20, ['latticino', 'processato'], { pezzo: 5 }),
  _A('praline', 'Cioccolatini / praline', ['cioccolatini', 'cioccolatino', 'praline', 'pralina', 'bacio perugina', 'gianduiotti', 'gianduiotto'], 540, 7, 52, 3, 50, 20, ['frutta-secca', 'processato'], { pezzo: 10 }),
);
// Tag "dolce": ai nuovi qui sopra e ai dolci che c'erano già.
{
  const prima = ['gelato', 'biscotti', 'fondente', 'fondente-70', 'nutella', 'marmellata', 'cornetto', 'cornetto-crema', 'cornetto-cioccolato', 'cornetto-marmellata', 'cornetto-integrale',
    'krapfen', 'maritozzo', 'baba', 'girella', 'panettone', 'pandoro', 'colomba', 'pan-brioche', 'panino-latte'];
  const nuovi = ALIMENTI_BASE.slice(ALIMENTI_BASE.findIndex((a) => a.id === 'torta-cioccolato'));
  for (const a of [...nuovi, ...prima.map((id) => ALIMENTI_BASE.find((x) => x.id === id)).filter(Boolean)]) if (!a.tag.includes('dolce')) a.tag.push('dolce');
}

// Mulino Bianco: pani confezionati. Valori medi da etichetta (da verificare sulla confezione);
// carboidrati totali = carboidrati in etichetta + fibre, come per gli altri alimenti del database.
ALIMENTI_BASE.push(
  _A('mb-bauletto-bianco', 'Pan Bauletto Bianco (Mulino Bianco)', ['pan bauletto bianco', 'pan bauletto mulino bianco', 'pan bauletto classico', 'bauletto bianco'], 277, 9.1, 50.3, 3.3, 480, 50, ['cereale', 'processato'], { fetta: 25 }),
  _A('mb-bauletto-integrale', 'Pan Bauletto Integrale (Mulino Bianco)', ['pan bauletto integrale', 'bauletto integrale', 'pan bauletto integrale mulino bianco'], 248, 10.5, 45, 7.5, 440, 50, ['cereale', 'processato'], { fetta: 25 }),
  _A('mb-bauletto-cereali', 'Pan Bauletto Cereali e Semi (Mulino Bianco)', ['pan bauletto cereali', 'pan bauletto ai cereali', 'pan bauletto cereali e semi', 'bauletto cereali'], 275, 11, 44.5, 6.5, 440, 50, ['cereale', 'processato'], { fetta: 25 }),
  _A('mb-bauletto-granoduro', 'Pan Bauletto Grano Duro (Mulino Bianco)', ['pan bauletto grano duro', 'pan bauletto di grano duro', 'bauletto grano duro'], 268, 9.5, 51, 3.5, 480, 50, ['cereale', 'processato'], { fetta: 25 }),
  _A('mb-pancarre', 'Pancarrè (Mulino Bianco)', ['pancarre mulino bianco', 'pan carre mulino bianco', 'pancarre classico mulino bianco'], 270, 8.5, 49.8, 2.8, 520, 36, ['cereale', 'processato'], { fetta: 18 }),
  _A('mb-pancarre-integrale', 'Pancarrè Integrale (Mulino Bianco)', ['pancarre integrale mulino bianco', 'pan carre integrale mulino bianco'], 250, 10, 46, 7, 480, 36, ['cereale', 'processato'], { fetta: 18 }),
  _A('mb-fette-dorate', 'Fette Biscottate Le Dorate (Mulino Bianco)', ['fette biscottate mulino bianco', 'biscottate mulino bianco', 'le dorate', 'fette dorate', 'fette biscottate dorate', 'fette biscottate le dorate'], 410, 11.5, 75.5, 3.5, 560, 27, ['cereale', 'processato'], { fetta: 9, pezzo: 9 }),
  _A('mb-fette-integrali', 'Fette Biscottate Integrali (Mulino Bianco)', ['fette biscottate integrali mulino bianco', 'fette integrali mulino bianco', 'fette biscottate integrali', 'biscottate integrali'], 385, 13, 72.5, 9.5, 480, 27, ['cereale', 'processato'], { fetta: 9, pezzo: 9 }),
  _A('mb-piadelle', 'Piadelle (Mulino Bianco)', ['piadelle', 'piadella', 'piadelle mulino bianco', 'piadina mulino bianco'], 310, 8, 52.5, 2.5, 640, 75, ['cereale', 'processato'], { pezzo: 75 }),
  _A('mb-pangoccioli', 'PanGoccioli (Mulino Bianco)', ['pangoccioli', 'pan goccioli', 'pangocciolo', 'pangoccioli mulino bianco'], 386, 7.5, 61.5, 3, 240, 38, ['cereale', 'processato', 'dolce'], { pezzo: 38 }),
);
for (const a of ALIMENTI_BASE) if (a.id.startsWith('mb-')) a.stima = true;

// Yogurt, kefir e latti fermentati (valori medi per 100 g; carboidrati TOTALI, poi fibra).
// Prodotti di marca: valori medi da etichetta, da verificare sulla confezione.
ALIMENTI_BASE.push(
  _A('actimel', 'Actimel classico (Danone)', ['actimel', 'actimel classico', 'actimel bianco', 'actimel originale', 'actimel danone'], 75, 2.7, 11.2, 0, 40, 100, ['latticino', 'processato'], { pezzo: 100 }),
  _A('actimel-zero', 'Actimel 0% (Danone)', ['actimel 0', 'actimel zero', 'actimel 0 grassi', 'actimel senza zuccheri aggiunti', 'actimel light'], 33, 2.9, 4, 0, 40, 100, ['latticino', 'processato'], { pezzo: 100 }),
  _A('yakult', 'Yakult', ['yakult', 'yakult original', 'yakult classico'], 66, 1.2, 15.4, 0, 20, 65, ['latticino', 'processato'], { pezzo: 65 }),
  _A('yakult-light', 'Yakult Light', ['yakult light', 'yakult leggero'], 42, 1.3, 10, 0, 20, 65, ['latticino', 'processato'], { pezzo: 65 }),
  _A('yogurt-magro', 'Yogurt bianco magro', ['yogurt magro', 'yogurt bianco magro', 'yogurt 0', 'yogurt scremato', 'yogurt 0 grassi'], 41, 4.2, 5.7, 0, 50, 125, ['latticino'], { vasetto: 125, pezzo: 125 }),
  _A('yogurt-frutta', 'Yogurt alla frutta', ['yogurt alla frutta', 'yogurt fragola', 'yogurt alla fragola', 'yogurt ai frutti di bosco', 'yogurt alla pesca', 'yogurt alla banana', 'yogurt ai cereali', 'yogurt al caffe', 'yogurt alla vaniglia'], 95, 3.5, 14.8, 0.3, 50, 125, ['latticino', 'processato'], { vasetto: 125, pezzo: 125 }),
  _A('yogurt-frutta-magro', 'Yogurt magro alla frutta', ['yogurt magro alla frutta', 'yogurt 0 alla frutta', 'yogurt light alla frutta', 'yogurt light', 'mullerlight', 'muller light'], 60, 3.8, 9.8, 0.3, 50, 125, ['latticino', 'processato'], { vasetto: 125, pezzo: 125 }),
  _A('greco-frutta', 'Yogurt greco alla frutta', ['yogurt greco alla frutta', 'greco alla frutta', 'yogurt greco fragola', 'yogurt greco ai frutti di bosco', 'yogurt greco al miele', 'yogurt greco miele', 'greco al miele'], 95, 7.5, 12.3, 0.3, 40, 150, ['latticino', 'processato'], { vasetto: 150, pezzo: 150 }),
  _A('activia', 'Activia bianco (Danone)', ['activia', 'activia bianco', 'activia naturale', 'activia danone'], 70, 3.9, 5.6, 0, 50, 125, ['latticino', 'processato'], { vasetto: 125, pezzo: 125 }),
  _A('activia-frutta', 'Activia alla frutta (Danone)', ['activia alla frutta', 'activia fragola', 'activia frutti di bosco', 'activia cereali'], 95, 3.5, 13.8, 0.3, 50, 125, ['latticino', 'processato'], { vasetto: 125, pezzo: 125 }),
  _A('yogurt-da-bere', 'Yogurt da bere', ['yogurt da bere', 'drink yogurt', 'yogurt liquido', 'latte fermentato'], 70, 3, 11, 0, 50, 200, ['latticino', 'processato'], { bottiglia: 200, pezzo: 200 }),
  _A('yogurt-capra', 'Yogurt di capra', ['yogurt di capra', 'yogurt capra'], 70, 3.8, 4.5, 0, 50, 125, ['latticino'], { vasetto: 125, pezzo: 125 }),
  _A('yogurt-soia', 'Yogurt di soia bianco', ['yogurt di soia', 'yogurt soia', 'alpro bianco', 'yogurt vegetale', 'yogurt alpro', 'alpro naturale', 'alpro'], 51, 4, 3.1, 1, 30, 125, ['legume', 'processato'], { vasetto: 125, pezzo: 125 }),
  _A('yogurt-soia-frutta', 'Yogurt di soia alla frutta', ['yogurt di soia alla frutta', 'alpro alla frutta', 'yogurt vegetale alla frutta', 'alpro fragola'], 80, 3.5, 12, 1, 30, 125, ['legume', 'processato'], { vasetto: 125, pezzo: 125 }),
  _A('yogurt-cocco', 'Yogurt vegetale al cocco', ['yogurt al cocco', 'yogurt di cocco', 'yogurt vegetale cocco'], 100, 0.8, 8.5, 0.5, 20, 125, ['grasso', 'processato'], { vasetto: 125, pezzo: 125 }),
  _A('kefir-magro', 'Kefir magro', ['kefir magro', 'kefir 0', 'kefir scremato', 'kefir light'], 38, 3.5, 4, 0, 40, 200, ['latticino'], { bicchiere: 200, bottiglia: 500 }),
  _A('kefir-frutta', 'Kefir alla frutta', ['kefir alla frutta', 'kefir fragola', 'kefir frutti di bosco', 'kefir alla pesca'], 75, 3, 12, 0.2, 40, 200, ['latticino', 'processato'], { bicchiere: 200, bottiglia: 500 }),
  // Milk Kefir Colato 0% grassi vaniglia, senza lattosio: valori dall'etichetta (per 100 g: grassi <0,5, saturi 0,1, zuccheri 8,0, sale 0,10).
  _A('kefir-colato-vaniglia', 'Kefir Colato 0% vaniglia (Milk, senza lattosio)', ['kefir colato', 'kefir colato vaniglia', 'kefir colato alla vaniglia', 'milk kefir colato', 'milk kefir colato vaniglia', 'milk kefir', 'kefir colato 0', 'kefir colato 0%', 'kefir milk vaniglia'], 75, 9.9, 8.4, 0, 40, 150, ['latticino', 'processato'], { vasetto: 150, pezzo: 150 }),
  _A('kefir-acqua', "Kefir d'acqua", ['kefir d acqua', 'kefir di acqua', 'water kefir'], 20, 0, 5, 0, 5, 250, ['processato'], { bicchiere: 250 }),
  _A('skyr-frutta', 'Skyr alla frutta', ['skyr alla frutta', 'skyr fragola', 'skyr frutti di bosco', 'skyr vaniglia', 'skyr alla vaniglia', 'skyr mirtillo'], 80, 8.5, 10.5, 0.3, 50, 150, ['latticino', 'processato'], { vasetto: 150, pezzo: 150 }),
  _A('skyr-da-bere', 'Skyr da bere', ['skyr da bere', 'skyr drink', 'skyr bevibile'], 60, 6.5, 7.5, 0, 50, 300, ['latticino', 'processato'], { bottiglia: 300, pezzo: 300 }),
);
for (const id of ['actimel', 'actimel-zero', 'yakult', 'yakult-light', 'activia', 'activia-frutta', 'yogurt-frutta-magro', 'yogurt-soia', 'yogurt-soia-frutta', 'skyr-da-bere']) ALIMENTI_BASE.find((a) => a.id === id).stima = true;
{
  // Nomi di marca sulle voci che c'erano già.
  const add = (id, ...names) => ALIMENTI_BASE.find((a) => a.id === id).alias.push(...names);
  add('greco-0', 'fage 0', 'fage total 0', 'fage 0%');
  add('yogurt-greco', 'fage 2%', 'fage total 2%');
  add('greco-intero', 'fage total', 'fage 5%', 'fage total 5%');
  add('yogurt-proteico', 'yopro', 'yo pro', 'danone yopro');
  add('kefir', 'kefir intero', 'kefir bianco', 'kefir naturale');
}

// Misura (Colussi) cracker e zuppe surgelate Findus: valori medi da etichetta, da verificare sulla confezione.
ALIMENTI_BASE.push(
  _A('misura-cracker-integrali', 'Cracker Integrali (Misura)', ['cracker misura', 'crackers misura', 'misura cracker', 'cracker integrali misura', 'misura integrali', 'cracker integrali', 'crackers integrali'], 420, 11, 71, 9, 640, 30, ['cereale', 'processato'], { confezione: 30 }),
  _A('misura-cracker-fibrextra', 'Cracker Fibrextra (Misura)', ['cracker fibrextra', 'misura fibrextra', 'fibrextra', 'cracker misura fibrextra', 'cracker ricchi di fibre'], 395, 13, 67, 15, 600, 30, ['cereale', 'processato'], { confezione: 30 }),
  _A('misura-cracker-farro', 'Cracker Natura Ricca farro e semi (Misura)', ['cracker natura ricca', 'misura natura ricca', 'cracker farro misura', 'cracker al farro', 'cracker farro e semi', 'cracker con semi misura'], 440, 12, 68, 8, 600, 30, ['cereale', 'processato'], { confezione: 30 }),
  _A('misura-cracker-sg', 'Cracker Senza Glutine (Misura)', ['cracker senza glutine misura', 'misura senza glutine', 'cracker senza glutine'], 450, 6, 73, 3, 720, 30, ['cereale', 'processato'], { confezione: 30 }),
  _A('findus-minestrone', 'Minestrone Tradizione (Findus)', ['minestrone findus', 'findus minestrone', 'minestrone tradizione', 'minestrone tradizione findus', 'minestrone surgelato'], 37, 1.7, 7.3, 1.8, 240, 300, ['verdura', 'legume', 'processato']),
  _A('findus-minestrone-verdure', 'Minestrone di sole verdure (Findus)', ['minestrone di verdure findus', 'minestrone tante verdure', 'minestrone di sole verdure', 'minestrone leggero findus', 'minestrone verdure findus'], 30, 1.5, 6, 2, 200, 300, ['verdura', 'processato']),
  _A('findus-zuppa-legumi', 'Zuppa di legumi (Findus)', ['zuppa di legumi findus', 'zuppa legumi findus', 'findus zuppa di legumi', 'zuppa di legumi surgelata'], 65, 4, 12.5, 4, 240, 300, ['legume', 'processato']),
  _A('findus-zuppa-cereali', 'Zuppa di legumi e cereali (Findus)', ['zuppa di legumi e cereali findus', 'zuppa legumi e cereali', 'zuppa di farro findus', 'zuppa farro e legumi findus', 'zuppa di orzo findus', 'zuppa di cereali findus'], 70, 3.5, 14, 3.5, 240, 300, ['legume', 'cereale', 'processato']),
  _A('findus-zuppa-contadina', 'Zuppa contadina (Findus)', ['zuppa contadina findus', 'zuppa del contadino', 'zuppa contadina', 'zuppa rustica findus', 'zuppa toscana findus'], 55, 2.5, 10, 2.5, 240, 300, ['verdura', 'legume', 'processato']),
  // Le Zuppe del Casale Tradizionale: valori dall'etichetta (per 100 g: grassi 1,5, saturi 0,2, zuccheri 1,6, sale 0,09). Porzione 245 g, busta 2 porzioni.
  _A('findus-casale-tradizionale', 'Zuppa del Casale Tradizionale (Findus)', ['zuppa del casale', 'zuppe del casale', 'zuppa del casale tradizionale', 'le zuppe del casale', 'zuppa tradizionale findus', 'zuppa casale findus', 'findus casale', 'zuppa con avena integrale'], 97, 4.1, 18.2, 3.2, 36, 245, ['legume', 'cereale', 'processato'], { confezione: 490 }),
  _A('findus-vellutata', 'Vellutata di verdure (Findus)', ['vellutata findus', 'vellutata di verdure findus', 'vellutata di zucca findus', 'vellutata surgelata', 'findus vellutata'], 45, 1, 7.5, 1.5, 240, 300, ['verdura', 'processato']),
);
for (const a of ALIMENTI_BASE) if ((a.id.startsWith('misura-') || a.id.startsWith('findus-')) && a.id !== 'findus-casale-tradizionale') a.stima = true;

// Formaggi (valori medi per 100 g; carboidrati TOTALI, poi fibra).
ALIMENTI_BASE.push(
  // Italiani a pasta dura e semidura
  _A('grana-padano', 'Grana Padano', ['grana padano', 'grana', 'formaggio grattugiato', 'grattugiato', 'grana grattugiato'], 384, 33, 0, 0, 600, 20, ['latticino'], { cucchiaio: 5 }),
  _A('pecorino-toscano', 'Pecorino toscano / sardo', ['pecorino toscano', 'pecorino sardo', 'pecorino fresco', 'pecorino semistagionato', 'fiore sardo'], 380, 25, 0.5, 0, 650, 40, ['latticino'], { fetta: 20 }),
  _A('montasio', 'Montasio', ['montasio'], 370, 28, 0.5, 0, 620, 40, ['latticino'], { fetta: 20 }),
  _A('piave', 'Piave', ['piave', 'formaggio piave'], 390, 31, 0.5, 0, 650, 40, ['latticino'], { fetta: 20 }),
  _A('caciotta', 'Caciotta', ['caciotta', 'caciotta fresca', 'caciotta toscana', 'caciotta di mucca', 'caciotta mista'], 360, 24, 1, 0, 600, 50, ['latticino'], { fetta: 25 }),
  _A('toma', 'Toma piemontese', ['toma', 'toma piemontese', 'bra', 'raschera'], 350, 25, 0.5, 0, 600, 50, ['latticino'], { fetta: 25 }),
  _A('fontal', 'Fontal', ['fontal', 'fontina dolce'], 350, 24, 0.5, 0, 600, 50, ['latticino'], { fetta: 20 }),
  _A('quartirolo', 'Quartirolo', ['quartirolo', 'quartirolo lombardo'], 300, 21, 0.5, 0, 500, 50, ['latticino']),
  _A('galbanino', 'Galbanino', ['galbanino', 'formaggio galbanino'], 310, 21, 0.5, 0, 600, 30, ['latticino'], { fetta: 20 }),
  // Freschi
  _A('primo-sale', 'Primo sale', ['primo sale', 'primosale'], 260, 18, 1, 0, 500, 80, ['latticino']),
  _A('tomino', 'Tomino', ['tomino', 'tomini', 'tomino da piastra', 'tomino alla piastra'], 300, 18, 1, 0, 500, 80, ['latticino'], { pezzo: 80 }),
  _A('squacquerone', 'Squacquerone', ['squacquerone', 'squaquerone'], 220, 13, 3, 0, 400, 50, ['latticino']),
  _A('caprino', 'Caprino fresco', ['caprino', 'formaggio di capra', 'formaggio caprino', 'chevre', 'caprino fresco'], 260, 15, 1, 0, 400, 50, ['latticino'], { pezzo: 70 }),
  _A('ricotta-pecora', 'Ricotta di pecora', ['ricotta di pecora', 'ricotta romana', 'ricotta di bufala'], 160, 9.5, 3.5, 0, 90, 100, ['latticino']),
  _A('ricotta-salata', 'Ricotta salata', ['ricotta salata', 'ricotta stagionata', 'ricotta infornata'], 280, 20, 3, 0, 1000, 30, ['latticino']),
  _A('ricotta-light', 'Ricotta light', ['ricotta light', 'ricotta magra'], 100, 10, 4, 0, 90, 100, ['latticino']),
  _A('quark', 'Quark magro', ['quark', 'quark magro', 'formaggio quark'], 67, 12, 4, 0, 40, 150, ['latticino']),
  _A('spalmabile-light', 'Formaggio spalmabile light', ['spalmabile light', 'philadelphia light', 'formaggio spalmabile light'], 150, 8, 4, 0, 350, 30, ['latticino'], { cucchiaio: 15 }),
  // Fusi e a fette
  _A('sottilette', 'Sottilette / formaggio a fette', ['sottilette', 'sottiletta', 'formaggio a fette', 'formaggio fuso a fette'], 270, 14, 5.5, 0, 1150, 25, ['latticino', 'processato'], { fetta: 20, pezzo: 20 }),
  _A('formaggini', 'Formaggini', ['formaggino', 'formaggini', 'formaggio fuso', 'formaggini spalmabili'], 250, 11, 5, 0, 800, 22, ['latticino', 'processato'], { pezzo: 22 }),
  // Esteri
  _A('brie', 'Brie', ['brie'], 334, 20.8, 0.5, 0, 630, 40, ['latticino']),
  _A('camembert', 'Camembert', ['camembert'], 300, 19.8, 0.5, 0, 840, 40, ['latticino']),
  _A('cheddar', 'Cheddar', ['cheddar', 'cheddar a fette'], 403, 25, 1.3, 0, 650, 30, ['latticino'], { fetta: 20 }),
  _A('gouda', 'Gouda', ['gouda'], 356, 25, 2.2, 0, 820, 40, ['latticino'], { fetta: 20 }),
  _A('edamer', 'Edamer', ['edamer', 'edam'], 357, 25, 1.4, 0, 960, 40, ['latticino'], { fetta: 20 }),
  _A('roquefort', 'Roquefort / formaggio blu', ['roquefort', 'formaggio blu', 'stilton', 'blue cheese'], 370, 21.5, 2, 0, 1800, 30, ['latticino']),
  _A('halloumi', 'Halloumi', ['halloumi', 'formaggio da grigliare', 'formaggio alla piastra'], 320, 21, 2.2, 0, 1100, 80, ['latticino']),
  _A('manchego', 'Manchego', ['manchego'], 390, 26, 0.5, 0, 650, 40, ['latticino']),
  _A('raclette', 'Raclette', ['raclette', 'formaggio raclette'], 357, 25, 0.5, 0, 700, 60, ['latticino']),
);
ALIMENTI_BASE.find((a) => a.id === 'galbanino').stima = true;
ALIMENTI_BASE.find((a) => a.id === 'sottilette').stima = true;
ALIMENTI_BASE.find((a) => a.id === 'patasnella').stima = true;
ALIMENTI_BASE.find((a) => a.id === 'patasnella-surgelate').stima = true;
// "grana" ora ha la sua voce: il parmigiano tiene solo i suoi nomi.
{
  const pr = ALIMENTI_BASE.find((a) => a.id === 'parmigiano');
  pr.alias = pr.alias.filter((x) => !['grana', 'grana padano'].includes(x));
  const em = ALIMENTI_BASE.find((a) => a.id === 'emmental');
  em.alias.push('maasdam', 'leerdammer');
}

// Legumi e cereali: voce SECCA (peso da crudo, quella usata dalle ricette) e voce COTTA, con valori propri.
// Il parser sceglie la cotta, a meno che nella riga ci sia "secco/secca/crudo/a crudo".
ALIMENTI_BASE.push(
  _A('lenticchie-rosse-cotte', 'Lenticchie rosse decorticate (cotte)', ['lenticchie rosse cotte', 'lenticchie decorticate cotte'], 116, 8.8, 20, 4, 2, 150, ['legume']),
  _A('piselli-secchi', 'Piselli spezzati (secchi)', ['piselli secchi', 'piselli spezzati', 'piselli secchi spezzati'], 341, 24.6, 60.4, 22, 15, 50, ['legume']),
  _A('piselli-secchi-cotti', 'Piselli spezzati (cotti)', ['piselli spezzati cotti', 'piselli secchi cotti', 'crema di piselli secchi'], 118, 8.3, 21.1, 8.3, 2, 150, ['legume']),
  _A('fave-secche', 'Fave (secche)', ['fave secche', 'fave decorticate', 'fave secche decorticate'], 341, 26.1, 58.3, 25, 13, 50, ['legume']),
  _A('fave-cotte', 'Fave secche (cotte)', ['fave cotte', 'fave lessate', 'fave decorticate cotte', 'macco di fave', 'pure di fave', 'fave e cicoria'], 110, 7.6, 19.6, 5.4, 5, 150, ['legume']),
  _A('cicerchie-secche', 'Cicerchie (secche)', ['cicerchie', 'cicerchia', 'cicerchie secche'], 335, 25.6, 60, 7, 10, 50, ['legume']),
  _A('cicerchie-cotte', 'Cicerchie (cotte)', ['cicerchie cotte', 'cicerchie lessate', 'zuppa di cicerchie'], 115, 8.5, 20, 2.5, 3, 150, ['legume']),
  _A('soia-secca', 'Soia gialla (secca)', ['soia secca', 'soia gialla', 'fagioli di soia secchi', 'semi di soia'], 446, 36.5, 30.2, 9.3, 2, 50, ['legume']),
  _A('soia-cotta', 'Soia gialla (cotta)', ['soia cotta', 'soia lessata', 'soia in scatola', 'soia gialla cotta'], 172, 18.2, 8.4, 6, 1, 150, ['legume']),
  _A('pasta-cotta', 'Pasta (cotta)', ['pasta cotta', 'spaghetti cotti', 'penne cotte'], 158, 5.8, 31, 1.8, 1, 180, ['cereale']),
  _A('pasta-integrale-cotta', 'Pasta integrale (cotta)', ['pasta integrale cotta', 'spaghetti integrali cotti'], 150, 5.8, 29, 3, 3, 180, ['cereale']),
  _A('pasta-legumi-cotta', 'Pasta di legumi (cotta)', ['pasta di legumi cotta', 'pasta di lenticchie cotta', 'pasta di ceci cotta'], 148, 10.9, 24, 3.9, 4, 180, ['legume', 'cereale']),
  _A('riso-cotto', 'Riso (cotto)', ['riso cotto', 'riso lessato'], 130, 2.7, 28.6, 0.4, 1, 180, ['cereale']),
  _A('riso-integrale-cotto', 'Riso integrale (cotto)', ['riso integrale cotto', 'riso venere cotto'], 123, 2.7, 25.6, 1.6, 4, 180, ['cereale']),
  _A('orzo-cotto', 'Orzo perlato (cotto)', ['orzo cotto', 'orzo perlato cotto'], 123, 2.3, 28.2, 3.8, 3, 180, ['cereale']),
  _A('farro-cotto', 'Farro (cotto)', ['farro cotto', 'farro lessato'], 140, 6, 28, 3, 7, 180, ['cereale']),
  _A('quinoa-cotta', 'Quinoa (cotta)', ['quinoa cotta'], 120, 4.4, 21.3, 2.8, 7, 180, ['cereale']),
  _A('couscous-cotto', 'Cous cous (cotto)', ['cous cous cotto', 'couscous cotto'], 112, 3.8, 23.2, 1.4, 5, 180, ['cereale']),
  _A('bulgur-cotto', 'Bulgur (cotto)', ['bulgur cotto'], 83, 3.1, 18.6, 4.5, 5, 180, ['cereale']),
  _A('grano-saraceno-cotto', 'Grano saraceno (cotto)', ['grano saraceno cotto'], 92, 3.4, 19.9, 2.7, 4, 180, ['cereale']),
  _A('polenta-cotta', 'Polenta (cotta)', ['polenta cotta', 'polenta morbida', 'polenta alla griglia', 'polenta grigliata'], 80, 1.9, 17.6, 0.9, 1, 250, ['cereale']),
  _A('avena-cotta', "Porridge d'avena all'acqua (cotto)", ['avena cotta', 'porridge all acqua', 'fiocchi d avena cotti'], 71, 2.5, 12, 1.7, 4, 250, ['cereale']),
);
// Nomi delle voci secche con lo stato tra parentesi, come le cotte: nella giornata si vede quale è stata usata.
{
  const NOMI_SECCHI = {
    'lenticchie-secche': 'Lenticchie (secche)', 'lenticchie-rosse': 'Lenticchie rosse decorticate (secche)',
    'ceci-secchi': 'Ceci (secchi)', 'fagioli-secchi': 'Fagioli (secchi)',
    'pasta-integrale': 'Pasta integrale (secca)', 'pasta-legumi': 'Pasta di legumi (secca)',
    'riso-integrale': 'Riso integrale (crudo)', orzo: 'Orzo perlato (crudo)', farro: 'Farro (crudo)',
    quinoa: 'Quinoa (cruda)', couscous: 'Cous cous (secco)', bulgur: 'Bulgur (secco)',
    'grano-saraceno': 'Grano saraceno (crudo)', polenta: 'Farina di mais per polenta (secca)', avena: "Fiocchi d'avena (secchi)",
  };
  for (const [id, nome] of Object.entries(NOMI_SECCHI)) ALIMENTI_BASE.find((a) => a.id === id).nome = nome;
}
// Coppie [cotto, secco, default]. Default "cotto": un piatto si descrive per com'è nel piatto.
// Eccezione: i fiocchi d'avena si pesano quasi sempre secchi (yogurt, overnight oats).
const COTTURA = [
  ['lenticchie', 'lenticchie-secche', 'cotto'], ['lenticchie-rosse-cotte', 'lenticchie-rosse', 'cotto'],
  ['ceci', 'ceci-secchi', 'cotto'], ['fagioli', 'fagioli-secchi', 'cotto'],
  ['piselli-secchi-cotti', 'piselli-secchi', 'cotto'], ['fave-cotte', 'fave-secche', 'cotto'],
  ['cicerchie-cotte', 'cicerchie-secche', 'cotto'], ['soia-cotta', 'soia-secca', 'cotto'],
  ['pasta-cotta', 'pasta', 'cotto'], ['pasta-integrale-cotta', 'pasta-integrale', 'cotto'], ['pasta-legumi-cotta', 'pasta-legumi', 'cotto'],
  ['riso-cotto', 'riso', 'cotto'], ['riso-integrale-cotto', 'riso-integrale', 'cotto'],
  ['orzo-cotto', 'orzo', 'cotto'], ['farro-cotto', 'farro', 'cotto'], ['quinoa-cotta', 'quinoa', 'cotto'],
  ['couscous-cotto', 'couscous', 'cotto'], ['bulgur-cotto', 'bulgur', 'cotto'], ['grano-saraceno-cotto', 'grano-saraceno', 'cotto'],
  ['polenta-cotta', 'polenta', 'cotto'], ['avena-cotta', 'avena', 'secco'],
  ['patasnella', 'patasnella-surgelate', 'cotto'],
];
const COTTURA_DI = {};
for (const [cotto, secco, def] of COTTURA) {
  const c = { cotto, secco, def };
  COTTURA_DI[cotto] = { ...c, stato: 'cotto' };
  COTTURA_DI[secco] = { ...c, stato: 'secco' };
}

// Parole generiche: si propone il primo, gli altri restano a un tocco nella schermata di controllo.
const FAMIGLIE = {
  pane: ['pane', 'pane-integrale', 'pane-tipo1', 'pane-semola', 'pane-cereali', 'ciabatta', 'pancarre', 'pane-segale', 'pane-farro', 'pane-toscano', 'pane-proteico', 'pane-senza-glutine'],
  pizza: ['pizza-romana', 'pizza', 'pizza-marinara', 'pizza-diavola', 'pizza-capricciosa', 'pizza-4formaggi', 'pizza-verdure', 'pizza-rossa-taglio', 'pizza-bianca', 'pinsa', 'calzone'],
  cornetto: ['cornetto', 'cornetto-crema', 'cornetto-cioccolato', 'cornetto-marmellata', 'cornetto-integrale'],
};
FAMIGLIE.pizze = FAMIGLIE.pizza;
FAMIGLIE.formaggio = ['grana-padano', 'parmigiano', 'mozzarella', 'galbanino', 'emmental', 'scamorza', 'provolone', 'pecorino', 'asiago', 'fontina', 'caciotta', 'primo-sale', 'sottilette', 'spalmabile'];
FAMIGLIE.formaggi = FAMIGLIE.formaggio;
FAMIGLIE.torta = ['ciambellone', 'torta-cioccolato', 'crostata', 'torta-mele', 'cheesecake', 'torta-nonna', 'torta-ricotta', 'sacher', 'strudel', 'pastiera'];
FAMIGLIE['fetta di torta'] = FAMIGLIE.torta;
FAMIGLIE.dolce = ['tiramisu', 'torta-cioccolato', 'crostata', 'gelato', 'cannolo', 'pasticcini', 'panna-cotta', 'cheesecake', 'biscotti', 'cioccolato-latte'];
FAMIGLIE.dolci = FAMIGLIE.dolce;
FAMIGLIE.dessert = FAMIGLIE.dolce;
FAMIGLIE.gelato = ['gelato', 'gelato-cioccolato', 'sorbetto', 'cono-gelato', 'ghiacciolo', 'granita'];
FAMIGLIE.biscotti = ['biscotti', 'cookies', 'amaretti', 'cantucci', 'savoiardi', 'wafer', 'baci-dama'];
FAMIGLIE.cioccolato = ['fondente', 'fondente-70', 'cioccolato-latte', 'cioccolato-bianco', 'praline'];
FAMIGLIE.budino = ['budino', 'budino-proteico', 'creme-caramel', 'panna-cotta'];
FAMIGLIE.yogurt = ['yogurt-greco', 'greco-0', 'yogurt-intero', 'yogurt-magro', 'yogurt-frutta', 'yogurt-frutta-magro', 'greco-frutta', 'skyr', 'yogurt-proteico', 'activia', 'yogurt-soia'];
FAMIGLIE.kefir = ['kefir', 'kefir-colato-vaniglia', 'kefir-magro', 'kefir-frutta', 'kefir-acqua'];
FAMIGLIE.misura = ['misura-cracker-integrali', 'misura-cracker-fibrextra', 'misura-cracker-farro', 'misura-cracker-sg'];
FAMIGLIE['cracker misura'] = FAMIGLIE.misura;
FAMIGLIE.findus = ['findus-casale-tradizionale', 'findus-minestrone', 'findus-minestrone-verdure', 'findus-zuppa-legumi', 'findus-zuppa-cereali', 'findus-zuppa-contadina', 'findus-vellutata'];
FAMIGLIE['zuppa findus'] = FAMIGLIE.findus;
FAMIGLIE['zuppe findus'] = FAMIGLIE.findus;
FAMIGLIE.brioche = FAMIGLIE.cornetto;
FAMIGLIE.croissant = FAMIGLIE.cornetto;
FAMIGLIE.panino = ['pane', 'ciabatta', 'pane-hamburger', 'panino-latte', 'pane-integrale', 'pane-tipo1'];
FAMIGLIE['pan bauletto'] = ['mb-bauletto-bianco', 'mb-bauletto-integrale', 'mb-bauletto-cereali', 'mb-bauletto-granoduro', 'pancarre'];
FAMIGLIE['mulino bianco'] = ['mb-bauletto-bianco', 'mb-bauletto-integrale', 'mb-bauletto-cereali', 'mb-bauletto-granoduro', 'mb-pancarre', 'mb-pancarre-integrale', 'mb-fette-dorate', 'mb-fette-integrali', 'mb-piadelle', 'mb-pangoccioli'];
FAMIGLIE['pane mulino bianco'] = FAMIGLIE['mulino bianco'];

// Grammi per le misure casalinghe quando l'alimento non ne definisce una propria.
const MISURE_DEFAULT = {
  cucchiaio: 15,
  cucchiaino: 5,
  fetta: 30,
  manciata: 30,
  tazza: 200,
  bicchiere: 200,
  vasetto: 125,
  scatoletta: 80,
  confezione: 100,
  filo: 5,
  noce: 10,
  quadratino: 5,
  misurino: 30,
  pizzico: 0.5,
  bustina: 5,
  tazzina: 30,
  bottiglia: 500,
  lattina: 330,
  calice: 125,
  bicchierino: 40,
  pinta: 500,
  pallina: 50,
};

const TAG_DISPONIBILI = ['pesce', 'pesce-azzurro', 'carne-bianca', 'carne-rossa', 'processato', 'latticino', 'verdura', 'legume', 'frutta-secca', 'cereale', 'grasso', 'dolce'];
