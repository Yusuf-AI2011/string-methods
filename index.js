// #############
// string length
const name1 = `Yusuf`,
  name2 = `Abror`,
  name3 = `Ali`,
  name4 = `Vali`,
  name5 = `Umar`;

var result = name1.length;
console.log(result);

result = name2.length;
console.log(result);

result = name3.length;
console.log(result);

result = name4.length;
console.log(result);

result = name5.length;
console.log(result);

console.log(`##########`);
// ##############
// string char At
const word1 = `mashina`,
  word2 = `katta uy`,
  word3 = `ko'rpacha`,
  word4 = `noutbuk`,
  word5 = `baliq`;

var char = word1.charAt(0);
console.log(char);

char = word2.charAt(1);
console.log(char);

char = word3.charAt(2);
console.log(char);

char = word4.charAt(3);
console.log(char);

char = word5.charAt(4);
console.log(char);

console.log(`##########`);
// ###################
// string char code at
const thing1 = `mashina`,
  thing2 = `katta uy`,
  thing3 = `ko'rpacha`,
  thing4 = `noutbuk`,
  thing5 = `baliq`;

var code = thing1.charCodeAt(0);
console.log(code);

code = thing2.charCodeAt(1);
console.log(code);

code = thing3.charCodeAt(2);
console.log(code);

code = thing4.charCodeAt(3);
console.log(code);

code = thing5.charCodeAt(4);
console.log(code);

console.log(`##########`);
// ####################
// string code point at
const point1 = `mashina`,
  point2 = `katta uy`,
  point3 = `ko'rpacha`,
  point4 = `noutbuk`,
  point5 = `baliq`;

var repoint = point1.codePointAt(0);
console.log(repoint);

repoint = point2.codePointAt(1);
console.log(repoint);

repoint = point3.codePointAt(2);
console.log(repoint);

repoint = point4.codePointAt(3);
console.log(repoint);

repoint = point5.codePointAt(4);
console.log(repoint);

console.log(`##########`);
//
// string concat
const con1 = `Yusuf`,
  con2 = `Abror`,
  con3 = `Ali`,
  con4 = `Vali`,
  con5 = `Umar`;

var recon = con1.concat(" va ", con2);
console.log(recon);

recon = con1.concat(" va ", con3);
console.log(recon);

recon = con1.concat(" va ", con4);
console.log(recon);

recon = con1.concat(" va ", con5);
console.log(recon);

recon = con2.concat(" va ", con3);
console.log(recon);

console.log(`##########`);
// #########
// string at
const at1 = `mashina`,
  at2 = `katta uy`,
  at3 = `ko'rpacha`,
  at4 = `noutbuk`,
  at5 = `baliq`;

var reat = at1.at(1);
console.log(reat);

reat = at2.at(2);
console.log(reat);

reat = at3.at(3);
console.log(reat);

reat = at4.at(4);
console.log(reat);

reat = at5.at(4);
console.log(reat);

console.log(`##########`);
// ###########
// string cont
const cont1 = `mashina`,
  cont2 = `katta uy`,
  cont3 = `ko'rpacha`,
  cont4 = `noutbuk`,
  cont5 = `baliq`;

var recont = cont1[0];
console.log(recont);

recont = cont2[1];
console.log(recont);

recont = cont3[2];
console.log(recont);

recont = cont4[3];
console.log(recont);

recont = cont5[4];
console.log(recont);

console.log(`##########`);
// ############
// string slice
const slice1 = `mashina`,
  slice2 = `katta uy`,
  slice3 = `ko'rpacha`,
  slice4 = `noutbuk`,
  slice5 = `baliq`;

var reslice = slice1.slice(0, 2);
console.log(reslice);

reslice = slice2.slice(0, 3);
console.log(reslice);

reslice = slice3.slice(0, 4);
console.log(reslice);

reslice = slice4.slice(0, 5);
console.log(reslice);

reslice = slice5.slice(0, 4);
console.log(reslice);

console.log(`##########`);
// ################
// string substring
const str1 = `olma, banan`,
  str2 = `olcha, kiwi`,
  str3 = `gilos, tarvuz`,
  str4 = `anor, uzum`,
  str5 = `stol, stul`;

