const items = document.querySelectorAll(".charapters-one-page");

const names = [
  "Aamon",
  "Hayabusa",
  "Sora",
  "Arlott",
  "Joy",
  "Lancelot",
  "Fanny",
  "Alucard",
  "Saber",
  "Kadita",
  "Gusion",
  "Helcurt",
  "Julian",
  "Yin",
  "Hanzo",
  "Lesley",
  "Harley",
  "Natalia",
];

items.forEach((item, index) => {
  const text = item.childNodes[0].textContent.trim(); // берём только ссылку

  const img = document.createElement("img");
  img.src = text;
  img.classList.add("char-img");

  const nameBlock = document.createElement("div");
  nameBlock.classList.add("charapter-name");

  const title = document.createElement("h1");
  title.textContent = names[index] || "Hero";

  nameBlock.appendChild(title);

  item.innerHTML = ""; // очищаем
  item.appendChild(img);
  item.appendChild(nameBlock);
});

function animateBlock() {
  if (!block || !parent) return;

  const maxX = parent.clientWidth - block.clientWidth;
  const maxY = parent.clientHeight - block.clientHeight;

  if (direction === "right") {
    x += step;
    if (x >= maxX) direction = "down";
  } else if (direction === "down") {
    y += step;
    if (y >= maxY) direction = "left";
  } else if (direction === "left") {
    x -= step;
    if (x <= 0) direction = "up";
  } else if (direction === "up") {
    y -= step;
    if (y <= 0) direction = "right";
  }

  block.style.left = x + "px";
  block.style.top = y + "px";

  requestAnimationFrame(animateBlock);
}

document.addEventListener("DOMContentLoaded", () => {
  animateBlock();
});

document.addEventListener("DOMContentLoaded", () => {
  const block = document.querySelector(".miya-block");
  const parent = document.querySelector(".miya-move-block");

  let x = 0;
  let y = 0;
  let step = 2;
  let direction = "right";

  function animateBlock() {
    if (!block || !parent) {
      console.log("Элемент не найден");
      return;
    }

    const maxX = parent.clientWidth - block.clientWidth;
    const maxY = parent.clientHeight - block.clientHeight;

    if (direction === "right") {
      x += step;
      if (x >= maxX) direction = "down";
    } else if (direction === "down") {
      y += step;
      if (y >= maxY) direction = "left";
    } else if (direction === "left") {
      x -= step;
      if (x <= 0) direction = "up";
    } else if (direction === "up") {
      y -= step;
      if (y <= 0) direction = "right";
    }

    block.style.left = x + "px";
    block.style.top = y + "px";

    requestAnimationFrame(animateBlock);
  }

  animateBlock();
});

document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".tab-btn");
  const contents = document.querySelectorAll(".tab-content");
  const searches = document.querySelectorAll(".mlbb-search");
  const section = document.querySelector(".main-section");

  let currentIndex = 0;
  let sliderTimer;

  function switchTab(index) {
    tabs.forEach((tab) => tab.classList.remove("active"));
    contents.forEach((content) => content.classList.remove("active-content"));
    searches.forEach((search) => search.classList.remove("active-mlbb-search"));

    tabs[index].classList.add("active");
    contents[index].classList.add("active-content");
    searches[index].classList.add("active-mlbb-search");

    const bgImage = getComputedStyle(contents[index]).backgroundImage;
    section.style.backgroundImage = bgImage;

    currentIndex = index;
  }

  function nextSlide() {
    currentIndex++;

    if (currentIndex >= tabs.length) {
      currentIndex = 0;
    }

    switchTab(currentIndex);
  }

  function startAutoSlide(time) {
    clearInterval(sliderTimer);

    sliderTimer = setInterval(() => {
      nextSlide();
    }, time);
  }

  // При запуске сразу показываем Tab 1
  switchTab(0);

  // Автопереключение каждые 3 секунды
  startAutoSlide(3000);

  // Клик по кнопкам
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      switchTab(index);

      // После клика следующий слайд будет через 20 секунд
      startAutoSlide(20000);

      // Потом снова возвращаем обычные 3 секунды
      setTimeout(() => {
        startAutoSlide(3000);
      }, 20000);
    });
  });
});

