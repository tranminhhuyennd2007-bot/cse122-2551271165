(function () {
  "use strict";

  const congGat = document.getElementById("cong-gat");
  const ghiChu = document.getElementById("ghi-chu");

  function capNhat(cheDoToi) {
    document.body.classList.toggle("toi", cheDoToi);
    congGat.setAttribute("aria-checked", String(cheDoToi));
    congGat.setAttribute("aria-label", cheDoToi ? "Tắt chế độ tối" : "Bật chế độ tối");
    ghiChu.textContent = cheDoToi
      ? "Đây là giao diện ở chế độ TỐI (đang bật)."
      : "Đây là giao diện ở chế độ SÁNG (đang tắt).";
  }

  congGat.addEventListener("click", () => {
    capNhat(!document.body.classList.contains("toi"));
  });
})();