var restr = str1.substring(6, 12);
console.log(restr);

restr = str2.substring(3, 6);
console.log(restr);

restr = str3.substring(2, 7);
console.log(restr);

restr = str4.substring(1, 8);
console.log(restr);

restr = str5.substring(5, 9);
console.log(restr);

console.log(`##########`);
// #############
// string substr
const substr1 = `olma, banan`,
  substr2 = `olcha, kiwi`,
  substr3 = `gilos, tarvuz`,
  substr4 = `anor, uzum`,
  substr5 = `stol, stul`;

var resubstr = substr1.substr(3, 9);
console.log(resubstr);

resubstr = substr2.substr(2, 8);
console.log(resubstr);

resubstr = substr3.substr(1, 7);
console.log(resubstr);

resubstr = substr4.substr(0, 6);
console.log(resubstr);

resubstr = substr5.substr(3, 9);
console.log(resubstr);

console.log(`##########`);
// ####################
// string to upper case
const upper1 = `olma, banan`,
  upper2 = `olcha, kiwi`,
  upper3 = `gilos, tarvuz`,
  upper4 = `anor, uzum`,
  upper5 = `stol, stul`;

var reup = upper1.toUpperCase();
console.log(reup);

reup = upper2.toUpperCase();
console.log(reup);

reup = upper3.toLowerCase();
console.log(reup);

reup = upper4.toUpperCase();
console.log(reup);

reup = upper5.toUpperCase();
console.log(reup);

console.log(`##########`);
// ####################
// string to lower case
const low1 = `Yusuf`,
  low2 = `Abror`,
  low3 = `Ali`,
  low4 = `Vali`,
  low5 = `Umar`;

var relow = low1.toLowerCase();
console.log(relow);

relow = low2.toLowerCase();
console.log(relow);

relow = low3.toLowerCase();
console.log(relow);

relow = low4.toLowerCase();
console.log(relow);

relow = low5.toLowerCase();
console.log(relow);

console.log(`##########`);
// #####################
// string is well formed
const is1 = `Yusuf`,
  is2 = `Abror`,
  is3 = `Ali`,
  is4 = `Vali`,
  is5 = `Umar`;

var reis = is1.isWellFormed();
console.log(reis);

reis = is2.isWellFormed();
console.log(reis);

reis = is3.isWellFormed();
console.log(reis);

reis = is4.isWellFormed();
console.log(reis);

reis = is5.isWellFormed();
console.log(reis);

console.log(`##########`);
// #####################
// string to well formed
const to1 = `Yusuf`,
  to2 = `Abror`,
  to3 = `Ali`,
  to4 = `Vali`,
  to5 = `Umar`;

var reto = to1.toWellFormed();
console.log(reto);

reto = to2.toWellFormed();
console.log(reto);

reto = to3.toWellFormed();
console.log(reto);

reto = to4.toWellFormed();
console.log(reto);

reto = to5.toWellFormed();
console.log(reto);

console.log(`##########`);
// string trim
// sting trim
const trim1 = `  Yusuf  `,
  trim2 = `  Abror  `,
  trim3 = `  Ali  `,
  trim4 = `  Vali  `,
  trim5 = `  Umar  `;

var retrim = trim1.trim();
console.log(retrim);

retrim = trim2.trim();
console.log(retrim);

retrim = trim3.trim();
console.log(retrim);

retrim = trim4.trim();
console.log(retrim);

retrim = trim5.trim();
console.log(retrim);

console.log(`##########`);
// #################
// string trim start
const trims1 = `  Yusuf  `,
  trims2 = `  Abror  `,
  trims3 = `  Ali  `,
  trims4 = `  Vali  `,
  trims5 = `  Umar  `;

var retrims = trims1.trimStart();
console.log(retrims);

retrims = trims2.trimStart();
console.log(retrims);

retrims = trims3.trimStart();
console.log(retrims);

retrims = trims4.trimStart();
console.log(retrims);

retrims = trims5.trimStart();
console.log(retrims);

