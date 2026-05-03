let myName = "SHUBAM SHARMA";

// This line sends the name to the webpage
document.getElementById("name-display").innerText = "Your name is: " + myName;

// If you change the name later:
myName = "SHUBAM";
document.getElementById("name-display").innerText = "Your name is: " + myName;
let isWeekend = true;
let currentHour = 19; // 7 PM
let message = "";

if (isWeekend) {
    if (currentHour < 12) {
        message = "Good Morning, Enjoy your weekend!";
    } else if (currentHour < 18) {
        message = "Good Afternoon, Enjoy your weekend!";
    } else {
        message = "Good Evening, Enjoy your weekend!";
    }
} else {
    message = "Study hard during the weekdays!";
}
