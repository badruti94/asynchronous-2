const reverseString = (str = '') => str.split('').reverse().join('');
const palindrom = (str = '') => str === str.split('').reverse().join('');
const anagram = (str = '') => [...new Set(str.split(''))].join('');

console.log(reverseString('rusak'));
console.log(palindrom('katak'));
console.log(palindrom('kasur ini rusak'));
console.log(anagram('abcabc'));