const itemsData = {
  attack: [
    {
      name: "Ярость Берсерка",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/berserkers-fury.png",
      effect:
        "+65 Физическая Атака, +25% Шанс Крита. Уникальный: +40% Критический урон.",
      unique:
        "Гибель: критический урон увеличивает Физическую Атаку героя на 5%.",
    },
    {
      name: "Клинок Отчаяния",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/62-copy-1.jpg",
      effect: "+170 Физическая Атака, +5% Скорость Движения.",
      unique:
        "Отчаяние: атака врагов, у которых ОЗ ниже 50%, увеличивает Физическую Атаку героя на 25% на 2 сек.",
    },
    {
      name: "Клинок Семи Морей",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/blade-of-the-7-seas.png",
      effect:
        "+65 Физическая Атака, +250 Здоровье. Уникальный: +15 Физическое Проникновение.",
      unique:
        "Засада: следующая базовая атака наносит дополнительный физический урон, если герой не получал и не наносил урон 5 сек.",
    },
    {
      name: "Топор Кровожадности",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/bloodlust-axe.png",
      effect: "+70 Физическая Атака, +10% Перезарядка Навыков.",
      unique: "+20% Вампиризм от навыков.",
    },
    {
      name: "Коса Коррозии",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/corrosion-scythe-1.png",
      effect:
        "+50 Физическая Атака, +5% Скорость Движения, +25% Скорость Атаки.",
      unique:
        "Коррозия: базовая атака может замедлить врага. Импульс: каждая базовая атака увеличивает скорость атаки.",
    },
    {
      name: "Смертельный Клинок",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/107-copy-1.jpg",
      effect: "+20 Физическая Атака, +15% Скорость Атаки.",
      unique:
        "Вампиризм: базовая атака уменьшает восстановление ОЗ врага на 50% на 3 сек.",
    },
    {
      name: "Меч Охотника на Демонов",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/demon-hunter.png",
      effect: "+35 Физическая Атака, +25% Скорость Атаки.",
      unique:
        "Поглощение: базовые атаки наносят дополнительный физический урон от текущих ОЗ цели.",
    },
    {
      name: "Бесконечная Битва",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/endless-battle.png",
      effect:
        "+65 Физическая Атака, +25 Регенерация Маны, +250 Здоровье, +10% Перезарядка Навыков, +5% Скорость Движения, +15% Физический вампиризм.",
      unique:
        "Божественная Справедливость: после использования навыка следующая базовая атака наносит дополнительный чистый урон.",
    },
    {
      name: "Золотой Посох",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/golden-staff.png",
      effect: "+65 Физическая Атака, +30% Скорость Атаки.",
      unique:
        "Ускорение: шанс критического удара превращается в скорость атаки.",
    },
    {
      name: "Когти Хааса",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/haas-claws-1.png",
      effect: "+70 Физическая Атака. Уникальный: +20% Физический вампиризм.",
      unique:
        "Безумие: когда ОЗ ниже 40%, герой получает дополнительный физический вампиризм.",
    },
    {
      name: "Злобный рык",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/malefic-roar.png",
      effect:
        "+60 Физическая Атака. Уникальный: +40% Физическое Проникновение.",
      unique:
        "Превосходная броня: базовая атака игнорирует часть защиты башни.",
    },
    {
      name: "Ветер Природы",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/Wind_of_Nature.png",
      effect:
        "+10 Физическая Атака, +25% Скорость Атаки, +15% Физический вампиризм.",
      unique: "Активный навык: иммунитет ко всему физическому урону на 2 сек.",
    },
  ],

  magic: [
    {
      name: "Лазурный Клинок",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/106-copy-1.jpg",
      effect: "+25 Регенерации Маны, +5% Перезарядки Навыков.",
      unique:
        "Приговор: после использования способности следующая базовая атака наносит 50 дополнительного чистого урона.",
    },
    {
      name: "Кровавые Крылья",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/104-copy-2.jpg",
      effect: "+150 Магическая Сила, +500 Здоровье.",
      unique: "Договор: добавляет 1,5 ОЗ за каждое очко Магической Силы.",
    },
    {
      name: "Книга Мудрости",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/103-copy-1.jpg",
      effect: "+8% Магическая Сила, +5% Перезарядка Навыков.",
      unique: "Усиливает магический урон и ускоряет восстановление навыков.",
    },
    {
      name: "Коса Бедствия",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/42-copy-2.jpg",
      effect:
        "+70 Магическая Сила, +100 Мана, +30 Регенерация Маны, +10% Перезарядка Навыков.",
      unique:
        "Бедствие: после использования навыка следующая базовая атака наносит дополнительный чистый урон.",
    },
    {
      name: "Часы Судьбы",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/clock-of-destiny.png",
      effect: "+60 Магическая Сила, +615 Здоровье, +600 Мана.",
      unique:
        "Время: каждые 30 сек. добавляет ОЗ и Магическую Силу, складывается до 10 раз.",
    },
    {
      name: "Концентрированная Энергия",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/41-copy-1.jpg",
      effect:
        "+70 Магическая Сила, +700 Здоровье. Уникальный: +25% Магический вампиризм.",
      unique: "Перезарядка: убийство вражеского героя восстанавливает ОЗ.",
    },
    {
      name: "Божественный Меч",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/deviltears.png",
      effect: "+65 Магическая Сила. Уникальный: +40% Магическое Проникновение.",
      unique:
        "Разрушитель Заклятий: когда здоровья больше 70%, уникальный бонус увеличивается.",
    },
    {
      name: "Элегантный Самоцвет",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/73-copy-1.jpg",
      effect: "+300 Здоровье, +380 Мана.",
      unique:
        "Подарок: восстанавливает здоровье и ману после повышения уровня.",
    },
    {
      name: "Зачарованный Талисман",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/enchanted-talisman.png",
      effect: "+50 Магическая Сила, +250 Здоровье, +20% Перезарядка Навыков.",
      unique:
        "Источник Маны: каждые 10 секунд восстанавливает 12% от максимальной Маны.",
    },
    {
      name: "Райское Перо",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/feather-of-heaven.png",
      effect:
        "+65 Магическая Сила, +30% Скорость Атаки, +5% Скорость Движения.",
      unique: "Поразить: базовая атака наносит дополнительный магический урон.",
    },
    {
      name: "Мимолетное Время",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/120-copy-1.jpg",
      effect: "+70 Магическая Сила, +15% Перезарядка Навыков.",
      unique:
        "Поток: после убийства или помощи время восстановления ультимейта уменьшается.",
    },
    {
      name: "Пылающий Жезл",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/glowingwand.png",
      effect: "+75 Магическая Сила, +400 Здоровье, +5% Скорость Движения.",
      unique: "Обжигать: урон навыка поджигает цель и наносит магический урон.",
    },
    {
      name: "Священный Кристалл",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/holy-crystal.png",
      effect: "+100 Магическая Сила.",
      unique:
        "Мистический: увеличивает Магическую Атаку, эффект растет с уровнем.",
    },
    {
      name: "Жезл Снежной Королевы",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/ice-queen-wand.png",
      effect:
        "+75 Магическая Сила, +10% Магический вампиризм, +150 Мана, +7% Скорость движения.",
      unique: "Ледяная Клетка: навыки замедляют вражеских героев.",
    },
    {
      name: "Жезл молний",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/lightning-truncheon.png",
      effect: "+75 Магическая Сила, +300 Мана, +10% Перезарядка Навыков.",
      unique:
        "Резонант: следующий магический навык наносит дополнительный магический урон нескольким врагам.",
    },
    {
      name: "Ожерелье Заточения",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/necklace-of-durance.png",
      effect:
        "+65 Магическая Сила, +10% Перезарядка Навыков, +10% Магический вампиризм.",
      unique:
        "Вампиризм: урон от навыков уменьшает восстановление врагов на 50%.",
    },
    {
      name: "Зимний Жезл",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/gear.png",
      effect: "+60 Магическая Сила, +25 Физическая защита, +100 Здоровья.",
      unique:
        "Активный навык: герой замерзает, не может двигаться, но получает невосприимчивость к урону и контролю.",
    },
  ],

  defense: [
    {
      name: "Древняя Кираса",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/97-copy-1.jpg",
      effect: "+920 Здоровье, +54 Физическая защита, +30 Регенерация ОЗ.",
      unique:
        "Отпугнуть: когда враг атакует, его Физическая и Магическая Атака снижается.",
    },
    {
      name: "Пояс Ареса",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/50-copy-1.jpg",
      effect: "+770 Здоровье.",
      unique: "Базовый защитный предмет для увеличения запаса здоровья.",
    },
    {
      name: "Щит Афины",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/athenas-shield.png",
      effect: "+900 Здоровье, +62 Магическая Защита, +20 Регенерация ОЗ.",
      unique:
        "Щит: каждые 30 сек. герой получает щит, сила которого растет по ходу матча.",
    },
    {
      name: "Шипованная Броня",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/77-copy-1.jpg",
      effect: "+90 Физическая защита.",
      unique:
        "Отмщение: возвращает атакующему часть урона от его базовых атак.",
    },
    {
      name: "Кираса Грубой Силы",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/114-copy-1.jpg",
      effect: "+770 Здоровье, +45 Физическая защита.",
      unique:
        "Грубая Сила: использование навыков или базовых атак увеличивает скорость и защиту.",
    },
    {
      name: "Крылья Королевы",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/30-copy-1.jpg",
      effect: "+15 Физическая Атака, +1000 Здоровье, +10% Перезарядка Навыков.",
      unique:
        "Очернить: когда ОЗ ниже 40%, герой получает меньше урона и больше физического вампиризма.",
    },
    {
      name: "Господство Льда",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/dominance-ice.png",
      effect:
        "+500 Мана, +70 Физическая Защита, +10% снижение шанса критического удара, +10% Перезарядка Навыков.",
      unique:
        "Арктический Холод: снижает скорость передвижения и атаки ближайших врагов.",
    },
    {
      name: "Бессмертие",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/92-copy-1.jpg",
      effect: "+800 Здоровье, +40 Физическая защита.",
      unique: "Бессмертие: герой воскресает после смерти и получает щит.",
    },
    {
      name: "Оракул",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/93-copy-1.jpg",
      effect: "+850 Здоровье, +42 Магическая Защита, +10% Перезарядка Навыков.",
      unique: "Благословение: усиливает эффекты щита и восстановления ОЗ.",
    },
    {
      name: "Защитный Шлем",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/Sky_Guardian_Helmet.png",
      effect: "+1550 Здоровье, +100 Регенерация ОЗ.",
      unique:
        "Восстановление: восстанавливает процент от максимального ОЗ героя.",
    },
    {
      name: "Штормовой Пояс",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/thunder-belt-1.png",
      effect:
        "+800 Здоровья, +30 Регенерация маны, +10% Перезарядка Навыков, +40 Физическая защита.",
      unique:
        "Удар молнии: после использования навыка следующая базовая атака наносит дополнительный чистый урон и замедляет врагов.",
    },
    {
      name: "Сумеречная Броня",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/Twilight_Armor.png",
      effect: "+1200 Здоровье, +400 Мана, +50 Регенерация ОЗ.",
      unique: "Неповиновение: ограничивает получаемый физический урон.",
    },
  ],

  movement: [
    {
      name: "Сапоги Заклинателя",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/arcane-boots.png",
      effect: "+15 Магическое Проникновение.",
      unique: "+40 Скорость Движения.",
    },
    {
      name: "Ботинки",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/54-copy-1.jpg",
      effect: "+20 Скорость Движения.",
      unique: "Базовый предмет передвижения.",
    },
    {
      name: "Обувь Демона",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/Demon_Shoes.png",
      effect: "+30 Регенерации Маны.",
      unique: "Мистика: убийства и помощь восстанавливают ману.",
    },
    {
      name: "Магические Сапоги",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/80-copy-1.jpg",
      effect: "+10% Перезарядка Навыков.",
      unique: "+40 Скорость Движения.",
    },
    {
      name: "Сапоги-скороходы",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/53-copy-1.jpg",
      effect: "+80 Скорость Движения.",
      unique:
        "Побочный эффект: нанесенный или полученный урон снижает скорость передвижения.",
    },
    {
      name: "Сапоги Спешки",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/21-copy-1.jpg",
      effect: "+15% Скорость Атаки.",
      unique: "+40 Скорость Движения.",
    },
    {
      name: "Прочные Сапоги",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/94-copy-1.jpg",
      effect: "+22 Магическая Защита.",
      unique: "Стойкость: уменьшает время контроля на 30%.",
    },
    {
      name: "Сапоги Воина",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/72-copy-1.jpg",
      effect: "+22 Физическая защита.",
      unique:
        "Доблесть: физическая защита увеличивается после получения базовых атак.",
    },
    {
      name: "Сапоги Волшебника",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/wizard-boots.png",
      effect: "+300 Здоровье.",
      unique: "Расхищение: дает золото за помощь.",
    },
  ],

  jungle: [
    {
      name: "Убийца Зверей",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/79-copy-1.jpg",
      effect:
        "+20 Физическая защита, +20 Магическая защита. Уникальный: +50% Урон по монстрам.",
      unique:
        "Жадность: дает дополнительный опыт за игру в лесу и восстанавливает ОЗ/ману после убийства монстров.",
    },
    {
      name: "Проклинающий Меч",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/83-copy-1.jpg",
      effect: "+35% Урон по монстрам.",
      unique:
        "Убийство монстров увеличивает урон. Возмездие можно применять к героям.",
    },
    {
      name: "Охотничий Нож",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/88-copy-1.jpg",
      effect: "+20% Урон по монстрам.",
      unique: "Жадность: дает дополнительный опыт за игру в лесу.",
    },
    {
      name: "Легкий Клинок",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/nimble-blade.png",
      effect: "+35% Урона по монстрам.",
      unique: "Убийство монстров увеличивает Физическую Атаку.",
    },
    {
      name: "Секира Мародера",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/81-copy-1.jpg",
      effect: "+35% Урон по монстрам.",
      unique: "Убийство монстров увеличивает физическую и магическую защиту.",
    },
    {
      name: "Мачете Хищника",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/raptor-machete.png",
      effect:
        "+30 Физическая Атака, +15% Физическое Проникновение. Уникальный: +50% Урон по монстрам.",
      unique:
        "Прорыв: следующая базовая атака наносит дополнительный чистый урон и замедляет врагов.",
    },
    {
      name: "Звездный Осколок",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/69-copy-1.jpg",
      effect:
        "+30 Магическая Сила, +15 Регенерация Маны, +15% Магический Вампиризм. Уникальный: +50% Урон по монстрам.",
      unique:
        "Убийство вражеского героя восстанавливает ОЗ. Убийство монстров увеличивает урон.",
    },
  ],

  roam: [
    {
      name: "Деревянная Маска",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/Roam-4.png",
      effect: "+15 Скорость Движения.",
      unique:
        "Преданность: дает золото и опыт каждые 4 сек. В первые минуты не забирает золото и опыт у союзников рядом.",
    },
    {
      name: "Железная Маска",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/Roam-5.png",
      effect:
        "+400 Здоровья, +5% Перезарядка Навыков. Уникальный: +25% Скорость Движения.",
      unique:
        "Преданность и Успешное развитие: помогает получать золото и опыт через помощь союзникам.",
    },
    {
      name: "Маска Трепета",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/Roam-3.png",
      effect:
        "+700 Здоровье, +10% Перезарядка Навыков. Уникальный: +25 Скорость Движения.",
      unique:
        "Отпугнуть: базовая атака помечает врага, после нескольких атак цель получает оглушение.",
    },
    {
      name: "Маска Мужества",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/Roam-2.png",
      effect:
        "+700 Здоровья, +10% Перезарядка Навыков. Уникальный: +25% Скорость Движения.",
      unique:
        "Активный навык: увеличивает скорость передвижения героя и союзников, а также повышает физическую и магическую атаку.",
    },
    {
      name: "Теневая Маска",
      img: "https://moblegends.ru/wp-content/uploads/2020/01/roam-1.png",
      effect:
        "+700 Здоровье, +10% Перезарядка Навыков. Уникальный: +25% Скорость движения.",
      unique:
        "Активный навык: скрывает героя и союзников, увеличивая скорость передвижения. Урон прерывает эффект.",
    },
  ],
};

