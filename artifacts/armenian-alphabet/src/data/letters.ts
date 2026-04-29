export interface LetterData {
  index: number;
  capital: string;
  lowercase: string;
  name: string;
  nameRoman: string;
  exampleArmenian: string;
  exampleEnglish: string;
}

// Strict traditional Eastern Armenian alphabet order (39 letters), ending with և.
export const letters: LetterData[] = [
  { index: 1,  capital: "Ա", lowercase: "ա",  name: "Այբ",   nameRoman: "Ayp",   exampleArmenian: "Արև",        exampleEnglish: "sun" },
  { index: 2,  capital: "Բ", lowercase: "բ",  name: "Բեն",   nameRoman: "Pen",   exampleArmenian: "Բարև",       exampleEnglish: "hello" },
  { index: 3,  capital: "Գ", lowercase: "գ",  name: "Գիմ",   nameRoman: "Gim",   exampleArmenian: "Գարուն",     exampleEnglish: "spring" },
  { index: 4,  capital: "Դ", lowercase: "դ",  name: "Դա",    nameRoman: "Da",    exampleArmenian: "Դուռ",       exampleEnglish: "door" },
  { index: 5,  capital: "Ե", lowercase: "ե",  name: "Եչ",    nameRoman: "Yech",  exampleArmenian: "Երկիր",      exampleEnglish: "country" },
  { index: 6,  capital: "Զ", lowercase: "զ",  name: "Զա",    nameRoman: "Za",    exampleArmenian: "Զատիկ",      exampleEnglish: "Easter" },
  { index: 7,  capital: "Է", lowercase: "է",  name: "Է",     nameRoman: "Eh",    exampleArmenian: "Էջ",         exampleEnglish: "page" },
  { index: 8,  capital: "Ը", lowercase: "ը",  name: "Ըթ",    nameRoman: "Yt",    exampleArmenian: "Ընկեր",      exampleEnglish: "friend" },
  { index: 9,  capital: "Թ", lowercase: "թ",  name: "Թո",    nameRoman: "To",    exampleArmenian: "Թագ",        exampleEnglish: "crown" },
  { index: 10, capital: "Ժ", lowercase: "ժ",  name: "Ժե",    nameRoman: "Zhe",   exampleArmenian: "Ժամ",        exampleEnglish: "hour" },
  { index: 11, capital: "Ի", lowercase: "ի",  name: "Ինի",   nameRoman: "Ini",   exampleArmenian: "Իրիկուն",    exampleEnglish: "evening" },
  { index: 12, capital: "Լ", lowercase: "լ",  name: "Լյուն", nameRoman: "Lyun",  exampleArmenian: "Լույս",      exampleEnglish: "light" },
  { index: 13, capital: "Խ", lowercase: "խ",  name: "Խե",    nameRoman: "Khe",   exampleArmenian: "Խաղող",      exampleEnglish: "grape" },
  { index: 14, capital: "Ծ", lowercase: "ծ",  name: "Ծա",    nameRoman: "Tsa",   exampleArmenian: "Ծառ",        exampleEnglish: "tree" },
  { index: 15, capital: "Կ", lowercase: "կ",  name: "Կեն",   nameRoman: "Ken",   exampleArmenian: "Կատու",      exampleEnglish: "cat" },
  { index: 16, capital: "Հ", lowercase: "հ",  name: "Հո",    nameRoman: "Ho",    exampleArmenian: "Հայր",       exampleEnglish: "father" },
  { index: 17, capital: "Ձ", lowercase: "ձ",  name: "Ձա",    nameRoman: "Dza",   exampleArmenian: "Ձայն",       exampleEnglish: "voice" },
  { index: 18, capital: "Ղ", lowercase: "ղ",  name: "Ղատ",   nameRoman: "Ghat",  exampleArmenian: "Ղեկ",        exampleEnglish: "rudder" },
  { index: 19, capital: "Ճ", lowercase: "ճ",  name: "Ճե",    nameRoman: "Tche",  exampleArmenian: "Ճանապարհ",   exampleEnglish: "road" },
  { index: 20, capital: "Մ", lowercase: "մ",  name: "Մեն",   nameRoman: "Men",   exampleArmenian: "Մայր",       exampleEnglish: "mother" },
  { index: 21, capital: "Յ", lowercase: "յ",  name: "Յի",    nameRoman: "Yi",    exampleArmenian: "Յոթ",        exampleEnglish: "seven" },
  { index: 22, capital: "Ն", lowercase: "ն",  name: "Նու",   nameRoman: "Nu",    exampleArmenian: "Նուռ",       exampleEnglish: "pomegranate" },
  { index: 23, capital: "Շ", lowercase: "շ",  name: "Շա",    nameRoman: "Sha",   exampleArmenian: "Շուն",       exampleEnglish: "dog" },
  { index: 24, capital: "Ո", lowercase: "ո",  name: "Վո",    nameRoman: "Vo",    exampleArmenian: "Ոսկի",       exampleEnglish: "gold" },
  { index: 25, capital: "Չ", lowercase: "չ",  name: "Չա",    nameRoman: "Cha",   exampleArmenian: "Չոր",        exampleEnglish: "dry" },
  { index: 26, capital: "Պ", lowercase: "պ",  name: "Պե",    nameRoman: "Pe",    exampleArmenian: "Պատ",        exampleEnglish: "wall" },
  { index: 27, capital: "Ջ", lowercase: "ջ",  name: "Ջե",    nameRoman: "Je",    exampleArmenian: "Ջուր",       exampleEnglish: "water" },
  { index: 28, capital: "Ռ", lowercase: "ռ",  name: "Ռա",    nameRoman: "Ra",    exampleArmenian: "Ռադիո",      exampleEnglish: "radio" },
  { index: 29, capital: "Ս", lowercase: "ս",  name: "Սե",    nameRoman: "Se",    exampleArmenian: "Սեր",        exampleEnglish: "love" },
  { index: 30, capital: "Վ", lowercase: "վ",  name: "Վեվ",   nameRoman: "Vev",   exampleArmenian: "Վարդ",       exampleEnglish: "rose" },
  { index: 31, capital: "Տ", lowercase: "տ",  name: "Տյուն", nameRoman: "Tyun",  exampleArmenian: "Տուն",       exampleEnglish: "house" },
  { index: 32, capital: "Ր", lowercase: "ր",  name: "Րե",    nameRoman: "Re",    exampleArmenian: "Րոպե",       exampleEnglish: "minute" },
  { index: 33, capital: "Ց", lowercase: "ց",  name: "Ցո",    nameRoman: "Tso",   exampleArmenian: "Ցորեն",      exampleEnglish: "wheat" },
  { index: 34, capital: "Ւ", lowercase: "ւ",  name: "Հյուն", nameRoman: "Hyun",  exampleArmenian: "Եւ",         exampleEnglish: "and (classical)" },
  { index: 35, capital: "Փ", lowercase: "փ",  name: "Փյուր", nameRoman: "Pyur",  exampleArmenian: "Փառք",       exampleEnglish: "glory" },
  { index: 36, capital: "Ք", lowercase: "ք",  name: "Քե",    nameRoman: "Ke",    exampleArmenian: "Քար",        exampleEnglish: "stone" },
  { index: 37, capital: "և", lowercase: "և",  name: "Եվ",    nameRoman: "Ev",    exampleArmenian: "և",          exampleEnglish: "and" },
  { index: 38, capital: "Օ", lowercase: "օ",  name: "Օ",     nameRoman: "O",     exampleArmenian: "Օր",         exampleEnglish: "day" },
  { index: 39, capital: "Ֆ", lowercase: "ֆ",  name: "Ֆե",    nameRoman: "Fe",    exampleArmenian: "Ֆիլմ",       exampleEnglish: "film" },
];
