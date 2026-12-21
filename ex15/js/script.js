(function () {
  "use strict";

  var oPhepTinh = document.getElementById("phep-tinh");
  var oKetQua = document.getElementById("ket-qua");
  var banPhim = document.getElementById("ban-phim");

  var bieuThuc = "";
  var vuaTinhXong = false;
  var TOAN_TU = ["+", "−", "×", "÷", "%"];

  function laToanTu(kyTu) {
    return TOAN_TU.indexOf(kyTu) !== -1;
  }

  function laChuSo(kyTu) {
    return kyTu >= "0" && kyTu <= "9";
  }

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
    var phanCuoi = bieuThuc.split(/[+−×÷%()]/).pop();
    if (phanCuoi.indexOf(".") !== -1) {
      return;
    }
    if (bieuThuc === "" || laToanTu(bieuThuc.charAt(bieuThuc.length - 1)) || bieuThuc.charAt(bieuThuc.length - 1) === "(") {
      ganChuoi("0.");
      return;
    }
    ganChuoi(".");
  }

  function themToanTu(op) {
    // Sau khi bấm "=", toán tử mới sẽ tính tiếp trên kết quả vừa có
    if (vuaTinhXong) {
      if (bieuThuc === "" || bieuThuc.indexOf("e") !== -1 || bieuThuc.indexOf("Không") !== -1) {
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
    var cuoi = bieuThuc.charAt(bieuThuc.length - 1);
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
    if (ngoac === "(") {
      var cuoi1 = bieuThuc.charAt(bieuThuc.length - 1);
      if (cuoi1 !== "" && (laChuSo(cuoi1) || cuoi1 === ")" || cuoi1 === ".")) {
        bieuThuc += "×(";
      } else {
        bieuThuc += "(";
      }
      return;
    }
    // Dấu ")": chỉ thêm khi số ngoặc mở lớn hơn số ngoặc đóng và biểu thức không kết thúc bằng toán tử/"("
    var mo = (bieuThuc.match(/\(/g) || []).length;
    var dong = (bieuThuc.match(/\)/g) || []).length;
    var cuoi2 = bieuThuc.charAt(bieuThuc.length - 1);
    if (mo > dong && cuoi2 !== "" && !laToanTu(cuoi2) && cuoi2 !== "(") {
      bieuThuc += ")";
    }
  }

  function xoaHet() {
    bieuThuc = "";
    vuaTinhXong = false;
    oPhepTinh.textContent = "";
    oKetQua.classList.remove("loi");
    oKetQua.textContent = "0";
  }

  function dinhDangSo(so) {
    if (!isFinite(so)) {
      return "Không chia được cho 0";
    }
    var lamTron = Math.round((so + Number.EPSILON) * 1e10) / 1e10;
    var chuoi = String(lamTron);
    if (Math.abs(lamTron) >= 1e15) {
      chuoi = lamTron.toExponential(6).replace(/\.?0+e/, "e");
    }
    return chuoi.replace("-", "−");
  }

  /* Máy toán học nhỏ: đọc biểu thức theo thứ tự ưu tiên và không dùng eval() */
  function tachToken(chuoi) {
    var token = [];
    var i = 0;
    while (i < chuoi.length) {
      var c = chuoi.charAt(i);
      if (laChuSo(c) || c === ".") {
        var so = "";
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
    var token = tachToken(chuoi);
    var viTri = 0;

    function bieuThucCongTru() {
      var giaTri = bieuThucNhanChia();
      while (token[viTri] && (token[viTri].loai === "+" || token[viTri].loai === "−")) {
        var op = token[viTri].loai;
        viTri++;
        var phai = bieuThucNhanChia();
        giaTri = op === "+" ? giaTri + phai : giaTri - phai;
      }
      return giaTri;
    }

    function bieuThucNhanChia() {
      var giaTri = bieuThucDon();
      while (token[viTri] && (token[viTri].loai === "×" || token[viTri].loai === "÷" || token[viTri].loai === "%")) {
        var op = token[viTri].loai;
        viTri++;
        var phai = bieuThucDon();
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
      var tk = token[viTri];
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
        var trongNgoac = bieuThucCongTru();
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
    var ketQua = bieuThucCongTru();
    if (viTri < token.length) {
      throw new Error("Biểu thức không hợp lệ");
    }
    if (!isFinite(ketQua)) {
      throw new Error("Không chia được cho 0");
    }
    return ketQua;
  }

  function hienThiTrongLucNhap() {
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

  function coKhoangTrang(chuoi) {
    return chuoi
      .replace(/×/g, " × ")
      .replace(/÷/g, " ÷ ")
      .replace(/\+/g, " + ")
      .replace(/−/g, " − ")
      .replace(/%/g, " % ")
      .replace(/\s+/g, " ");
  }

  function tinhKetQua() {
    if (bieuThuc === "") {
      return;
    }
    // Tự đóng các ngoặc còn thiếu để tiện cho người dùng
    var mo = (bieuThuc.match(/\(/g) || []).length;
    var dong = (bieuThuc.match(/\)/g) || []).length;
    var dayDu = bieuThuc;
    while (mo > dong) {
      dayDu += ")";
      dong++;
    }
    // Bỏ toán tử treo ở cuối
    while (dayDu.length > 0 && laToanTu(dayDu.charAt(dayDu.length - 1))) {
      dayDu = dayDu.slice(0, -1);
    }
    try {
      var ketQua = tinhBieuThuc(dayDu);
      oPhepTinh.textContent = coKhoangTrang(dayDu) + " =";
      oKetQua.classList.remove("loi");
      oKetQua.textContent = dinhDangSo(ketQua);
      var ketQuaGon = dinhDangSo(ketQua);
      bieuThuc = ketQuaGon.indexOf("e") === -1 ? ketQuaGon.replace("−", "-") : "";
      vuaTinhXong = true;
    } catch (loi) {
      oPhepTinh.textContent = coKhoangTrang(dayDu);
      oKetQua.classList.add("loi");
      oKetQua.textContent = loi.message;
      bieuThuc = "";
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

  banPhim.addEventListener("click", function (event) {
    var nut = event.target.closest("button.nut");
    if (!nut) {
      return;
    }
    if (nut.dataset.action) {
      xuLyPhim(nut.dataset.action);
    } else {
      xuLyPhim(nut.dataset.value);
    }
  });

  document.addEventListener("keydown", function (event) {
    var phim = event.key;
    var chucNang = "";
    if (phim >= "0" && phim <= "9") {
      chucNang = phim;
    } else if (phim === "." || phim === ",") {
      chucNang = ".";
    } else if (phim === "+") {
      chucNang = "+";
    } else if (phim === "-") {
      chucNang = "−";
    } else if (phim === "*" || phim.toLowerCase() === "x") {
      chucNang = "×";
    } else if (phim === "/") {
      chucNang = "÷";
    } else if (phim === "%") {
      chucNang = "%";
    } else if (phim === "(" || phim === ")") {
      chucNang = phim;
    } else if (phim === "Enter" || phim === "=") {
      chucNang = "equals";
    } else if (phim === "Escape" || phim === "c" || phim === "C" || phim === "Delete") {
      chucNang = "clear";
    } else if (phim === "Backspace") {
      if (vuaTinhXong) {
        xoaHet();
        return;
      }
      bieuThuc = bieuThuc.slice(0, -1);
      hienThiTrongLucNhap();
      return;
    }
    if (chucNang) {
      // Chặn hành vi mặc định (ví dụ "/" mở tìm kiếm nhanh, Enter kích hoạt nút đang focus)
      event.preventDefault();
      xuLyPhim(chucNang);
    }
  });

  xoaHet();
})();
