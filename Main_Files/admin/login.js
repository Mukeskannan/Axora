var uname = document.getElementById('uname');
var lable1 = document.getElementById('lable1');

// User name lable
lable1.addEventListener('click', (event) => {
  event.target.style.transform = "translateY(-15px)";
});

// User name input
uname.addEventListener("focus", (event) => {
  event.target.parentElement.children[0].style.transform = "translateY(-15px)";
});

uname.addEventListener("blur", (event) => {
  if (event.target.value.trim() === "") {
    event.target.parentElement.children[0].style.transform = "translateY(0px)";
  }
});

var upass = document.getElementById('upass');
var lable2 = document.getElementById('lable2');

//user password lable
lable2.addEventListener('click', (event) => {
  event.target.style.transform = "translateY(-15px)";
});

//user password input
upass.addEventListener("focus", (event) => {
  event.target.parentElement.children[0].style.transform = "translateY(-15px)";
});

upass.addEventListener("blur", (event) => {
  if (event.target.value.trim() === "") {
    event.target.parentElement.children[0].style.transform = "translateY(0px)";
  }
});



