export interface LetterData {
  index: number;
  capital: string;
  lowercase: string;
  name: string;
  nameRoman: string;
  exampleArmenian: string;
  exampleEnglish: string;
  audioUrl: string;
}

const WM = "https://upload.wikimedia.org/wikipedia/commons";
const LOCAL = import.meta.env.BASE_URL;

export const letters: LetterData[] = [
  { index: 1,  capital: "Ա", lowercase: "ա", name: "Ա",   nameRoman: "A",   exampleArmenian: "Արև",        exampleEnglish: "sun",              audioUrl: `${WM}/7/7c/Hy-%D5%A1.ogg` },
  { index: 2,  capital: "Բ", lowercase: "բ", name: "Բե",  nameRoman: "B",   exampleArmenian: "Բարև",       exampleEnglish: "hello",            audioUrl: `${WM}/d/df/Hy-EA-%D5%A2.ogg` },
  { index: 3,  capital: "Գ", lowercase: "գ", name: "Գե",  nameRoman: "G",   exampleArmenian: "Գարուն",     exampleEnglish: "spring",           audioUrl: `${WM}/0/05/Hy-EA-%D5%A3.ogg` },
  { index: 4,  capital: "Դ", lowercase: "դ", name: "Դե",  nameRoman: "D",   exampleArmenian: "Դուռ",       exampleEnglish: "door",             audioUrl: `${WM}/5/51/Hy-EA-%D5%A4.ogg` },
  { index: 5,  capital: "Ե", lowercase: "ե", name: "Ե",   nameRoman: "YE",  exampleArmenian: "Երկիր",      exampleEnglish: "country",          audioUrl: `${WM}/c/cb/Hy-%D5%A5.ogg` },
  { index: 6,  capital: "Զ", lowercase: "զ", name: "Զե",  nameRoman: "Z",   exampleArmenian: "Զատիկ",      exampleEnglish: "Easter",           audioUrl: `${WM}/b/bc/Hy-%D5%A6.ogg` },
  { index: 7,  capital: "Է", lowercase: "է", name: "Է",   nameRoman: "E",   exampleArmenian: "Էջ",         exampleEnglish: "page",             audioUrl: `${WM}/5/57/Hy-%D5%A7.ogg` },
  { index: 8,  capital: "Ը", lowercase: "ը", name: "Ը",   nameRoman: "Ə",   exampleArmenian: "Ընկեր",      exampleEnglish: "friend",           audioUrl: `${WM}/7/7e/Hy-%D5%A8.ogg` },
  { index: 9,  capital: "Թ", lowercase: "թ", name: "Թե",  nameRoman: "T'",  exampleArmenian: "Թագ",        exampleEnglish: "crown",            audioUrl: `${WM}/6/69/Hy-%D5%A9.ogg` },
  { index: 10, capital: "Ժ", lowercase: "ժ", name: "Ժե",  nameRoman: "ZH",  exampleArmenian: "Ժամ",        exampleEnglish: "hour",             audioUrl: `${WM}/7/75/Hy-%D5%AA.ogg` },
  { index: 11, capital: "Ի", lowercase: "ի", name: "Ի",   nameRoman: "I",   exampleArmenian: "Իրիկուն",    exampleEnglish: "evening",          audioUrl: `${WM}/8/87/Hy-%D5%AB.ogg` },
  { index: 12, capital: "Լ", lowercase: "լ", name: "Լե",  nameRoman: "L",   exampleArmenian: "Լույս",      exampleEnglish: "light",            audioUrl: `${WM}/7/7a/Hy-%D5%AC.ogg` },
  { index: 13, capital: "Խ", lowercase: "խ", name: "Խե",  nameRoman: "KH",  exampleArmenian: "Խաղող",      exampleEnglish: "grape",            audioUrl: `${WM}/c/c2/Hy-%D5%AD.ogg` },
  { index: 14, capital: "Ծ", lowercase: "ծ", name: "Ծե",  nameRoman: "TS",  exampleArmenian: "Ծառ",        exampleEnglish: "tree",             audioUrl: `${WM}/1/1e/Hy-EA-%D5%AE.ogg` },
  { index: 15, capital: "Կ", lowercase: "կ", name: "Կե",  nameRoman: "K",   exampleArmenian: "Կատու",      exampleEnglish: "cat",              audioUrl: `${WM}/2/20/Hy-EA-%D5%AF.ogg` },
  { index: 16, capital: "Հ", lowercase: "հ", name: "Հե",  nameRoman: "H",   exampleArmenian: "Հայր",       exampleEnglish: "father",           audioUrl: `${WM}/e/e8/Hy-%D5%B0.ogg` },
  { index: 17, capital: "Ձ", lowercase: "ձ", name: "Ձե",  nameRoman: "DZ",  exampleArmenian: "Ձայն",       exampleEnglish: "voice",            audioUrl: `${WM}/9/93/Hy-EA-%D5%B1.ogg` },
  { index: 18, capital: "Ղ", lowercase: "ղ", name: "Ղե",  nameRoman: "GH",  exampleArmenian: "Ղեկ",        exampleEnglish: "rudder",           audioUrl: `${WM}/d/d7/Hy-%D5%B2.ogg` },
  { index: 19, capital: "Ճ", lowercase: "ճ", name: "Ճե",  nameRoman: "CH",  exampleArmenian: "Ճանապարհ",   exampleEnglish: "road",             audioUrl: `${WM}/b/bf/Hy-EA-%D5%B3.ogg` },
  { index: 20, capital: "Մ", lowercase: "մ", name: "Մե",  nameRoman: "M",   exampleArmenian: "Մայր",       exampleEnglish: "mother",           audioUrl: `${WM}/a/ac/Hy-%D5%B4.ogg` },
  { index: 21, capital: "Յ", lowercase: "յ", name: "Յե",  nameRoman: "Y",   exampleArmenian: "Յոթ",        exampleEnglish: "seven",            audioUrl: `${WM}/b/bb/Hy-%D5%B5.ogg` },
  { index: 22, capital: "Ն", lowercase: "ն", name: "Նե",  nameRoman: "N",   exampleArmenian: "Նուռ",       exampleEnglish: "pomegranate",      audioUrl: `${WM}/2/22/Hy-%D5%B6.ogg` },
  { index: 23, capital: "Շ", lowercase: "շ", name: "Շե",  nameRoman: "SH",  exampleArmenian: "Շուն",       exampleEnglish: "dog",              audioUrl: `${WM}/6/69/Hy-%D5%B7.ogg` },
  { index: 24, capital: "Ո", lowercase: "ո", name: "Ո",   nameRoman: "VO",  exampleArmenian: "Ոսկի",       exampleEnglish: "gold",             audioUrl: `${WM}/7/75/Hy-%D5%B8.ogg` },
  { index: 25, capital: "Չ", lowercase: "չ", name: "Չե",  nameRoman: "CH'", exampleArmenian: "Չոր",        exampleEnglish: "dry",              audioUrl: `${WM}/d/da/Hy-%D5%B9.ogg` },
  { index: 26, capital: "Պ", lowercase: "պ", name: "Պե",  nameRoman: "P",   exampleArmenian: "Պատ",        exampleEnglish: "wall",             audioUrl: `${WM}/0/07/Hy-EA-%D5%BA.ogg` },
  { index: 27, capital: "Ջ", lowercase: "ջ", name: "Ջե",  nameRoman: "J",   exampleArmenian: "Ջուր",       exampleEnglish: "water",            audioUrl: `${WM}/2/2e/Hy-EA-%D5%BB.ogg` },
  { index: 28, capital: "Ռ", lowercase: "ռ", name: "Ռե",  nameRoman: "RR",  exampleArmenian: "Ռադիո",      exampleEnglish: "radio",            audioUrl: `${WM}/3/35/Hy-%D5%BC.ogg` },
  { index: 29, capital: "Ս", lowercase: "ս", name: "Սե",  nameRoman: "S",   exampleArmenian: "Սեր",        exampleEnglish: "love",             audioUrl: `${WM}/8/84/Hy-%D5%BD.ogg` },
  { index: 30, capital: "Վ", lowercase: "վ", name: "Վե",  nameRoman: "V",   exampleArmenian: "Վարդ",       exampleEnglish: "rose",             audioUrl: `${WM}/0/01/Hy-%D5%BE.ogg` },
  { index: 31, capital: "Տ", lowercase: "տ", name: "Տե",  nameRoman: "T",   exampleArmenian: "Տուն",       exampleEnglish: "house",            audioUrl: `${WM}/d/d8/Hy-EA-%D5%BF.ogg` },
  { index: 32, capital: "Ր", lowercase: "ր", name: "Րե",  nameRoman: "R",   exampleArmenian: "Րոպե",       exampleEnglish: "minute",           audioUrl: `${WM}/9/92/Hy-%D6%80.ogg` },
  { index: 33, capital: "Ց", lowercase: "ց", name: "Ցե",  nameRoman: "TS'", exampleArmenian: "Ցորեն",      exampleEnglish: "wheat",            audioUrl: `${WM}/5/5b/Hy-%D6%81.ogg` },
  { index: 34, capital: "Ւ", lowercase: "ւ", name: "Ւ",   nameRoman: "W",   exampleArmenian: "Եւ",         exampleEnglish: "and (classical)",  audioUrl: `${WM}/0/08/Hy-%D6%82.ogg` },
  { index: 35, capital: "Փ", lowercase: "փ", name: "Փե",  nameRoman: "P'",  exampleArmenian: "Փառք",       exampleEnglish: "glory",            audioUrl: `${WM}/5/52/Hy-%D6%83.ogg` },
  { index: 36, capital: "Ք", lowercase: "ք", name: "Քե",  nameRoman: "K'",  exampleArmenian: "Քար",        exampleEnglish: "stone",            audioUrl: `${WM}/2/2d/Hy-%D6%84.ogg` },
  { index: 37, capital: "և", lowercase: "և", name: "Եւ",  nameRoman: "EV",  exampleArmenian: "Հայաստան և", exampleEnglish: "and",              audioUrl: `${LOCAL}audio/37.mp3` },
  { index: 38, capital: "Օ", lowercase: "օ", name: "Օ",   nameRoman: "O",   exampleArmenian: "Օր",         exampleEnglish: "day",              audioUrl: `${WM}/c/ca/Hy-%D6%85.ogg` },
  { index: 39, capital: "Ֆ", lowercase: "ֆ", name: "Ֆե",  nameRoman: "F",   exampleArmenian: "Ֆիլմ",       exampleEnglish: "film",             audioUrl: `${WM}/1/1f/Hy-%D6%86.ogg` },
];
