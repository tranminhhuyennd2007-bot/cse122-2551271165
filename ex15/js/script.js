(function () {
  "use strict";

  const oPhepTinh = document.getElementById("phep-tinh");
  const oKetQua = document.getElementById("ket-qua");
  const banPhim = document.getElementById("ban-phim");

  const TOAN_TU = ["+", "−", "×", "÷", "%"];
  let bieuThuc = "";
  let vuaTinhXong = false;
  let dangLoi = false;

  const laToanTu = (kyTu) => TOAN_TU.includes(kyTu);
  const laChuSo = (kyTu) => kyTu >= "0" && kyTu <= "9";

  function ganChuoi(s) {
    // Cho phép gõ số sau phép "=": bắt đầu biểu thức mới
    if (vuaTinhXong) {
      bieuThuc = "";
      vuaTinhXong = false;
      oPhepTinh.textContent = "";
    }
    bieuThuc += s;
  }

  function themChuSo(so) {
    if (bieuThuc === "0") {
      bieuThuc = so;
      return;
    }
    if (bieuThuc === "−0") {
      bieuThuc = "−" + so;
      return;
    }
    ganChuoi(so);
  }

  function themDauCham() {
    // Không cho phép hai dấu chấm liên tiếp trong cùng một số
    const phanCuoi = bieuThuc.split(/[+−×÷%()]/).pop();
    if (phanCuoi.includes(".")) {
      return;
    }
    const cuoi = bieuThuc.slice(-1);
    if (bieuThuc === "" || laToanTu(cuoi) || cuoi === "(") {
      ganChuoi("0.");
      return;
    }
    ganChuoi(".");
  }

  function themToanTu(op) {
    // Sau khi bấm "=", toán tử mới sẽ tính tiếp trên kết quả vừa có
    if (vuaTinhXong) {
      if (bieuThuc === "" || dangLoi) {
        return;
      }
      vuaTinhXong = false;
      oPhepTinh.textContent = "";
      bieuThuc += op;
      return;
    }
    if (bieuThuc === "") {
      if (op === "−") {
        bieuThuc = "−";
      }
      return;
    }
    const cuoi = bieuThuc.slice(-1);
    if (cuoi === "(") {
      if (op === "−") {
        bieuThuc += op;
      }
      return;
    }
    if (laToanTu(cuoi)) {
      bieuThuc = bieuThuc.slice(0, -1) + op;
      return;
    }
    bieuThuc += op;
  }

  function themNgoac(ngoac) {
    if (vuaTinhXong) {
      vuaTinhXong = false;
      oPhepTinh.textContent = "";
    }
    const cuoi = bieuThuc.slice(-1);
    if (ngoac === "(") {
      if (cuoi !== "" && (laChuSo(cuoi) || cuoi === ")" || cuoi === ".")) {
        bieuThuc += "×(";
      } else {
        bieuThuc += "(";
      }
      return;
    }
    // Dấu ")": chỉ thêm khi số ngoặc mở lớn hơn số ngoặc đóng và biểu thức không kết thúc bằng toán tử/"("
    const soMo = (bieuThuc.match(/\(/g) || []).length;
    const soDong = (bieuThuc.match(/\)/g) || []).length;
    if (soMo > soDong && cuoi !== "" && !laToanTu(cuoi) && cuoi !== "(") {
      bieuThuc += ")";
    }
  }

  function xoaHet() {
    bieuThuc = "";
    vuaTinhXong = false;
    dangLoi = false;
    oPhepTinh.textContent = "";
    oKetQua.classList.remove("loi");
    oKetQua.textContent = "0";
  }

  function dinhDangSo(so) {
    if (!Number.isFinite(so)) {
      return "Không chia được cho 0";
    }
    const lamTron = Math.round((so + Number.EPSILON) * 1e10) / 1e10;
    let chuoi = String(lamTron);
    if (Math.abs(lamTron) >= 1e15) {
      chuoi = lamTron.toExponential(6).replace(/\.?0+e/, "e");
    }
    return chuoi.replace("-", "−");
  }

  /* Máy toán học nhỏ: đọc biểu thức theo thứ tự ưu tiên và không dùng eval() */
  function tachToken(chuoi) {
    const token = [];
    let i = 0;
    while (i < chuoi.length) {
      const c = chuoi.charAt(i);
      if (laChuSo(c) || c === ".") {
        let so = "";
        while (i < chuoi.length && (laChuSo(chuoi.charAt(i)) || chuoi.charAt(i) === ".")) {
          so += chuoi.charAt(i);
          i++;
        }
        token.push({ loai: "so", giaTri: Number(so) });
        continue;
      }
      if (laToanTu(c) || c === "(" || c === ")") {
        token.push({ loai: c });
      }
      i++;
    }
    return token;
  }

  function tinhBieuThuc(chuoi) {
    const token = tachToken(chuoi);
    let viTri = 0;

    function bieuThucCongTru() {
      let giaTri = bieuThucNhanChia();
      while (token[viTri] && (token[viTri].loai === "+" || token[viTri].loai === "−")) {
        const op = token[viTri].loai;
        viTri++;
        const phai = bieuThucNhanChia();
        giaTri = op === "+" ? giaTri + phai : giaTri - phai;
      }
      return giaTri;
    }

    function bieuThucNhanChia() {
      let giaTri = bieuThucDon();
      while (token[viTri] && (token[viTri].loai === "×" || token[viTri].loai === "÷" || token[viTri].loai === "%")) {
        const op = token[viTri].loai;
        viTri++;
        const phai = bieuThucDon();
        if (op === "×") {
          giaTri *= phai;
        } else if (op === "÷") {
          if (phai === 0) {
            throw new Error("Chia cho 0");
          }
          giaTri /= phai;
        } else {
          giaTri %= phai;
        }
      }
      return giaTri;
    }

    function bieuThucDon() {
      const tk = token[viTri];
      if (!tk) {
        throw new Error("Biểu thức chưa đầy đủ");
      }
      if (tk.loai === "−") {
        viTri++;
        return -bieuThucDon();
      }
      if (tk.loai === "+") {
        viTri++;
        return bieuThucDon();
      }
      if (tk.loai === "so") {
        viTri++;
        return tk.giaTri;
      }
      if (tk.loai === "(") {
        viTri++;
        const trongNgoac = bieuThucCongTru();
        if (!token[viTri] || token[viTri].loai !== ")") {
          throw new Error("Thiếu dấu đóng ngoặc");
        }
        viTri++;
        return trongNgoac;
      }
      throw new Error("Biểu thức không hợp lệ");
    }

    if (token.length === 0) {
      throw new Error("Biểu thức trống");
    }
    const ketQua = bieuThucCongTru();
    if (viTri < token.length) {
      throw new Error("Biểu thức không hợp lệ");
    }
    if (!Number.isFinite(ketQua)) {
      throw new Error("Không chia được cho 0");
    }
    return ketQua;
  }

  function hienThiTrongLucNhap() {
    dangLoi = false;
    oKetQua.classList.remove("loi");
    oPhepTinh.textContent = "";
    if (vuaTinhXong) {
      oKetQua.textContent = dinhDangSo(Number(bieuThuc));
    } else if (bieuThuc === "") {
      oKetQua.textContent = "0";
    } else {
      oKetQua.textContent = bieuThuc;
    }
  }

  const coKhoangTrang = (chuoi) =>
    chuoi
      .replace(/×/g, " × ")
      .replace(/÷/g, " ÷ ")
      .replace(/\+/g, " + ")
      .replace(/−/g, " − ")
      .replace(/%/g, " % ")
      .replace(/\s+/g, " ");

  function tinhKetQua() {
    if (bieuThuc === "") {
      return;
    }
    // Tự đóng các ngoặc còn thiếu để tiện cho người dùng
    let soMo = (bieuThuc.match(/\(/g) || []).length;
    const soDong = (bieuThuc.match(/\)/g) || []).length;
    let dayDu = bieuThuc;
    while (soMo > soDong) {
      dayDu += ")";
      soMo--;
    }
    // Bỏ toán tử treo ở cuối
    while (dayDu.length > 0 && laToanTu(dayDu.slice(-1))) {
      dayDu = dayDu.slice(0, -1);
    }
    try {
      const ketQua = tinhBieuThuc(dayDu);
      dangLoi = false;
      oPhepTinh.textContent = coKhoangTrang(dayDu) + " =";
      oKetQua.classList.remove("loi");
      oKetQua.textContent = dinhDangSo(ketQua);
      const ketQuaGon = dinhDangSo(ketQua);
      bieuThuc = ketQuaGon.includes("e") ? "" : ketQuaGon.replace("−", "-");
      vuaTinhXong = true;
    } catch (loi) {
      oPhepTinh.textContent = coKhoangTrang(dayDu);
      oKetQua.classList.add("loi");
      oKetQua.textContent = loi.message;
      bieuThuc = "";
      dangLoi = true;
      vuaTinhXong = true;
    }
  }

  function xuLyPhim(chucNang) {
    if (chucNang === "clear") {
      xoaHet();
      return;
    }
    if (chucNang === "equals") {
      tinhKetQua();
      return;
    }
    if (laChuSo(chucNang)) {
      themChuSo(chucNang);
    } else if (chucNang === ".") {
      themDauCham();
    } else if (chucNang === "(" || chucNang === ")") {
      themNgoac(chucNang);
    } else if (laToanTu(chucNang)) {
      themToanTu(chucNang);
    } else {
      return;
    }
    hienThiTrongLucNhap();
  }

  const PHIM_THEO_MA = {
    "+": "+",
    "-": "−",
    "*": "×",
    x: "×",
    X: "×",
    "/": "÷",
    "%": "%",
    "(": "(",
    ")": ")",
    ".": ".",
    ",": ".",
    "=": "equals",
    Enter: "equals",
    Escape: "clear",
    c: "clear",
    C: "clear",
    Delete: "clear"
  };

  banPhim.addEventListener("click", (event) => {
    const nut = event.target.closest("button.nut");
    if (!nut) {
      return;
    }
    xuLyPhim(nut.dataset.action || nut.dataset.value);
  });

  document.addEventListener("keydown", (event) => {
    const phim = event.key;
    if (phim === "Backspace") {
      if (vuaTinhXong) {
        xoaHet();
        return;
      }
      bieuThuc = bieuThuc.slice(0, -1);
      hienThiTrongLucNhap();
      return;
    }
    const chucNang = laChuSo(phim) ? phim : PHIM_THEO_MA[phim] || "";
    if (chucNang) {
      // Chặn hành vi mặc định (ví dụ "/" mở tìm kiếm nhanh, Enter kích hoạt nút đang focus)
      event.preventDefault();
      xuLyPhim(chucNang);
    }
  });

  xoaHet();
})();
