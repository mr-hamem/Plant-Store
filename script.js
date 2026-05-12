// Membership Section
function showBox() {

  let member = document.getElementById("member");

  if (member.style.display === "block") {
    member.style.display = "none";
  }

  else {
    member.style.display = "block";
  }
}

// Contact Form Alert
function submitData(event) {

  event.preventDefault();

  alert("Form Submitted Successfully!");
}

// Date & Time
function showDateTime() {

  let now = new Date();

  document.getElementById("dateTime").innerHTML =
    now.toLocaleString();
}

showDateTime();

setInterval(showDateTime, 1000);