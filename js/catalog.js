const products = [
  {
    id: 1,
    name: "Облако роз",
    description:
      "Классика, которая не стареет. Тёплые оттенки для самых тёплых чувств.",
    price: 150,
    image: "images/bouquet.png",
    categories: ["author", "new"],
  },
  {
    id: 2,
    name: "Весеннее утро",
    description: "Розовые тюльпаны и алые цветы для радостного утра.",
    price: 120,
    image: "images/spring-morning.png",
    categories: ["author", "new"],
  },
  {
    id: 3,
    name: "Розовый рассвет",
    description: "Малиновые герберы в лиловых тонах поднимают настроение.",
    price: 135,
    image: "images/pink-sunrise.png",
    categories: ["mono", "new"],
  },
  {
    id: 4,
    name: "Белоснежная мечта",
    description: "Пышные белые цветы для нежного поздравления.",
    price: 140,
    image: "images/white-dream.png",
    categories: ["mono"],
  },
  {
    id: 5,
    name: "Лавандовый сон",
    description: "Лиловые цветы и малиновые герберы для яркого сюрприза.",
    price: 95,
    image: "images/lavender-dream.png",
    categories: ["eternal", "new"],
  },
  {
    id: 6,
    name: "Персиковый закат",
    description: "Персиковые розы, чтобы сказать что-то тёплое.",
    price: 165,
    image: "images/peach-sunset.png",
    categories: ["author"],
  },
  {
    id: 7,
    name: "Нежное признание",
    description: "Розовые лилии и розы для признания без слов.",
    price: 180,
    image: "images/tender-confession.png",
    categories: ["mono", "new"],
  },
  {
    id: 8,
    name: "Тихая радость",
    description: "Золотистые и синие сухоцветы для уютного уголка.",
    price: 110,
    image: "images/quiet-joy.png",
    categories: ["eternal"],
  },
  {
    id: 9,
    name: "Солнечный день",
    description: "Яркие подсолнухи, чтобы подарить улыбку.",
    price: 85,
    image: "images/sunny-day.png",
    categories: ["mono"],
  },
  {
    id: 10,
    name: "Малиновый поцелуй",
    description: "Лиловые и пыльно-розовые розы для романтичного жеста.",
    price: 155,
    image: "images/raspberry-kiss.png",
    categories: ["mono", "new"],
  },
  {
    id: 11,
    name: "Летний сад",
    description: "Розы и веточки папоротника напоминают о тёплом лете.",
    price: 145,
    image: "images/summer-garden.png",
    categories: ["author", "new"],
  },
  {
    id: 12,
    name: "Золотая осень",
    description: "Янтарные розы, в которых осталось осеннее тепло.",
    price: 105,
    image: "images/golden-autumn.png",
    categories: ["eternal"],
  },
  {
    id: 13,
    name: "Лунный свет",
    description: "Синие цветы и персиковые каллы для запоминающегося вечера.",
    price: 190,
    image: "images/moonlight.png",
    categories: ["author"],
  },
  {
    id: 14,
    name: "Первое свидание",
    description: "Белые и сиреневые тюльпаны для долгожданной встречи.",
    price: 90,
    image: "images/first-date.png",
    categories: ["mono", "new"],
  },
  {
    id: 15,
    name: "Вечная весна",
    description: "Красные и кремовые розы с бантом для особого дня.",
    price: 130,
    image: "images/eternal-spring.png",
    categories: ["eternal", "new"],
  },
  {
    id: 16,
    name: "Сиреневый вечер",
    description: "Малиновые герберы и лиловые цветы для вечернего сюрприза.",
    price: 160,
    image: "images/lilac-evening.png",
    categories: ["author"],
  },
  {
    id: 17,
    name: "Чистая нежность",
    description: "Белые ландыши, чтобы тихо сказать «я рядом».",
    price: 175,
    image: "images/pure-tenderness.png",
    categories: ["mono"],
  },
  {
    id: 18,
    name: "Песчаный берег",
    description: "Жёлтые цветы и эвкалипт с настроением летней прогулки.",
    price: 115,
    image: "images/sandy-shore.png",
    categories: ["eternal"],
  },
  {
    id: 19,
    name: "Цветочная симфония",
    description: "Подсолнухи и яркие цветы для щедрого поздравления.",
    price: 220,
    image: "images/flower-symphony.png",
    categories: ["author", "new"],
  },
  {
    id: 20,
    name: "Красный бархат",
    description: "Тёмно-красные розы для смелого признания.",
    price: 170,
    image: "images/red-velvet.png",
    categories: ["mono"],
  },
  {
    id: 21,
    name: "Медовое солнце",
    description: "Пушистая мимоза, чтобы дома стало чуть солнечнее.",
    price: 100,
    image: "images/honey-sun.png",
    categories: ["eternal"],
  },
  {
    id: 22,
    name: "Объятия",
    description: "Нежно-розовые розы, когда хочется обнять.",
    price: 185,
    image: "images/hugs.png",
    categories: ["author"],
  },
  {
    id: 23,
    name: "Ромашковое поле",
    description: "Белая гипсофила в жёлтой вазе для лёгкого настроения.",
    price: 75,
    image: "images/chamomile-field.png",
    categories: ["mono", "new"],
  },
  {
    id: 24,
    name: "Мятное облако",
    description: "Розовые тюльпаны и алые цветы, чтобы обрадовать близких.",
    price: 150,
    image: "images/mint-cloud.png",
    categories: ["author"],
  },
  {
    id: 25,
    name: "Воспоминание",
    description: "Светло-розовые цветы и эвкалипт в память о тёплом дне.",
    price: 125,
    image: "images/memory.png",
    categories: ["eternal"],
  },
  {
    id: 26,
    name: "Розовая дымка",
    description: "Малиновые тюльпаны со светлой каймой для милого сюрприза.",
    price: 105,
    image: "images/pink-haze.png",
    categories: ["mono"],
  },
  {
    id: 27,
    name: "Маленькое счастье",
    description: "Розовые цветы и эвкалипт для маленькой радости без повода.",
    price: 95,
    image: "images/little-happiness.png",
    categories: ["author", "new"],
  },
];

