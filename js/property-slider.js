/*==================================================
  ANCHOR PREMIER
  PREMIUM PROPERTY SLIDER V4
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const sliders = document.querySelectorAll(".project-slider");

    sliders.forEach(slider => {

        const slides = slider.querySelectorAll(".slider-wrapper img");

        const thumbs = slider.querySelectorAll(".thumb");

        const prev = slider.querySelector(".slider-prev");

        const next = slider.querySelector(".slider-next");

        const current = slider.querySelector(".current-slide");

        const total = slider.querySelector(".total-slides");

        let index = 0;

        let autoSlide;

        total.textContent = slides.length;

        //------------------------------------
        // SHOW SLIDE
        //------------------------------------

        function showSlide(i){

            slides.forEach(slide=>slide.classList.remove("active"));

            thumbs.forEach(thumb=>thumb.classList.remove("active"));

            slides[i].classList.add("active");

            thumbs[i].classList.add("active");

            current.textContent = i + 1;

            index = i;

        }

        //------------------------------------
        // NEXT
        //------------------------------------

        function nextSlide(){

            let i = index + 1;

            if(i >= slides.length){

                i = 0;

            }

            showSlide(i);

        }

        //------------------------------------
        // PREVIOUS
        //------------------------------------

        function prevSlide(){

            let i = index - 1;

            if(i < 0){

                i = slides.length - 1;

            }

            showSlide(i);

        }

        //------------------------------------
        // BUTTON EVENTS
        //------------------------------------

        next.addEventListener("click", nextSlide);

        prev.addEventListener("click", prevSlide);

        //------------------------------------
        // THUMBNAILS
        //------------------------------------

        thumbs.forEach((thumb,i)=>{

            thumb.addEventListener("click",()=>{

                showSlide(i);

            });

        });

        //------------------------------------
        // AUTOPLAY
        //------------------------------------

        function startAuto(){

            autoSlide = setInterval(nextSlide,5000);

        }

        function stopAuto(){

            clearInterval(autoSlide);

        }

        startAuto();

        slider.addEventListener("mouseenter",stopAuto);

        slider.addEventListener("mouseleave",startAuto);

        //------------------------------------
        // TOUCH SUPPORT
        //------------------------------------

        let startX = 0;

        slider.addEventListener("touchstart",(e)=>{

            startX = e.touches[0].clientX;

        });

        slider.addEventListener("touchend",(e)=>{

            let endX = e.changedTouches[0].clientX;

            let diff = startX - endX;

            if(diff > 50){

                nextSlide();

            }

            if(diff < -50){

                prevSlide();

            }

        });

        //------------------------------------
        // OPEN LIGHTBOX
        //------------------------------------

        slides.forEach((slide,i)=>{

            slide.addEventListener("click",()=>{

                openLightbox(slides,i);

            });

        });

    });

});
/*==================================================
  PREMIUM LIGHTBOX
==================================================*/

const lightbox=document.getElementById("lightbox");

const lightboxImg=document.getElementById("lightbox-img");

const closeBtn=document.querySelector(".close-lightbox");

const prevBtn=document.querySelector(".lightbox-prev");

const nextBtn=document.querySelector(".lightbox-next");

const current=document.getElementById("current-image");

const total=document.getElementById("total-images");

let images=[];

let currentIndex=0;

function openLightbox(slides,index){

    images=[...slides];

    currentIndex=index;

    updateLightbox();

    lightbox.classList.add("show");

    document.body.style.overflow="hidden";

}

function updateLightbox(){

    lightboxImg.src=images[currentIndex].src;

    current.textContent=currentIndex+1;

    total.textContent=images.length;

}

function closeLightbox(){

    lightbox.classList.remove("show");

    document.body.style.overflow="";

}

function nextImage(){

    currentIndex++;

    if(currentIndex>=images.length){

        currentIndex=0;

    }

    updateLightbox();

}

function prevImage(){

    currentIndex--;

    if(currentIndex<0){

        currentIndex=images.length-1;

    }

    updateLightbox();

}

closeBtn.onclick=closeLightbox;

nextBtn.onclick=nextImage;

prevBtn.onclick=prevImage;

lightbox.onclick=e=>{

    if(e.target===lightbox){

        closeLightbox();

    }

};

document.addEventListener("keydown",e=>{

    if(!lightbox.classList.contains("show")) return;

    if(e.key==="ArrowRight") nextImage();

    if(e.key==="ArrowLeft") prevImage();

    if(e.key==="Escape") closeLightbox();

});