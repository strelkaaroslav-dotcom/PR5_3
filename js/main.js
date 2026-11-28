'use strict';

const buttonAuth = document.querySelector('.button-auth');
const buttonOut = document.querySelector('.button-out');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');
const userName = document.querySelector('.user-name');
const logo = document.querySelector('.logo');
const containerPromo = document.querySelector('.container-promo');
const restaurantsSection = document.querySelector('.restaurants');
const menu = document.querySelector('.menu');
const cardsRestaurants = document.querySelector('.cards-restaurants');
const cardsMenu = document.querySelector('.cards-menu');
const restaurantTitle = menu.querySelector('.restaurant-title');
const restaurantRating = menu.querySelector('.rating');
const restaurantPrice = menu.querySelector('.price');
const restaurantCategory = menu.querySelector('.category');

let login = localStorage.getItem('deliveryLogin');

const restaurants = [
    {
        name: 'Піца плюс',
        image: 'img/pizza-plus/preview.jpg',
        time: '50 хвилин',
        rating: '4.5',
        price: 'від 200 ₴',
        category: 'Піца',
    },
    {
        name: 'Танукі',
        image: 'img/tanuki/preview.jpg',
        time: '60 хвилин',
        rating: '4.5',
        price: 'От 1 200 ₴',
        category: 'Суші, роли',
    },
    {
        name: 'FoodBand',
        image: 'img/food-band/preview.jpg',
        time: '40 хвилин',
        rating: '4.5',
        price: 'От 150 ₴',
        category: 'Піца',
    },
    {
        name: 'Ikigai',
        image: 'img/palki-skalki/preview.jpg',
        time: '55 хвилин',
        rating: '4.5',
        price: 'От 250 ₴',
        category: 'Піца',
    },
    {
        name: 'Пузата хата',
        image: 'img/gusi-lebedi/preview.jpg',
        time: '75 хвилин',
        rating: '4.5',
        price: 'От 300 ₴',
        category: 'Українські страви',
    },
    {
        name: 'PizzaBurger',
        image: 'img/pizza-burger/preview.jpg',
        time: '45 хвилин',
        rating: '4.5',
        price: 'От 700 ₴',
        category: 'Піца',
    },
];

const goods = [
    {
        name: 'Піца Везувій',
        image: 'img/pizza-plus/pizza-vesuvius.jpg',
        ingredients: 'Соус томатний, сир «Моцарелла», шинка, пепероні, перець «Халапіння», соус «Тобаско», томати.',
        price: '545 ₴',
    },
    {
        name: 'Піца BBQ',
        image: 'img/pizza-plus/pizza-girls.jpg',
        ingredients: 'Соус томатний, пісне тісто, нежирний сир, кукурудза, цибуля, маслини, гриби, помідори, болгарський перець',
        price: '150 ₴',
    },
    {
        name: 'Піца Оле-Оле',
        image: 'img/pizza-plus/pizza-oleole.jpg',
        ingredients: 'Соус томатний, сир «Моцарелла», черрі, маслини, зелень, майонез',
        price: '440 ₴',
    },
    {
        name: 'Піца Плюс',
        image: 'img/pizza-plus/pizza-plus.jpg',
        ingredients: 'Соус томатний, сир «Моцарелла», сир «Чеддер», томат, пепероні, телятина, гриби, бекон, болгарський перець.',
        price: '405 ₴',
    },
    {
        name: 'Піца Гавайська',
        image: 'img/pizza-plus/pizza-hawaiian.jpg',
        ingredients: 'Соус томатний, сир «Моцарелла», шинка, ананаси',
        price: '340 ₴',
    },
    {
        name: 'Піца Класика',
        image: 'img/pizza-plus/pizza-classic.jpg',
        ingredients: 'Соус томатний, сир «Моцарелла», сир «Пармезан», шинка, салямі, гриби.',
        price: '310 ₴',
    },
];

function toggleModalAuth() {
    modalAuth.classList.toggle('is-open');

    if (modalAuth.classList.contains('is-open')) {
        disableScroll();
    } else {
        enableScroll();
    }

    loginInput.classList.remove('input-error');
    passwordInput.classList.remove('input-error');
    logInForm.reset();
}

function onFieldInput(event) {
    event.target.classList.remove('input-error');
}

function onOverlayClick(event) {
    if (event.target === modalAuth) {
        toggleModalAuth();
    }
}

