(function () {
  "use strict";

  const ANH_SO = 144;
  const ANH_HAI_CHAM = 56;

  const gioChuc = document.getElementById("gio-chuc");
  const gioDonVi = document.getElementById("gio-don-vi");
  const phutChuc = document.getElementById("phut-chuc");
  const phutDonVi = document.getElementById("phut-don-vi");
  const giayChuc = document.getElementById("giay-chuc");
  const giayDonVi = document.getElementById("giay-don-vi");
  const haiCham1 = document.getElementById("hai-cham-1");
  const haiCham2 = document.getElementById("hai-cham-2");
  const oLoiChao = document.getElementById("loi-chao");

  const duongDanSo = (n) => `images/${String(n).padStart(2, "0")}.gif`;

  function datSo(oAnh, n) {
    const tenAnh = duongDanSo(n);
    if (!oAnh.src.endsWith(tenAnh)) {
      oAnh.src = tenAnh;
    }
  }

  function layLoiChao(gio) {
    if (gio < 12) {
      return "Chào buổi sáng!";
    }
    if (gio < 18) {
      return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
  }

  function capNhat() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    datSo(gioChuc, Math.floor(gio / 10));
    datSo(gioDonVi, gio % 10);
    datSo(phutChuc, Math.floor(phut / 10));
    datSo(phutDonVi, phut % 10);
    datSo(giayChuc, Math.floor(giay / 10));
    datSo(giayDonVi, giay % 10);

    oLoiChao.textContent = layLoiChao(gio);

    // Dấu hai chấm nhấp nháy theo giây chẵn/lẻ
    const tatHien = giay % 2 !== 0;
    haiCham1.classList.toggle("mo-di", tatHien);
    haiCham2.classList.toggle("mo-di", tatHien);
  }

  capNhat();
  setInterval(capNhat, 1000);
})();
