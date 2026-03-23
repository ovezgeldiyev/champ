// menu start
var menu = document.getElementById("menu");
var menuBtn = document.getElementById("menuBtn");
var body = document.body;
menuBtn.onclick = function () {
  menu.classList.toggle("active");
  menuBtn.classList.toggle("active");
  body.classList.toggle("active");
};
window.onclick = function (event) {
  if (event.target == menu) {
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    body.classList.remove("active");
  }
};
// menu end

// scroll start
let header = document.getElementById("header");
function scrollFunc() {
  if (window.scrollY >= 60) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}
window.addEventListener("scroll", () => {
  scrollFunc();
});
// scroll end
// // sliders
$(function () {
  $(".reviews__inner-slider").slick({
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    dots: false,
    speed: 600,
    responsive: [
      {
        breakpoint: 930,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 650,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  });
});
/*mobile slider */
function mobileOnlySlider() {
  $(".slider").slick({
    infinite: false,
    speed: 600,
    slidesToShow: 2,
    slidesToScroll: 1,
    adaptiveHeight: false,
    arrows: true,
    dots: false,
    responsive: [
      {
        breakpoint: 650,
        settings: {
          slidesToShow: 1.06,
          slidesToScroll: 1,
          arrows: true,
        },
      },
    ],
  });
}
if (window.innerWidth < 751) {
  mobileOnlySlider();
}
function resizeListener(e) {
  if (window.innerWidth < 751) {
    $(".slider").addClass("sliderMob");
    if (!$(".slider").hasClass("slick-initialized")) {
      mobileOnlySlider();
    }
  } else {
    $(".slider").removeClass("sliderMob");
    if ($(".slider").hasClass("slick-initialized")) {
      $(".slider").slick("unslick");
    }
  }
}
$(window).resize(resizeListener);

// counter start
const counter = (EL) => {
  const duration = 600;
  const start = parseInt(EL.textContent, 10);
  const end = parseInt(EL.dataset.counter, 10);
  if (start === end) return;

  const range = end - start;
  let curr = start;

  const timeStart = Date.now();
  const loop = () => {
    let elaps = Date.now() - timeStart;
    if (elaps > duration) elaps = duration;
    const frac = elaps / duration;
    const step = frac * range;
    curr = start + step;
    EL.textContent = Math.trunc(curr);
    if (elaps < duration) requestAnimationFrame(loop);
  };

  requestAnimationFrame(loop);
};

let numbers = document.getElementById("numbers");
if (numbers) {
  function scrollCount() {
    if (
      window.scrollY + document.documentElement.clientHeight - 100 >=
      numbers.offsetTop
    ) {
      document.querySelectorAll("[data-counter]").forEach(counter);
    }
  }
  window.addEventListener("scroll", () => {
    scrollCount();
  });
  scrollCount();
}
// counter end

// showMore start
const showMoreBtns = document.querySelectorAll(".showMoreBtn");
showMoreBtns.forEach((showMoreBtn) => {
  showMoreBtn.onclick = () => {
    const parentElement = showMoreBtn.parentNode.parentNode;
    const showMore = parentElement.querySelector(".showMore");
    showMore.classList.toggle("active");
    showMoreBtn.classList.toggle("active");
  };
});
// showMore end

const selectFunc = () => {
  const selects = document.querySelectorAll(".select");

  selects.forEach((select) => {
    const selected = select.querySelector(".select__selected");
    const selectOptions = select.querySelector(".select__options");
    const listItems = selectOptions.querySelectorAll("li");
    const input = select.querySelector("input[type='hidden']");
    selected.onclick = () => {
      select.classList.toggle("active");
      eventHandler();
    };
    listItems.forEach((listItem) => {
      listItem.onclick = () => {
        selected.innerHTML = listItem.innerHTML;
        select.classList.remove("active");
        input.value = listItem.getAttribute("data-value");
        eventHandler();
      };
    });
    const eventHandler = () => {
      window.addEventListener("click", (e) => {
        if (!select.contains(e.target)) {
          select.classList.remove("active");
        }
      });
    };
  });
};
selectFunc();