function authorized() {
    function logOut() {
        login = null;
        localStorage.removeItem('deliveryLogin');

        userName.textContent = '';
        userName.style.display = 'none';
        buttonOut.style.display = 'none';
        buttonAuth.style.display = 'flex';

        buttonOut.removeEventListener('click', logOut);
        showRestaurants();
        checkAuth();
    }

    userName.textContent = login;
    userName.style.display = 'inline';
    buttonOut.style.display = 'flex';
    buttonAuth.style.display = 'none';

    buttonOut.addEventListener('click', logOut);
}

function notAuthorized() {
    function logIn(event) {
        event.preventDefault();

        const value = loginInput.value.trim();
        const password = passwordInput.value;

        loginInput.classList.toggle('input-error', !value);
        passwordInput.classList.toggle('input-error', !password);

        if (!value || !password) {
            (!value ? loginInput : passwordInput).focus();
            return;
        }

        login = value;
        localStorage.setItem('deliveryLogin', login);

        toggleModalAuth();

        buttonAuth.removeEventListener('click', toggleModalAuth);
        closeAuth.removeEventListener('click', toggleModalAuth);
        modalAuth.removeEventListener('click', onOverlayClick);
        logInForm.removeEventListener('submit', logIn);
        loginInput.removeEventListener('input', onFieldInput);
        passwordInput.removeEventListener('input', onFieldInput);

        checkAuth();
    }

    buttonAuth.addEventListener('click', toggleModalAuth);
    closeAuth.addEventListener('click', toggleModalAuth);
    modalAuth.addEventListener('click', onOverlayClick);
    logInForm.addEventListener('submit', logIn);
    loginInput.addEventListener('input', onFieldInput);
    passwordInput.addEventListener('input', onFieldInput);
}

function checkAuth() {
    if (login) {
        authorized();
    } else {
        notAuthorized();
    }
}

function createCardRestaurant({ name, image, time, rating, price, category }, index) {
    const card = document.createElement('a');

    card.className = 'card card-restaurant';
    card.dataset.index = index;

    card.insertAdjacentHTML('beforeend', `
        <img src="${image}" alt="${name}" class="card-image" />
        <div class="card-text">
            <div class="card-heading">
                <h3 class="card-title">${name}</h3>
                <span class="card-tag tag">${time}</span>
            </div>
            <div class="card-info">
                <div class="rating">${rating}</div>
                <div class="price">${price}</div>
                <div class="category">${category}</div>
            </div>
        </div>
    `);

    cardsRestaurants.insertAdjacentElement('beforeend', card);
}

function createCardGood({ name, image, ingredients, price }) {
    const card = document.createElement('div');

    card.className = 'card';

    card.insertAdjacentHTML('beforeend', `
        <img src="${image}" alt="${name}" class="card-image" />
        <div class="card-text">
            <div class="card-heading">
                <h3 class="card-title card-title-reg">${name}</h3>
            </div>
            <div class="card-info">
                <div class="ingredients">${ingredients}</div>
            </div>
            <div class="card-buttons">
                <button class="button button-primary button-add-cart">
                    <span class="button-card-text">У кошик</span>
                    <span class="button-cart-svg"></span>
                </button>
                <strong class="card-price-bold">${price}</strong>
            </div>
        </div>
    `);

    cardsMenu.insertAdjacentElement('beforeend', card);
}

function showRestaurants() {
    containerPromo.classList.remove('hide');
    restaurantsSection.classList.remove('hide');
    menu.classList.add('hide');
}

function openGoods(event) {
    const target = event.target;
    const card = target.closest('.card-restaurant');

    if (!card) {
        return;
    }

    if (!login) {
        toggleModalAuth();
        return;
    }

    const { name, rating, price, category } = restaurants[card.dataset.index];

    restaurantTitle.textContent = name;
    restaurantRating.textContent = rating;
    restaurantPrice.textContent = price;
    restaurantCategory.textContent = category;

    cardsMenu.textContent = '';
    goods.forEach(createCardGood);

    containerPromo.classList.add('hide');
    restaurantsSection.classList.add('hide');
    menu.classList.remove('hide');
}

function init() {
    restaurants.forEach(createCardRestaurant);

    cardsRestaurants.addEventListener('click', openGoods);
    logo.addEventListener('click', showRestaurants);

    checkAuth();
}

init();
