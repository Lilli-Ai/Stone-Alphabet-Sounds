export interface LetterData {
  index: number;
  capital: string;
  lowercase: string;
  name: string;
  nameRoman: string;
  ipa: string;
  exampleArmenian: string;
  exampleEnglish: string;
}

export const letters: LetterData[] = [
  { index: 1, capital: "Ա", lowercase: "ա", name: "Այբ", nameRoman: "Ayb", ipa: "[a]", exampleArmenian: "Արև", exampleEnglish: "sun" },
  { index: 2, capital: "Բ", lowercase: "բ", name: "Բեն", nameRoman: "Ben", ipa: "[b]", exampleArmenian: "Բարև", exampleEnglish: "hello" },
  { index: 3, capital: "Գ", lowercase: "գ", name: "Գիմ", nameRoman: "Gim", ipa: "[g]", exampleArmenian: "Գարուն", exampleEnglish: "spring" },
  { index: 4, capital: "Դ", lowercase: "դ", name: "Դա", nameRoman: "Da", ipa: "[d]", exampleArmenian: "Դուռ", exampleEnglish: "door" },
  { index: 5, capital: "Ե", lowercase: "ե", name: "Եչ", nameRoman: "Yech", ipa: "[ɛ]", exampleArmenian: "Երկիր", exampleEnglish: "country" },
  { index: 6, capital: "Զ", lowercase: "զ", name: "Զա", nameRoman: "Za", ipa: "[z]", exampleArmenian: "Զատիկ", exampleEnglish: "Easter" },
  { index: 7, capital: "Է", lowercase: "է", name: "Է", nameRoman: "Eh", ipa: "[ɛ]", exampleArmenian: "Էջ", exampleEnglish: "page" },
  { index: 8, capital: "Ը", lowercase: "ը", name: "Ըթ", nameRoman: "Yt", ipa: "[ə]", exampleArmenian: "Ընկեր", exampleEnglish: "friend" },
  { index: 9, capital: "Թ", lowercase: "թ", name: "Թո", nameRoman: "Tho", ipa: "[tʰ]", exampleArmenian: "Թագ", exampleEnglish: "crown" },
  { index: 10, capital: "Ժ", lowercase: "ժ", name: "Ժե", nameRoman: "Zhe", ipa: "[ʒ]", exampleArmenian: "Ժամ", exampleEnglish: "hour" },
  { index: 11, capital: "Ի", lowercase: "ի", name: "Ինի", nameRoman: "Ini", ipa: "[i]", exampleArmenian: "Իրիկուն", exampleEnglish: "evening" },
  { index: 12, capital: "Լ", lowercase: "լ", name: "Լյուն", nameRoman: "Liwn", ipa: "[l]", exampleArmenian: "Լույս", exampleEnglish: "light" },
  { index: 13, capital: "Խ", lowercase: "խ", name: "Խե", nameRoman: "Khe", ipa: "[x]", exampleArmenian: "Խաղող", exampleEnglish: "grape" },
  { index: 14, capital: "Ծ", lowercase: "ծ", name: "Ծա", nameRoman: "Tsa", ipa: "[ts]", exampleArmenian: "Ծառ", exampleEnglish: "tree" },
  { index: 15, capital: "Կ", lowercase: "կ", name: "Կեն", nameRoman: "Ken", ipa: "[k]", exampleArmenian: "Կատու", exampleEnglish: "cat" },
  { index: 16, capital: "Հ", lowercase: "հ", name: "Հո", nameRoman: "Ho", ipa: "[h]", exampleArmenian: "Հայր", exampleEnglish: "father" },
  { index: 17, capital: "Ձ", lowercase: "ձ", name: "Ձա", nameRoman: "Dza", ipa: "[dz]", exampleArmenian: "Ձայն", exampleEnglish: "voice" },
  { index: 18, capital: "Ղ", lowercase: "ղ", name: "Ղատ", nameRoman: "Ghat", ipa: "[ɣ]", exampleArmenian: "Ղեկ", exampleEnglish: "rudder" },
  { index: 19, capital: "Ճ", lowercase: "ճ", name: "Ճե", nameRoman: "Tcheh", ipa: "[tʃ]", exampleArmenian: "Ճանապարհ", exampleEnglish: "road" },
  { index: 20, capital: "Մ", lowercase: "մ", name: "Մեն", nameRoman: "Men", ipa: "[m]", exampleArmenian: "Մայր", exampleEnglish: "mother" },
  { index: 21, capital: "Յ", lowercase: "յ", name: "Հի", nameRoman: "Yi", ipa: "[j]", exampleArmenian: "Յոթ", exampleEnglish: "seven" },
  { index: 22, capital: "Ն", lowercase: "ն", name: "Նու", nameRoman: "Nu", ipa: "[n]", exampleArmenian: "Նուռ", exampleEnglish: "pomegranate" },
  { index: 23, capital: "Շ", lowercase: "շ", name: "Շա", nameRoman: "Sha", ipa: "[ʃ]", exampleArmenian: "Շուն", exampleEnglish: "dog" },
  { index: 24, capital: "Ո", lowercase: "ո", name: "Վո", nameRoman: "Vo", ipa: "[vɔ]", exampleArmenian: "Ոսկի", exampleEnglish: "gold" },
  { index: 25, capital: "Չ", lowercase: "չ", name: "Չա", nameRoman: "Cha", ipa: "[tʃʰ]", exampleArmenian: "Չոր", exampleEnglish: "dry" },
  { index: 26, capital: "Պ", lowercase: "պ", name: "Պե", nameRoman: "Pe", ipa: "[p]", exampleArmenian: "Պատ", exampleEnglish: "wall" },
  { index: 27, capital: "Ջ", lowercase: "ջ", name: "Ջե", nameRoman: "Jheh", ipa: "[dʒ]", exampleArmenian: "Ջուր", exampleEnglish: "water" },
  { index: 28, capital: "Ռ", lowercase: "ռ", name: "Ռա", nameRoman: "Ra", ipa: "[r]", exampleArmenian: "Ռումբ", exampleEnglish: "drum" },
  { index: 29, capital: "Ս", lowercase: "ս", name: "Սե", nameRoman: "Se", ipa: "[s]", exampleArmenian: "Սեր", exampleEnglish: "love" },
  { index: 30, capital: "Վ", lowercase: "վ", name: "Վեվ", nameRoman: "Vev", ipa: "[v]", exampleArmenian: "Վարդ", exampleEnglish: "rose" },
  { index: 31, capital: "Տ", lowercase: "տ", name: "Տյուն", nameRoman: "Tiwn", ipa: "[t]", exampleArmenian: "Տուն", exampleEnglish: "house" },
  { index: 32, capital: "Ր", lowercase: "ր", name: "Րե", nameRoman: "Re", ipa: "[ɾ]", exampleArmenian: "Րոպե", exampleEnglish: "minute" },
  { index: 33, capital: "Ց", lowercase: "ց", name: "Ցո", nameRoman: "Tso", ipa: "[tsʰ]", exampleArmenian: "Ցորեն", exampleEnglish: "wheat" },
  { index: 34, capital: "Ւ", lowercase: "ւ", name: "Հյուն", nameRoman: "Hiwn", ipa: "[w]", exampleArmenian: "Եւ", exampleEnglish: "and (classical)" },
  { index: 35, capital: "Փ", lowercase: "փ", name: "Փյուր", nameRoman: "Piwr", ipa: "[pʰ]", exampleArmenian: "Փառք", exampleEnglish: "glory" },
  { index: 36, capital: "Ք", lowercase: "ք", name: "Քե", nameRoman: "Keh", ipa: "[kʰ]", exampleArmenian: "Քար", exampleEnglish: "stone" },
  { index: 37, capital: "Օ", lowercase: "օ", name: "Օ", nameRoman: "Oh", ipa: "[o]", exampleArmenian: "Օր", exampleEnglish: "day" },
  { index: 38, capital: "Ֆ", lowercase: "ֆ", name: "Ֆե", nameRoman: "Feh", ipa: "[f]", exampleArmenian: "Ֆիլմ", exampleEnglish: "film" },
  { index: 39, capital: "ՈՒ", lowercase: "ու", name: "Ու", nameRoman: "U", ipa: "[u]", exampleArmenian: "Ուրախ", exampleEnglish: "happy" },
];