const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

// ============================================
// KONSEP DATABASE RELASIONAL
// ============================================

// Tabel 1: Master Data Siswa (36 Siswa)
const dbSiswa = [
    { id_siswa: 1, nama: "Aditya putra ranita" },
    { id_siswa: 2, nama: "Adzam fenrisky maullana fasa" },
    { id_siswa: 3, nama: "Alifah trias febriani" },
    { id_siswa: 4, nama: "Alivia ranum ramdani" },
    { id_siswa: 5, nama: "Andhika wahyu ramadhan" },
    { id_siswa: 6, nama: "Angelicha putri rofianie" },
    { id_siswa: 7, nama: "Anung ayuningtyas" },
    { id_siswa: 8, nama: "Arifah dwi andini" },
    { id_siswa: 9, nama: "Bening livia permata" },
    { id_siswa: 10, nama: "Celia Aurelisty setiawan" },
    { id_siswa: 11, nama: "Chlara rizkya dinda purnomo" },
    { id_siswa: 12, nama: "Devi ifirna maharani" },
    { id_siswa: 13, nama: "Dewi puspita ningrum" },
    { id_siswa: 14, nama: "Diana rizki ardiliya" },
    { id_siswa: 15, nama: "Fathu rozik noval pratama" },
    { id_siswa: 16, nama: "Hazna fawaz ardiyanti" },
    { id_siswa: 17, nama: "Ilham ramadhan" },
    { id_siswa: 18, nama: "Jasmine cantika wulandari" },
    { id_siswa: 19, nama: "Joshua radit putra handitya" },
    { id_siswa: 20, nama: "Marvelio putra Adrian" },
    { id_siswa: 21, nama: "Mila rahmawati" },
    { id_siswa: 22, nama: "Muhammad akbar" },
    { id_siswa: 23, nama: "Muhammad azril putra alkatari" },
    { id_siswa: 24, nama: "Nabila oky fatarani" },
    { id_siswa: 25, nama: "Naisyla syifa rahmawati" },
    { id_siswa: 26, nama: "Nazwa septiola ramadan" },
    { id_siswa: 27, nama: "Oktaviana assifa wijayanti" },
    { id_siswa: 28, nama: "Raisya Azzahra Putri" },
    { id_siswa: 29, nama: "Refa putri perdana" },
    { id_siswa: 30, nama: "Reski putra aditya" },
    { id_siswa: 31, nama: "Rifa'i alkayyisu fauzan" },
    { id_siswa: 32, nama: "Rima nurul aisah" },
    { id_siswa: 33, nama: "Risqi nafis faras" },
    { id_siswa: 34, nama: "Syafa intan laurys" },
    { id_siswa: 35, nama: "Tifani elsa  hidayanti" },
    { id_siswa: 36, nama: "Yulia eka fajar asih" }
];

// Tabel 2: Data Transaksi
let dbTransaksi = [
    { id_transaksi: 1, id_siswa: 1, nominal: 10000, jenis: "pemasukan" }
];

// ============================================
// API ENDPOINTS
// ============================================

// 1. API GET: Mengambil daftar siswa
app.get('/api/siswa', (req, res) => {
    res.json(dbSiswa);
});

// 2. API GET: Mengambil riwayat & menghitung saldo
app.get('/api/transaksi', (req, res) => {
    let totalSaldo = 0;

    const riwayatLengkap = dbTransaksi.map(trx => {
        const siswa = dbSiswa.find(s => s.id_siswa === trx.id_siswa);
        const namaSiswa = siswa ? siswa.nama : "Anonim";
        
        if (trx.jenis === "pemasukan") {
            totalSaldo += trx.nominal;
        } else {
            totalSaldo -= trx.nominal;
        }

        return {
            id_transaksi: trx.id_transaksi,
            nama_siswa: namaSiswa,
            nominal: trx.nominal,
            jenis: trx.jenis
        };
    });

    res.json({ 
        saldo_akhir: totalSaldo, 
        riwayat: riwayatLengkap 
    });
});

// 3. API POST: Menyimpan Transaksi
app.post('/api/transaksi', (req, res) => {
    const transaksiBaru = {
        id_transaksi: Date.now(),
        id_siswa: parseInt(req.body.id_siswa),
        nominal: parseInt(req.body.nominal),
        jenis: req.body.jenis
    };
    
    dbTransaksi.push(transaksiBaru);
    res.json({ pesan: "Berhasil disimpan!" });
});

// 4. API DELETE: Menghapus Transaksi
app.delete('/api/transaksi/:id', (req, res) => {
    const idTransaksi = parseInt(req.params.id);
    const index = dbTransaksi.findIndex(t => t.id_transaksi === idTransaksi);
    
    if (index !== -1) {
        dbTransaksi.splice(index, 1);
        res.json({ pesan: "Transaksi berhasil dihapus!" });
    } else {
        res.status(404).json({ pesan: "Transaksi tidak ditemukan!" });
    }
});

app.listen(PORT, () => {
    console.log(`Server Kas Database jalan di http://localhost:${PORT}`);
    console.log(`Total siswa: ${dbSiswa.length} orang`);
});