    document.querySelector("form").addEventListener("submit", function(event) {
        event.preventDefault(); // Mencegah reload halaman

        // Ambil nilai input
        const nama = document.getElementById("nama").value.trim();
        const email = document.getElementById("email").value.trim();
        const pesan = document.getElementById("pesan").value.trim();

        // Cek apakah semua sudah diisi
        if (nama !== "" && email !== "" && pesan !== "") {
            alert("Terimakasih Telah Mengirim Masukkan!");
            this.reset(); // Kosongkan form setelah dikirim
        } else {
            alert("Isi data terlebih dahulu!");
        }
    });

