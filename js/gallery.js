/*==================================================
  ANCHOR PREMIER
  PREMIUM GALLERY LIGHTBOX
==================================================*/

document.addEventListener("DOMContentLoaded",()=>{

const lightbox=document.getElementById("lightbox");

if(!lightbox) return;

const lightboxImg=document.getElementById("lightbox-img");

const closeBtn=document.querySelector(".close-lightbox");

const nextBtn=document.querySelector(".lightbox-next");

const prevBtn=document.querySelector(".lightbox-prev");

const current=document.getElementById("current-image");

const total=document.getElementById("total-images");

const caption=document.querySelector(".lightbox-caption");

/* Collect ALL gallery images */

const images=[

...document.querySelectorAll(".gallery-grid img"),

...document.querySelectorAll(".project-images img")

];

let index=0;

/*----------------------------------
OPEN
----------------------------------*/

function openLightbox(i){

index=i;

updateImage();

lightbox.classList.add("active");

document.body.style.overflow="hidden";

}

/*----------------------------------
UPDATE
----------------------------------*/

function updateImage(){

const img=images[index];

lightboxImg.src=img.src;

lightboxImg.alt=img.alt;

caption.textContent=img.alt || "";

current.textContent=index+1;

total.textContent=images.length;

}

/*----------------------------------
NEXT
----------------------------------*/

function nextImage(){

index++;

if(index>=images.length){

index=0;

}

updateImage();

}

/*----------------------------------
PREVIOUS
----------------------------------*/

function prevImage(){

index--;

if(index<0){

index=images.length-1;

}

updateImage();

}

/*----------------------------------
OPEN IMAGE
----------------------------------*/

images.forEach((img,i)=>{

img.addEventListener("click",()=>{

openLightbox(i);

});

});

/*----------------------------------
BUTTONS
----------------------------------*/

nextBtn.addEventListener("click",nextImage);

prevBtn.addEventListener("click",prevImage);

closeBtn.addEventListener("click",()=>{

lightbox.classList.remove("active");

document.body.style.overflow="";

});

/*----------------------------------
CLICK OUTSIDE
----------------------------------*/

lightbox.addEventListener("click",(e)=>{

if(e.target===lightbox){

lightbox.classList.remove("active");

document.body.style.overflow="";

}

});

/*----------------------------------
KEYBOARD
----------------------------------*/

document.addEventListener("keydown",(e)=>{

if(!lightbox.classList.contains("active")) return;

if(e.key==="ArrowRight") nextImage();

if(e.key==="ArrowLeft") prevImage();

if(e.key==="Escape"){

lightbox.classList.remove("active");

document.body.style.overflow="";

}

});

/*----------------------------------
TOUCH SWIPE
----------------------------------*/

let startX=0;

lightbox.addEventListener("touchstart",(e)=>{

startX=e.touches[0].clientX;

});

lightbox.addEventListener("touchend",(e)=>{

const endX=e.changedTouches[0].clientX;

const diff=startX-endX;

if(diff>50){

nextImage();

}

if(diff<-50){

prevImage();

}

});

});