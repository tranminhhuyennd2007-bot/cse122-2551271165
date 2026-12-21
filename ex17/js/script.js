(function () {
  "use strict";

  const formDk = document.getElementById("form-dk");
  const hoTen = document.getElementById("ho-ten");
  const email = document.getElementById("email");
  const matKhau = document.getElementById("mat-khau");
  const xacNhan = document.getElementById("xac-nhan");
  const tbHoTen = document.getElementById("tb-ho-ten");
  const tbEmail = document.getElementById("tb-email");
  const tbMatKhau = document.getElementById("tb-mat-khau");
  const tbXacNhan = document.getElementById("tb-xac-nhan");

  const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/;

  /* Mỗi hàm kiểm tra trả về chuỗi lỗi, hoặc "" nếu hợp lệ */
  function kiemTraHoTen(giaTri) {
    const ten = giaTri.trim();
    if (ten === "") {
      return "Họ và tên không được để trống";
    }
    if (ten.length < 2) {
      return "Họ và tên phải có ít nhất 2 ký tự";
    }
    return "";
  }

  function kiemTraEmail(giaTri) {
    const mail = giaTri.trim();
    if (mail === "") {
      return "Email không được để trống";
    }
    const viTriAt = mail.indexOf("@");
    if (viTriAt === -1) {
      return "Email không hợp lệ (thiếu ký tự @)";
    }
    if (mail.indexOf("@", viTriAt + 1) !== -1) {
      return "Email không hợp lệ (có nhiều ký tự @)";
    }
    const tenTruoc = mail.slice(0, viTriAt);
    const tenMien = mail.slice(viTriAt + 1);
    if (tenTruoc === "") {
      return "Email không hợp lệ (thiếu tên người dùng)";
    }
    if (tenMien === "") {
      return "Email không hợp lệ (thiếu tên miền)";
    }
    if (tenMien.includes(".") === false || /(^\.)|(\.$)|(\.\.)/.test(tenMien)) {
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

  const kiemTraTatCa = () =>
    [
      kiemTraTruong(hoTen, tbHoTen, kiemTraHoTen, false),
      kiemTraTruong(email, tbEmail, kiemTraEmail, false),
      kiemTraTruong(matKhau, tbMatKhau, kiemTraMatKhau, false),
      kiemTraTruong(xacNhan, tbXacNhan, kiemTraXacNhan, false)
    ].every(Boolean);

  /* Khi người dùng gõ sửa: kiểm tra lại trường đó ngay lập tức */
  hoTen.addEventListener("input", () => kiemTraTruong(hoTen, tbHoTen, kiemTraHoTen, true));
  email.addEventListener("input", () => kiemTraTruong(email, tbEmail, kiemTraEmail, true));

  matKhau.addEventListener("input", () => {
    kiemTraTruong(matKhau, tbMatKhau, kiemTraMatKhau, true);
    // Nếu ô xác nhận đã có nội dung thì kiểm tra lại luôn cho khớp
    if (xacNhan.value !== "") {
      kiemTraTruong(xacNhan, tbXacNhan, kiemTraXacNhan, false);
    }
  });

  xacNhan.addEventListener("input", () => kiemTraTruong(xacNhan, tbXacNhan, kiemTraXacNhan, true));

  formDk.addEventListener("submit", (ev) => {
    ev.preventDefault();
    formDk.querySelector(".thong-bao-thanh-cong")?.remove();
    if (kiemTraTatCa()) {
      const thongBao = document.createElement("p");
      thongBao.className = "thong-bao-thanh-cong";
      thongBao.setAttribute("role", "status");
      thongBao.textContent = "✓ Đăng ký thành công! Dữ liệu hợp lệ đã được gửi.";
      formDk.prepend(thongBao);
    } else {
      formDk.querySelector("input.loi")?.focus();
    }
  });
})();
