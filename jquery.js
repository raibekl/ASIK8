// === jQuery ENHANCEMENTS for VOID.SHOP ===
$(document).ready(function() {
  console.log("✅ jQuery loaded successfully!");

  // 1️⃣ Анимация появления карточек товаров
  $("#product-list").hide().fadeIn(800);

  // 2️⃣ Подсветка кнопок фильтра при наведении
  $(".filter-btn").hover(
    function() { $(this).addClass("btn-dark").removeClass("btn-outline-dark"); },
    function() { if (!$(this).hasClass("active")) $(this).removeClass("btn-dark").addClass("btn-outline-dark"); }
  );

  // 3️⃣ Эффект при добавлении товара в корзину
  $("body").on("click", ".add-to-cart", function() {
    const btn = $(this);
    btn.text("✓ Added!").addClass("btn-success");
    setTimeout(() => btn.text("Add to Cart").removeClass("btn-success"), 1200);
  });

  // 4️⃣ Плавное раскрытие FAQ при клике на заголовок
// Подсветка активного вопроса
$(".accordion-button").on("click", function() {
  $(".accordion-button").removeClass("active-question");
  $(this).addClass("active-question");
});


  // 5️⃣ Эффект Read more (About Us)
  $("#about-toggle").click(function() {
    $("#about-more").slideToggle(400);
    $(this).text($(this).text() === "Read more" ? "Read less" : "Read more");
  });

  // 6️⃣ Изменение темы сайта через jQuery
  $("#theme-btn").click(function() {
    const colors = ["#f5f3ef", "#111", "#0b3c58", "#d5b88e", "#1b4d3e"];
    const random = colors[Math.floor(Math.random() * colors.length)];
    $("body").css("background-color", random);
  });

  // 7️⃣ Плавный скролл к секциям
  $("a[href^='#']").on("click", function(e) {
    e.preventDefault();
    const target = $(this.getAttribute("href"));
    if (target.length) {
      $("html, body").animate({
        scrollTop: target.offset().top - 60
      }, 700);
    }
  });
// 8️⃣ Simple Demo of jQuery fadeToggle()
$("#demo-btn").click(function() {
  $("#demo-box").fadeToggle(600);
});

});
