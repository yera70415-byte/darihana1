const products = [
  { id: 1, name: "Парацетамол 500 мг, 10 таблетка", cat: "Таблеткалар", price: 180, img: "https://cdn.eapteka.ru/upload/offer_photo/516/978/2_9a2f8837ef25bd66eb1b6df21efd3585.png?t=1691400972&_cvc=1779174299" },
  { id: 2, name: "Нурофен 200 мг, 12 таблетка", cat: "Таблеткалар", price: 650, img: "https://tse4.mm.bing.net/th/id/OIP.q4iA1zfqP-xeaFlufVw1cgHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 3, name: "Но-шпа 40 мг, 24 таблетка", cat: "Таблеткалар", price: 2570, img: "https://th.bing.com/th/id/R.205505c43dbff5529f218049c89496be?rik=347%2flfpwKeiy1g&riu=http%3a%2f%2fmozgvtonuse.com%2fwp-content%2fuploads%2f2016%2f09%2fno-shpa-e1511435049143.jpg&ehk=IaIvQSO0ErjiyrpW3gv%2faeOrxVbIeyotarXtDuYyj%2fc%3d&risl=&pid=ImgRaw&r=0" },
  { id: 4, name: "Цитрамон П, 10 таблетка", cat: "Таблеткалар", price: 215, img: "https://tse1.mm.bing.net/th/id/OIP.qHMtCa7rSGMHtMTk_rPwNgHaE_?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 5, name: "Белсендірілген көмір 250 мг, 10 таблетка", cat: "Таблеткалар", price: 155, img: "https://tse4.mm.bing.net/th/id/OIP.bNgGK-_SyzBGyqp9CZREnAHaGS?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 8, name: "Ацетилсалицил қышқылы 500 мг, 10 таблетка", cat: "Таблеткалар", price: 205, img: "https://tse1.mm.bing.net/th/id/OIP.ztdfF2M3Yj5TUKsxoVVKVwAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 6, name: "Лазолван сиропы 15 мг/5 мл, 100 мл", cat: "Сироптар", price: 2555, img: "https://tse1.mm.bing.net/th/id/OIP.AC00KYNoioKeZF2tpAelQgHaG1?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 7, name: "Доктор Мом сиропы, 100 мл", cat: "Сироптар", price: 1550, img: "https://tse2.mm.bing.net/th/id/OIP.pH8gzCOHWVadC6ZquHr9HQHaF8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" }
];

const DELIVERY = 700;      // жеткізу бағасы
const FREE_FROM = 5000;    // осы сомадан бастап тегін
const $ = id => document.getElementById(id);
let category = "Барлығы";
let cart = {};
try { cart = JSON.parse(localStorage.getItem("cart2")) || {}; } catch (e) {}

const find = id => products.find(p => p.id === Number(id));
const goodsSum = () => Object.entries(cart).reduce((s, [id, n]) => s + find(id).price * n, 0);

// Санның батырмалары: − 1 +
const stepper = id => `
  <span class="qty">
    <button type="button" data-id="${id}" data-step="-1">−</button>
    <b>${cart[id]}</b>
    <button type="button" data-id="${id}" data-step="1">+</button>
  </span>`;

function renderFilters() {
  const cats = ["Барлығы", ...new Set(products.map(p => p.cat))];
  $("filters").innerHTML = cats.map(c =>
    `<button data-cat="${c}" ${c === category ? "disabled" : ""}>${c}</button>`
  ).join("");
}

function renderProducts() {
  const text = $("search").value.trim().toLowerCase();
  const list = products.filter(p =>
    (category === "Барлығы" || p.cat === category) && p.name.toLowerCase().includes(text)
  );
  $("products").innerHTML = list.map(p => `
    <div>
      <div><img src="${p.img}" alt="${p.name}" onerror="this.replaceWith('${p.icon}')"></div>
      <h4>${p.name}</h4>
      <div>${p.price} ₸</div>
      ${cart[p.id] ? stepper(p.id) : `<button class="add" data-id="${p.id}" data-step="1">Себетке салу</button>`}
    </div>`).join("") || "<p>Ештеңе табылмады</p>";
}

function renderCart() {
  const entries = Object.entries(cart);
  $("items").innerHTML = entries.map(([id, n]) => {
    const p = find(id);
    return `
      <div class="item">
        <span>${p.name}<br><b>${p.price * n} ₸</b></span>
        ${stepper(id)}
        <button class="link" data-remove="${id}" title="Өшіру">🗑</button>
      </div>`;
  }).join("") || "<p>Себет бос</p>";

  const goods = goodsSum();
  const fee = !goods || $("way").value === "pickup" || goods >= FREE_FROM ? 0 : DELIVERY;
  $("goods").textContent = goods + " ₸";
  $("delivery").textContent = fee ? fee + " ₸" : "тегін";
  $("total").textContent = goods + fee + " ₸";
  $("headSum").textContent = goods;
  $("count").textContent = entries.reduce((s, [, n]) => s + n, 0);
}

function update() {
  try { localStorage.setItem("cart2", JSON.stringify(cart)); } catch (e) {}
  renderProducts();
  renderCart();
}

let timer;
function toast(message) {
  $("toast").textContent = message;
  $("toast").hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => $("toast").hidden = true, 2500);
}

// Хабарлама терезесі
function message(text) {
  $("modalText").textContent = text;
  $("modal").hidden = false;
}
$("ok").onclick = () => $("modal").hidden = true;

function showCart(open) {
  $("cart").hidden = !open;
  $("shade").hidden = !open;
}

document.addEventListener("click", e => {
  const d = e.target.dataset;
  if (d.cat) { category = d.cat; renderFilters(); renderProducts(); }
  if (d.id) {
    const isNew = !cart[d.id];
    cart[d.id] = (cart[d.id] || 0) + Number(d.step);
    if (cart[d.id] <= 0) delete cart[d.id];
    if (isNew) toast("✅ Себетке қосылды: " + find(d.id).name);
    update();
  }
  if (d.remove) { delete cart[d.remove]; update(); }
});

$("search").addEventListener("input", renderProducts);
$("openCart").onclick = () => showCart(true);
$("closeCart").onclick = $("shade").onclick = () => showCart(false);

$("way").onchange = () => {
  const pickup = $("way").value === "pickup";
  $("address").hidden = pickup;
  $("address").required = !pickup;
  renderCart();
};

$("order").addEventListener("submit", e => e.preventDefault());

$("send").onclick = () => {
  if (!Object.keys(cart).length) return message("Себет бос! Алдымен тауар қосыңыз.");
  const empty = [...$("order").querySelectorAll("input[required]")].some(i => !i.value.trim());
  if (empty) return message("Барлық жолды толтырыңыз!");
  const number = Math.floor(1000 + Math.random() * 9000);
  const total = $("total").textContent;
  cart = {};
  $("order").reset();
  $("way").onchange();
  update();
  showCart(false);
  message(`Тапсырыс қабылданды! ✅\nТапсырыс №${number}\nСомасы: ${total}`);
};

renderFilters();
update();