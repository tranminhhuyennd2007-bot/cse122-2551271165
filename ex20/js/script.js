(function () {
  "use strict";

  const anh = document.getElementById("anh-hoa-hong");
  const cacNut = document.querySelectorAll(".nut.hieu-ung");
  const LOP_HIEU_UNG = "hieu-ung-";

  function chonHieuUng(nut) {
    const ten = nut.dataset.hieuUng;
    if (!ten) {
      return;
    }

    cacNut.forEach((n) => {
      const dangChon = n === nut;
      n.classList.toggle("active", dangChon);
      n.setAttribute("aria-pressed", String(dangChon));
    });

    Array.from(anh.classList)
      .filter((lop) => lop.startsWith(LOP_HIEU_UNG))
      .forEach((lop) => anh.classList.remove(lop));

    anh.classList.add(LOP_HIEU_UNG + ten);
  }

  cacNut.forEach((nut) => {
    nut.addEventListener("click", () => chonHieuUng(nut));
  });
})();
