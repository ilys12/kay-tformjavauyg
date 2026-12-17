const form = document.getElementById('kayitFormu');
const adInput = document.getElementById('ad');
const soyadInput = document.getElementById('soyad');
const tcInput = document.getElementById('tc');
const dogumTarihiInput = document.getElementById('dogumTarihi');
const basariMesaji = document.getElementById('basariMesaji');

function durumAyarla(input, hataKutusuId, hataMesaji) {
  const hataKutusu = document.getElementById(hataKutusuId);
  if (hataMesaji) {
    input.classList.add('is-invalid');
    input.classList.remove('is-valid');
    hataKutusu.textContent = hataMesaji;
    return false;
  } else {
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    hataKutusu.textContent = '';
    return true;
  }
}

function adSoyadKontrol(input, hataKutusuId, alanAdi) {
  const deger = input.value.trim();
  const harfRegex = /^[a-zA-ZçÇğĞıİöÖşŞüÜ\s]+$/;

  if (deger.length === 0) {
    return durumAyarla(input, hataKutusuId, `${alanAdi} alanı boş bırakılamaz.`);
  }
  if (!harfRegex.test(deger)) {
    return durumAyarla(input, hataKutusuId, `${alanAdi} sadece harflerden oluşmalıdır.`);
  }
  if (deger.length < 3) {
    return durumAyarla(input, hataKutusuId, `${alanAdi} en az 3 karakter olmalıdır.`);
  }
  return durumAyarla(input, hataKutusuId, '');
}

function tcKontrol() {
  const deger = tcInput.value.trim();

  if (deger.length === 0) {
    return durumAyarla(tcInput, 'tcHata', 'T.C. Kimlik No boş bırakılamaz.');
  }
  if (!/^\d+$/.test(deger)) {
    return durumAyarla(tcInput, 'tcHata', 'T.C. Kimlik No sadece rakamlardan oluşmalıdır.');
  }
  if (deger[0] === '0') {
    return durumAyarla(tcInput, 'tcHata', 'T.C. Kimlik No 0 ile başlayamaz.');
  }
  if (deger.length !== 11) {
    return durumAyarla(tcInput, 'tcHata', `T.C. Kimlik No 11 haneli olmalıdır. (Şu an: ${deger.length})`);
  }
  const sonRakam = parseInt(deger[10], 10);
  if (sonRakam % 2 !== 0) {
    return durumAyarla(tcInput, 'tcHata', 'T.C. Kimlik No\'nun son hanesi çift sayı olmalıdır.');
  }
  return durumAyarla(tcInput, 'tcHata', '');
}

function dogumTarihiKontrol() {
  const deger = dogumTarihiInput.value;

  if (!deger) {
    return durumAyarla(dogumTarihiInput, 'dogumTarihiHata', 'Lütfen doğum tarihinizi seçin.');
  }

  const bugun = new Date();
  const dogum = new Date(deger);

  if (dogum > bugun) {
    return durumAyarla(dogumTarihiInput, 'dogumTarihiHata', 'Doğum tarihi gelecekte bir tarih olamaz.');
  }

  let yas = bugun.getFullYear() - dogum.getFullYear();
  const ayFarki = bugun.getMonth() - dogum.getMonth();

  if (ayFarki < 0 || (ayFarki === 0 && bugun.getDate() < dogum.getDate())) {
    yas--;
  }

  if (yas < 18) {
    return durumAyarla(dogumTarihiInput, 'dogumTarihiHata', `18 yaşından küçükler kayıt olamaz. (Mevcut yaşınız: ${yas})`);
  }

  return durumAyarla(dogumTarihiInput, 'dogumTarihiHata', '');
}

adInput.addEventListener('input', () => adSoyadKontrol(adInput, 'adHata', 'Ad'));
soyadInput.addEventListener('input', () => adSoyadKontrol(soyadInput, 'soyadHata', 'Soyad'));
tcInput.addEventListener('input', () => {
  tcInput.value = tcInput.value.replace(/\D/g, '');
  tcKontrol();
});
dogumTarihiInput.addEventListener('change', dogumTarihiKontrol);

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const adGecerli = adSoyadKontrol(adInput, 'adHata', 'Ad');
  const soyadGecerli = adSoyadKontrol(soyadInput, 'soyadHata', 'Soyad');
  const tcGecerli = tcKontrol();
  const tarihGecerli = dogumTarihiKontrol();

  if (adGecerli && soyadGecerli && tcGecerli && tarihGecerli) {
    basariMesaji.classList.remove('d-none');
  } else {
    basariMesaji.classList.add('d-none');
  }
});
