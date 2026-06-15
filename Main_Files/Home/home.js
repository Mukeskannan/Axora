// ── Nav: hamburger toggle ──
// FIX: replaced clickCount parity trick with a simple boolean flag
var humburMenu = document.getElementById('humburMenus');
var navTabs = document.querySelector('.navTabs');
var subslogan2 = document.getElementById('subslogan2');
var slogan = document.getElementById('slogan');
var navOpen = false;

humburMenu.addEventListener('click', () => {
  navOpen = !navOpen;
  if (navOpen) {
    navTabs.classList.add('navActive');
    subslogan2.style.opacity = 1;
    slogan.classList.add('slogan_move');
  } else {
    navTabs.classList.remove('navActive');
    subslogan2.style.opacity = 0;
    slogan.classList.remove('slogan_move');
  }
});

// Close nav when a tab is clicked
document.querySelectorAll('.navTab').forEach(tab => {
  tab.addEventListener('click', () => {
    navOpen = false;
    navTabs.classList.remove('navActive');
    subslogan2.style.opacity = 0;
    slogan.classList.remove('slogan_move');
  });
});

// ── Profile panel ──
var profile = document.getElementById('profile');
var profileDetails = document.querySelector('.profile_details');
var rightArrow = document.getElementById('right_arrow');

profile.addEventListener('click', () => {
  profileDetails.classList.add('profile-page');
});

rightArrow.addEventListener('click', () => {
  profileDetails.classList.remove('profile-page');
});

// Close profile panel when clicking outside it
document.addEventListener('click', (e) => {
  if (
    profileDetails.classList.contains('profile-page') &&
    !profileDetails.contains(e.target) &&
    e.target !== profile
  ) {
    profileDetails.classList.remove('profile-page');
  }
});

// ── Admin hover ──
var adminname = document.getElementById('adminname');
var ofau = document.getElementById('ofau');

// FIX: was using inline style in JS — now toggling a CSS class is better,
// but to keep parity with your original approach, just keeping style for now.
adminname.addEventListener('mouseover', () => {
  ofau.style.opacity = '1';
});
adminname.addEventListener('mouseout', () => {
  ofau.style.opacity = '0';
});

// ── Shop button ──
function shop() {
  window.location.href = '../Shopping/shop.html';
}

// FIX: moved logout() stub here so it doesn't throw a ReferenceError
function logout() {
  // TODO: clear JWT token and redirect to login
  // localStorage.removeItem('token');
  window.location.href = '../login/login.html';
}