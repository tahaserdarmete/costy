import {onQuantityChange, removeFromCart} from "./cart.js";
import {calculateTotalPrice, calculateTotalQuantity} from "./helpers.js";

// Ui elemanlarını bir arada tutan obje
const uiElements = {
  menuBtn: document.querySelector("#menu-btn"),
  nav: document.querySelector("nav"),
  productsList: document.querySelector("#products-list"),
  cartItems: document.querySelector(".cart-items"),
  cartQuantity: document.querySelector("#basket-btn"),
  totalAmount: document.querySelector(".cart-total"),
};

// API'dan alınan ürünler için birer html render edecek fonksiyon
const renderProduct = (products, callBackFunction) => {
  // Bu fonksiyon ürünler dizisi içerisindeki her bir eleman için bir html render et

  const productsHtml = products
    .map(
      (product) => `
        <div class="product">
          <img
            src="${product.image}"
            alt="${product.title}"
          />

          <div class="product-info">
            <h2>${product.title}</h2>

            <p>$${product.price.toFixed(2)}</p>

            <button class="add-to-cart" data-id="${
              product.id
            }">Add to cart</button>
          </div>
        </div>
  `
    )
    .join("");

  // Oluşturulan her bir Html'i arayüzdeki productList elemanının içerisine renderla
  uiElements.productsList.innerHTML = productsHtml;

  // ! renderProduct fonksiyonu çalışana kadar arayüzde bir product elemanı bulunmayacak. Dolayısıyla bir sepete ekle butonu da bulunmayacak. Bu durumda eğer diğer ui elemanlarına erişmeye çalıştığımız gibi bu butonlara erişmeye çalışırsak bu noktada istediğimizi elde edemeyiz. Çözüm olarak ise bu butonlara erişme işlemini rendenProduct fonksiyonu içerisinde yapacağız.

  // Sepete ekle butonlarına eriş
  const addToCartButtons = document.querySelectorAll(".add-to-cart");

  // Erişilen sepet ekle butonlarına bir addEventListener ekle. addEventListener tekil elemanlara ekleneceğinden ilk olarak addToCartButtons'ı dön ve içerisindeki herbir elemana teker teker eriş

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", callBackFunction);
  });
};

// Sepetteki ürünleri renderlayan fonksiyon
const renderCartItems = (cart) => {
  // Bu fonksiyondan beklentimiz sepetteki herbir eleman için html oluşturarak arayüze eklmesidir.

  // Bu fonksiyona dışarıdan verilen cart dizisi içerisinde yer alan herbir eleman için bir html oluştur.
  const cartItemsHtml = cart
    .map(
      (item) => `
        <div class="cart-items" id="cart-items-list">
      
          <div class="cart-item">
        
            <img
              src=" ${item.image} "
              alt=" ${item.title} "
            />

            <div class="cart-item-info">
              <h2 class="cart-item-title"> ${item.title} </h2>
              <input
                type="number"
                min="1"
                value="${item.quantity}"
                class="cart-item-quantity"
                data-id=${item.id}
              />
            </div>

            <h3 class="cart-item-price">$${item.price.toFixed(2)} </h3>

            <button class="remove-button" data-id=${item.id}>Remove</button>
          </div>
        </div>
  `
    )
    .join("");

  // Oluşturulan carthtml i arayüze ekle
  uiElements.cartItems.innerHTML = cartItemsHtml;

  // remove-button class'ına sahip elemanlara eriş
  const removeButtons = document.querySelectorAll(".remove-button");

  removeButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      removeFromCart(e);
    });
  });

  // cart-item-quantity elemanlarına eriş
  const quantityInputs = document.querySelectorAll(".cart-item-quantity");

  // quantityInputs içerisindeki herbir input a eriş
  quantityInputs.forEach((input) => {
    // Erişilen inputşara olay izleyicisi ekle
    input.addEventListener("change", (e) => {
      onQuantityChange(e);
    });
  });
};

// Sepette ürün bulunmadığında not found render eden fonksiyon

const renderNotFound = () => {
  uiElements.cartItems.innerHTML = ` 
<div class="cookieCard">
  <h1 class="cookieHeading">No Items Found In Cart</h1>
  <p class="cookieDescription">Go to home page to add items to your cart</p>
  <div>
  <a href="../index.html" class="acceptButton">Go To Home Page</a>
  </div>
</div>
`;
};

// Sepet iconunu güncelleyecek fonksiyon
const renderCartQuantity = (cart) => {
  // Bu fonksiyondan beklentimiz sepetteki toplam ürün miktarını dinamik şekilde renderlaması

  // Dışarıdan verilen sepet dizisini parametre olarak aldıktan sonra toplam ürün miktarını hesapla
  const totalQuantity = calculateTotalQuantity(cart);

  // uiElement içerisindeki cartQuantity elemanına bir attribüte ata
  uiElements.cartQuantity.setAttribute("data-quantity", totalQuantity);
};

// Sepetin toplam fiyatını render edecek fonksiyon
const renderCartTotal = (cart) => {
  // Bu fonksiyondan beklentimiz hesaplanan toplam sepet miktarını dinamik şekilde render etmesi

  // Sepetin toplam fiyatını hesapla
  const totalCartAmount = calculateTotalPrice(cart);

  // Sepet toplamını renderla
  uiElements.totalAmount.innerText = `${totalCartAmount.toFixed(2)}`;
};

export {
  uiElements,
  renderProduct,
  renderCartItems,
  renderNotFound,
  renderCartQuantity,
  renderCartTotal,
};
