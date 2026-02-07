function check(word) {
  let vowels = "";
  let consonants = "";
  for (let i = 0; i < word.length; i++) {
    if ("aeiou".includes(word[i])) {
      vowels += word[i];
    } else {
      consonants += word[i];
    }
  }
  console.log(`these are the vowels "${vowels.split("")}"`);
  console.log(`these are the consonants "${consonants.split("")}"`);
}

check("ezzbyte");
