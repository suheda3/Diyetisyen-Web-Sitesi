
// MENÜ

document.addEventListener('DOMContentLoaded', function () {
//Sayfa (HTML) tamamen yüklendiğinde bu kod bloğu çalışsın diye dinleyici tanımlanıyor.
  const menuDugmesi = document.getElementById('menu-dugmesi');
//HTML'de id="menu-dugmesi" olan elementi seçiyoruz. Bu genellikle ☰ şeklindeki menü simgesidir.
  const anaMenu = document.getElementById('ana-menu');
//Menü listesinin bulunduğu elementi (id="ana-menu") seçiyoruz.

  if (menuDugmesi && anaMenu) {//Her iki eleman da sayfada varsa (boş değilse) aşağıdaki kodları çalıştır.
    menuDugmesi.addEventListener('click', function () {
    //Menü düğmesine tıklanıldığında aşağıdaki fonksiyonu çalıştır.
      anaMenu.classList.toggle('acik');
    //anaMenu elementinin acik sınıfı varsa kaldır, yoksa ekle (aç/kapa efekti).
    });
  }

                                    // İLETİŞİM
  const iletisimFormu = document.getElementById('iletisim-formu');
  //HTML'deki iletişim formunu seçiyoruz (id="iletisim-formu").
  if (iletisimFormu) {//Eğer bu form sayfadaysa (yani gerçekten varsa) aşağıdaki işlemleri yap.
  iletisimFormu.addEventListener('submit', function (etkinlik) {
  //Form gönderilmeye çalışıldığında bu fonksiyon çalışacak. etkinlik parametresi, form olayını kontrol etmemizi sağlar.
  etkinlik.preventDefault();
  //Sayfanın yenilenmesini engelleriz. Çünkü form normalde gönderilince sayfa yenilenir.

      const adSoyad = document.getElementById('adSoyad').value.trim();
      //Kullanıcının ad-soyad girdiği kutudan veriyi alırız ve baştaki/sondaki boşlukları sileriz.
      const email = document.getElementById('email').value.trim();
      //E-posta alanındaki veriyi alırız.
      const mesaj = document.getElementById('mesaj').value.trim();
      // Mesaj kutusundaki veriyi alırız.

      if (adSoyad === '') {//Eğer ad soyad boşsa kullanıcıya uyarı verilir ve form gönderilmez.
        alert('Lütfen adınızı ve soyadınızı giriniz.');
        return;
      }

      const emailDeseni = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      //Geçerli bir e-posta adresi kontrolü için bir desen (RegEx) tanımlanır.
      if (!emailDeseni.test(email)) { 
        // E posta yanlışsa kullanıcı uyarılır ve form gönderilmez
        alert('Lütfen geçerli bir e-posta adresi giriniz.');
        return;
      }

      if (mesaj === '') {// Mesaj boşsa kullanıcı uyarılır.
        alert('Lütfen mesajınızı yazınız.');
        return;
      }

      alert('Mesajınız başarıyla gönderildi. Teşekkürler!');
      //Tüm bilgiler doğruysa kullanıcıya mesajın gönderildiği bilgisi verilir.
      iletisimFormu.reset();//Form temizlenir (kutular sıfırlanır).
    });
  }
});

          // Yazı başlığı: Tıklanınca yazıyı gösterir veya gizler.


document.addEventListener("DOMContentLoaded", function () { // Sayfa tamamen yüklendiğinde bu ikinci kod bloğu çalışır.
const basliklar = document.querySelectorAll(".yazi-baslik");//.yazi-baslik sınıfına sahip tüm başlıkları seçiyoruz (birden fazla olabilir).

basliklar.forEach(function (baslik) {//Her bir başlık için bir döngü başlatıyoruz.
baslik.addEventListener("click", function () { // Kullanıcı başlığa tıklarsa aşağıdaki işlemleri yap.
const hedefId = baslik.getAttribute("data-hedef");//Tıklanan başlıktaki data-hedef özelliğinden, hangi yazıyı açacağını öğreniyoruz.
const hedefYazi = document.getElementById(hedefId);//O hedefe karşılık gelen yazı bloğunu seçiyoruz.

  if (hedefYazi) {//Yazı bloğunda gizli sınıfı varsa kaldır, yoksa ekle. Böylece yazı görünür/gizlenir hale gelir.
     hedefYazi.classList.toggle("gizli");
      }
    });
  });
});

