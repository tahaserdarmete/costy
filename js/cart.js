import {calculateTotalPrice, getFromLocale, saveToLocale} from "./helpers.js";
import {
  renderCartItems,
  renderCartQuantity,
  renderCartTotal,
  renderNotFound,
} from "./ui.js";

// LocalStorage'dan sepete eklenen ürünleri al
let cart = getFromLocale("cart");

// Sepete ürün ekleyecek fonksiyon

const addToCart = (e, products) => {
  // Bu fonksiyondan ilk olarak sepete eklemek istediğimiz ürünü tespit edip sonrasında bu ürünün sepette olup olmadığını kontrol etsin. Eğer ürün sepette varsa o ürünün miktarını 1 artırsın eğer yoksa sepete eklesin. Sepete eklenen ürünler sayfa yenilendiğinde kaybolmasın diye localstorage' da eklenen ürünleri tutsun.

  // ? Sepete eklenen ürünü tespit edebilmek için hangi elemana tıklandığını tespit et ve bu elemana eklenen ID değerine eriş.
  //
  const productId = +e.target.dataset.id;

  // Prooducts dizisi içerisinde ID'si productIS'ye eşit olan elemanı bul
  const foundedProduct = products.find((product) => product.id === productId);

  // Sepete eklenecek ürün öncesinde sepete eklendi mi? Eğer ürün öncesinde sepete eklendiyse yeniden ekleme sadece miiktarını bir arttır. Ama ürün öncesinde sepete eklenmediyse bu ürünün verileri üzzerine quantity değeri ekleyerek sıfırdan  sepete ekleme işlemi yap.

  const exitingProduct = cart.find((item) => item.id === productId);

  if (exitingProduct) {
    // Eğer sepete eklenecek ürün önceden eklendiyse miktarı 1 arttır.
    exitingProduct.quantity++;
  } else {
    // Eğer sepete eklenecek ürün daha önce eklenmediyse sepet eklenecek ürün için bir ürün objesi oluştur.
    const cartItem = {
      // id: foundedProduct.id,
      // title: foundedProduct.title,
      // price: foundedProduct.price, (// BU ŞEKİLDE DE YAZILABİLİR. //)
      ...foundedProduct,
      quantity: 1,
    };

    // Sepete eklenecek olan ürünü cart dizisine ekle
    cart.push(cartItem);
  }
  //
  //
  // Sepete dizisini LocalStorage'a kayıt et
  saveToLocale("cart", cart);

  // Sepete ekle butonunun içeriğini "Added" olarak güncelle
  e.target.textContent = "Added";

  // 2s sonra sepete ekle butonunun içeriğini "Add to cart" olarak güncelle
  setTimeout(() => {
    e.target.textContent = "Add to cart";
  }, 2000);

  // Header içerisindeki sepet iconunun yanındaki miktar değerini güncelle
  renderCartQuantity(cart);
};

// sepetten eleman kaldıracak fonksiyon
const removeFromCart = (e) => {
  // Kullanıcıdan silme işlemi için onay al
  const response = confirm("Do you confirm to delete this product?");

  // Eğer kullanıcı silme işlemini onayladıysa
  if (response) {
    // Tıklanılan elemana eriş
    const productId = Number(e.target.dataset.id);

    // ID' si bilinen ürünü sepetten kaldır
    cart = cart.filter((item) => item.id !== productId);

    // Güncel sepete göre LocaleStorage'ı güncelle
    saveToLocale("cart", cart);

    // Sepetteki ürünlerin toplam fiyatını renderla
    renderCartTotal(cart);

    // Güncellenen sepete göre arayüzü renderla. Eğer sepette eleman varsa sepetteki elamanları eğer sepette eleman yoksa not found içeriğini renderla.
    if (cart.length > 0) {
      renderCartItems(cart);
    } else {
      renderNotFound();
    }
  }

  // Header içerisindeki sepet iconunun yanındaki miktar değerini güncelle
  renderCartQuantity(cart);
};

// Sepetteki ürünün miktarını güncelleyen fonksiyon
const onQuantityChange = (e) => {
  // Bu fonksiyondan beklentimiz miktarı değişen ürünü bulması ve değişen miktarı ilgili ürünün yeni miktarı olarak belirlemesidir

  // Güncellenecek elemanın ID'sine eriş
  const productId = parseInt(e.target.dataset.id);

  // Güncellenecek elemanın güncel değerine eriş
  const newQuantity = parseInt(e.target.value);

  // Yemi miktar =2dan büyük mü
  if (newQuantity > 0) {
    // Güncellenecek elemanı dizi içerisinde bul
    const updateItem = cart.find((item) => item.id === productId);

    // Bulunan ürünün değerini güncelle
    updateItem.quantity = newQuantity;

    // Güncel sepet dizisini LocaleStorage' a aktar
    saveToLocale("cart", cart);

    // Sepetteki ürünlerin toplam fiyatını renderla
    renderCartTotal(cart);

    // Header içerisindeki sepet iconunun yanındaki miktar değerini güncelle
    renderCartQuantity(cart);
  } else {
    // Eğer yeni miktar 0'dan küçükse kullanıcıya uyarıda bulun
    alert("Plase enter a value grater than 0");

    // fonksiyonu durdur
    return;
  }
};

export {addToCart, removeFromCart, onQuantityChange};
