(function () {
  "use strict";

  var ANH_SO = 144;
  var ANH_HAI_CHAM = 56;

  var gioChuc = document.getElementById("gio-chuc");
  var gioDonVi = document.getElementById("gio-don-vi");
  var phutChuc = document.getElementById("phut-chuc");
  var phutDonVi = document.getElementById("phut-don-vi");
  var giayChuc = document.getElementById("giay-chuc");
  var giayDonVi = document.getElementById("giay-don-vi");
  var haiCham1 = document.getElementById("hai-cham-1");
  var haiCham2 = document.getElementById("hai-cham-2");
  var oLoiChao = document.getElementById("loi-chao");

  function duongDanSo(n) {
    return "images/" + (n < 10 ? "0" + n : String(n)) + ".gif";
  }

  function datSo(oAnh, n) {
    var tenAnh = duongDanSo(n);
    if (!oAnh.src.endsWith(tenAnh)) {
      oAnh.src = tenAnh;
    }
  }

  function layLoiChao(gio) {
    if (gio < 12) {
      return "Chào buổi sáng";
    }
    if (gio < 18) {
      return "Chào buổi chiều";
    }
    return "Chào buổi tối";
  }

  function capNhat() {
    var bayGio = new Date();
    var gio = bayGio.getHours();
    var phut = bayGio.getMinutes();
    var giay = bayGio.getSeconds();

    datSo(gioChuc, Math.floor(gio / 10));
    datSo(gioDonVi, gio % 10);
    datSo(phutChuc, Math.floor(phut / 10));
    datSo(phutDonVi, phut % 10);
    datSo(giayChuc, Math.floor(giay / 10));
    datSo(giayDonVi, giay % 10);

    oLoiChao.textContent = layLoiChao(gio);

    // Dấu hai chấm nhấp nháy theo giây chẵn/lẻ
    var hien = giay % 2 === 0;
    haiCham1.style.opacity = hien ? "1" : "0.15";
    haiCham2.style.opacity = hien ? "1" : "0.15";
  }

  capNhat();
  setInterval(capNhat, 1000);
})();
