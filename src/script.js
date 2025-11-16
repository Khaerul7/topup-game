// navbar fixed
window.onscroll = function(){
    const header = document.querySelector('header');
    const fixedNav = header.offsetTop;

    if (window.pageYOffset > fixedNav){
        header.classList.add('navbar-fixed');
    } else {
        header.classList.remove('navbar-fixed');
    }
};


//hamburger//

const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');

hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('hamburger-active');
    navMenu.classList.toggle('hidden');
});



// halaman valorant//
const riot =document.getElementById('valo');

riot.addEventListener('click', function() {
window.location.href ='valorant.html';
});

// halaman dota2//
const dota =document.getElementById('dota2');

dota.addEventListener('click', function() {
window.location.href ='dota2.html';
});

// halaman roblox//
const rosblox =document.getElementById('roblox');

rosblox.addEventListener('click', function() {
window.location.href ='roblox.html';
});

// halaman LOL
const riot2 =document.getElementById('LOL');

riot2.addEventListener('click', function() {
window.location.href ='LOL.html';
});

// halaman CSGO2
const valve =document.getElementById('CSGO2');

valve.addEventListener('click', function() {
window.location.href ='CSGO2.html';
});