async function muatDaftarSiswa() {
    try {
        const response = await fetch('/api/siswa');
        const dataSiswa = await response.json();
        const dropdown = document.getElementById('pilih-siswa');
        dropdown.innerHTML = '<option value="">-- Pilih Nama Siswa --</option>';
        dataSiswa.forEach(siswa => {
            const option = document.createElement('option');
            option.value = siswa.id_siswa;
            option.innerText = siswa.nama;
            dropdown.appendChild(option);
        });
    } catch (error) {
        console.error('Gagal memuat daftar siswa:', error);
    }
}

async function muatRiwayat() {
    try {
        const response = await fetch('/api/transaksi');
        const data = await response.json();
        document.getElementById('angka-saldo').innerText = data.saldo_akhir.toLocaleString('id-ID');
        const ul = document.getElementById('daftar-riwayat');
        if (data.riwayat.length === 0) {
            ul.innerHTML = '<div class="empty-state"><i class="fas fa-receipt fa-2x"></i><p>Belum ada transaksi</p></div>';
            return;
        }
        ul.innerHTML = '';
        [...data.riwayat].reverse().forEach(item => {
            const div = document.createElement('div');
            const isIncome = item.jenis === "pemasukan";
            div.className = `transaction-item ${isIncome ? 'income' : 'expense'}`;
            div.innerHTML = `
                <div class="transaction-info">
                    <h4>${item.nama_siswa}</h4>
                    <p>${isIncome ? 'Pemasukan' : 'Pengeluaran'}</p>
                </div>
                <div style="display:flex;align-items:center;gap:10px">
                    <span class="amount ${isIncome ? 'income' : 'expense'}">${isIncome ? '+' : '-'} Rp ${item.nominal.toLocaleString('id-ID')}</span>
                    <button class="btn-delete" onclick="hapusTransaksi(${item.id_transaksi})"><i class="fas fa-trash"></i></button>
                </div>
            `;
            ul.appendChild(div);
        });
    } catch (error) {
        console.error('Gagal memuat riwayat:', error);
    }
}

async function kirimTransaksi() {
    const idSiswa = document.getElementById('pilih-siswa').value;
    const nominal = document.getElementById('input-nominal').value;
    const jenis = document.getElementById('input-jenis').value;
    if (!idSiswa || !nominal) return alert("Pilih siswa dan masukkan nominal!");
    if (nominal <= 0) return alert("Nominal harus lebih dari 0!");
    try {
        await fetch('/api/transaksi', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id_siswa: idSiswa, nominal: nominal, jenis: jenis })
        });
        document.getElementById('pilih-siswa').value = "";
        document.getElementById('input-nominal').value = "";
        muatRiwayat();
    } catch (error) {
        alert('Gagal menyimpan!');
    }
}

async function hapusTransaksi(idTransaksi) {
    if (!confirm('Hapus transaksi ini?')) return;
    try {
        await fetch(`/api/transaksi/${idTransaksi}`, { method: 'DELETE' });
        muatRiwayat();
    } catch (error) {
        alert('Gagal menghapus!');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    muatDaftarSiswa();
    muatRiwayat();
});