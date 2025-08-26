// Get elements
const themeBtn = document.getElementById('theme');
const form = document.getElementById('form');
const note = document.getElementById('note');
const parent = document.getElementById('parent');
const child = document.getElementById('child');

// Change Theme 
themeBtn.addEventListener('click', function () {
  document.body.classList.toggle('dark');
});


form.addEventListener('submit', function (e) {
  e.preventDefault(); //  Refresh

  let user = document.getElementById('user').value.trim();
  let mail = document.getElementById('mail').value.trim();
  let pass = document.getElementById('pass').value.trim();

  if (user.length < 3) {
    showMsg("Username must be at least 3 characters", "red");
  } else if (!mail.includes('@')) {
    showMsg("Invalid email address", "red");
  } else if (pass.length < 6) {
    showMsg("Password must be at least 6 characters", "red");
  } else {
    showMsg("Registration successful!", "green");
  }
});

// Show message
function showMsg(text, color) {
  note.textContent = text;
  note.style.color = color;
}

parent.addEventListener('click', function () {
  console.log("Parent Div Clicked (Bubbling)");
});


child.addEventListener('click', function (e) {
  console.log("Child Button Clicked");
  e.stopPropagation();
});

parent.addEventListener('click', function () {
  console.log("Parent Div Clicked (Capture Mode)");
}, true);
