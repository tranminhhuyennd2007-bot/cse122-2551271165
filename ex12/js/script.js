(function () {
  "use strict";

  var dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

  var oNam = document.getElementById("o-nam");
  var oThang = document.getElementById("o-thang");
  var oNgay = document.getElementById("o-ngay");
  var oThu = document.getElementById("o-thu");
  var oChao = document.getElementById("loi-chao");
  var thongBao = document.getElementById("thong-bao");

  var formLich = document.getElementById("form-lich");
  var nhapNgay = document.getElementById("nhap-ngay");
  var nhapThang = document.getElementById("nhap-thang");
  var nhapNam = document.getElementById("nhap-nam");

  // Intl.DateTimeFormat vi-VN có thể viết hoa "Thứ Hai" -> chuẩn hóa về "Thứ hai" như mẫu
  function chuanHoaThu(chuoi) {
    if (!chuoi) {
      return "";
    }
    return chuoi.charAt(0).toUpperCase() + chuoi.slice(1).toLowerCase();
  }

  function layLoiChao() {
    var gio = new Date().getHours();
    if (gio < 12) {
      return "Chào buổi sáng!";
    }
    if (gio < 18) {
      return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
  }

  function hienThiLich(ngay, thang, nam) {
    var ngayThat = new Date(nam, thang - 1, ngay);

    oNam.textContent = String(nam);
    oThang.textContent = "Tháng " + thang;
    oNgay.textContent = String(ngay);
    oThu.textContent = chuanHoaThu(dinhDangThu.format(ngayThat));
  }

  function vaoSoChu(text) {
    if (text === null || text === undefined) {
      return NaN;
    }
    var gon = String(text).trim();
    if (gon === "") {
      return NaN;
    }
    return Number(gon);
  }

  function kiemTra(ngay, thang, nam) {
    if (!Number.isInteger(ngay) || !Number.isInteger(thang) || !Number.isInteger(nam)) {
      return "Ngày, tháng, năm phải là số nguyên.";
    }
    if (nam < 1900 || nam > 2100) {
      return "Năm phải nằm trong khoảng 1900 – 2100.";
    }
    if (thang < 1 || thang > 12) {
      return "Tháng phải nằm trong khoảng 1 – 12.";
    }
    var soNgayTrongThang = new Date(nam, thang, 0).getDate();
    if (ngay < 1 || ngay > soNgayTrongThang) {
      return "Tháng " + thang + " năm " + nam + " chỉ có " + soNgayTrongThang + " ngày.";
    }
    return "";
  }

  function hienThongBao(noiDung) {
    if (noiDung) {
      thongBao.textContent = noiDung;
      thongBao.hidden = false;
    } else {
      thongBao.textContent = "";
      thongBao.hidden = true;
    }
  }

  formLich.addEventListener("submit", function (event) {
    event.preventDefault();

    var ngay = vaoSoChu(nhapNgay.value);
    var thang = vaoSoChu(nhapThang.value);
    var nam = vaoSoChu(nhapNam.value);

    var loi = kiemTra(ngay, thang, nam);
    if (loi) {
      hienThongBao(loi);
      return;
    }

    hienThongBao("");
    hienThiLich(ngay, thang, nam);
  });

  // Khởi tạo: lấy ngày hiện tại của máy để in lịch ban đầu
  (function khoiTao() {
    var homNay = new Date();
    var ngay = homNay.getDate();
    var thang = homNay.getMonth() + 1;
    var nam = homNay.getFullYear();

    nhapNgay.value = ngay;
    nhapThang.value = thang;
    nhapNam.value = nam;

    oChao.textContent = layLoiChao();
    hienThiLich(ngay, thang, nam);
  })();
})();
