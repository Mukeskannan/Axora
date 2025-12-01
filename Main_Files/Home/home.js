var humberMenu = document.getElementById('humburMenus');
var navTabs = document.getElementsByClassName('navTabs')[0];  // take first element
var clickCount=1;
var subslogan2=document.getElementById('subslogan2');
var slogan=document.getElementById('slogan');
humberMenu.addEventListener('click', () => {
    clickCount++;
    if(clickCount%2==0){
        navTabs.classList.add('navActive');
        subslogan2.style.opacity=1;
        subslogan2.style.transition='1.2s';
        slogan.classList.add('slogan_move');
    }
    else{
        navTabs.classList.remove('navActive');
         subslogan2.style.opacity=0;
         subslogan2.style.transition='1.2s';
         slogan.classList.remove('slogan_move')
    }
    
});

var profile=document.getElementById("profile");
var profile_details=document.getElementsByClassName('profile_details')[0]
profile.addEventListener("click",()=>{
    profile_details.classList.add("profile-page")

})

var right_arrow=document.getElementById('right_arrow');
right_arrow.addEventListener('click',()=>{
     profile_details.classList.remove("profile-page")

})

var adminname=document.getElementById('adminname');
var ofau =document.getElementById("ofau");
adminname.addEventListener('mouseover',()=>{
ofau.style.opacity='1';
ofau.style.transition='1s'
})
adminname.addEventListener('mouseout',()=>{
    ofau.style.opacity='0';
ofau.style.transition='1s'
    
})

function shop(){
    window.location.href="../Shopping/shop.html"
}