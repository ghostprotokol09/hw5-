const name = prompt("Введите своё имя:");


const isOlderThan10 = confirm("Вам есть 10 лет?");


if (isOlderThan10) {
  alert("Вы приняты, " + name);
} else {
  alert("Вы нам не подходите");
}