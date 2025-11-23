// Выбираем элементы
const menuIcon = document.getElementById("menuIcon");
const dropdownMenu = document.getElementById("dropdownMenu");

// Функция для открытия/закрытия меню
function toggleDropdownMenu(e) {
  e.stopPropagation(); // Останавливаем распространение события на body
  dropdownMenu.classList.toggle("active"); // Переключаем класс active для меню
}

// Клик по body → закрываем меню, если клик вне меню
document.body.addEventListener("click", (e) => {
  if (dropdownMenu.contains(e.target)) return; // Если клик был внутри меню → ничего не делать

  // Закрываем меню, если оно открыто
  if (dropdownMenu.classList.contains("active")) {
    dropdownMenu.classList.remove("active");
  }
});

// Клик по иконке меню → открываем/закрываем меню
menuIcon.addEventListener("click", toggleDropdownMenu);
