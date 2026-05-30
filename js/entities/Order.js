document.body.innerHTML += `
<form id="orderForm">

  <h2>Оформление заказа</h2>

  <input type="text" id="name" placeholder="Ваше имя" required>

  <input type="tel" id="phone" placeholder="Телефон" required>

  <!-- Адрес -->
  <input type="text" id="address" placeholder="Адрес доставки">

  <p>Способ доставки:</p>

  <label>
    <input type="radio" name="delivery" value="Курьер" required>
    Курьер
  </label>

  <label>
    <input type="radio" name="delivery" value="Самовывоз">
    Самовывоз
  </label>

  <select id="payment" required>
    <option value="">Выберите оплату</option>
    <option value="Карта">Карта</option>
    <option value="Наличные">Наличные</option>
  </select>

  <!-- Данные карты -->
  <div id="cardFields" style="display:none;">

    <input
      type="text"
      id="cardNumber"
      placeholder="Номер карты"
      maxlength="19"
    >

    <input
      type="text"
      id="cardDate"
      placeholder="MM/YY"
      maxlength="5"
    >

    <input
      type="password"
      id="cardCVV"
      placeholder="CVV"
      maxlength="3"
    >

  </div>

  <label>
    <input type="checkbox" id="agree" required>
    Согласен с условиями
  </label>

  <button type="submit">
    Оформить заказ
  </button>

</form>
`;

const form = document.getElementById("orderForm");
const paymentSelect = document.getElementById("payment");
const cardFields = document.getElementById("cardFields");

/* Показываем поля карты */
paymentSelect.addEventListener("change", () => {

  if (paymentSelect.value === "Карта") {
    cardFields.style.display = "block";
  } else {
    cardFields.style.display = "none";
  }

});

form.addEventListener("submit", function(event) {

  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();

  const payment = document.getElementById("payment").value;

  const agree = document.getElementById("agree").checked;

  const delivery = document.querySelector(
    'input[name="delivery"]:checked'
  )?.value;

  /* Данные карты */
  const cardNumber = document.getElementById("cardNumber").value.trim();
  const cardDate = document.getElementById("cardDate").value.trim();
  const cardCVV = document.getElementById("cardCVV").value.trim();
  const cleanCard = cardNumber.replace(/\s/g, "");
  if (!/^\d{16}$/.test(cleanCard)) {
    alert("Введите корректный номер карты");
    return;
  }
  if (name.length < 2) {
    alert("Введите имя");
    return;
  }

  if (phone.length < 10) {
    alert("Введите корректный телефон");
    return;
  }

  if (!delivery) {
    alert("Выберите доставку");
    return;
  }

  /* Проверка адреса */
  if (delivery === "Курьер" && address.length < 5) {
    alert("Введите адрес доставки");
    return;
  }

  if (!payment) {
    alert("Выберите оплату");
    return;
  }

  /* Проверка карты */
  if (payment === "Карта") {

    if (cardNumber.length < 16) {
      alert("Введите номер карты");
      return;
    }

    if (!cardDate) {
      alert("Введите срок действия карты");
      return;
    }

    if (cardCVV.length < 3) {
      alert("Введите CVV");
      return;
    }

  }

  if (!agree) {
    alert("Подтвердите согласие");
    return;
  }

  const orderData = {
    name,
    phone,
    address,
    delivery,
    payment
  };

  /* Добавляем карту только если выбрана карта */
  if (payment === "Карта") {

    orderData.card = {
      number: cardNumber,
      date: cardDate,
      cvv: cardCVV
    };

  }

  console.log(orderData);

  alert("Заказ оформлен!");

  form.reset();

  cardFields.style.display = "none";

});
