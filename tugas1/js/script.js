document.addEventListener("DOMContentLoaded", function () {
  const pageId = document.body.id;

  // Fungsi untuk memeriksa otentikasi
  const checkAuth = () => {
    const user = sessionStorage.getItem("currentUser");
    if (!user && pageId !== "login-page") {
      window.location.href = "index.html";
    }
    return JSON.parse(user);
  };

  // Fungsi logout
  const logout = () => {
    sessionStorage.removeItem("currentUser");
    window.location.href = "index.html";
  };

  // Fungsi untuk membuat menu navigasi berdasarkan peran
  const generateNavMenu = (role) => {
    const menuContainer = document.getElementById("nav-menu");
    if (!menuContainer) return;

    let menuItems = `
            <a href="dashboard.html" class="nav-link">
                <i class="fas fa-home"></i><span>Dashboard</span>
            </a>
        `;

    const allMenus = {
      "UPBJJ-UT": `
                <a href="stok.html" class="nav-link">
                    <i class="fas fa-book"></i><span>Informasi Bahan Ajar</span>
                </a>
                <a href="tracking.html" class="nav-link">
                    <i class="fas fa-truck"></i><span>Tracking Pengiriman</span>
                </a>
            `,
      Puslaba: `
                <a href="stok.html" class="nav-link">
                    <i class="fas fa-book"></i><span>Informasi Bahan Ajar</span>
                </a>
                <a href="laporan.html" class="nav-link">
                    <i class="fas fa-chart-line"></i><span>Laporan</span>
                </a>
            `,
      Fakultas: `
                <a href="stok.html" class="nav-link">
                    <i class="fas fa-book"></i><span>Informasi Bahan Ajar</span>
                </a>
                 <a href="#" class="nav-link">
                    <i class="fas fa-history"></i><span>Histori Transaksi</span>
                </a>
            `,
      Administrator: `
                 <a href="users.html" class="nav-link">
                    <i class="fas fa-user-cog"></i><span>Kelola Pengguna</span>
                 </a>
                 <a href="stok.html" class="nav-link">
                    <i class="fas fa-book"></i><span>Informasi Bahan Ajar</span>
                </a>
                <a href="tracking.html" class="nav-link">
                    <i class="fas fa-truck"></i><span>Tracking Pengiriman</span>
                </a>
                <a href="laporan.html" class="nav-link">
                    <i class="fas fa-chart-line"></i><span>Laporan</span>
                </a>
                <a href="#" class="nav-link">
                    <i class="fas fa-history"></i><span>Histori Transaksi</span>
                </a>
            `,
    };

    menuItems += allMenus[role] || "";
    menuContainer.innerHTML = menuItems;

    // Set active link
    const currentPath = window.location.pathname.split("/").pop();
    document.querySelectorAll(".nav-link").forEach((link) => {
      if (link.getAttribute("href") === currentPath) {
        link.classList.add("active");
      }
    });
  };

  // Fungsi untuk merender konten dashboard berdasarkan peran pengguna
  const renderDashboardContent = (user) => {
    const dashboardContainer = document.getElementById("dashboard-content");
    if (!dashboardContainer) return;

    let contentHTML = "";

    switch (user.role) {
      case "Administrator":
        contentHTML = `
                    <a href="users.html" class="dashboard-card">
                        <i class="fas fa-users icon"></i>
                        <div class="info">
                            <h4>Total Pengguna</h4>
                            <p>${dataPengguna.length}</p>
                        </div>
                    </a>
                    <div class="dashboard-card">
                        <i class="fas fa-book icon"></i>
                        <div class="info">
                            <h4>Total Bahan Ajar</h4>
                            <p>${dataBahanAjar.length}</p>
                        </div>
                    </div>
                     <a href="tracking.html" class="dashboard-card">
                        <i class="fas fa-truck icon"></i>
                        <div class="info">
                            <h4>Lacak Pengiriman</h4>
                            <p>${Object.keys(dataTracking).length} DO</p>
                        </div>
                    </a>
                     <a href="laporan.html" class="dashboard-card">
                        <i class="fas fa-chart-line icon"></i>
                        <div class="info">
                            <h4>Lihat Laporan</h4>
                            <p>Sistem</p>
                        </div>
                    </a>
                `;
        break;

      case "UPBJJ-UT":
        contentHTML = `
                    <div class="dashboard-welcome-card">
                        <h3>Dashboard UPBJJ-UT</h3>
                        <p>Anda bertugas melayani mahasiswa di wilayah UPBJJ untuk pemesanan buku, mengecek ketersediaan, dan mengoordinasikan pengiriman.</p>
                    </div>
                    <a href="stok.html" class="dashboard-card">
                        <i class="fas fa-book icon"></i>
                        <div class="info">
                            <h4>Lihat & Kelola</h4>
                            <p>Stok Bahan Ajar</p>
                        </div>
                    </a>
                     <a href="tracking.html" class="dashboard-card">
                        <i class="fas fa-truck icon"></i>
                        <div class="info">
                            <h4>Lacak Status</h4>
                            <p>Pengiriman</p>
                        </div>
                    </a>
                `;
        break;

      case "Puslaba":
        contentHTML = `
                    <div class="dashboard-welcome-card">
                        <h3>Dashboard Puslaba</h3>
                        <p>Anda bertanggung jawab mengelola stok buku pusat, memonitor distribusi, dan menjadi pusat informasi katalog dan pemesanan.</p>
                    </div>
                    <a href="stok.html" class="dashboard-card">
                        <i class="fas fa-warehouse icon"></i>
                        <div class="info">
                            <h4>Monitor & Atur</h4>
                            <p>Stok Pusat</p>
                        </div>
                    </a>
                     <a href="laporan.html" class="dashboard-card">
                        <i class="fas fa-chart-pie icon"></i>
                        <div class="info">
                            <h4>Lihat Laporan</h4>
                            <p>Distribusi</p>
                        </div>
                    </a>
                `;
        break;

      case "Fakultas":
        contentHTML = `
                    <div class="dashboard-welcome-card">
                        <h3>Dashboard Fakultas</h3>
                        <p>Peran Anda adalah merekomendasikan buku yang dibutuhkan untuk program studi dan mengatur prioritas pemesanan sesuai kebutuhan akademik.</p>
                    </div>
                    <a href="stok.html" class="dashboard-card">
                        <i class="fas fa-search icon"></i>
                        <div class="info">
                            <h4>Cari & Rekomendasikan</h4>
                            <p>Bahan Ajar</p>
                        </div>
                    </a>
                     <a href="#" class="dashboard-card">
                        <i class="fas fa-history icon"></i>
                        <div class="info">
                            <h4>Lihat Riwayat</h4>
                            <p>Transaksi</p>
                        </div>
                    </a>
                `;
        break;

      default:
        contentHTML = `
                    <div class="dashboard-welcome-card">
                        <h3>Selamat Datang di SITTA</h3>
                        <p>Gunakan menu di samping untuk memulai.</p>
                    </div>
                 `;
    }
    dashboardContainer.innerHTML = contentHTML;
  };

  // Logika untuk halaman yang memerlukan otentikasi
  if (pageId !== "login-page") {
    const user = checkAuth();
    if (user) {
      generateNavMenu(user.role);
      const userInfo = document.getElementById("user-info");
      if (
        userInfo &&
        (pageId === "stok-page" ||
          pageId === "tracking-page" ||
          pageId === "detail-stok-page" ||
          pageId === "user-page" ||
          pageId === "laporan-page")
      ) {
        userInfo.textContent = `Login sebagai ${user.nama} (${user.role})`;
      }

      const logoutBtn = document.getElementById("logout-btn");
      if (logoutBtn) logoutBtn.addEventListener("click", logout);
    }
  }

  // --- LOGIKA PER HALAMAN ---

  // Halaman Login
  if (pageId === "login-page") {
    const loginForm = document.getElementById("login-form");
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = e.target.email.value;
      const password = e.target.password.value;

      const user = dataPengguna.find(
        (u) => u.email === email && u.password === password,
      );

      if (user) {
        sessionStorage.setItem("currentUser", JSON.stringify(user));
        Swal.fire({
          icon: "success",
          title: "Login Berhasil!",
          text: `Selamat datang kembali, ${user.nama}`,
          timer: 2000,
          showConfirmButton: false,
        }).then(() => {
          window.location.href = "dashboard.html";
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Login Gagal",
          text: "Email atau password yang Anda masukkan salah.",
        });
      }
    });

    document
      .getElementById("forgot-password-btn")
      .addEventListener("click", () => {
        Swal.fire({
          title: "Lupa Password",
          text: "Silakan hubungi administrator untuk mereset password Anda.",
          icon: "info",
        });
      });

    document.getElementById("register-btn").addEventListener("click", () => {
      Swal.fire({
        title: "Daftar Akun Baru",
        text: "Fitur pendaftaran saat ini belum tersedia. Silakan hubungi admin.",
        icon: "info",
      });
    });
  }

  // Halaman Dashboard
  if (pageId === "dashboard-page") {
    const user = checkAuth();
    if (!user) return;

    const greetingMainEl = document.getElementById("greeting-main");
    const greetingLocationEl = document.getElementById("greeting-location");

    const hour = new Date().getHours();
    let greetingText = "Selamat Datang";
    if (hour < 12) {
      greetingText = "Selamat Pagi";
    } else if (hour < 18) {
      greetingText = "Selamat Siang";
    } else {
      greetingText = "Selamat Malam";
    }

    greetingMainEl.textContent = `${greetingText}, ${user.nama}`;
    greetingLocationEl.textContent = `Lokasi: ${user.lokasi}`;

    renderDashboardContent(user);
  }

  // Halaman Tracking
  if (pageId === "tracking-page") {
    const trackingForm = document.getElementById("tracking-form");
    const resultsContainer = document.getElementById("tracking-results");

    trackingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const doNumber = document.getElementById("do-number").value;
      const data = dataTracking[doNumber];

      if (data) {
        let perjalananHTML = data.perjalanan
          .map(
            (item) => `
                    <li>
                        <div class="dot"></div>
                        <time>${item.waktu}</time>
                        <p>${item.keterangan}</p>
                    </li>
                `,
          )
          .join("");

        resultsContainer.innerHTML = `
                    <div class="grid-container">
                        <div>
                            <h3>Detail Pengiriman</h3>
                            <p><strong>Nomor DO:</strong> ${data.nomorDO}</p>
                            <p><strong>Nama Penerima:</strong> ${data.nama}</p>
                            <p><strong>Status:</strong> ${data.status}</p>
                            <p><strong>Ekspedisi:</strong> ${data.ekspedisi}</p>
                            <p><strong>Tanggal Kirim:</strong> ${data.tanggalKirim}</p>
                            <p><strong>Total Pembayaran:</strong> ${data.total}</p>
                            <div>
                                <label style="font-weight: 700;">Progress:</label>
                                <div class="progress-bar">
                                    <div class="progress" style="width: ${(data.perjalanan.length / 6) * 100}%;"></div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h3>Riwayat Perjalanan</h3>
                            <ol class="timeline">${perjalananHTML}</ol>
                        </div>
                    </div>
                `;
      } else {
        resultsContainer.innerHTML = `<p style="text-align: center; color: #f87171;">Nomor Delivery Order tidak ditemukan.</p>`; // red-400
      }
    });
  }

  // Halaman Stok
  if (pageId === "stok-page") {
    const tableBody = document.getElementById("stok-table-body");
    const user = checkAuth();

    const renderTable = () => {
      tableBody.innerHTML = "";
      dataBahanAjar.forEach((item, index) => {
        const row = document.createElement("tr");

        let actionButtonsHTML = `<a href="detail-stok.html?kode=${item.kodeBarang}" class="btn-action" style="background-color: var(--border-color);"><i class="fas fa-eye"></i> Detail</a>`;

        if (
          user &&
          (user.role === "Administrator" || user.role === "Puslaba")
        ) {
          actionButtonsHTML = `
                        <div class="action-buttons">
                            <button class="btn-action btn-edit" data-index="${index}" title="Edit"><i class="fas fa-edit"></i></button>
                            <button class="btn-action btn-delete" data-index="${index}" title="Hapus"><i class="fas fa-trash"></i></button>
                            <a href="detail-stok.html?kode=${item.kodeBarang}" class="btn-action" title="Lihat Detail" style="background-color: var(--border-color);"><i class="fas fa-eye"></i></a>
                        </div>
                    `;
        }

        row.innerHTML = `
                    <td>${item.kodeLokasi}</td>
                    <td style="font-weight: 500;">${item.kodeBarang}</td>
                    <td>${item.namaBarang}</td>
                    <td>${item.stok}</td>
                    <td style="text-align: center;">${actionButtonsHTML}</td>
                `;
        tableBody.appendChild(row);
      });
    };

    tableBody.addEventListener("click", async (e) => {
      const targetButton = e.target.closest(".btn-action");
      if (!targetButton) return;

      const index = targetButton.dataset.index;
      if (index === undefined) return;

      const item = dataBahanAjar[index];

      if (targetButton.classList.contains("btn-delete")) {
        const result = await Swal.fire({
          title: "Anda yakin?",
          text: `Anda akan menghapus "${item.namaBarang}"`,
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#d33",
          cancelButtonColor: "#3085d6",
          confirmButtonText: "Ya, hapus!",
          cancelButtonText: "Batal",
        });
        if (result.isConfirmed) {
          dataBahanAjar.splice(index, 1);
          renderTable();
          Swal.fire("Dihapus!", "Data bahan ajar telah dihapus.", "success");
        }
      }

      if (targetButton.classList.contains("btn-edit")) {
        const { value: formValues } = await Swal.fire({
          title: "Edit Bahan Ajar",
          html:
            `<input id="swal-input1" class="swal2-input" placeholder="Kode Lokasi" value="${item.kodeLokasi}">` +
            `<input id="swal-input2" class="swal2-input" placeholder="Kode Barang" value="${item.kodeBarang}" disabled>` +
            `<input id="swal-input3" class="swal2-input" placeholder="Nama Barang" value="${item.namaBarang}">` +
            `<input id="swal-input4" class="swal2-input" type="number" placeholder="Jumlah Stok" value="${item.stok}">`,
          focusConfirm: false,
          preConfirm: () => {
            return [
              document.getElementById("swal-input1").value,
              document.getElementById("swal-input3").value,
              document.getElementById("swal-input4").value,
            ];
          },
        });

        if (formValues) {
          const [kodeLokasi, namaBarang, stok] = formValues;
          if (kodeLokasi && namaBarang && stok) {
            dataBahanAjar[index] = {
              ...item,
              kodeLokasi,
              namaBarang,
              stok: parseInt(stok),
            };
            renderTable();
            Swal.fire("Berhasil!", "Data berhasil diperbarui.", "success");
          } else {
            Swal.fire("Gagal!", "Semua kolom harus diisi.", "error");
          }
        }
      }
    });

    const addStockBtn = document.getElementById("add-stock-btn");
    if (
      addStockBtn &&
      user &&
      (user.role === "Administrator" || user.role === "Puslaba")
    ) {
      addStockBtn.style.display = "flex";
      addStockBtn.addEventListener("click", async () => {
        const { value: formValues } = await Swal.fire({
          title: "Tambah Stok Baru",
          html:
            '<input id="swal-input1" class="swal2-input" placeholder="Kode Lokasi">' +
            '<input id="swal-input2" class="swal2-input" placeholder="Kode Barang">' +
            '<input id="swal-input3" class="swal2-input" placeholder="Nama Barang">' +
            '<input id="swal-input4" class="swal2-input" type="number" placeholder="Jumlah Stok">',
          focusConfirm: false,
          preConfirm: () => {
            return [
              document.getElementById("swal-input1").value,
              document.getElementById("swal-input2").value,
              document.getElementById("swal-input3").value,
              document.getElementById("swal-input4").value,
            ];
          },
        });

        if (formValues) {
          const [kodeLokasi, kodeBarang, namaBarang, stok] = formValues;
          if (kodeLokasi && kodeBarang && namaBarang && stok) {
            if (dataBahanAjar.some((b) => b.kodeBarang === kodeBarang)) {
              Swal.fire("Gagal!", "Kode Barang sudah ada.", "error");
              return;
            }
            dataBahanAjar.push({
              kodeLokasi,
              kodeBarang,
              namaBarang,
              stok: parseInt(stok),
              jenisBarang: "BMP",
              edisi: "1",
              cover: `https://placehold.co/300x400/1e293b/f59e0b?text=${kodeBarang}`,
            });
            renderTable();
            Swal.fire(
              "Berhasil!",
              "Stok baru berhasil ditambahkan.",
              "success",
            );
          } else {
            Swal.fire("Gagal!", "Semua kolom harus diisi.", "error");
          }
        }
      });
    }

    renderTable();
  }

  // Halaman Detail Stok
  if (pageId === "detail-stok-page") {
    const detailContainer = document.getElementById("detail-content");
    const params = new URLSearchParams(window.location.search);
    const kodeBarang = params.get("kode");

    if (kodeBarang) {
      const item = dataBahanAjar.find((b) => b.kodeBarang === kodeBarang);

      if (item) {
        detailContainer.innerHTML = `
                    <div class="detail-cover-wrapper">
                         <img src="${item.cover}" alt="Cover ${item.namaBarang}" class="detail-cover">
                    </div>
                    <div class="detail-info">
                        <h3>${item.namaBarang}</h3>
                        <div class="detail-info-grid">
                            <div class="detail-info-item">
                                <span>Kode Barang</span>
                                <p>${item.kodeBarang}</p>
                            </div>
                            <div class="detail-info-item">
                                <span>Jenis Barang</span>
                                <p>${item.jenisBarang}</p>
                            </div>
                            <div class="detail-info-item">
                                <span>Edisi</span>
                                <p>${item.edisi}</p>
                            </div>
                            <div class="detail-info-item">
                                <span>Stok Tersedia</span>
                                <p>${item.stok}</p>
                            </div>
                             <div class="detail-info-item">
                                <span>Kode Lokasi</span>
                                <p>${item.kodeLokasi}</p>
                            </div>
                        </div>
                    </div>
                `;
      } else {
        detailContainer.innerHTML = "<p>Data bahan ajar tidak ditemukan.</p>";
      }
    } else {
      detailContainer.innerHTML = "<p>Kode bahan ajar tidak valid.</p>";
    }
  }

  // Halaman Kelola Pengguna
  if (pageId === "user-page") {
    const userTableBody = document.getElementById("user-table-body");

    const renderUserTable = () => {
      userTableBody.innerHTML = "";
      dataPengguna.forEach((user, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
                    <td>${user.nama}</td>
                    <td>${user.email}</td>
                    <td>${user.role}</td>
                    <td>${user.lokasi}</td>
                    <td class="action-buttons">
                        <button class="btn-action btn-edit" data-index="${index}"><i class="fas fa-edit"></i></button>
                        <button class="btn-action btn-delete" data-index="${index}"><i class="fas fa-trash"></i></button>
                    </td>
                `;
        userTableBody.appendChild(row);
      });
    };

    document
      .getElementById("add-user-btn")
      .addEventListener("click", async () => {
        const { value: formValues } = await Swal.fire({
          title: "Tambah Pengguna Baru",
          html:
            '<input id="swal-input1" class="swal2-input" placeholder="Nama Lengkap">' +
            '<input id="swal-input2" class="swal2-input" placeholder="Email">' +
            '<input id="swal-input3" class="swal2-input" placeholder="Role (e.g., UPBJJ-UT)">' +
            '<input id="swal-input4" class="swal2-input" placeholder="Lokasi">',
          focusConfirm: false,
          preConfirm: () => {
            return [
              document.getElementById("swal-input1").value,
              document.getElementById("swal-input2").value,
              document.getElementById("swal-input3").value,
              document.getElementById("swal-input4").value,
            ];
          },
        });

        if (formValues) {
          const [nama, email, role, lokasi] = formValues;
          if (nama && email && role && lokasi) {
            dataPengguna.push({
              id: dataPengguna.length + 1,
              nama,
              email,
              password: "defaultpassword", // Assign a default password
              role,
              lokasi,
            });
            renderUserTable();
            Swal.fire(
              "Berhasil!",
              "Pengguna baru berhasil ditambahkan.",
              "success",
            );
          } else {
            Swal.fire("Gagal!", "Semua kolom harus diisi.", "error");
          }
        }
      });

    userTableBody.addEventListener("click", (e) => {
      const target = e.target.closest(".btn-action");
      if (!target) return;

      const index = target.dataset.index;

      if (target.classList.contains("btn-delete")) {
        Swal.fire({
          title: "Anda yakin?",
          text: "Data pengguna akan dihapus secara permanen!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#d33",
          cancelButtonColor: "#3085d6",
          confirmButtonText: "Ya, hapus!",
          cancelButtonText: "Batal",
        }).then((result) => {
          if (result.isConfirmed) {
            dataPengguna.splice(index, 1);
            renderUserTable();
            Swal.fire("Dihapus!", "Data pengguna telah dihapus.", "success");
          }
        });
      }

      if (target.classList.contains("btn-edit")) {
        // Fungsionalitas Edit akan ditambahkan di sini
        Swal.fire(
          "Info",
          "Fungsionalitas edit belum diimplementasikan.",
          "info",
        );
      }
    });

    renderUserTable();
  }

  // Halaman Laporan
  if (pageId === "laporan-page") {
    // Hitung Statistik
    const totalStok = dataBahanAjar.reduce((acc, item) => acc + item.stok, 0);
    const totalJudul = dataBahanAjar.length;
    const totalDO = Object.keys(dataTracking).length;

    const stokTertinggi = Math.max(...dataBahanAjar.map((item) => item.stok));
    const itemStokTertinggi = dataBahanAjar.find(
      (item) => item.stok === stokTertinggi,
    );

    // Render Statistik
    const summaryContainer = document.getElementById("report-summary");
    summaryContainer.innerHTML = `
            <div class="stat-card">
                <h4>Total Stok BA</h4>
                <p>${totalStok.toLocaleString("id-ID")}</p>
            </div>
            <div class="stat-card">
                <h4>Total Judul BA</h4>
                <p>${totalJudul}</p>
            </div>
            <div class="stat-card">
                <h4>Total DO Dilacak</h4>
                <p>${totalDO}</p>
            </div>
            <div class="stat-card">
                <h4>Stok Tertinggi</h4>
                <p>${itemStokTertinggi.kodeBarang} (${stokTertinggi})</p>
            </div>
        `;

    // Siapkan Data Chart dan Tabel
    const stokPerLokasi = dataBahanAjar.reduce((acc, item) => {
      if (!acc[item.kodeLokasi]) {
        acc[item.kodeLokasi] = { totalStok: 0, jumlahJudul: 0 };
      }
      acc[item.kodeLokasi].totalStok += item.stok;
      acc[item.kodeLokasi].jumlahJudul += 1;
      return acc;
    }, {});

    const labels = Object.keys(stokPerLokasi);
    const data = labels.map((label) => stokPerLokasi[label].totalStok);

    // Render Chart
    const ctx = document.getElementById("stokChart").getContext("2d");
    new Chart(ctx, {
      type: "bar",
      data: {
        labels: labels,
        datasets: [
          {
            label: "Total Stok per Lokasi",
            data: data,
            backgroundColor: "rgba(14, 165, 233, 0.7)", 
            borderColor: "rgba(14, 165, 233, 1)", 
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              color: "var(--text-light)", // Chart text color
            },
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { color: "var(--text-secondary)" }, // Y-axis text color
            grid: { color: "var(--border-color)" }, // Y-axis grid line color
          },
          x: {
            ticks: { color: "var(--text-secondary)" }, // X-axis text color
            grid: { color: "transparent" },
          },
        },
      },
    });

    // Render Tabel Laporan
    const laporanTableBody = document.getElementById("laporan-stok-lokasi");
    laporanTableBody.innerHTML = "";
    labels.forEach((lokasi) => {
      const row = document.createElement("tr");
      row.innerHTML = `
                <td>${lokasi}</td>
                <td>${stokPerLokasi[lokasi].totalStok.toLocaleString("id-ID")}</td>
                <td>${stokPerLokasi[lokasi].jumlahJudul}</td>
            `;
      laporanTableBody.appendChild(row);
    });
  }
});
