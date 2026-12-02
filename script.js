/* =========================================
   YOUR 8 IMAGES — EXACT ORDER
========================================= */

const pages = [

  // 1 = FRONT COVER
  "https://plain-apac-prod-public.komododecks.com/202612/01/e5SAiMUYUXHgAjSCxYpf/image.png",

  // 2
  "https://plain-apac-prod-public.komododecks.com/202612/01/nomgkkWWRr6uuFMtRKqp/image.png",

  // 3
  "https://plain-apac-prod-public.komododecks.com/202612/01/mcbL9RzWjboxsncS1EHW/image.png",

  // 4
  "https://plain-apac-prod-public.komododecks.com/202612/01/QzpsL02AoCkeD6xwXuTq/image.png",

  // 5
  "https://plain-apac-prod-public.komododecks.com/202612/01/6k6RtYxRd9yJY22zNKPN/image.png",

  // 6
  "https://plain-apac-prod-public.komododecks.com/202612/01/jTl4F3k2Hz2CrXXAltKw/image.png",

  // 7
  "https://plain-apac-prod-public.komododecks.com/202612/01/pIP2kkZxgdgRrzut2PqX/image.png",

  // 8 = END COVER
  "https://plain-apac-prod-public.komododecks.com/202612/01/w7RNn4VMK8xUhkPfNzx8/image.png"

];


/* =========================================
   ELEMENTS
========================================= */

const closedBook =
  document.getElementById("closedBook");

const closedImage =
  document.getElementById("closedImage");

const book =
  document.getElementById("book");

const leftImage =
  document.getElementById("leftImage");

const rightImage =
  document.getElementById("rightImage");

const rightTurn =
  document.getElementById("rightTurn");

const leftTurn =
  document.getElementById("leftTurn");

const rightFront =
  document.getElementById("rightFront");

const rightBack =
  document.getElementById("rightBack");

const leftFront =
  document.getElementById("leftFront");

const leftBack =
  document.getElementById("leftBack");

const spring =
  document.getElementById("spring");


/* =========================================
   SPRING
========================================= */

for(let i = 0; i < 18; i++){

  const ring =
    document.createElement("div");

  ring.className = "ring";

  spring.appendChild(ring);
}


/* =========================================
   BOOK STATES

   0 = 2|3
   1 = 4|5
   2 = 6|7
========================================= */

let spread = 0;
let busy = false;

let closedMode = "cover";


/* =========================================
   PRELOAD ALL IMAGES
========================================= */

pages.forEach(src => {

  const img = new Image();
  img.src = src;

});


/* =========================================
   SHOW FRONT COVER
========================================= */

function showFrontCover(){

  book.classList.remove("show");

  closedImage.src = pages[0];

  closedBook.style.display = "block";

  closedMode = "cover";
}


/* =========================================
   OPEN FRONT COVER
========================================= */

function openFrontCover(){

  if(busy) return;
  if(closedMode !== "cover") return;

  busy = true;

  closedBook.style.display = "none";

  book.classList.add("show");

  spread = 0;

  leftImage.src = pages[1];
  rightImage.src = pages[2];

  setTimeout(() => {
    busy = false;
  },450);
}


/* =========================================
   NEXT PAGE
========================================= */

function nextPage(){

  if(busy) return;


  /* 2|3 → 4|5 */

  if(spread === 0){

    busy = true;

    rightFront.src = pages[2];
    rightBack.src = pages[3];

    rightTurn.classList.remove("active");

    void rightTurn.offsetWidth;

    rightTurn.classList.add("active");

    setTimeout(() => {

      leftImage.src = pages[3];
      rightImage.src = pages[4];

    },500);

    setTimeout(() => {

      spread = 1;

      rightTurn.classList.remove("active");

      busy = false;

    },1000);

    return;
  }


  /* 4|5 → 6|7 */

  if(spread === 1){

    busy = true;

    rightFront.src = pages[4];
    rightBack.src = pages[5];

    rightTurn.classList.remove("active");

    void rightTurn.offsetWidth;

    rightTurn.classList.add("active");

    setTimeout(() => {

      leftImage.src = pages[5];
      rightImage.src = pages[6];

    },500);

    setTimeout(() => {

      spread = 2;

      rightTurn.classList.remove("active");

      busy = false;

    },1000);

    return;
  }


  /* 6|7 → 8 */

  if(spread === 2){

    closeToEnd();

  }

}


