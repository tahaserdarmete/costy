// API' den ürün verilerini alacak fonksiyon
const fetchProducts = async () => {
  try {
    // API isteği at
    const response = await fetch("../db.json");

    // API'dan gelen veriyi Js nesnesine çevir
    const data = await response.json();

    // ürünleri fonksiyon çağırıldığında return et
    return data.products;
  } catch (error) {
    // Kullanıcıya hata durumunda bildirim gönder
    alert("Ürünleri api'dan alınması sırasında bir hata oluştu.");

    // hata durumunda boş bir dizi return et
    return [];
  }
};

export default fetchProducts;
