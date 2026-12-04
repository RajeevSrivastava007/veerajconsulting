/* Shared site behaviour: booking, theme toggle, menu, years. */
// Booking — Zoho Bookings modal if its embed script is loaded, else a new tab
var URL_DISCOVERY="https://iam-rajeevsrivastava.zohobookings.in/portal-embed#/439731000000027058";
function book(u){try{if(window.Bookings&&typeof Bookings.modal==="function"){Bookings.modal(u);return;}}catch(e){}window.open(u,"_blank","noopener");}
function openDiscovery(){book(URL_DISCOVERY)}

// Theme toggle (remembered)
document.getElementById("themeBtn").addEventListener("click",function(){
  var d=document.documentElement,t=d.getAttribute("data-theme")==="dark"?"light":"dark";
  d.setAttribute("data-theme",t);try{localStorage.setItem("vc_theme",t)}catch(e){}
});

// Years of experience from June 2014
(function(){var s=new Date(2014,5,1),n=new Date(),y=n.getFullYear()-s.getFullYear();if(n.getMonth()<s.getMonth())y--;document.querySelectorAll(".yrs").forEach(function(e){e.textContent=y});})();
document.getElementById("yr").textContent=new Date().getFullYear();

// Mobile menu
var mb=document.querySelector(".menu-btn"),nl=document.getElementById("navLinks");
mb.addEventListener("click",function(){var o=nl.classList.toggle("open");mb.setAttribute("aria-expanded",o);});