function productCard(product) {
  const url = product.id === 1 ? "product.html" : "404.html";
  const image = `<img class="card__image" 
                  src="${product.image}" 
                  alt="Букет “${product.name}”" 
                  loading="lazy">`;

  return `
    <li class="cards__item">
      <article class="card">
        <div class="card__image-wrap">
          ${product.id === 1 ? `<a href="${url}" tabindex="-1">${image}</a>` : image}
        </div>
        <div class="card__body">
          <h3 class="card__title"><a class="card__link" href="${url}">“${product.name}”</a></h3>
          <p class="card__text">${product.description}</p>
          <div class="card__footer">
            <p class="card__price">${product.price} BYN</p>
            <a class="card__button button" href="404.html">В корзину</a>
          </div>
        </div>
      </article>
    </li>`;
}

document.querySelectorAll("[data-products]").forEach((list) => {
  const ids = list.dataset.products.split(" ").map(Number);
  list.innerHTML = products
    .filter((product) => ids.includes(product.id))
    .map(productCard)
    .join("");
});

const catalog = document.querySelector("#catalog-products");

if (catalog) {
  const pagination = document.querySelector("#catalog-pagination");
  const pages = pagination.querySelector("#pagination-list");
  const prev = pagination.querySelector("#prev-page");
  const next = pagination.querySelector("#next-page");
  const empty = document.querySelector("#catalog-empty");
  const categories = document.querySelectorAll(".categories__button");
  const pageSize = 9;
  let filtered = products;
  let page = 1;

  function renderCatalog() {
    const pageCount = Math.ceil(filtered.length / pageSize);
    const start = (page - 1) * pageSize;
    catalog.innerHTML = filtered
      .slice(start, start + pageSize)
      .map(productCard)
      .join("");

    let buttons = "";
    for (let number = 1; number <= pageCount; number++) {
      const current = number === page;
      buttons += `
        <li class="pagination__item">
          <button type="button" class="pagination__link${current ? " pagination__link--current" : ""}"
                  data-page="${number}" ${current ? 'aria-current="page"' : ""}>${number}</button>
        </li>`;
    }
    pages.innerHTML = buttons;
    prev.disabled = page === 1;
    next.disabled = page >= pageCount;
    pagination.hidden = pageCount === 0;
    empty.hidden = pageCount > 0;
  }

  categories.forEach((button) => {
    button.onclick = () => {
      const category = button.dataset.category;
      filtered =
        category === "all"
          ? products
          : products.filter((product) => product.categories.includes(category));
      page = 1;

      categories.forEach((item) => {
        item.classList.toggle("categories__button--active", item === button);
        item.setAttribute("aria-pressed", item === button);
      });

      renderCatalog();
    };
  });

  pagination.onclick = (event) => {
    const button = event.target.closest("button");
    if (!button || button.disabled) return;

    if (button === prev) page--;
    else if (button === next) page++;
    else page = Number(button.dataset.page);

    renderCatalog();
    catalog.scrollIntoView({ behavior: "smooth" });
  };

  renderCatalog();
}
