(function () {
  "use strict";

  var form = document.getElementById("frmClb");
  var ketQua = document.getElementById("ketQua");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      ketQua.classList.add("d-none");
      return;
    }

    var hoTen = form.hoTen.value.trim();
    var maSv = form.maSv.value.trim();
    var lop = form.lop.value;
    var kyNang = form.querySelector('input[name="kn"]:checked').value;

    ketQua.textContent =
      "Đăng ký thành công: " + hoTen + " (" + maSv + " - " + lop + ") | Kỹ năng: " + kyNang;
    ketQua.classList.remove("d-none");
  });

  form.addEventListener("reset", function () {
    ketQua.classList.add("d-none");
    ketQua.textContent = "";
  });
})();
