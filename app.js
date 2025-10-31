// 1
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");
var fullName = firstName + " " + lastName;
alert("Hello, " + fullName + "!");

// 2
var mobile = prompt("Enter your favorite mobile phone model:");
document.write("My favorite phone is: " + mobile + "<br>");
document.write("Length of string: " + mobile.length + "<br><br>");

// 3
var word1 = "Pakistani";
document.write("String: " + word1 + "<br>");
document.write("Index of 'n': " + word1.indexOf("n") + "<br><br>");

// 4
var word2 = "Hello World";
document.write("String: " + word2 + "<br>");
document.write("Last index of 'l': " + word2.lastIndexOf("l") + "<br><br>");

// 5
document.write("String: " + word1 + "<br>");
document.write("Character at index 3: " + word1.charAt(3) + "<br><br>");

// 6
var firstName2 = prompt("Enter your first name again:");
var lastName2 = prompt("Enter your last name again:");
var fullName2 = firstName2.concat(" ", lastName2);
alert("Welcome again, " + fullName2 + "!");

// 7
var city = "Hyderabad";
var newCity = city.replace("Hyder", "Islam");
document.write("City: " + city + "<br>");
document.write("After replacement: " + newCity + "<br><br>");

// 8
var message = "Ali and Sami are best friends. They play cricket and football together.";
var newMessage = message.replace(/and/g, "&");
document.write("Message: " + message + "<br>");
document.write("After replacement: " + newMessage + "<br><br>");

// 9
var strNum = "472";
var num = Number(strNum);
document.write("Value: " + strNum + "<br>Type: " + typeof strNum + "<br>");
document.write("Value: " + num + "<br>Type: " + typeof num + "<br><br>");

// 10
var userInput = prompt("Enter any text:");
document.write("User input: " + userInput + "<br>");
document.write("Upper case: " + userInput.toUpperCase() + "<br><br>");

// 11
var input = prompt("Enter text for title case:");
var titleCase = input[0].toUpperCase() + input.slice(1).toLowerCase();
document.write("User input: " + input + "<br>");
document.write("Title case: " + titleCase + "<br><br>");

// 12
var num2 = 35.36;
var str = num2.toString().replace(".", "");
document.write("Number: " + num2 + "<br>");
document.write("Result: " + str + "<br><br>");

// 13
var username = prompt("Enter your username:");
var invalidChars = ["@", ".", ",", "!"];
for (var i = 0; i < invalidChars.length; i++) {
  if (username.includes(invalidChars[i])) {
    alert("Please enter a valid username without " + invalidChars.join(", "));
    break;
  }
}
document.write("Your username is: " + username + "<br><br>");

// 14
var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var search = prompt("Welcome to ABC Bakery! What do you want to order?").toLowerCase();
var found = false;
for (var i = 0; i < A.length; i++) {
  if (A[i].toLowerCase() === search) {
    found = true;
    document.write(search + " is available at index " + i + " in our bakery.<br><br>");
    break;
  }
}
if (!found) {
  document.write("We are sorry, " + search + " is not available in our bakery.<br><br>");
}

// 15
var password = prompt("Enter your password:");
var hasLetter = /[a-zA-Z]/.test(password);
var hasNumber = /[0-9]/.test(password);
if (password.length < 6 || !hasLetter || !hasNumber || /^[0-9]/.test(password)) {
  alert("Invalid password! It must contain letters and numbers, not start with a number, and be at least 6 characters long.");
} else {
  alert("Password accepted!");
}

// 16
var university = "University of Karachi";
var uniArray = university.split("");
for (var i = 0; i < uniArray.length; i++) {
  document.write(uniArray[i] + "<br>");
}
document.write("<br>");

// 17
var userText = prompt("Enter any text:");
document.write("User input: " + userText + "<br>");
document.write("Last character: " + userText.charAt(userText.length - 1) + "<br>");
