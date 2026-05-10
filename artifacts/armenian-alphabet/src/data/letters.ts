export interface LetterData {
  index: number;
  capital: string;
  lowercase: string;
  name: string;        // Modern Eastern Armenian phonetic name
  nameRoman: string;   // Phonetic value in Latin
  exampleArmenian: string;
  exampleEnglish: string;
}

// Modern Eastern Armenian alphabet — 39 letters.
// Names use the school phonetic convention (consonant + "ե"), not classical Grabar names.
export const letters: LetterData[] = [
  { index: 1,  capital: "Ա", lowercase: "ա", name: "Ա",   nameRoman: "A",   exampleArmenian: "Արև",       exampleEnglish: "sun" },
  { index: 2,  capital: "Բ", lowercase: "բ", name: "Բե",  nameRoman: "B",   exampleArmenian: "Բարև",      exampleEnglish: "hello" },
  { index: 3,  capital: "Գ", lowercase: "գ", name: "Գե",  nameRoman: "G",   exampleArmenian: "Գարուն",    exampleEnglish: "spring" },
  { index: 4,  capital: "Դ", lowercase: "դ", name: "Դե",  nameRoman: "D",   exampleArmenian: "Դուռ",      exampleEnglish: "door" },
  { index: 5,  capital: "Ե", lowercase: "ե", name: "Ե",   nameRoman: "YE",  exampleArmenian: "Երկիր",     exampleEnglish: "country" },
  { index: 6,  capital: "Զ", lowercase: "զ", name: "Զե",  nameRoman: "Z",   exampleArmenian: "Զատիկ",     exampleEnglish: "Easter" },
  { index: 7,  capital: "Է", lowercase: "է", name: "Է",   nameRoman: "E",   exampleArmenian: "Էջ",        exampleEnglish: "page" },
  { index: 8,  capital: "Ը", lowercase: "ը", name: "Ը",   nameRoman: "Ə",   exampleArmenian: "Ընկեր",     exampleEnglish: "friend" },
  { index: 9,  capital: "Թ", lowercase: "թ", name: "Թե",  nameRoman: "T'",  exampleArmenian: "Թագ",       exampleEnglish: "crown" },
  { index: 10, capital: "Ժ", lowercase: "ժ", name: "Ժե",  nameRoman: "ZH",  exampleArmenian: "Ժամ",       exampleEnglish: "hour" },
  { index: 11, capital: "Ի", lowercase: "ի", name: "Ի",   nameRoman: "I",   exampleArmenian: "Իրիկուն",   exampleEnglish: "evening" },
  { index: 12, capital: "Լ", lowercase: "լ", name: "Լե",  nameRoman: "L",   exampleArmenian: "Լույս",     exampleEnglish: "light" },
  { index: 13, capital: "Խ", lowercase: "խ", name: "Խե",  nameRoman: "KH",  exampleArmenian: "Խաղող",     exampleEnglish: "grape" },
  { index: 14, capital: "Ծ", lowercase: "ծ", name: "Ծե",  nameRoman: "TS",  exampleArmenian: "Ծառ",       exampleEnglish: "tree" },
  { index: 15, capital: "Կ", lowercase: "կ", name: "Կե",  nameRoman: "K",   exampleArmenian: "Կատու",     exampleEnglish: "cat" },
  { index: 16, capital: "Հ", lowercase: "հ", name: "Հե",  nameRoman: "H",   exampleArmenian: "Հայր",      exampleEnglish: "father" },
  { index: 17, capital: "Ձ", lowercase: "ձ", name: "Ձե",  nameRoman: "DZ",  exampleArmenian: "Ձայն",      exampleEnglish: "voice" },
  { index: 18, capital: "Ղ", lowercase: "ղ", name: "Ղե",  nameRoman: "GH",  exampleArmenian: "Ղեկ",       exampleEnglish: "rudder" },
  { index: 19, capital: "Ճ", lowercase: "ճ", name: "Ճե",  nameRoman: "CH",  exampleArmenian: "Ճանապարհ",  exampleEnglish: "road" },
  { index: 20, capital: "Մ", lowercase: "մ", name: "Մե",  nameRoman: "M",   exampleArmenian: "Մայր",      exampleEnglish: "mother" },
  { index: 21, capital: "Յ", lowercase: "յ", name: "Յե",  nameRoman: "Y",   exampleArmenian: "Յոթ",       exampleEnglish: "seven" },
  { index: 22, capital: "Ն", lowercase: "ն", name: "Նե",  nameRoman: "N",   exampleArmenian: "Նուռ",      exampleEnglish: "pomegranate" },
  { index: 23, capital: "Շ", lowercase: "շ", name: "Շե",  nameRoman: "SH",  exampleArmenian: "Շուն",      exampleEnglish: "dog" },
  { index: 24, capital: "Ո", lowercase: "ո", name: "Ո",   nameRoman: "VO",  exampleArmenian: "Ոսկի",      exampleEnglish: "gold" },
  { index: 25, capital: "Չ", lowercase: "չ", name: "Չե",  nameRoman: "CH'", exampleArmenian: "Չոր",       exampleEnglish: "dry" },
  { index: 26, capital: "Պ", lowercase: "պ", name: "Պե",  nameRoman: "P",   exampleArmenian: "Պատ",       exampleEnglish: "wall" },
  { index: 27, capital: "Ջ", lowercase: "ջ", name: "Ջե",  nameRoman: "J",   exampleArmenian: "Ջուր",      exampleEnglish: "water" },
  { index: 28, capital: "Ռ", lowercase: "ռ", name: "Ռե",  nameRoman: "RR",  exampleArmenian: "Ռադիո",     exampleEnglish: "radio" },
  { index: 29, capital: "Ս", lowercase: "ս", name: "Սե",  nameRoman: "S",   exampleArmenian: "Սեր",       exampleEnglish: "love" },
  { index: 30, capital: "Վ", lowercase: "վ", name: "Վե",  nameRoman: "V",   exampleArmenian: "Վարդ",      exampleEnglish: "rose" },
  { index: 31, capital: "Տ", lowercase: "տ", name: "Տե",  nameRoman: "T",   exampleArmenian: "Տուն",      exampleEnglish: "house" },
  { index: 32, capital: "Ր", lowercase: "ր", name: "Րե",  nameRoman: "R",   exampleArmenian: "Րոպե",      exampleEnglish: "minute" },
  { index: 33, capital: "Ց", lowercase: "ց", name: "Ցե",  nameRoman: "TS'", exampleArmenian: "Ցորեն",     exampleEnglish: "wheat" },
  { index: 34, capital: "Ւ", lowercase: "ւ", name: "Ւ",   nameRoman: "W",   exampleArmenian: "Եւ",        exampleEnglish: "and (classical)" },
  { index: 35, capital: "Փ", lowercase: "փ", name: "Փե",  nameRoman: "P'",  exampleArmenian: "Փառք",      exampleEnglish: "glory" },
  { index: 36, capital: "Ք", lowercase: "ք", name: "Քե",  nameRoman: "K'",  exampleArmenian: "Քար",       exampleEnglish: "stone" },
  { index: 37, capital: "և", lowercase: "և", name: "Եւ",  nameRoman: "EV",  exampleArmenian: "Հայաստան և", exampleEnglish: "and" },
  { index: 38, capital: "Օ", lowercase: "օ", name: "Օ",   nameRoman: "O",   exampleArmenian: "Օր",        exampleEnglish: "day" },
  { index: 39, capital: "Ֆ", lowercase: "ֆ", name: "Ֆե",  nameRoman: "F",   exampleArmenian: "Ֆիլմ",      exampleEnglish: "film" },
];
