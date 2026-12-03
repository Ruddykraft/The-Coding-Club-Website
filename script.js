/* =====================================================
   script.js - External JavaScript for Coding Club website
   Topics used: Client Side Scripting, JavaScript basics,
   Types, Variables, Operators, Conditional Statements,
   Loops, Popup Boxes, Functions and Events
   ===================================================== */


/* ---------- VARIABLES (var, let, const) ---------- */
var clubName = "Coding Club";          // var   - global variable
let visitorName = "Guest";             // let   - value can change
let imagesEnlarged = false;            // let   - boolean used as a flag
const MIN_MESSAGE_LENGTH = 10;         // const - value never changes
const HOURS_PER_SESSION = 1;           // const - used in calculation

// Array (a JavaScript type) of coding tips
const tips = [
    "Practice coding a little every day.",
    "Read error messages carefully - they tell you what is wrong.",
    "Break big problems into small steps.",
    "Comment your code so others can understand it.",
    "Test your code often, not just at the end."
];

// Array of day names (index 0 = Sunday)
const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday",
                  "Thursday", "Friday", "Saturday"];


/* =====================================================
   COMMON FUNCTION (all pages)
   ===================================================== */

// Shows today's date in the footer paragraph
function setFooterDate() {
    let today = new Date();
    let dateBox = document.getElementById("dateInfo");

    if (dateBox !== null) {
        dateBox.innerHTML = "Today is " + today.toDateString();
    }
}


/* =====================================================
   HOME PAGE (index.html)
   ===================================================== */

// Popup box (prompt) + conditional statements
function showGreeting() {
    let name = prompt("Welcome to the " + clubName + "! What is your name?");

    // If user pressed Cancel (null) or left it empty, use "Guest"
    if (name === null || name === "") {
        name = "Guest";
    }
    visitorName = name;

    let hour = new Date().getHours();
    let timeMessage;

    if (hour < 12) {
        timeMessage = "Good Morning";
    } else if (hour < 17) {
        timeMessage = "Good Afternoon";
    } else {
        timeMessage = "Good Evening";
    }

    document.getElementById("greeting").innerHTML =
        timeMessage + ", " + visitorName + "! Welcome to the " + clubName + ".";
}

// Popup box (alert) showing a random tip
function showTip() {
    let index = Math.floor(Math.random() * tips.length);
    alert("Coding Tip for " + visitorName + ":\n\n" + tips[index]);
}

// Show / hide the objectives list (event + if/else)
function toggleObjectives() {
    let list = document.getElementById("objectivesList");
    let button = document.getElementById("toggleBtn");

    if (list.style.display === "none") {
        list.style.display = "block";
        button.innerHTML = "Hide Objectives";
    } else {
        list.style.display = "none";
        button.innerHTML = "Show Objectives";
    }
}

// Demonstrates JavaScript data types using typeof
function showDataTypes() {
    let text = "Coding Club";        // String
    let members = 25;                // Number
    let isOpen = true;               // Boolean
    let notAssigned;                 // Undefined
    let nothing = null;              // Null
    let subjects = ["HTML", "JS"];   // Array (object)
    let student = { name: "Asha", year: 2 };  // Object

    let result = "JavaScript Data Types\n\n";
    result += "String    : " + text + "  -> " + typeof text + "\n";
    result += "Number    : " + members + "  -> " + typeof members + "\n";
    result += "Boolean   : " + isOpen + "  -> " + typeof isOpen + "\n";
    result += "Undefined : " + notAssigned + "  -> " + typeof notAssigned + "\n";
    result += "Null      : " + nothing + "  -> " + typeof nothing + "\n";
    result += "Array     : [" + subjects + "]  -> " + typeof subjects + "\n";
    result += "Object    : " + student.name + "  -> " + typeof student;

    alert(result);
}


/* =====================================================
   ACTIVITIES PAGE (activities.html)
   ===================================================== */

// Highlights today's row in the timetable (loop + conditionals + switch)
function highlightToday() {
    let todayName = dayNames[new Date().getDay()];
    let rows = document.getElementById("timetable").rows;
    let found = false;

    // Loop through table rows (start at 1 to skip the header row)
    for (let i = 1; i < rows.length; i++) {
        let dayText = rows[i].cells[0].innerHTML;

        if (dayText === todayName) {
            rows[i].style.backgroundColor = "#fff3b0";
            found = true;
        }
    }

    let message;
    switch (todayName) {
        case "Monday":
            message = "Today is Monday - Programming Basics!";
            break;
        case "Wednesday":
            message = "Today is Wednesday - HTML Practice!";
            break;
        case "Friday":
            message = "Today is Friday - Coding Exercises!";
            break;
        default:
            message = "No club session today (" + todayName + ").";
    }

    document.getElementById("todayMessage").innerHTML = message;
}

// Event handlers: change colour when mouse moves over a list item
function highlightItem(item) {
    item.style.backgroundColor = "#dce8f7";
    item.style.fontWeight = "bold";
}

