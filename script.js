(() => {
  "use strict";

  const services = {
    photozones: {
      eyebrow: "Пространство и события",
      title: "Фотозоны<br>и <em>Press Wall.</em>",
      titlePlain: "Фотозоны и Press Wall",
      lead: "Создаём и оформляем фотозоны, декорации, производим и сдаём в аренду press wall для мероприятий любого масштаба.",
      description: [
        "Разрабатываем уникальный дизайн фотозон и декораций, который подчеркнёт атмосферу вашего события.",
        "Предлагаем как изготовление press wall под ключ, так и аренду готовых конструкций.",
        "Обеспечиваем полный цикл работ: от концепции и производства до доставки, монтажа и демонтажа."
      ],
      facts: [
        "Типы: Press wall, тематические фотозоны, декорации",
        "Услуги: Изготовление, аренда, монтаж, демонтаж",
        "Подходит для: Свадеб, конференций, выставок, корпоративов"
      ],
      images: ["photozone1.jpg", "photozone2.jpg", "photozone3.jpg", "photozone4.jpg", "photozone5.jpg", "photozone6.jpg", "photozone7.jpg", "photozone8.jpg", "photozone9.jpg", "photozone10.jpg", "photozone11.jpg", "photozone12.jpg", "photozone13.jpg"]
    },
    signage: {
      eyebrow: "Фасад и навигация",
      title: "Световые<br><em>вывески.</em>",
      titlePlain: "Изготовление и ремонт вывесок",
      lead: "Производство, ремонт и модернизация световых вывесок и конструкций. Профессиональный ремонт и замена диодов.",
      description: [
        "Изготавливаем световые вывески любой сложности: объёмные буквы, лайтбоксы, неоновые конструкции.",
        "Проводим диагностику и качественный ремонт существующих вывесок, включая полную или частичную замену диодов, блоков питания и проводки.",
        "Модернизируем устаревшие конструкции, улучшая их внешний вид и энергоэффективность."
      ],
      facts: [
        "Изготовление: световые короба, объёмные буквы, неон",
        "Ремонт: замена диодов, блоков питания, ремонт конструкций",
        "Материалы: акрил, ПВХ, металл, композит"
      ],
      images: ["signage1.jpg", "signage2.jpg", "signage3.jpg", "signage4.jpg", "signage5.jpg", "signage6.jpg", "signage7.jpg", "signage8.jpg", "signage9.jpg", "signage10.jpg", "signage11.jpg", "signage12.jpg", "signage13.jpg", "signage14.jpg", "signage15.jpg"]
    },
    film_application: {
      eyebrow: "Поверхность и графика",
      title: "Монтаж<br><em>плёнки.</em>",
      titlePlain: "Монтаж плёнки",
      lead: "Профессиональный монтаж виниловой плёнки на любые гладкие поверхности для брендирования, рекламы и декора.",
      description: [
        "Выполняем оклейку витрин, автомобилей, стен, мебели и других поверхностей.",
        "Используем только качественные плёнки от проверенных производителей, что гарантирует долговечность и отличный внешний вид.",
        "Гарантируем высокое качество монтажа без пузырей, складок и повреждений поверхности."
      ],
      facts: [
        "Поверхности: витрины, транспорт, стены, мебель",
        "Материалы: винил, матовые, глянцевые и прозрачные плёнки",
        "Сроки выполнения: от нескольких часов"
      ],
      images: ["film1.jpg", "film2.jpg", "film3.jpg", "film4.jpg", "film5.jpg", "film6.jpg", "film7.jpg"]
    },
    site: {
      eyebrow: "Цифровая среда",
      title: "Создание<br><em>сайтов.</em>",
      titlePlain: "Создание сайтов",
      lead: "Разрабатываем современные сайты под ключ: дизайн, верстка, наполнение и техническая поддержка.",
      description: [
        "Проектируем удобную структуру и UX, делаем адаптивный дизайн под мобильные и десктопы.",
        "Верстаем по стандартам, настраиваем формы, чаты, карты, аналитику и SEO-мета-теги.",
        "Подключаем домен и SSL, помогаем с хостингом и публикуем сайт. Обеспечиваем поддержку и развитие."
      ],
      facts: [
        "Типы: лендинг, корпоративный сайт, каталог",
        "Техработы: верстка, интеграции, аналитика, SEO-основа",
        "Сроки: от 5–10 рабочих дней"
      ],
      images: ["site1.png", "site2.png"]
    },
    garland: {
      eyebrow: "Свет и сезонный декор",
      title: "Оформление<br><em>фасадов.</em>",
      titlePlain: "Монтаж гирлянд на фасад",
      lead: "Праздничное оформление фасадов гирляндами и иллюминацией.",
      description: [
        "Мы профессионально украшаем фасады зданий гирляндами, создавая атмосферу праздника.",
        "Гарантируем надёжный монтаж, безопасное подключение и эффектный результат.",
        "Подходит для магазинов, ресторанов, офисов и частных домов."
      ],
      facts: [
        "Разработка дизайн-проекта подсветки",
        "Подбор гирлянд и оборудования",
        "Монтаж на любой высоте",
        "Безопасное подключение и проверка",
        "Обслуживание и демонтаж после сезона"
      ],
      images: ["garland1.jpg", "garland2.jpg", "garland3.jpg", "garland4.jpg", "garland5.jpg", "garland6.jpg"]
    }
  };

  const menuButton = document.querySelector(".menu-toggle, .burger");
  const menu = document.querySelector("#site-navigation, .nav");

  function closeMenu() {
    if (!menuButton || !menu) return;
    menu.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Открыть меню");
  }

  if (menuButton && menu) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Открыть меню" : "Закрыть меню");
      menu.classList.toggle("is-open", !isOpen);
    });

    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-quick-order]");
    if (!link) return;
    const details = document.querySelector("#contact-details");
    if (details && !details.value.trim()) {
      details.value = link.dataset.quickOrder || "";
    }
  });

  const initialInterest = new URLSearchParams(window.location.search).get("interest");
  const initialDetails = document.querySelector("#contact-details");
  if (initialInterest && initialDetails) initialDetails.value = initialInterest;

  const servicePage = document.querySelector("[data-service-page]");
  if (servicePage) {
    const key = new URLSearchParams(window.location.search).get("service") || "photozones";
    const service = services[key] || services.photozones;
    const setText = (selector, value) => {
      const node = servicePage.querySelector(selector);
      if (node) node.textContent = value;
    };
    const title = servicePage.querySelector("[data-service-title]");
    const lead = servicePage.querySelector("[data-service-lead]");
    const description = servicePage.querySelector("[data-service-description]");
    const facts = servicePage.querySelector("[data-service-facts]");
    const gallery = servicePage.querySelector("[data-service-gallery]");
    const cta = servicePage.querySelector("[data-service-cta]");

    if (title) title.innerHTML = service.title;
    if (lead) lead.textContent = service.lead;
    setText("[data-service-eyebrow]", service.eyebrow);

    if (description) {
      description.replaceChildren(...service.description.map((text) => {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        return paragraph;
      }));
    }

    if (facts) {
      facts.replaceChildren(...service.facts.map((text) => {
        const item = document.createElement("li");
        item.textContent = text;
        return item;
      }));
    }

    if (gallery) {
      gallery.replaceChildren(...service.images.map((filename) => {
        const figure = document.createElement("figure");
        const link = document.createElement("a");
        const image = document.createElement("img");
        const src = "img/" + filename;
        link.href = src;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        image.src = src;
        image.alt = service.titlePlain + " — пример работы";
        image.loading = "lazy";
        image.decoding = "async";
        image.width = 1280;
        image.height = 960;
        link.append(image);
        figure.append(link);
        return figure;
      }));
    }

    if (cta) {
      cta.dataset.quickOrder = service.titlePlain;
      cta.setAttribute("aria-label", "Обсудить услугу: " + service.titlePlain);
      cta.href = "index.html?interest=" + encodeURIComponent(service.titlePlain) + "#contacts";
    }
    document.title = service.titlePlain + " — KAMONT";
  }

  const contactForm = document.querySelector("[data-contact-form]");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;

      const formData = new FormData(contactForm);
      const name = String(formData.get("name") || "").trim();
      const phone = String(formData.get("phone") || "").trim();
      const details = String(formData.get("details") || "").trim();
      const lines = [
        "Здравствуйте! Хочу обсудить проект.",
        "Имя: " + name,
        "Телефон: " + phone
      ];
      if (details) lines.push("Задача: " + details);

      const status = contactForm.querySelector("[data-form-status]");
      if (status) status.textContent = "Открываем WhatsApp с подготовленным сообщением.";
      window.location.href = "https://wa.me/79309300684?text=" + encodeURIComponent(lines.join("\n"));
    });
  }

  const banner = document.querySelector("[data-cookie-banner]");
  if (banner) {
    let storedChoice = null;
    try {
      storedChoice = window.localStorage.getItem("kamont-cookie-choice");
    } catch (_) {
      storedChoice = null;
    }

    if (!storedChoice) {
      banner.classList.add("show");
      banner.setAttribute("aria-hidden", "false");
    }

    banner.addEventListener("click", (event) => {
      const choice = event.target.closest("[data-cookie-choice]");
      if (!choice) return;
      try {
        window.localStorage.setItem("kamont-cookie-choice", choice.dataset.cookieChoice);
      } catch (_) {
        // The banner can still be dismissed when storage is unavailable.
      }
      banner.classList.remove("show");
      banner.setAttribute("aria-hidden", "true");
    });
  }
})();
