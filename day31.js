const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let games = [
  { name: "Rust", price: 35, rating: 8 },
  { name: "CS2", price: 0, rating: 7 },
  { name: "Skyrim", price: 40, rating: 9 },
  { name: "Fallout", price: 30, rating: 9 }
];

function showAllGames(games) {
  games.forEach(g => console.log(`${g.name} - ${g.price}$ (rating ${g.rating})`));
}

function findGameByName(games, name) {
  const query = String(name ?? "").trim().toLowerCase();
  if (query === "") return undefined;

  return games.find(g => String(g.name ?? "").toLowerCase() === query);
}

function getGamesByPrice(games, budget) {
    return games.filter(game => game.price <= budget);
}

function getGamesByRating(games, minRating) {
    return games.filter(game => game.rating >= minRating);
}

function askNumber(question, onNumber) {
  rl.question(question, (answer) => {
    const num = Number(answer);

    if (Number.isNaN(num)) {
      console.log("Введите число!");
      return showMenu();
    }

    onNumber(num);
  });
}

function deleteGameByName(games, name) {
    const index = games.findIndex(
        g => g.name.toLowerCase() === name.toLowerCase()
     );

         if (index === -1) {
            return falsel;
         }
         games.splice(index, 1);
         return true;

}

function getGameWithHighestRating(games) {
    return games.reduce((a, b) => a.rating > b.rating ? a : b);
}

function showMenu() {
  console.log(`
1 - Показать все игры
2 - Найти игру по названию
3 - Показать игры по бюджету
4 - Показать игры по рейтингу
5 - Удалить игру по названию
6 - Игра с наивысшим рейтингом
0 - Выход
`);

  rl.question("Выбор: ", (answer) => {
    const choice = Number(answer);

    if (Number.isNaN(choice)) {
      console.log("Введите число!");
      return showMenu();
    }

    if (choice === 1) {
      showAllGames(games);
      return showMenu();
    }

    if (choice === 2) {
      return rl.question("Название игры: ", (name) => {
        const game = findGameByName(games, name);

        if (game) {
          console.log(`Найдена: ${game.name} - ${game.price}$`);
        } else {
          console.log("Игра не найдена");
        }

        return showMenu();
      });
    }

if (choice === 3) {
  return askNumber("Введите бюджет: ", (budget) => {
    const affordableGames = getGamesByPrice(games, budget);

    if (affordableGames.length === 0) {
      console.log("Нет игр доступных по такому бюджету");
    } else {
      affordableGames.forEach(game => {
        console.log(`${game.name} - ${game.price}$`);
      });
    }

    return showMenu();
  });
}


if (choice === 4) {
  return askNumber("Введите минимальный рейтинг: ", (minRating) => {
    const gamesWithRating = getGamesByRating(games, minRating);

    if (gamesWithRating.length === 0) {
      console.log("Нет игр доступных по такому рейтингу");
    } else {
      gamesWithRating.forEach(game => {
        console.log(`${game.name} - ${game.price}$ (rating ${game.rating})`);
      });
    }

    return showMenu();
  });
}

if (choice === 5) {
    return rl.question("Введите название игры: ", (name) => {
        const success = deleteGameByName(games, name);

        if (success) {
            console.log("Игра удалена");
        } else {
            console.log("Игра не найдена");
        }

        return showMenu();
    });
}

if (choice === 6) {
    const game = getGameWithHighestRating(games);
    console.log(`Наивысший рейтинг: ${game.name} - ${game.price}$ (rating ${game.rating})`);
    return showMenu();
}


    if (choice === 0) {
      console.log("Пока!");
      rl.close();
      return;
    }

    console.log("Неверный выбор");
    return showMenu();
  });
}

showMenu();
