// Пустой объект для базы пользователей
const users = {};

// Цикл от 1 до 10
for (let i = 1; i <= 10; i++) {
  const name = prompt(`Введите имя пользователя ${i}:`);
  const age = prompt(`Введите возраст пользователя ${i}:`);

  // записываем данные в объект
  users[i] = {
    name: name,
    age: Number(age)
  };
}

// Вывод каждого пользователя
for (let key in users) {
  console.log(`Пользователь - ${key}`);
  console.log(`Имя - ${users[key].name}`);
  console.log(`Возраст - ${users[key].age}`);
}

// Вывод всего объекта целиком
console.log("Вся база пользователей:");
console.log(users);