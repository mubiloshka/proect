import React, { useState } from "react";
import img1 from "../assets/img1.png";


const Checkout = () => {
  // Корзина — обычно хранится в родителе или в контексте, здесь для примера локально
  const [cart, setCart] = useState([
    {
      id: 1,
      title: "Monica Big",
      price: 10790,
      qty: 1,
      image: img1, // подставь свою картинку
    },
    // Можно добавить другие товары
  ]);

  // Форма оформления
  const [email, setEmail] = useState("");
  const [subscribe, setSubscribe] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("");
  const [phone, setPhone] = useState("");
  const [saveInfo, setSaveInfo] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Здесь можно отправить все данные заказа на сервер
    // Данные: корзина + данные формы
    const orderData = {
      cart,
      customer: {
        email,
        subscribe,
        firstName,
        lastName,
        address,
        city,
        postalCode,
        country,
        phone,
        saveInfo,
      },
      total,
    };

    console.log("Заказ оформлен:", orderData);

    alert("Спасибо за заказ! Мы свяжемся с вами.");

    // Очистить форму и корзину если нужно
    // setCart([]);
    // сброс формы и т.д.
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 flex gap-16">
      {/* Левая часть — форма */}
      <form onSubmit={handleSubmit} className="flex-1 text-gray-900">
        <h2 className="text-2xl font-semibold mb-6 tracking-wide">Контакты</h2>

        <div className="mb-6">
          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
          />
          <label className="inline-flex items-start mt-2 text-xs text-gray-700 leading-snug">
            <input
              type="checkbox"
              checked={subscribe}
              onChange={() => setSubscribe(!subscribe)}
              className="mt-1 mr-2"
            />
            Я хочу подписаться на рассылку, чтобы получать приоритетный доступ к распродажам и быть в числе первых, кто узнает о новинках.
          </label>
        </div>

        <h2 className="text-2xl font-semibold mb-6 tracking-wide">Адрес доставки</h2>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="Имя"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
            className="border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
          />
          <input
            type="text"
            placeholder="Фамилия"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
            className="border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
          />
        </div>

        <div className="mb-4">
          <input
            type="text"
            placeholder="Адрес"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
            className="w-full border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="Город"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
            className="border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
          />
          <input
            type="text"
            placeholder="Индекс"
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
            required
            className="border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            required
            className="border border-gray-300 rounded px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-rose-500"
          >
            <option value="" disabled>
              Страна
            </option>
            <option value="russia">Россия</option>
            <option value="ukraine">Украина</option>
            <option value="belarus">Беларусь</option>
            <option value="kazakhstan">Казахстан</option>
          </select>
          <input
            type="tel"
            placeholder="Телефон"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className="border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
          />
        </div>

        <label className="inline-flex items-center mb-6 text-xs text-gray-700">
          <input
            type="checkbox"
            checked={saveInfo}
            onChange={() => setSaveInfo(!saveInfo)}
            className="mr-2"
          />
          Сохранить информацию для будущих заказов
        </label>

        <button
          type="submit"
          className="bg-black text-white uppercase tracking-widest py-4 px-14 rounded hover:bg-gray-900 transition"
        >
          Перейти к доставке
        </button>
      </form>

      {/* Правая часть — корзина */}
      <aside className="w-96 bg-gray-50 p-6 rounded-lg shadow-lg flex flex-col">
        <h3 className="text-lg font-semibold mb-6">Корзина</h3>
        {cart.length === 0 && <p className="text-sm text-gray-500">Корзина пуста</p>}

        <div className="flex-1 overflow-y-auto">
          {cart.map((item) => (
            <div key={item.id} className="flex items-center mb-4">
              <img
                src={item.image}
                alt={item.title}
                className="w-20 h-20 object-cover rounded mr-4"
              />
              <div className="flex-1">
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-gray-600">
                  Количество: {item.qty}{" "}
                  <button
                    onClick={() => {
                      // Тут можно добавить логику редактирования количества
                      // Для простоты пока убираем товар
                      removeFromCart(item.id);
                    }}
                    className="text-xs text-rose-500 hover:underline ml-2"
                  >
                    Удалить
                  </button>
                </p>
              </div>
              <p className="font-semibold">{item.price.toLocaleString()} ₽</p>
            </div>
          ))}
        </div>

        <div className="border-t pt-4 mt-6 flex justify-between font-semibold text-lg">
          <span>Общая сумма</span>
          <span>{total.toLocaleString()} ₽</span>
        </div>
      </aside>
    </div>
  );
};

export default Checkout;
