// LocalStorage'a kayıt yapacak fonksiyon
const saveToLocale = (key, data) => {
  // Dışarıdan verilen key değerine karşılık yine dışarıdan verilen data değerini JSON.stringify ile dönüştürüp kayıt et.
  localStorage.setItem(key, JSON.stringify(data));
};

// LokalStorage'da kayıtlı verileri alacak fonksiyon
const getFromLocale = (key) => {
  // DIşarıdan verilen key değerine sahip elemanı LocakStorage içerisinde bul ve JSON.parse ile Js'de kullanılacak formata çevir ve return et. Ama belirtilen key değerine sahip eleman LocalStorage'da yoksa boş dizi return et.
  return JSON.parse(localStorage.getItem(key)) || [];
};

// Sepetteki toplam ürün miktarını hesaplayan fonksiyon
const calculateTotalQuantity = (cart) => {
  // Bu fonksiyondan beklentimiz sepetteki toplam ürün miktarını hesaplaması
  // ! reduce: Bir dizinin her bir elemanını bir işleme tabi tutp, total bir sonuç elde etmek için kullanılır. Bu metod diziAdı.reduce(function, initialValue) şeklinde kullanılır.
  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);

  // Hesaplanan toplam ürün miktarını fonksiyon dışarısına çıkart
  return totalQuantity;
};

// Sepetteki ürünlerin toplam fiyatını hesaplayacak fonksiyon
const calculateTotalPrice = (cart) => {
  // Bu fonksiyondan beklentimiz sepetteki tüm ürünlerin toplam fiyatını hesaplması ve eğer toplam fiyat $500 altında ise $100 lık kargo ücreti alsın. $500 dolar üstünde kargo ücreti almasın
  const cartItemsAmount = cart.reduce(
    (total, product) => total + product.quantity * product.price,
    0
  );

  let totalAmount;
  // Eğer sepetteki toplam fiyat $500 altındaysa $100 dolar kargo ücreti al ama değilse kargo ücreti alma
  if (cartItemsAmount < 500) {
    totalAmount = cartItemsAmount + 100;
  } else {
    totalAmount = cartItemsAmount;
  }

  // Hesaplanan toplam fiyatı return et
  return totalAmount;
};

export {
  saveToLocale,
  getFromLocale,
  calculateTotalQuantity,
  calculateTotalPrice,
};