/* =========================================
   CLOSE TO END COVER
========================================= */

function closeToEnd(){

  if(busy) return;

  busy = true;

  rightFront.src = pages[6];
  rightBack.src = pages[7];

  rightTurn.classList.remove("active");

  void rightTurn.offsetWidth;

  rightTurn.classList.add("active");

  setTimeout(() => {

    book.classList.remove("show");

    rightTurn.classList.remove("active");

    closedImage.src = pages[7];

    closedBook.style.display = "block";

    closedMode = "end";

    busy = false;

  },1000);

}


/* =========================================
   PREVIOUS PAGE
========================================= */

function previousPage(){

  if(busy) return;


  /* 6|7 → 4|5 */

  if(spread === 2){

    busy = true;

    leftFront.src = pages[5];
    leftBack.src = pages[4];

    leftTurn.classList.remove("active");

    void leftTurn.offsetWidth;

    leftTurn.classList.add("active");

    setTimeout(() => {

      leftImage.src = pages[3];
      rightImage.src = pages[4];

    },500);

    setTimeout(() => {

      spread = 1;

      leftTurn.classList.remove("active");

      busy = false;

    },1000);

    return;
  }


  /* 4|5 → 2|3 */

  if(spread === 1){

    busy = true;

    leftFront.src = pages[3];
    leftBack.src = pages[1];

    leftTurn.classList.remove("active");

    void leftTurn.offsetWidth;

    leftTurn.classList.add("active");

    setTimeout(() => {

      leftImage.src = pages[1];
      rightImage.src = pages[2];

    },500);

    setTimeout(() => {

      spread = 0;

      leftTurn.classList.remove("active");

      busy = false;

    },1000);

    return;
  }


  /* 2|3 → COVER */

  if(spread === 0){

    closeToFrontCover();

  }

}


/* =========================================
   CLOSE TO FRONT COVER
========================================= */

function closeToFrontCover(){

  if(busy) return;

  busy = true;

  leftFront.src = pages[1];
  leftBack.src = pages[0];

  leftTurn.classList.remove("active");

  void leftTurn.offsetWidth;

  leftTurn.classList.add("active");

  setTimeout(() => {

    book.classList.remove("show");

    leftTurn.classList.remove("active");

    closedImage.src = pages[0];

    closedBook.style.display = "block";

    closedMode = "cover";

    busy = false;

  },1000);

}


/* =========================================
   OPEN FROM END COVER
========================================= */

function openFromEnd(){

  if(busy) return;
  if(closedMode !== "end") return;

  busy = true;

  closedBook.style.display = "none";

  book.classList.add("show");

  spread = 2;

  leftImage.src = pages[5];
  rightImage.src = pages[6];

  closedMode = "end";

  setTimeout(() => {
    busy = false;
  },450);

}


/* =========================================
   CLOSED BOOK CLICK
========================================= */

closedBook.addEventListener(
  "pointerup",
  function(){

    if(busy) return;

    if(closedMode === "cover"){

      openFrontCover();

    }
    else if(closedMode === "end"){

      openFromEnd();

    }

  }
);


/* =========================================
   OPEN BOOK CLICK
========================================= */

book.addEventListener(
  "pointerup",
  function(event){

    if(busy) return;

    const rect =
      book.getBoundingClientRect();

    const center =
      rect.left + rect.width / 2;

    if(event.clientX >= center){

      nextPage();

    }
    else{

      previousPage();

    }

  }
);


/* =========================================
   SWIPE
========================================= */

let startX = 0;

book.addEventListener(
  "touchstart",
  function(event){

    startX =
      event.changedTouches[0].clientX;

  },
  {
    passive:true
  }
);


book.addEventListener(
  "touchend",
  function(event){

    if(busy) return;

    const endX =
      event.changedTouches[0].clientX;

    const distance =
      endX - startX;

    if(Math.abs(distance) < 45) return;

    if(distance < 0){

      nextPage();

    }
    else{

      previousPage();

    }

  },
  {
    passive:true
  }
);


/* =========================================
   KEYBOARD
========================================= */

document.addEventListener(
  "keydown",
  function(event){

    if(event.key === "ArrowRight"){
      nextPage();
    }

    if(event.key === "ArrowLeft"){
      previousPage();
    }

  }
);


/* =========================================
   INITIAL STATE
========================================= */

showFrontCover();