function resetItem(item) {
    item.style.backgroundColor = "";
    item.style.fontWeight = "normal";
}

// while loop to count the learning activities
function countActivities() {
    let items = document.getElementById("activityList").getElementsByTagName("li");
    let count = 0;
    let i = 0;

    while (i < items.length) {
        count++;
        i++;
    }

    alert("There are " + count + " learning activities in our club.");
}

// Arithmetic operators to calculate total weekly hours
function calculateHours() {
    let rows = document.getElementById("timetable").rows;
    let sessions = rows.length - 1;                 // subtract header row
    let totalHours = sessions * HOURS_PER_SESSION;  // multiplication

    alert("Sessions per week: " + sessions +
          "\nHours per session: " + HOURS_PER_SESSION +
          "\nTotal hours per week: " + totalHours);
}


/* =====================================================
   GALLERY PAGE (gallery.html)
   ===================================================== */

// Popup boxes: confirm + alert when an image is clicked
function showImageInfo(img) {
    let wantInfo = confirm("Do you want to see the description of this picture?");

    if (wantInfo) {
        alert("Picture description:\n" + img.alt);
    }
}

// Loop through all images and make them taller / shorter
// (width is controlled by the CSS grid so the images always fill the row)
function toggleImageSize() {
    let images = document.getElementsByTagName("img");

    for (let i = 0; i < images.length; i++) {
        if (imagesEnlarged === false) {
            images[i].style.height = "300px";
        } else {
            images[i].style.height = "200px";
        }
    }

    // Reverse the flag value (logical NOT operator)
    imagesEnlarged = !imagesEnlarged;

    let button = document.getElementById("sizeBtn");
    if (imagesEnlarged) {
        button.innerHTML = "Make Images Shorter";
    } else {
        button.innerHTML = "Make Images Taller";
    }
}

// Count the images using a for loop
function countImages() {
    let images = document.getElementsByTagName("img");
    let total = 0;

    for (let i = 0; i < images.length; i++) {
        total++;
    }
    alert("This gallery has " + total + " pictures.");
}


/* =====================================================
   REGISTRATION PAGE (register.html)
   ===================================================== */

// Live character counter for the textarea (onkeyup event)
function updateCharCount() {
    let length = document.getElementById("message").value.length;
    let counter = document.getElementById("charCount");

    if (length >= MIN_MESSAGE_LENGTH) {
        counter.innerHTML = length + " characters - OK";
    } else {
        counter.innerHTML = length + " characters (minimum " + MIN_MESSAGE_LENGTH + ")";
    }
}

// Validate the registration form (onsubmit event)
function validateRegistration() {
    let name = document.getElementById("fullname").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    // 1. Name check
    if (name.trim() === "") {
        alert("Please enter your full name.");
        document.getElementById("fullname").focus();
        return false;
    }

    // 2. Email check (must contain @ and .)
    if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        alert("Please enter a valid email address.");
        document.getElementById("email").focus();
        return false;
    }

    // 3. Year of study - loop through radio buttons
    let years = document.getElementsByName("year");
    let yearSelected = false;
    for (let i = 0; i < years.length; i++) {
        if (years[i].checked) {
            yearSelected = true;
        }
    }
    if (!yearSelected) {
        alert("Please select your year of study.");
        return false;
    }

    // 4. Interests - loop through checkboxes and count the ticked ones
    let interests = document.getElementsByName("interest");
    let interestCount = 0;
    for (let j = 0; j < interests.length; j++) {
        if (interests[j].checked) {
            interestCount++;
        }
    }
    if (interestCount === 0) {
        alert("Please select at least one area of interest.");
        return false;
    }

    // 5. Message length check
    if (message.trim().length < MIN_MESSAGE_LENGTH) {
        alert("Please write at least " + MIN_MESSAGE_LENGTH +
              " characters in the message box.");
        document.getElementById("message").focus();
        return false;
    }

    // All checks passed - ask for confirmation (confirm box)
    let ok = confirm("Submit your registration, " + name.trim() + "?");
    if (ok) {
        alert("Thank you, " + name.trim() + "! Your registration has been received.\n" +
              "Interests selected: " + interestCount);
        document.getElementById("regForm").reset();
        updateCharCount();
    }

    return false;
}

function confirmReset() {
    return confirm("Do you want to clear the form?");
}

function validateContact() {
    let name = document.getElementById("cName").value;
    let email = document.getElementById("cEmail").value;
    let subject = document.getElementById("cSubject").value;
    let message = document.getElementById("cMessage").value;

    if (name.trim() === "" || email.trim() === "" ||
        subject.trim() === "" || message.trim() === "") {
        alert("Please fill in all the fields.");
        return false;
    }

    if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        alert("Please enter a valid email address.");
        return false;
    }

    if (message.trim().length < MIN_MESSAGE_LENGTH) {
        alert("Your message is too short.");
        return false;
    }

    alert("Thank you, " + name.trim() + "! Your message has been sent.");
    document.getElementById("contactForm").reset();
    return false;
}