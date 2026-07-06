/*=====================================
ANCHOR PREMIER LAND SOLUTIONS
Premium Website Script
=====================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*=========================
      NAVBAR
    =========================*/

    const navbar = document.querySelector(".navbar");
    const header = document.querySelector(".header");

    let lastScroll = 0;

    window.addEventListener("scroll", () => {

        const currentScroll = window.pageYOffset;

        // background

        if(currentScroll > 40){

            navbar.classList.add("scrolled");

        }else{

            navbar.classList.remove("scrolled");

        }

        // hide while scrolling down

        if(currentScroll > lastScroll && currentScroll > 150){

            header.classList.add("nav-hide");

        }else{

            header.classList.remove("nav-hide");

        }

        lastScroll = currentScroll;

    });





    /*=========================
      MOBILE MENU
    =========================*/

    const menuBtn = document.querySelector(".menu-toggle");

    const navLinks = document.querySelector(".nav-links");

    if(menuBtn){

        menuBtn.addEventListener("click",()=>{

            navLinks.classList.toggle("active");

            menuBtn.classList.toggle("active");

        });

    }

    document.querySelectorAll(".nav-links a").forEach(link=>{

        link.addEventListener("click",()=>{

            navLinks.classList.remove("active");

            menuBtn.classList.remove("active");

        });

    });





    /*=========================
      SMOOTH SCROLL
    =========================*/

    document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

        anchor.addEventListener("click",function(e){

            e.preventDefault();

            const target=document.querySelector(this.getAttribute("href"));

            if(target){

                target.scrollIntoView({

                    behavior:"smooth"

                });

            }

        });

    });





    /*=========================
      ACTIVE NAVIGATION
    =========================*/

    const sections=document.querySelectorAll("section");

    const navItems=document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll",()=>{

        let current="";

        sections.forEach(section=>{

            const top=section.offsetTop-120;

            if(pageYOffset>=top){

                current=section.getAttribute("id");

            }

        });

        navItems.forEach(link=>{

            link.classList.remove("active");

            if(link.getAttribute("href")==="#"+current){

                link.classList.add("active");

            }

        });

    });





    /*=========================
      COUNTER
    =========================*/

    const counters=document.querySelectorAll(".stat-card h2");

    let started=false;

    function runCounters(){

        if(started) return;

        counters.forEach(counter=>{

            const target=parseInt(counter.innerText);

            let count=0;

            const speed=target/100;

            function update(){

                if(count<target){

                    count+=speed;

                    counter.innerText=Math.ceil(count)+"+";

                    requestAnimationFrame(update);

                }else{

                    counter.innerText=target+"+";

                }

            }

            update();

        });

        started=true;

    }

    window.addEventListener("scroll",()=>{

        const stats=document.querySelector(".stats-section");

        if(!stats) return;

        if(window.scrollY>stats.offsetTop-500){

            runCounters();

        }

    });





    /*=========================
      REVEAL ANIMATION
    =========================*/

    const reveals=document.querySelectorAll(

        ".property-card,.why-card,.location-card,.testimonial-card,.corridor-card,.step-card"

    );

    const observer=new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.classList.add("show");

            }

        });

    },{

        threshold:.15

    });

    reveals.forEach(item=>{

        observer.observe(item);

    });

});