function createItemCards(containerId, items) {
  const container = document.getElementById(containerId);

  if (!container) return;

  const infoBlock = container.parentElement.querySelector(
    ".artifact-info-block",
  );

  items.forEach(function (item) {
    const card = document.createElement("div");
    card.classList.add("artifact");

    card.innerHTML = `
            <img src="${item.img}" alt="${item.name}" class="artifact-img">
            <p>${item.name}</p>
        `;

    card.addEventListener("click", function () {
      const allCards = container.querySelectorAll(".artifact");

      allCards.forEach(function (cardItem) {
        cardItem.classList.remove("active-artifact");
      });

      card.classList.add("active-artifact");

      infoBlock.innerHTML = `
                <img src="${item.img}" alt="${item.name}" class="artifact-big-img">
                <h2>${item.name}</h2>
                <p><strong>Эффект:</strong><br>${item.effect}</p>
                <p><strong>Уникальный эффект:</strong><br>${item.unique}</p>
            `;
    });

    container.appendChild(card);
  });
}

createItemCards("attackItems", itemsData.attack);
createItemCards("magicItems", itemsData.magic);
createItemCards("defenseItems", itemsData.defense);
createItemCards("movementItems", itemsData.movement);
createItemCards("jungleItems", itemsData.jungle);
createItemCards("roamItems", itemsData.roam);

const seconds = document.getElementById("seconds");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

let counter = 0;
let interval = null;

startBtn.onclick = () => {
  if (interval !== null) return;

  interval = setInterval(() => {
    counter++;
    seconds.innerText = counter;
  }, 1000);
};

stopBtn.onclick = () => {
  clearInterval(interval);
  interval = null;
};

resetBtn.onclick = () => {
  clearInterval(interval);
  interval = null;
  counter = 0;
  seconds.innerText = counter;
};
