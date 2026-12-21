import { Link } from 'react-router-dom';
import '../styles/Privacy.css';

/**
 * KVKK (6698 sayılı Kişisel Verilerin Korunması Kanunu) md. 10 kapsamında aydınlatma metni.
 * Not: Bu metin ders projesi için hazırlanmış bir şablondur.
 */
export default function Privacy() {
  return (
    <div className="privacy-page">
      <div className="privacy-header">
        <span className="privacy-kicker">LUNARCANA · KVKK</span>
        <h1 className="privacy-title">Kişisel Verilerin Korunması Aydınlatma Metni</h1>
        <p className="privacy-subtitle">
          Privacy Notice under the Turkish Personal Data Protection Law No. 6698 (KVKK)
        </p>
      </div>

      <article className="privacy-card">
        <p className="privacy-summary">
          <strong>In short:</strong> We only collect what we need to run your account, sell Moon
          Coins and prepare tarot readings. Passwords are stored as one-way hashes, card details
          never reach our servers, and your birth details are sent to our AI provider only with your
          explicit consent. You can delete your account at any time from <em>My Account</em>.
        </p>

        <h2>1. Veri Sorumlusu</h2>
        <p>
          6698 sayılı Kişisel Verilerin Korunması Kanunu (&ldquo;KVKK&rdquo;) uyarınca kişisel
          verileriniz, veri sorumlusu sıfatıyla <strong>Lunarcana</strong> tarafından aşağıda
          açıklanan kapsamda işlenmektedir.
        </p>

        <h2>2. İşlenen Kişisel Veriler</h2>
        <table className="privacy-table">
          <thead>
            <tr>
              <th>Veri kategorisi</th>
              <th>Veriler</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Kimlik</td>
              <td>Ad soyad / kullanıcı adı</td>
            </tr>
            <tr>
              <td>İletişim</td>
              <td>E-posta adresi</td>
            </tr>
            <tr>
              <td>Müşteri işlem</td>
              <td>Siparişler, satın alınan paketler, Moon Coin bakiyesi ve hareketleri</td>
            </tr>
            <tr>
              <td>Fal formu bilgileri</td>
              <td>
                Doğum tarihi, doğum saati, doğum yeri, ilişki durumu, burç, cinsiyet, sorduğunuz
                soru ve fal yorumları
              </td>
            </tr>
            <tr>
              <td>Ürün soruları</td>
              <td>Paketler hakkında sorduğunuz sorular</td>
            </tr>
            <tr>
              <td>İşlem güvenliği</td>
              <td>Şifrenin tek yönlü özeti (BCrypt), oturum anahtarı (JWT), KVKK onay tarihi</td>
            </tr>
          </tbody>
        </table>
        <p>
          <strong>Kart bilgileri:</strong> Ödeme formundaki kart numarası, son kullanma tarihi ve
          CVV yalnızca tarayıcınızda biçim kontrolünden geçirilir; sunucularımıza{' '}
          <strong>gönderilmez ve saklanmaz</strong>.
        </p>

        <h2>3. İşleme Amaçları</h2>
        <ul>
          <li>Üyelik hesabının oluşturulması ve yönetilmesi</li>
          <li>Moon Coin paketlerinin satışı, siparişlerin ve cüzdan bakiyesinin takibi</li>
          <li>Tarot okumalarının hazırlanması ve geçmiş okumaların size gösterilmesi</li>
          <li>Ürün sorularınızın yanıtlanması</li>
          <li>Bilgi güvenliğinin sağlanması ve yetkisiz erişimin önlenmesi</li>
          <li>Mevzuattan doğan saklama yükümlülüklerinin yerine getirilmesi</li>
        </ul>

        <h2>4. Hukuki Sebepler</h2>
        <ul>
          <li>
            <strong>KVKK md. 5/2-c</strong> – Üyelik ve satış sözleşmesinin kurulması ve ifası
            (hesap, sipariş, cüzdan, ürün soruları)
          </li>
          <li>
            <strong>KVKK md. 5/2-ç</strong> – Hukuki yükümlülüğün yerine getirilmesi (ticari
            kayıtların saklanması)
          </li>
          <li>
            <strong>KVKK md. 5/2-f</strong> – Meşru menfaat (sistem ve hesap güvenliği)
          </li>
          <li>
            <strong>KVKK md. 5/1 ve md. 9</strong> – Açık rıza: Fal formundaki bilgilerin yapay
            zekâ ile yorumlanması ve bu amaçla yurt dışına aktarılması. Açık rıza fal formu
            gönderilmeden önce ayrıca alınır ve vermemeniz üyeliğinizi etkilemez.
          </li>
        </ul>

        <h2>5. Aktarım</h2>
        <p>
          Fal yorumunun oluşturulması için fal formundaki bilgiler ve çektiğiniz kartlar, açık
          rızanıza dayanarak yurt dışında bulunan yapay zekâ hizmet sağlayıcımız{' '}
          <strong>Google (Gemini API)</strong> ile paylaşılır. Bunun dışında kişisel verileriniz,
          yalnızca yasal bir zorunluluk olması halinde yetkili kamu kurumlarıyla paylaşılır.
        </p>

        <h2>6. Toplama Yöntemi</h2>
        <p>
          Kişisel verileriniz; kayıt, hesap, ödeme, fal ve soru formları aracılığıyla elektronik
          ortamda, doğrudan sizden toplanır.
        </p>

        <h2>7. Saklama Süreleri</h2>
        <ul>
          <li>Hesap ve profil bilgileri: hesabınız açık olduğu sürece</li>
          <li>Fal okumaları: hesabınızı sildiğinizde kalıcı olarak silinir</li>
          <li>
            Sipariş ve coin hareketleri: ilgili mevzuatta öngörülen süre boyunca (Türk Ticaret
            Kanunu md. 82 uyarınca 10 yıl); hesap silindiğinde kimliğinizle bağı koparılarak
            anonim olarak saklanır
          </li>
        </ul>

        <h2>8. Güvenlik Önlemleri</h2>
        <ul>
          <li>Şifreler düz metin olarak değil, BCrypt ile tek yönlü özetlenerek saklanır</li>
          <li>Her istek imzalı ve süreli bir oturum anahtarıyla (JWT) doğrulanır</li>
          <li>Yönetici işlemleri yalnızca yetkili hesaplara açıktır</li>
          <li>Herkes yalnızca kendi siparişlerini, okumalarını ve cüzdanını görebilir</li>
        </ul>

        <h2>9. Tarayıcı Depolaması</h2>
        <p>
          Reklam veya takip çerezi kullanılmaz. Tarayıcınızda yalnızca oturum anahtarınız ve
          sepetiniz gibi sitenin çalışması için zorunlu bilgiler tutulur; çıkış yaptığınızda
          oturum bilgisi silinir.
        </p>

        <h2>10. Haklarınız (KVKK md. 11)</h2>
        <ul>
          <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme ve bilgi talep etme</li>
          <li>İşlenme amacını ve amaca uygun kullanılıp kullanılmadığını öğrenme</li>
          <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme</li>
          <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme</li>
          <li>Silinmesini veya yok edilmesini isteme</li>
          <li>Düzeltme ve silme işlemlerinin aktarılan üçüncü kişilere bildirilmesini isteme</li>
          <li>Otomatik sistemlerle analiz sonucu aleyhinize bir sonuca itiraz etme</li>
          <li>Kanuna aykırı işleme nedeniyle zarara uğramanız halinde zararın giderilmesini talep etme</li>
        </ul>
        <p>
          Profil bilgilerinizi <em>My Account</em> sayfasından düzeltebilir, hesabınızı aynı
          sayfadaki <em>Delete My Account</em> seçeneğiyle silebilirsiniz.
        </p>

        <h2>11. Başvuru</h2>
        <p>
          Haklarınıza ilişkin taleplerinizi <strong>privacy@lunarcana.example</strong> adresine
          iletebilirsiniz. Başvurunuz, KVKK md. 13 uyarınca en geç 30 gün içinde ücretsiz olarak
          sonuçlandırılır.
        </p>

        <p className="privacy-updated">Son güncelleme: 20 Aralık 2026</p>

        <Link to="/home" className="privacy-back">← Back to Lunarcana</Link>
      </article>
    </div>
  );
}