console.log(`##########`);
// ###############
// string trim end
const trime1 = `  Yusuf  `,
  trime2 = `  Abror  `,
  trime3 = `  Ali  `,
  trime4 = `  Vali  `,
  trime5 = `  Umar  `;

var retrime = trime1.trimEnd();
console.log(retrime);

retrime = trime2.trimEnd();
console.log(retrime);

retrime = trime3.trimEnd();
console.log(retrime);

retrime = trime4.trimEnd();
console.log(retrime);

retrime = trime5.trimEnd();
console.log(retrime);

console.log(`##########`);
// ################
// string pad start
const pads1 = `mashina`,
  pads2 = `katta uy`,
  pads3 = `ko'rpacha`,
  pads4 = `noutbuk`,
  pads5 = `baliq`;

var repads = pads1.padStart(15, "x");
console.log(repads);

repads = pads2.padStart(15, "x");
console.log(repads);

repads = pads3.padStart(15, "x");
console.log(repads);

repads = pads4.padStart(15, "x");
console.log(repads);

repads = pads5.padStart(15, "x");
console.log(repads);

console.log(`##########`);
// ##############
// string pad end
const pade1 = `mashina`,
  pade2 = `katta uy`,
  pade3 = `ko'rpacha`,
  pade4 = `noutbuk`,
  pade5 = `baliq`;

var repade = pade1.padEnd(15, "x");
console.log(repade);

repade = pade2.padEnd(15, "x");
console.log(repade);

repade = pade3.padEnd(15, "x");
console.log(repade);

repade = pade4.padEnd(15, "x");
console.log(repade);

repade = pade5.padEnd(15, "x");
console.log(repade);

console.log(`##########`);
// #############
// string repeat
const peat1 = `Yusuf`,
  peat2 = `Abror`,
  peat3 = `Ali`,
  peat4 = `Vali`,
  peat5 = `Umar`;

var repeat = peat1.repeat(1);
console.log(repeat);

repeat = peat2.repeat(2);
console.log(repeat);

repeat = peat3.repeat(3);
console.log(repeat);

repeat = peat4.repeat(4);
console.log(repeat);

repeat = peat5.repeat(5);
console.log(repeat);

console.log(`##########`);
// ##############
// string replace
const place1 = `olma, banan`,
  place2 = `olcha, kiwi`,
  place3 = `gilos, tarvuz`,
  place4 = `anor, uzum`,
  place5 = `stol, stul`;

var replace = place1.replace(`olma`, `nimadir`);
console.log(replace);

replace = place2.replace(`olcha`, `nimadir`);
console.log(replace);

replace = place3.replace(`gilos`, `nimadir`);
console.log(replace);

replace = place4.replace(`anor`, `nimadir`);
console.log(replace);

replace = place5.replace(`stol`, `nimadir`);
console.log(replace);

console.log(`##########`);
// ##################
// string replace all
const placeall1 = `olma, olma`,
  placeall2 = `olcha, olcha`,
  placeall3 = `gilos, gilos`,
  placeall4 = `anor, anor`,
  placeall5 = `stol, stol`;

var replaceall = placeall1.replaceAll(/olma/g, `nimadir`);
console.log(replaceall);

replaceall = placeall2.replaceAll(/olcha/g, `nimadir`);
console.log(replaceall);

replaceall = placeall3.replaceAll(/gilos/g, `nimadir`);
console.log(replaceall);

replaceall = placeall4.replaceAll(/anor/g, `nimadir`);
console.log(replaceall);

replaceall = placeall5.replaceAll(/stol/g, `nimadir`);
console.log(replaceall);

console.log(`##########`);
// ############
// string split
const split1 = `Yus,uf`,
  split2 = `Abr,or`,
  split3 = `Al,i`,
  split4 = `Val,i`,
  split5 = `Um,ar`;

var resplit = split1.split(`,`);
console.log(resplit);

resplit = split2.split(`,`);
console.log(resplit);

resplit = split3.split(`,`);
console.log(resplit);

resplit = split4.split(`,`);
console.log(resplit);

resplit = split5.split(`,`);
console.log(resplit);

console.log(`##########`);