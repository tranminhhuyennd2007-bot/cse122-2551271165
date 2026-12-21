(function () {
  "use strict";

  var formDk = document.getElementById("form-dk");
  var hoTen = document.getElementById("ho-ten");
  var email = document.getElementById("email");
  var matKhau = document.getElementById("mat-khau");
  var xacNhan = document.getElementById("xac-nhan");

  var EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/;

  /* Hàm kiểm tra: trả về chuỗi lỗi, hoặc "" nếu hợp lệ */
  function kiemTraHoTen(giaTri) {
    var ten = giaTri.trim();
    if (ten === "") {
      return "Họ và tên không được để trống";
    }
    if (ten.length < 2) {
      return "Họ và tên phải có ít nhất 2 ký tự";
    }
    return "";
  }

  function kiemTraEmail(giaTri) {
    var mail = giaTri.trim();
    if (mail === "") {
      return "Email không được để trống";
    }
    var viTriAt = mail.indexOf("@");
    if (viTriAt === -1) {
      return "Email không hợp lệ (thiếu ký tự @)";
    }
    if (mail.indexOf("@", viTriAt + 1) !== -1) {
      return "Email không hợp lệ (có nhiều ký tự @)";
    }
    var tenTruoc = mail.slice(0, viTriAt);
    var tenMien = mail.slice(viTriAt + 1);
    if (tenTruoc === "") {
      return "Email không hợp lệ (thiếu tên người dùng)";
    }
    if (tenMien === "") {
      return "Email không hợp lệ (thiếu tên miền)";
    }
    if (tenMien.indexOf(".") === -1 || /(^\.)|(\.$)|(\.\.)/.test(tenMien)) {
      return "Email không hợp lệ (tên miền chưa đúng định dạng)";
    }
    if (!EMAIL_RE.test(mail)) {
      return "Email không hợp lệ";
    }
    return "";
  }

  function kiemTraMatKhau(giaTri) {
    if (giaTri === "") {
      return "Mật khẩu không được để trống";
    }
    if (giaTri.length < 6) {
      return "Mật khẩu phải có ít nhất 6 ký tự";
    }
    return "";
  }

  function kiemTraXacNhan(giaTri) {
    if (giaTri === "") {
      return "Xác nhận mật khẩu không được để trống";
    }
    if (giaTri !== matKhau.value) {
      return "Xác nhận mật khẩu không khớp với mật khẩu";
    }
    return "";
  }

  function datTrangThai(oNhap, oThongBao, loi) {
    oNhap.classList.remove("loi", "ok");
    oThongBao.classList.remove("loi", "ok");
    oNhap.removeAttribute("aria-invalid");
    if (loi) {
      oNhap.classList.add("loi");
      oThongBao.classList.add("loi");
      oThongBao.textContent = "✗ " + loi;
      oNhap.setAttribute("aria-invalid", "true");
      return false;
    }
    oNhap.classList.add("ok");
    oThongBao.classList.add("ok");
    oThongBao.textContent = "✓ Hợp lệ";
    return true;
  }

  /* Không hiện lỗi khi ô còn trống lúc người dùng mới gõ vào (chưa bấm Đăng ký) */
  function kiemTraTruong(oNhap, oThongBao, hamKiemTra, boQuaRong) {
    if (boQuaRong && oNhap.value === "") {
      oNhap.classList.remove("loi", "ok");
      oThongBao.classList.remove("loi", "ok");
      oThongBao.textContent = "";
      oNhap.removeAttribute("aria-invalid");
      return false;
    }
    return datTrangThai(oNhap, oThongBao, hamKiemTra(oNhap.value));
  }

  var tbHoTen = document.getElementById("tb-ho-ten");
  var tbEmail = document.getElementById("tb-email");
  var tbMatKhau = document.getElementById("tb-mat-khau");
  var tbXacNhan = document.getElementById("tb-xac-nhan");

  function kiemTraTatCa() {
    var ok1 = kiemTraTruong(hoTen, tbHoTen, kiemTraHoTen, false);
    var ok2 = kiemTraTruong(email, tbEmail, kiemTraEmail, false);
    var ok3 = kiemTraTruong(matKhau, tbMatKhau, kiemTraMatKhau, false);
    var ok4 = kiemTraTruong(xacNhan, tbXacNhan, kiemTraXacNhan, false);
    return ok1 && ok2 && ok3 && ok4;
  }

  /* Khi người dùng gõ sửa: kiểm tra lại trường đó ngay lập tức */
  hoTen.addEventListener("input", function () {
    kiemTraTruong(hoTen, tbHoTen, kiemTraHoTen, true);
  });

  email.addEventListener("input", function () {
    kiemTraTruong(email, tbEmail, kiemTraEmail, true);
  });

  matKhau.addEventListener("input", function () {
    kiemTraTruong(matKhau, tbMatKhau, kiemTraMatKhau, true);
    // Nếu ô xác nhận đã có nội dung thì kiểm tra lại luôn cho khớp
    if (xacNhan.value !== "") {
      kiemTraTruong(xacNhan, tbXacNhan, kiemTraXacNhan, false);
    }
  });

  xacNhan.addEventListener("input", function () {
    kiemTraTruong(xacNhan, tbXacNhan, kiemTraXacNhan, true);
  });

  formDk.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var cu = formDk.querySelector(".thong-bao-thanh-cong");
    if (cu) {
      cu.remove();
    }
    if (kiemTraTatCa()) {
      var thongBao = document.createElement("p");
      thongBao.className = "thong-bao-thanh-cong";
      thongBao.setAttribute("role", "status");
      thongBao.textContent = "✓ Đăng ký thành công! Dữ liệu hợp lệ đã được gửi.";
      formDk.insertBefore(thongBao, formDk.firstChild);
    } else {
      var dauTien = formDk.querySelector("input.loi");
      if (dauTien) {
        dauTien.focus();
      }
    }
  });
})();
