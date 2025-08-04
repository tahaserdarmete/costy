import fetchProducts from "./api.js";
import {addToCart} from "./cart.js";
import {getFromLocale} from "./helpers.js";
import {
  renderCartItems,
  renderCartQuantity,
  renderCartTotal,
  renderNotFound,
  renderProduct,
  uiElements,
} from "./ui.js";

document.addEventListener("DOMContentLoaded", async () => {
  // menuBtn' e tıklanınca nav kısmını aç-kapa yap
  uiElements.menuBtn.addEventListener("click", () => {
    // uiElements içerisindeki nav elemanına class ekle-çıkar
    uiElements.nav.classList.toggle("open");
  });

  // LocalStorage'dan sepete eklenen ürünleri al

  let cart = getFromLocale("cart");

  // Header içerisindeki sepet iconunun yanındaki miktar değerini güncelle
  renderCartQuantity(cart);

  // Hangi sayfadayız? Eğer anasayfada isek API'dan ürünleri al ve arayüze render et. Değilsek (sepet sayfasındaysak) bu durumda sepete eklenen ürünleri render et.

  if (
    window.location.pathname === "/" || // Netlify için
    window.location.pathname.includes("/index.html")
  ) {
    // API'dan ürünleri aldıktan sonra her bir ürün için arayüze bir html renderla

    // API'dan ürünleri al
    const products = await fetchProducts();

    // Alınan ürünleri renderla
    renderProduct(products, (e) => {
      addToCart(e, products);
    });
  } else {
    // Sepette ürün yoksa not found içeriğini renderla eğer ürün varsa ürünleri renderla
    if (cart.length > 0) {
      renderCartItems(cart);

      // Sepetteki ürünlerin toplam fiyatını renderla
      renderCartTotal(cart);
    } else {
      renderNotFound();
    }
  }
});
