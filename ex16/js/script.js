(function () {
  "use strict";

  var danhSach = document.getElementById("danh-sach");
  var formThem = document.getElementById("form-them");
  var oNhapViec = document.getElementById("o-nhap-viec");
  var thongKe = document.getElementById("thong-ke");

  /* Mảng trạng thái công việc */
  var congViec = [
    { id: 1, ten: "Đọc chương HTML5 cơ bản", xong: true },
    { id: 2, ten: "Làm bài tập CSS Grid", xong: false },
    { id: 3, ten: "Quay video OBS nộp bài", xong: false }
  ];
  var idTiepTheo = 4;

  function demChuaXong() {
    return congViec.filter(function (viec) {
      return !viec.xong;
    }).length;
  }

  function capNhatThongKe() {
    thongKe.textContent = "Còn " + demChuaXong() + " việc chưa hoàn thành";
  }

  function taoDong(viec) {
    var li = document.createElement("li");
    li.dataset.id = String(viec.id);
    if (viec.xong) {
      li.className = "done";
    }

    var oKiem = document.createElement("button");
    oKiem.type = "button";
    oKiem.className = "o-kiem";
    oKiem.setAttribute("aria-pressed", viec.xong ? "true" : "false");
    oKiem.setAttribute("aria-label", (viec.xong ? "Bỏ đánh dấu hoàn thành: " : "Đánh dấu hoàn thành: ") + viec.ten);

    var tick = document.createElement("span");
    tick.className = "dau-tick";
    tick.setAttribute("aria-hidden", "true");
    oKiem.appendChild(tick);

    var tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;
    tenViec.title = "Nhấp đúp để sửa";

    var nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";
    nutXoa.setAttribute("aria-label", "Xoá: " + viec.ten);

    li.appendChild(oKiem);
    li.appendChild(tenViec);
    li.appendChild(nutXoa);
    return li;
  }

  function veDanhSach() {
    danhSach.innerHTML = "";
    if (congViec.length === 0) {
      var trong = document.createElement("li");
      trong.className = "trong";
      trong.textContent = "Danh sách trống — hãy thêm việc mới!";
      danhSach.appendChild(trong);
    } else {
      congViec.forEach(function (viec) {
        danhSach.appendChild(taoDong(viec));
      });
    }
    capNhatThongKe();
  }

  function timViec(id) {
    var ketQua = null;
    congViec.forEach(function (viec) {
      if (viec.id === id) {
        ketQua = viec;
      }
    });
    return ketQua;
  }

  function themViec(ten) {
    congViec.push({ id: idTiepTheo, ten: ten, xong: false });
    idTiepTheo++;
    veDanhSach();
  }

  function batTatHoanThanh(id) {
    var viec = timViec(id);
    if (!viec) {
      return;
    }
    viec.xong = !viec.xong;
    veDanhSach();
  }

  function xoaViec(id) {
    congViec = congViec.filter(function (viec) {
      return viec.id !== id;
    });
    veDanhSach();
  }

  function suaViec(li, tenViec) {
    var id = Number(li.dataset.id);
    var viec = timViec(id);
    if (!viec) {
      return;
    }
    var oSua = document.createElement("input");
    oSua.type = "text";
    oSua.value = viec.ten;
    oSua.maxLength = 120;
    oSua.setAttribute("aria-label", "Sửa tên công việc");

    var khungSua = document.createElement("span");
    khungSua.className = "ten-viec nhap-viec";
    khungSua.appendChild(oSua);
    li.replaceChild(khungSua, tenViec);
    oSua.focus();
    oSua.select();

    function ketThucSua(luu) {
      if (luu) {
        var moi = oSua.value.trim();
        if (moi) {
          viec.ten = moi;
        }
      }
      veDanhSach();
    }

    oSua.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter") {
        ev.preventDefault();
        ketThucSua(true);
      } else if (ev.key === "Escape") {
        ketThucSua(false);
      }
    });
    oSua.addEventListener("blur", function () {
      ketThucSua(true);
    });
  }

  /* ===== Sự kiện ===== */
  formThem.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var ten = oNhapViec.value.trim().replace(/\s+/g, " ");
    if (!ten) {
      formThem.classList.add("loi");
      oNhapViec.focus();
      return;
    }
    formThem.classList.remove("loi");
    themViec(ten);
    oNhapViec.value = "";
    oNhapViec.focus();
  });

  oNhapViec.addEventListener("input", function () {
    if (oNhapViec.value.trim()) {
      formThem.classList.remove("loi");
    }
  });

  danhSach.addEventListener("click", function (ev) {
    var nutXoa = ev.target.closest("button.nut-xoa");
    if (nutXoa) {
      xoaViec(Number(nutXoa.closest("li").dataset.id));
      return;
    }
    var oKiem = ev.target.closest("button.o-kiem");
    if (oKiem) {
      batTatHoanThanh(Number(oKiem.closest("li").dataset.id));
      return;
    }
    var tenViec = ev.target.closest(".ten-viec");
    if (tenViec && !tenViec.classList.contains("nhap-viec")) {
      batTatHoanThanh(Number(tenViec.closest("li").dataset.id));
    }
  });

  danhSach.addEventListener("dblclick", function (ev) {
    var tenViec = ev.target.closest(".ten-viec");
    if (tenViec && !tenViec.classList.contains("nhap-viec")) {
      suaViec(tenViec.closest("li"), tenViec);
    }
  });

  veDanhSach();
  oNhapViec.value = "Hoàn thành bài tập Lập trình Web";
})();
