 ["sewaBtn", "sewaBtn2", "sewaBtn3"].forEach((id) => {
        const btn = document.getElementById(id);
        if (btn) {
          btn.addEventListener("click", () => {
            alert("Terima kasih! Silakan isi form pemesanan di bagian bawah halaman.");
          });
        }
      });

      // Validasi form pemesanan
      document.getElementById("formSewa").addEventListener("submit", function (e) {
        e.preventDefault();
        const nama = document.getElementById("nama").value.trim();
        const tanggal = document.getElementById("tanggal").value.trim();

        if (nama === "" || tanggal === "") {
          alert("Harap isi semua kolom sebelum mengirim!");
        } else {
          alert(`Terima kasih, ${nama}! Kami akan menghubungi Anda untuk konfirmasi sewa pada tanggal ${tanggal}.`);
          document.getElementById("formSewa").reset();
        }
      });

      // Efek scroll navbar
      window.addEventListener("scroll", function () {
        const navbar = document.getElementById("navbar");
        if (window.scrollY > 50) {
          navbar.classList.add("scrolled");
        } else {
          navbar.classList.remove("scrolled");
        }
      });

      // Highlight menu aktif saat diklik
      document.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => {
          document.querySelectorAll(".nav-link").forEach((nav) => nav.classList.remove("active"));
          link.classList.add("active");
        });
      });