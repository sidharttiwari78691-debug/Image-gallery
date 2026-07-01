const galleryImages =
document.querySelectorAll(".gallery-item img");

const lightbox =
document.querySelector(".lightbox");

const lightboxImage =
document.querySelector(".lightbox-image");

const close =
document.querySelector(".close");

const next =
document.querySelector(".next");

const prev =
document.querySelector(".prev");

let current = 0;

// Open Lightbox

galleryImages.forEach((image,index)=>{

    image.addEventListener("click",()=>{

        current=index;

        showImage();

        lightbox.style.display="flex";

    });

});

// Display Image

function showImage(){

    lightboxImage.src=
    galleryImages[current].src;

}

// Close

close.addEventListener("click",()=>{

    lightbox.style.display="none";

});

// Next

next.addEventListener("click",()=>{

    current++;

    if(current>=galleryImages.length){

        current=0;
    }

    showImage();

});

// Previous

prev.addEventListener("click",()=>{

    current--;

    if(current<0){

        current=galleryImages.length-1;
    }

    showImage();

});

// Close by clicking outside

lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        lightbox.style.display="none";
    }

});

// Keyboard Navigation

document.addEventListener("keydown",(e)=>{

    if(lightbox.style.display==="flex"){

        if(e.key==="ArrowRight"){

            next.click();
        }

        if(e.key==="ArrowLeft"){

            prev.click();
        }

        if(e.key==="Escape"){

            lightbox.style.display="none";
        }

    }

});

// Filter Gallery

const buttons =
document.querySelectorAll(".filter-buttons button");

const items =
document.querySelectorAll(".gallery-item");

buttons.forEach(button=>{

    button.addEventListener("click",()=>{

        buttons.forEach(btn=>{

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const filter=
        button.getAttribute("data-filter");

        items.forEach(item=>{

            if(filter==="all"){

                item.style.display="block";

            }

            else if(item.classList.contains(filter)){

                item.style.display="block";

            }

            else{

                item.style.display="none";

            }

        });

    });

});