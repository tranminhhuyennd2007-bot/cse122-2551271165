(function () {
  "use strict";

  const KY_QUAN = [
    {
      stt: 1,
      ten: "Vịnh Hạ Long",
      anh: "images/1-vinh-ha-long.jpg",
      moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
    },
    {
      stt: 2,
      ten: "Hang Sơn Đoòng",
      anh: "images/2-son-doong.jpg",
      moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình."
    },
    {
      stt: 3,
      ten: "Thác Bản Giốc",
      anh: "images/3-thac-ban-gioc.jpg",
      moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng."
    },
    {
      stt: 4,
      ten: "Fansipan",
      anh: "images/4-fansipan.jpg",
      moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai."
    },
    {
      stt: 5,
      ten: "Đồng bằng sông Cửu Long",
      anh: "images/5-mekong.jpg",
      moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam."
    },
    {
      stt: 6,
      ten: "Động Phong Nha",
      anh: "images/6-phong-nha.jpg",
      moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới."
    }
  ];

  const luoi = document.getElementById("luoi-ky-quan");
  if (!luoi) {
    return;
  }

  const taoAnh = (kq) => {
    const anh = document.createElement("img");
    anh.src = kq.anh;
    anh.alt = kq.ten;
    anh.width = 1024;
    anh.height = 150;
    anh.loading = "lazy";
    anh.decoding = "async";
    return anh;
  };

  const taoPhanChu = (kq) => {
    const noiDung = document.createElement("div");
    noiDung.className = "noi-dung";

    const tieuDe = document.createElement("h2");
    tieuDe.textContent = `${kq.stt}. ${kq.ten}`;

    const moTa = document.createElement("p");
    moTa.textContent = kq.moTa;

    noiDung.append(tieuDe, moTa);
    return noiDung;
  };

  const taoThe = (kq) => {
    const the = document.createElement("article");
    the.className = "the";
    the.append(taoAnh(kq), taoPhanChu(kq));
    return the;
  };

  luoi.replaceChildren(...KY_QUAN.map(taoThe));
})();
