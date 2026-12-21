(function () {
  "use strict";

  const danhSach = document.getElementById("danh-sach");
  const formThem = document.getElementById("form-them");
  const oNhapViec = document.getElementById("o-nhap-viec");
  const thongKe = document.getElementById("thong-ke");

  /* Mảng trạng thái công việc */
  let congViec = [
    { id: 1, ten: "Đọc chương HTML5 cơ bản", xong: true },
    { id: 2, ten: "Làm bài tập CSS Grid", xong: false },
    { id: 3, ten: "Quay video OBS nộp bài", xong: false }
  ];
  let idTiepTheo = 4;

  const demChuaXong = () => congViec.filter((viec) => !viec.xong).length;

  function capNhatThongKe() {
    thongKe.textContent = `Còn ${demChuaXong()} việc chưa hoàn thành`;
  }

  function taoNut(className, textContent, ariaLabel) {
    const nut = document.createElement("button");
    nut.type = "button";
    nut.className = className;
    if (textContent !== null) {
      nut.textContent = textContent;
    }
    if (ariaLabel) {
      nut.setAttribute("aria-label", ariaLabel);
    }
    return nut;
  }

  function taoDong(viec) {
    const li = document.createElement("li");
    li.dataset.id = String(viec.id);
    if (viec.xong) {
      li.className = "done";
    }

    const oKiem = taoNut("o-kiem", null, (viec.xong ? "Bỏ đánh dấu hoàn thành: " : "Đánh dấu hoàn thành: ") + viec.ten);
    oKiem.setAttribute("aria-pressed", viec.xong ? "true" : "false");

    const tick = document.createElement("span");
    tick.className = "dau-tick";
    tick.setAttribute("aria-hidden", "true");
    oKiem.appendChild(tick);

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;
    tenViec.title = "Nhấp đúp để sửa";

    const nutXoa = taoNut("nut-xoa", "Xoá", "Xoá: " + viec.ten);

    li.append(oKiem, tenViec, nutXoa);
    return li;
  }

  function veDanhSach() {
    const dong = congViec.length === 0
      ? [Object.assign(document.createElement("li"), { className: "trong", textContent: "Danh sách trống — hãy thêm việc mới!" })]
      : congViec.map(taoDong);
    danhSach.replaceChildren(...dong);
    capNhatThongKe();
  }

  const timViec = (id) => congViec.find((viec) => viec.id === id) || null;

  function themViec(ten) {
    congViec.push({ id: idTiepTheo, ten, xong: false });
    idTiepTheo++;
    veDanhSach();
  }

  function batTatHoanThanh(id) {
    const viec = timViec(id);
    if (!viec) {
      return;
    }
    viec.xong = !viec.xong;
    veDanhSach();
  }

  function xoaViec(id) {
    congViec = congViec.filter((viec) => viec.id !== id);
    veDanhSach();
  }

  function suaViec(li, tenViec) {
    const viec = timViec(Number(li.dataset.id));
    if (!viec) {
      return;
    }
    const oSua = document.createElement("input");
    oSua.type = "text";
    oSua.value = viec.ten;
    oSua.maxLength = 120;
    oSua.setAttribute("aria-label", "Sửa tên công việc");

    const khungSua = document.createElement("span");
    khungSua.className = "ten-viec nhap-viec";
    khungSua.appendChild(oSua);
    li.replaceChild(khungSua, tenViec);
    oSua.focus();
    oSua.select();

    let daXong = false;
    const ketThucSua = (luu) => {
      if (daXong) {
        return;
      }
      daXong = true;
      const moi = oSua.value.trim();
      if (luu && moi) {
        viec.ten = moi;
      }
      veDanhSach();
    };

    oSua.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") {
        ev.preventDefault();
        ketThucSua(true);
      } else if (ev.key === "Escape") {
        ketThucSua(false);
      }
    });
    oSua.addEventListener("blur", () => ketThucSua(true));
  }

  /* ===== Sự kiện ===== */
  formThem.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const ten = oNhapViec.value.trim().replace(/\s+/g, " ");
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

  oNhapViec.addEventListener("input", () => {
    if (oNhapViec.value.trim()) {
      formThem.classList.remove("loi");
    }
  });

  const layTenViec = (target) => {
    const tenViec = target.closest(".ten-viec");
    return tenViec && !tenViec.classList.contains("nhap-viec") ? tenViec : null;
  };

  let henClick = null;

  danhSach.addEventListener("click", (ev) => {
    const li = ev.target.closest("li");
    if (!li || li.classList.contains("trong")) {
      return;
    }
    if (ev.target.closest("button.nut-xoa")) {
      xoaViec(Number(li.dataset.id));
      return;
    }
    /* Hoãn phản hồi click một chút để nhấp đúp không bị đổi trạng thái hai lần */
    const hen = { li };
    henClick = hen;
    window.setTimeout(() => {
      if (henClick === hen) {
        henClick = null;
        batTatHoanThanh(Number(li.dataset.id));
      }
    }, 260);
  });

  danhSach.addEventListener("dblclick", (ev) => {
    const tenViec = layTenViec(ev.target);
    if (!tenViec) {
      return;
    }
    henClick = null;
    suaViec(tenViec.closest("li"), tenViec);
  });

  veDanhSach();
})();
