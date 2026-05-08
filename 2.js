function isPalindrome(str) {
  return str === str.split('').reverse().join('');
}
const output = [];
const str = prompt('Enter a string:');
if (str !== null) {
  console.log('Length:', str.length);

  if (str.includes('JavaScript')) {
    console.log('Extracted word:', 'JavaScript');
  } else {
    console.log("Word 'JavaScript' not found in the string.");
  }

  const newStr = str.replace('JavaScript', 'TypeScript');
  console.log('New string :', newStr);

  console.log('Is the string a palindrome?', isPalindrome(str));
} else {
  console.log('No input provided.');
}
