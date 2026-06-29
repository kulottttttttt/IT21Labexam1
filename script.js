function caesar(text, shift) {
  let result = "";
  for (let i = 0; i < text.length; i++) {
    let ch = text[i];
    if (ch >= 'A' && ch <= 'Z') {
      let code = ((ch.charCodeAt(0) - 65 + shift + 26) % 26) + 65;
      result += String.fromCharCode(code);
    } else if (ch >= 'a' && ch <= 'z') {
      let code = ((ch.charCodeAt(0) - 97 + shift + 26) % 26) + 97;
      result += String.fromCharCode(code);
    } else {
      result += ch;
    }
  }
  return result;
}


function encrypt() {

  let name = document.getElementById("name").value;
  let year = document.getElementById("year").value;
  let course = document.getElementById("course").value;
  let key = parseInt(document.getElementById("key").value);

  if (isNaN(key) || key < 1 || key > 25) {
    alert("Key must be between 1 and 25.");
    return;
  }
  let plain = name + " | " + year + " | " + course;
  document.getElementById("plain").value = plain;
  document.getElementById("output").value = caesar(plain, key);

}
function decrypt() {
  let key = parseInt(document.getElementById("key").value);
  if (isNaN(key) || key < 1 || key > 25) {
    alert("Key must be between 1 and 25.");
    return;

  }
  let cipher = document.getElementById("output").value;
  document.getElementById("output").value = caesar(cipher, -key);
}