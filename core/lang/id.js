// Indonesisch: formeel en spreektaal ("bikinin", "gimana", "gue"), met Engelse leenwoorden in Indonesische spelling.
export default {
  code: 'id', name: 'Bahasa Indonesia',
  suffixes: ['kannya', 'annya', 'inya', 'nya', 'kan', 'lah', 'kah', 'pun', 'ku', 'mu', 'in', 'an', 'i'],
  hint: /\b(yang|dengan|untuk|saya|tolong|buatkan|bikinin|bagaimana|gimana|adalah|dari)\b/,
  stop: 'yang dan atau tetapi tapi namun jika kalau kalo bila apabila maka karena karna sebab agar supaya biar sehingga dengan dgn tanpa untuk utk buat bagi pada di ke dari dalam dlm oleh antara tentang mengenai terhadap atas bawah seperti kayak kaya sebagai yaitu yakni adalah ialah merupakan ini itu tersebut sini situ sana begini begitu gini gitu saya aku gue gua gw ane kami kita kamu kau anda lu lo elo elu kalian dia ia beliau mereka ku mu nya diri sendiri orang seseorang siapa apa apakah kapan dimana mana bagaimana gimana gmn mengapa kenapa berapa buatkan buatin membuat membuatkan bikin bikinin bikinkan dibuat dibuatkan dibikin pembuatan ciptakan menciptakan hasilkan menghasilkan siapkan menyiapkan siapin persiapkan mempersiapkan persiapan persiapin sediakan tolong tolonglah mohon bantu bantuin bantuan membantu dibantu minta meminta coba cobain mau ingin pengen pengin kepengen butuh membutuhkan perlu harus wajib mesti bisa dapat boleh bisakah dapatkah bolehkah mampu akan bakal sudah udah udh telah belum blm sedang lagi masih pernah tidak tak nggak enggak gak ga ngga kagak bukan jangan ada adakah punya mempunyai memiliki milik punyaku berikan beri kasih kasi ngasih memberikan memberi diberikan kasitau tunjukkan menunjukkan tampilkan menampilkan sebutkan lakukan melakukan dilakukan kerjakan mengerjakan ngerjain gunakan menggunakan pakai pake memakai digunakan dipakai mulai memulai dimulai lanjutkan jadi menjadi jadinya hal sesuatu semua seluruh setiap tiap para beberapa banyak sedikit cukup sangat sekali banget amat paling lebih kurang terlalu agak juga pun saja aja hanya cuma sih dong deh kok ya yah nih tuh kan lah loh oke ok baik bagus keren cantik indah terbaik baru lama besar kecil panjang pendek singkat mudah gampang sulit susah sederhana simpel simple cepat menarik profesional professional lengkap jelas efektif efisien tepat cocok sesuai benar betul rapi detail rinci detil terperinci kreatif unik elegan modern minimalis khusus umum utama penting resmi pribadi satu dua tiga empat lima enam tujuh delapan sembilan sepuluh sebelas belas puluh ratus ribu juta miliar seratus seribu pertama kedua ketiga terakhir hari minggu pekan bulan tahun jam menit detik tanggal waktu sekarang kini nanti besok kemarin lusa tadi pagi siang sore malam selasa rabu kamis jumat sabtu januari februari maret april mei juni juli agustus september oktober november desember kuartal semester depan belakang lalu berikut berikutnya selanjutnya sebelum sesudah setelah selama sampai hingga sejak ketika saat sementara kemudian terus trus sambil per secara cara caranya jenis macam bentuk bagian contoh misal misalnya masalah masalahnya pertanyaan jawaban jawab menjawab kata kalimat paragraf poin bahasa inggris indonesia jawa indonesianya makasih thanks terima halo hai hallo permisi assalamualaikum selamat maaf pak bu bapak ibu mas mbak kak kakak bang bro sis keluarga rumah prancis jepang jakarta bandung surabaya bali jogja yogyakarta eropa belanda minum minuman kopi kopinya nasi ayam jalan tempat lokasi ulang apapun apa-apa kira-kira sebaiknya seharusnya mungkin pasti tentu memang ternyata sebenarnya sebetulnya malah justru bahkan apalagi meski meskipun walaupun walau antar masing-masing masing sama bersama serta beserta dll dsb dst yg jg sy krn tp dr pd sbg tsb hrs bgt gmana lain lainnya berbeda beda lewat melalui berdasarkan menurut terkait berkaitan seputar hadapan menghadapi hadapi dihadapi cari mencari carikan cariin temukan menemukan pilih memilih pilihkan rekomendasi rekomendasikan saran sarankan kirim mengirim kirimkan dikirim mengirimkan menerima diterima dapatkan mendapatkan dapet lihat melihat liat baca membaca dibaca dengar bilang bicara ngomong tahu tau mengetahui belajar mempelajari ajari ajarin ajarkan ingat lupa suka senang main bermain air mandi tambah tambahkan menambahkan tambahin masukkan memasukkan termasuk meliputi berisi isi isinya memuat bagikan berbagi hapus menghapus hapusin buka membuka tutup lengkapi melengkapi pakailah laki-laki perempuan wanita pria sekitar kurang-lebih total jumlah jumlahnya setelahnya nama-nama lembar versi tema topik terbaru terkini baru-baru dewasa pemula awam sekolah kuliah kampus kantor sma smp sd kelas kursi mobil motor sepeda selesai hasil hasilnya mengenal kenal sendirian maksud maksudnya arti artinya makna berarti tolongin bagusnya enaknya enak bidang properti sewa tandai kerja kue sebulan seminggu sehari senior junior sekelas identitas tahunan bulanan mingguan pecahan sehat kedai biologi matematika fisika kimia tips ngitung hitung menghitung barangnya barang ambil mengambil teratas akhir awal pas marah pasangan curhat fresh graduate sekalian posisi lomba jasa pengobatan online offline kasir',
  words: `
rencanakan liburan*, rencanain liburan*, rencanakan perjalanan*, rencana jalan-jalan*, rencana perjalanan*, itinerary*, rencana liburan*, jadwal liburan*, perjalanan ke*, jalan-jalan, jalan jalan, wisata*, traveling*, travelling*, trip*, bulan madu*, piknik*, tempat wisata*, mudik*, berwisata*: trip
tiket pesawat*, pesawat, penerbangan*: flight
pantai*,: beach
liburan*, libur, lebaran*, natal*, tahun baru: holiday
akhir pekan*, weekend: weekend
cuaca*, prakiraan cuaca*: weather
hujan*, gerimis*: rain
salju*,: snow
suhu,: temperature
resep*,: recipe
masak, memasak, masakan, rendang, goreng, rebus*, tumis*, sambal*, nasi goreng: cook
kue ulang tahun*, cara bikin kue*: cake
makan, makanan, makanannya, kuliner*, cemilan*, diet*, hidup sehat*, rencana diet*, program diet*, menu diet*, jadwal olahraga*, jadwal latihan*, rencana latihan*, program latihan*, nurunin berat*, menurunkan berat*, olahraga*: food
makan malam*,: dinner
makan siang*,: lunch
sarapan*,: breakfast
ibukota, ibukotanya, ibu kota*: capital
negara, negara-negara, negaranya: country
kota, kota-kota, kotanya: city
sungai*,: river
gunung*, pegunungan*, mendaki*: mountain
laut, lautan*, samudra*: ocean
planet*, luar angkasa*: planet
matahari*,: sun
bintang*,: star
presiden*,: president
raja,: king
film, film-film, nonton, drakor*, sinetron*, bioskop*: movie
aktor*, aktris*, artis: actor
penyanyi*,: singer
lagu*, lirik*, lirik lagu*: song
lelucon, lucu, humor*, jokes, pantun lucu: joke
tebak-tebakan, teka-teki*, tebakan: riddle
anjing,: dog
kucing, kucingku: cat
hewan peliharaan*, peliharaan*: pet
hewan*, binatang*: animal
tidur, insomnia, susah tidur*, begadang*: sleep
capek*, lelah*, kecapean*: tired
lapar*, laper*: hungry
sakit kepala*, pusing*, sakit perut*, demam*, batuk*, pilek*, flu, masuk angin*, sakit, sakit pinggang*: headache
sakit gigi*,: tooth
ulang tahun*, ultah*, ulangtahun: birthday
hadiah, kado*: gift
pesta*,: party
pernikahan*, nikah*, menikah*: wedding
sepak bola*, bola, piala dunia*, liga: football
basket,: basketball
badminton, bulu tangkis*, tenis: tennis
pertandingan*, skor*: match
istri,: wife
suami,: husband
pacar, pacarku, gebetan*: girlfriend
ibuku, mamah, mama: mother
ayah*, papa: father
bayi*,: baby
anak, anakku, anak-anak: kid
teman, sahabat, temanku: friend
cinta, putus cinta*, patah hati*, mantan*: love
sedih, galau*: sad
bosan*, bosen, gabut*: bored
kesepian*, jomblo*: lonely
umur, usia: age
jumlah penduduk*, populasi*: population
sejarah*,: history
perang*,: war
dinosaurus*,: dinosaur
puisi*, pantun*: poem
zodiak*, ramalan bintang*, ramalan*, horoskop*, tarot: horoscope
togel*, lotre*: lottery
belanja, shopping: shopping
pekerjaan*, lowongan, loker, jabatan*, profesi*, posisi pekerjaan, posisi kerja: job
lowongan kerja*, lowongan pekerjaan*, iklan lowongan*, info loker*, info lowongan*, deskripsi pekerjaan*, deskripsi kerja*, uraian tugas*, uraian jabatan*, deskripsi jabatan*, uraian pekerjaan*, iklan loker*, posting lowongan, jobdesk*, jobdesc*, poster lowongan*, buka lowongan: job posting
lamaran, lamaran kerja*, melamar*, lamar, lamar kerja, melamar pekerjaan, melamar kerja, cari kerja, mencari kerja, mencari pekerjaan, pencari kerja, cari kerjaan: job application
wawancara kerja*, interview kerja*, interviu kerja*, interview user, wawancara kandidat*, wawancara calon karyawan, tes wawancara*, simulasi wawancara*, latihan interview*, latihan wawancara*: interview candidate
kandidat*, pelamar*, calon karyawan*, calon pegawai*: candidate
rekrutmen*, merekrut*, perekrutan*, rekrut*, perekrut*, headhunter*, penerimaan karyawan*, seleksi karyawan*: recruiting
cv, cv-ku, resume, resumeku, daftar riwayat hidup*, riwayat hidup*, curriculum vitae, cvku, cvnya: resume
surat lamaran*, surat lamaran kerja*, surat motivasi*, motivation letter*, surat rekomendasi*, cover letter*: cover letter resume
karyawan*, pegawai*, staf*, staff, pekerja*, tenaga kerja*, rekan kerja*, bawahan*, buruh*: employee
onboarding, orientasi karyawan*, karyawan baru*, pegawai baru*, orientasi pegawai*, masa orientasi*, staf baru*: onboarding
pemecatan*, phk, pengunduran diri*, mengundurkan diri*, resign*, surat pengunduran diri*, surat resign*, pemutusan hubungan kerja*, pesangon*, memecat*: termination employee
tinjau*, meninjau*, tinjauan*, ulas, mengulas*, ulasan*, periksa*, memeriksa*, cek, ngecek, cekin, dicek, pengecekan*, pemeriksaan*, review, mereview*, direview, evaluasi*, mengevaluasi*, penilaian*, menilai*, koreksi*, mengoreksi*, telaah*, menelaah*: review
penilaian kinerja*, evaluasi kinerja*, penilaian karyawan*, evaluasi karyawan*, performance review*, penilaian prestasi kerja*, review kinerja*, evaluasi diri*, penilaian diri*: performance review
gaji*, upah*, kompensasi*, tunjangan*, bonus*, thr, kenaikan gaji*, naik gaji*, honor*, insentif*, penggajian: compensation
slip gaji*, payroll, daftar gaji*, sistem penggajian*, penggajian karyawan*: payroll
cuti*, izin cuti*, absensi*, libur karyawan*, cuti tahunan*, cuti melahirkan*, kehadiran*: leave policy
hrd, sumber daya manusia*, personalia*, hr, sdm: hr people
naskah iklan*, teks iklan*, copywriting*, teks promosi*, kata-kata promosi*, kata kata promosi*, kalimat promosi*, deskripsi produk*, teks jualan*, caption*, kalimat jualan*, teks, naskah: copy
judul*, headline*, slogan*, tagline*, semboyan*: headline copy
tulis*, menulis*, tuliskan*, nulis*, tulisin*, ditulis*, menuliskan*, penulisan*, susun*, menyusun*, penyusunan*, karang*, mengarang*, ketikkan*, tulisan*, susunkan*: write
tulis ulang*, menulis ulang*, sunting*, menyunting*, penyuntingan*, edit*, mengedit*, editin*, revisi*, merevisi*, ubah kalimat*, parafrase*, memparafrase*, perhalus*, ringkaskan kalimat*, dipersingkat*, persingkat*, perpendek*, rapikan kalimat*, rapikan tulisan*, rapikan teks*, ganti kata*: rewrite edit
perbaiki kalimat*, perbaiki tulisan*, perbaiki teks*, perbaiki naskah*: rewrite edit
tingkatkan*, meningkatkan*, peningkatan*, memperbagus*, optimalkan*, mengoptimalkan*, optimasi*, dioptimasi*, dioptimalkan*, optimalisasi*, optimasikan*, naikkan*, menaikkan*, naikin*, sempurnakan*, menyempurnakan*, penyempurnaan*, perbagus*, ningkatin*, membaik*, tingkatin*, menambah*: improve
ringkas*, meringkas*, ringkasan*, rangkum*, merangkum*, rangkuman*, rangkumin*, ikhtisar*, intisari*, inti sari*, simpulkan*, menyimpulkan*, kesimpulan*, poin-poin penting*, poin penting*, poin utama*, rekap*, merekap*: summarize
terjemah*, menerjemahkan*, terjemahkan*, terjemahin*, alih bahasa*, translate*, penerjemahan*, diterjemahkan*, ke bahasa inggris, ke dalam bahasa*, ke bahasa indonesia, inggriskan*, lokalisasi*: translate
surat*, surat resmi*, surat undangan*, undangan*, surat edaran*, surat pernyataan*, surat kuasa*, surat permohonan*, surat pemberitahuan*, surat izin*, surat keterangan*, surat terima kasih*, surat peringatan*: letter
pesan, pesannya, pesan singkat*, pesan wa*, chat wa*, sms, balasan*, balas*, membalas*, pengumuman*, pemberitahuan*, broadcast*, pesan whatsapp*, notifikasi*: message
buletin*, newsletter*, nawala*, email marketing*, email blast*, surel promosi*, email promosi*: email newsletter
surel*, email*, e-mail*, imel*, emailnya, kotak masuk*, gmail, outlook, kirim email: email
laporan*, lapor*, melaporkan*, pelaporan*, report*, laporan bulanan*, laporan tahunan*, laporan akhir*, laporan pertanggungjawaban*, lpj: report
notulen*, notulensi*, risalah rapat*, catatan rapat*, hasil rapat*, catatan meeting*, hasil meeting*, rekaman rapat*, rekaman meeting*, ringkasan rapat*, notula*, ringkasan meeting*, notulen rapat*, mom rapat: meeting notes
rapat*, pertemuan*, meeting*, agenda rapat*, agenda meeting*, meetingnya, agenda*, susunan acara rapat*: meeting
percakapan*, obrolan*, diskusi*, dialog*, pembicaraan*, chatting*: conversation
kalender*, jadwal*, janji temu*, penjadwalan*, menjadwalkan*, jadwalkan*, jadwalin*, booking*, reservasi*, jadwal kerja*, jadwal shift*, bikin jadwal: calendar
pengingat*, ingatkan*, mengingatkan*, reminder*: reminder
presentasi*, bahan presentasi*, pidato*, mempresentasikan*, materi presentasi*, pitch deck*, paparan*, pemaparan*, bahan paparan*, pitching*, sambutan*: presentation
slide*, salindia*, slidenya: slides
ppt*, powerpoint*, power point*, pptx: powerpoint
spreadsheet*, lembar kerja*, google sheet*, gsheet*, lembar sebar*, rumus*, tabel pivot*, pivot table*, pivot*, rumus excel*, vlookup, makro*: spreadsheet
excel*, exel*, eksel*, xlsx, csv, file excel*: excel
tabel*, daftar*, list*, table: table
grafik*, diagram*, bagan*, chart*, visualisasi*, memvisualisasikan*, visualisasikan*, diagram batang*, diagram lingkaran*, grafik batang*, grafik garis*, infografik data*: chart
dasbor*, dashboard*, dasbord*, papan data*: dashboard
data, datanya, dataku, angka, angka-angka, angkanya, statistik data, kumpulan data*, dataset*, data penjualan mentah: data
kpi*, metrik*, indikator kinerja*, indikator*, metriks*: kpi metrics
pendapatan*, omset*, omzet*, pemasukan*, revenue*, penghasilan*: revenue
penjualan*, jualan*, menjual*, sales, jual*, penjual*, tim sales*, berjualan*, terjual*, tenaga penjual*, closing*: sales
pelanggan*, konsumen*, klien*, customer*, nasabah*, pembeli*, pelangganku, langganan setia: customer
layanan pelanggan*, customer service*, pelayanan pelanggan*, cs, dukungan pelanggan*, customer support*, helpdesk*, admin olshop*, layanan konsumen*, pusat bantuan*, call center*: customer support
keluhan*, barang rusak*, barangnya rusak*, komplain*, pengaduan*, mengeluh*, aduan*, pengembalian dana*, refund*, tiket*, permintaan maaf*, pelanggan marah*, ulasan buruk*, review buruk*, retur*, ulasan negatif*, surat permintaan maaf*, protes*: complaint support ticket
perjalanan pelanggan*, customer journey*, perjalanan konsumen*, pengalaman pelanggan*, journey map*, user journey*: customer journey
profil pelanggan*, profil konsumen*, pelanggan ideal*, profil pelanggan ideal*, target pelanggan*: customer profile
proposal*, penawaran*, surat penawaran*, penawaran harga*, tender*, quotation*, penawaran kerja sama*, proposal kerja sama*, proposal bisnis*, pengajuan*: proposal quote
faktur*, tagihan*, invoice*, menagih*, penagihan*, nota*, kuitansi*, tagih*, nagih*, jatuh tempo*, tunggakan*, piutang*, invois*, kwitansi*, surat tagihan*: invoice
akuntansi*, pembukuan*, akunting*, akuntan*, jurnal umum*, buku besar*, pencatatan keuangan*, catatan keuangan*, jurnal penyesuaian*: accounting
laporan keuangan*, neraca*, laba rugi*, laporan laba rugi*, laba*, untung rugi*, keuntungan*, laba bersih*, rugi*, kerugian*, profit*, margin*: financial statement
arus kas*, cash flow*, cashflow*, kas, kas kecil*, buku kas*, uang kas*: cash flow
anggaran*, rab, budget*, rencana anggaran*, penganggaran*, budgeting*, rencana anggaran biaya*: budget
biaya*, ongkos*, pengeluaran*, beban biaya*, hemat biaya*, penghematan*, hpp: cost
reimburse*, reimbursement*, struk*, biaya perjalanan dinas*, bukti pengeluaran*, bon: expense receipt
harga*, tarif*, penetapan harga*, diskon*, daftar harga*, strategi harga*, menentukan harga*, pricing*, potongan harga*, pricelist*: pricing
pajak*, hitung pajak*, ppn, pph, spt, perpajakan*, lapor pajak*, npwp, spt tahunan*, faktur pajak*, laporan pajak*: tax
keuangan*, finansial*, uang*, duit*, finance: financial
investor*, penanam modal*, pemegang saham*, pemodal*, modal ventura*, calon investor*: investor
investasi*, berinvestasi*, pendanaan*, pinjaman*, saham*, modal*, reksa dana*, reksadana*, kredit*, galang dana*, penggalangan dana*, permodalan*: investment
kontrak*, perjanjian*, surat perjanjian*, kesepakatan*, mou, perjanjian kerja*, perjanjian sewa*, kontrak kerja*, pasal*, klausul*, sewa menyewa*, syarat dan ketentuan*, ketentuan layanan*, pkwt, spk, perjanjian kerja sama*, akad*: contract
perjanjian kerahasiaan*, nda, perjanjian rahasia*, kerahasiaan*, menjaga kerahasiaan*: nda
hukum*, pengacara*, undang-undang*, undang undang*, gugatan*, menggugat*, pengadilan*, hak cipta*, somasi*, advokat*, merek dagang*, paten*, legalitas*, notaris*, peraturan perundang-undangan*, uu, wasiat*, warisan*, legal, sengketa*, kuhp*, regulasi*, pidana*, perdata*, haki: legal
privasi*, kebijakan privasi*, data pribadi*, pelindungan data*, perlindungan data*, uu pdp, gdpr: privacy gdpr compliance
kepatuhan*, mematuhi*, sesuai aturan*, patuh*, sesuai peraturan*, sesuai regulasi*, tata kelola*: compliance
keamanan*, aman, mengamankan*, amankan*, security, peretas*, peretasan*, siber*, hacker*, enkripsi*, dihack*, diretas*, hack*: security
kerentanan*, celah keamanan*, celah*, kebocoran data*, kebocoran*, rentan*, bobol*: vulnerability
login*, kata sandi*, autentikasi*, otentikasi*, password*, masuk akun*, halaman login*, verifikasi dua langkah*, hak akses*, oauth: authentication
perusahaan*, pt, korporasi*, startup*, badan usaha*, rintisan*, pabrik*, instansi*, perseroan*: company
bisnis*, usaha*, umkm, wirausaha*, dagang*, berbisnis*, berwirausaha*, pengusaha*, wiraswasta*, ukm, toko, tokoku, tokonya, warung*, model bisnis*, perdagangan*, berdagang*, freelance*: business
rencana bisnis*, rencana usaha*, business plan*, proposal usaha*, bisnis plan*, studi kelayakan*, perencanaan bisnis*: business plan
strategi*, strategis*, siasat*: strategy
pasar, pasaran*, industri*, ukuran pasar*, pangsa pasar*, peluang pasar*: market
riset pasar*, penelitian pasar*, analisis pasar*, analisa pasar*, survei pasar*, market research*, riset industri*, tren pasar*, tren industri*: market research
pesaing*, kompetitor*, kompetisi*, persaingan*, saingan*, bersaing*, competitor*: competitor
penelitian*, riset*, meneliti*, peneliti*, teliti*, investigasi*, penyelidikan*, meriset*, carikan informasi*, cari info*: research
rumusan masalah*, pertanyaan penelitian*, hipotesis*, judul penelitian*, topik penelitian*, judul skripsi*, proposal penelitian*, metode penelitian*, topik skripsi*, latar belakang masalah*, metodologi penelitian*: research question
ilmiah*, akademik*, akademis*, percobaan*, eksperimen*, laboratorium*, lab, praktikum*, ilmuwan*, sains*, ilmu pengetahuan*, laporan praktikum*: scientific
artikel*, berita*, kolom opini*, opini*: article
blog*, artikel blog*, postingan blog*, tulisan blog*, blogku: blog article
konten*, content*, pembuatan konten*, ide konten*, kalender konten*, kreator konten*, content creator*, pemasaran konten*: content
literatur*, tinjauan pustaka*, kajian pustaka*, studi literatur*, jurnal*, pustaka*, kajian literatur*, penelitian terdahulu*, jurnal ilmiah*: literature
sumber*, rujukan*, sumber data*: source citation
kutipan*, sitasi*, daftar pustaka*, mengutip*, referensi*, mensitasi*, gaya apa: citation
wawancara*, mewawancarai*, interview*, interviu*, pertanyaan wawancara*, pedoman wawancara*, narasumber*: interview
survei*, survey*, kuesioner*, angket*, kuisioner*, jajak pendapat*, survei kepuasan*, polling*, kepuasan pelanggan*, google form*, gform*: survey
umpan balik*, feedback*, tanggapan*, masukan*, testimoni*, saran pelanggan*, ulasan pelanggan*, komentar*, review pelanggan*: survey feedback
target audiens*, audiens*, persona*, target pasar*, segmentasi*, pembaca*, penonton*, sasaran pasar*, segmen*, target market*: audience persona
pengguna*, user, usernya, pemakai*, pengikut*, followers*, follower*: user
riset pengguna*, penelitian pengguna*, user research*, wawancara pengguna*, uji kegunaan*, riset user*, usability testing*, wawancara user*: user research
kegunaan*, kemudahan penggunaan*, pengalaman pengguna*, mudah digunakan*, gampang dipakai*, mudah dipakai*, ramah pengguna*, user friendly*, ux: usability
aksesibilitas*, penyandang disabilitas*, disabilitas*, tunanetra*, difabel*, pembaca layar*: accessibility
desain*, mendesain*, desainkan*, rancangan*, tata letak*, tampilan*, antarmuka*, desainer*, didesain*, desainin*, layout*, ui, percantik*, mempercantik*, grafis*, rancang*, merancang*: design
pedoman merek*, panduan merek*, identitas visual*, brand guideline*, identitas merek*, identitas brand*, panduan brand*, brand guidelines*: brand guidelines
merek*, merk*, brand*, jenama*, branding*, cerita merek*, personal branding*, citra merek*: brand
warna*, palet warna*, pewarnaan*, skema warna*, mode gelap*, kombinasi warna*: color
gambar*, foto*, ilustrasi*, image*, thumbnail*, hapus latar belakang*, hapus background*, avatar*, stiker*, potret*, foto produk*, wallpaper*, photoshop*: image
video*, vidio*, film pendek*, reels*, reel, edit video*, video pendek*, konten video*, video promosi*, youtube*, vlog*, ngedit video*, shorts, cuplikan*: video
naskah video*, skrip video*, script video*, skenario video*, naskah youtube*: video storyboard
subtitle*, takarir*, teks terjemahan video*, teks video*, subtitel*: subtitles captions
audio*, rekaman*, rekaman suara*, bunyi*, file audio*, efek suara*, merekam*: audio
suara*, pengisi suara*, voice over*, sulih suara*, voiceover*, dubbing*, narasi*, text to speech*, isi suara*: voice
poster*, brosur*, selebaran*, pamflet*, spanduk*, banner*, flyer*, baliho*, leaflet*, kartu nama*, katalog*, kartu undangan*, undangan pernikahan*, desain undangan*, feed instagram desain*: poster design
iklan*, beriklan*, mengiklankan*, periklanan*, iklan facebook*, iklan google*, fb ads*, google ads*, ads, iklan instagram*, iklan berbayar*, materi iklan*, meta ads*: ad creative
kampanye*, promosi*, mempromosikan*, promo*, campaign*, promosikan*, kampanye pemasaran*, promosiin*: campaign
pemasaran*, marketing*, memasarkan*, pemasaran digital*, digital marketing*, pasarkan*, marketer*, strategi pemasaran*, rencana pemasaran*: marketing
media sosial*, sosial media*, medsos*, sosmed*, facebook*, twitter*, postingan*, unggahan*, tweet*, cuitan*, utas*, threads, posting*, hashtag*, tagar*, socmed*: social
instagram*, ig, feed ig*, instagramku, feed instagram*, igku: instagram social
tiktok*, tik tok*: tiktok social
linkedin*, linkedinku: linkedin
mesin pencari*, peringkat google*, peringkat pencarian*, halaman pertama google*, seo*, hasil pencarian*, muncul di google*, backlink*, ranking google*, ranking di google*, optimasi mesin pencari*, page one google*: seo
kata kunci*, keyword*, riset keyword*, riset kata kunci*: keyword seo
pengunjung*, trafik*, lalu lintas web*, kunjungan*, traffic*, jumlah pengunjung*, viewers*, jumlah view*: traffic
pendaftaran*, mendaftar*, registrasi*, daftar akun*, berlangganan*, sign up*, pendaftar*, subscriber*, langganan*, signup*: signup
konversi*, tingkat konversi*, funnel*, corong penjualan*, conversion rate*: conversion
formulir*, borang*, form*, formulir pendaftaran*, form pendaftaran*, formulir kontak*, isian formulir*: form
halaman arahan*, landing page*, halaman landing*, landingpage*, halaman penjualan*, sales page*, laman landas*: landing page
halaman*, laman*, beranda*, page: page
situs*, website*, situs web*, web, webnya, webku, websiteku, websitenya, laman web*, halaman web*, situsweb*, web perusahaan*, profil perusahaan online*: website
company profile*, profil perusahaan*, profil usaha*: company website
toko online*, toko daring*, olshop*, e-commerce*, ecommerce*, online shop*, tokopedia*, shopee*, lazada*, marketplace*, keranjang belanja*, halaman produk*, toko onlineku, lapak*, bukalapak*, jualan online*: ecommerce
aplikasi*, perangkat lunak*, software*, app, apk, appnya, aplikasi web*, program komputer*, alat bantu*, sistem informasi*, tool, tools: app
aplikasi seluler*, aplikasi mobile*, aplikasi android*, aplikasi hp*, android*, ios, iphone*, aplikasi ponsel*, aplikasi iphone*, mobile app*: mobile app
kode*, koding*, coding*, ngoding*, pemrograman*, program*, kodingan*, skrip*, script*, programmer*, fungsi*, code, kodenya, codingan*, pengembang*, developer*, source code*, algoritma*, codebase, mengembangkan aplikasi: code
bug*, galat*, error*, kesalahan*, eror*, debug*, ngebug*, tidak jalan*, gak jalan*, nggak jalan*, ga jalan*, tidak berfungsi*, crash*, tidak bisa dijalankan*, macet*, ngehang*, gagal*, rusak*, errornya, ngadat*, kendala teknis*: bug debugging
perbaiki*, memperbaiki*, perbaikan*, benerin*, betulkan*, membetulkan*, selesaikan*, atasi*, mengatasi*, solusi*, fix*, betulin*, benahi*, pecahkan*, menyelesaikan*: fix
uji*, pengujian*, menguji*, testing*, tes*, unit test*, uji coba*, tes unit*, pengujian otomatis*, test case*, test, kasus uji*, mengetes*, ngetes*: testing
bangun*, membangun*, pembangunan*, membangunkan*: build
basis data*, database*, pangkalan data*, databasenya, mysql*, postgresql*, tabel database*, mongodb: database
kueri*, query*, sql*, query sql*, querynya: sql query
integrasi*, mengintegrasikan*, integrasikan*, hubungkan*, menghubungkan*, sambungkan*, menyambungkan*, konek*, koneksikan*, webhook*, terhubung*: integration
server*, peladen*, backend*, servernya, back end*, back-end*, hosting*: server
cloud*, awan komputasi*, komputasi awan*, aws, azure: cloud
deploy*, merilis ke server*, deployment*, ndeploy*, publikasikan aplikasi*, mendeploy*, ke produksi*, production, cicd: deploy
dokumentasi*, mendokumentasikan*, dokumentasikan*, readme, dokumentasi api*, dokumentasi teknis*, komentar kode*: documentation
dokumen*, berkas dokumen*, document*, makalah*, dokumennya, arsip surat*, makalahku: document
word, docx, file word*, dokumen word*, ms word*: word
pdf*, file pdf*, pdfnya: pdf
panduan*, buku panduan*, petunjuk*, tutorial*, manual*, pedoman*, cara penggunaan*, guide*, buku manual*, petunjuk teknis*, juknis*, buku saku*, instruksi kerja*: guide documentation
file*, berkas*, lampiran*, filenya, arsip*, fail: file
folder*, direktori*, map folder*, desktop*, foldernya, folder download*, folder unduhan*: folder
rapikan*, merapikan*, rapiin*, rapihin*, rapihkan*, atur*, mengatur*, urutkan*, mengurutkan*, kelompokkan*, mengelompokkan*, sortir*, menyortir*, beresin*, bereskan*, membereskan*, berantakan*, kategorikan*, tata, menata*, mengorganisir*, organisir*, mengarsipkan*, klasifikasikan*, ganti nama file*, acak-acakan*: organize clean
gabung*, menggabungkan*, gabungkan*, gabungin*, satukan*, menyatukan*, penggabungan*, digabung*, jadikan satu*, jadi satu*, merge*: merge
pisah*, memisahkan*, pisahkan*, bagi file*, pecah*, membagi*, belah*, potong pdf*, split*, pisahin*, pecah file*: split
isi formulir*, isikan*, mengisi*, isiin*, isi form*, pengisian*, diisi*: fill
ubah ke*, konversikan*, mengkonversi*, mengubah*, ubah*, ubahlah, jadikan*, convert*, ekspor*, mengekspor*, mengonversi*, ubahin*, export*: convert
ekstrak*, mengekstrak*, ekstraksi*, ambil data*, ambil teks*, tarik data*, ocr, extract*, menarik data*: extract
pindai*, memindai*, hasil scan*, scan*, pindaian*, dokumen scan*: ocr scan
scraping*, scrape*, ngescrape*, crawling*: scraping
rencana*, merencanakan*, perencanaan*, rencanakan*, planning*, rancangan kegiatan*, rencana kerja*, renja, rencanain*, plan: planning
rencana proyek*, manajemen proyek*, jadwal proyek*, gantt chart*, diagram gantt*, project plan*, timeline proyek*, project management*: project plan
proyek*, project*, projek*: project
tugas*, daftar tugas*, to do list*, to-do list*, todo*, pembagian tugas*, tugas harian*: task
peta jalan*, roadmap*, roadmap produk*, tahapan*: roadmap plan
tujuan*, sasaran*, target*, okr*, target kerja*, target tahunan*, target kuartal*: goals okr
prioritas*, memprioritaskan*, prioritaskan*, skala prioritas*, paling penting*, mana dulu*: prioritization
fitur*, fiturnya, fitur baru*, feature*: feature
kebutuhan sistem*, persyaratan*, spesifikasi*, prd, dokumen kebutuhan*, spek*, requirement*, analisis kebutuhan*, srs, kriteria penerimaan*, brd: requirements spec
ide, ide-ide, idemu, ideku, gagasan*, inspirasi*, idenya, ide bisnis*, ide jualan*, ide lomba*, ide usaha*, ide produk*: idea brainstorm
curah pendapat*, brainstorming*, cari ide*, pikirkan*, brainstorm*, memikirkan ide*, bertukar pikiran*, urun rembuk*, mikirin ide*, carikan ide*, usulkan*, usulan*: brainstorm
nama*, menamai*, namanya, penamaan*, nama brand*, nama toko*, nama perusahaan*, nama usaha*, nama produk*, nama merek*, nama bisnis*: name
domain*, nama domain*, domainnya: domain name
peluncuran*, meluncurkan*, luncurkan*, rilis*, merilis*, launching*, produk baru*, launch*, grand opening*, diluncurkan*, pembukaan toko*, soft opening*: launch
pertumbuhan*, menumbuhkan*, tumbuh*, growth*, mengembangkan usaha*, mengembangkan bisnis*, berkembang*, ekspansi*, menambah followers*, nambah followers*, perbanyak*, memperbanyak*, memperluas*, kembangkan*: growth
berhenti berlangganan*, churn*, pembatalan*, membatalkan*, retensi*, pelanggan kabur*, pelanggan hilang*, berhenti langganan*, kehilangan pelanggan*, pelanggan pergi*, dibatalkan*, unsubscribe*, loyalitas*, pelanggan setia*, mempertahankan pelanggan*, batal langganan*: churn cancellation
proses*, alur kerja proses*, prosedur*, sop*, alur*, proses bisnis*, tahap kerja*, flowchart*, diagram alir*, prosesnya, tata cara*, bagan alir*: process
otomatis*, otomasi*, mengotomatisasi*, otomatisasi*, mengotomatiskan*, workflow*, alur kerja*, otomatiskan*, otomatisin*, sekaligus banyak, massal*, pekerjaan berulang*, tugas berulang*, automasi*: workflow automation
risiko*, resiko*, manajemen risiko*, penilaian risiko*, analisis risiko*, mitigasi*, berisiko*, bahaya*: risk
analisis*, analisa*, menganalisis*, menganalisa*, analisiskan*, menganalisanya, analisain*, wawasan*, insight*, analitik*, kupas tuntas*, bedah*, analis*, dianalisis*: analysis analyze
prediksi*, memprediksi*, perkiraan*, proyeksi*, ramalan penjualan*, meramalkan*, peramalan*, forecast*, memperkirakan*, perkirakan*, prediksikan*, estimasi*: forecast
statistik*, statistika*, uji statistik*, signifikan*, uji t*, uji hipotesis*, rata-rata*, simpangan baku*, standar deviasi*, korelasi*, spss, anova, peluang statistik*, signifikansi*, uji normalitas*, probabilitas*: statistical
regresi*, analisis regresi*, regresi linear*, regresi linier*, regresi berganda*: regression statistical
obat*, farmasi*, senyawa*, molekul*, penemuan obat*, apoteker*, apotek*: drug
pasien*, klinis*, uji klinis*, rekam medis*, diagnosis*, diagnosa*, dokter*, kasus klinis*: patient clinical
layanan kesehatan*, rumah sakit*, perawat*, medis*, klinik*, puskesmas*, bpjs*, keperawatan*, bidan*, kedokteran*, asuhan keperawatan*: healthcare
protein*, antibodi*, struktur protein*: protein
sel, sel-sel, sel tunggal*, sel punca*, seluler*, single cell*, single-cell*: cell
gen, genom*, genetik*, dna, rna, sekuensing*, ekspresi gen*, transkriptom*, mutasi*, sekuens*: gene
kesehatan*, kesehatan mental*: health
kolaborasi*, kerja sama*, kerjasama*, berkolaborasi*, kemitraan*, mitra*, gotong royong*, bekerja sama*, partnership*, kerja tim*: collaboration
tim, timku, tim kami, divisi*, departemen*, timnya, team: team
pemasok*, vendor*, supplier*, pengadaan*, pembelian barang*, distributor*, kontraktor*, purchase order*, rantai pasok*, supply chain*, penyedia*, pembelian*: vendor
persediaan*, stok*, inventaris*, gudang*, stok barang*, stock opname*, inventori*, barang gudang*, stock barang*, kehabisan stok*, restock*: inventory
laporan mingguan*, laporan pekanan*, weekly report*, rekap mingguan*, laporan minggu ini*, ringkasan mingguan*: weekly report
perkembangan proyek*, kemajuan*, progres*, status proyek*, progress*, update proyek*, laporan kemajuan*, status pekerjaan*, perkembangan*, laporan progres*, laporan progress*: status update
pemangku kepentingan*, stakeholder*, pihak terkait*: stakeholder
pimpinan*, direksi*, atasan*, manajemen, bos*, direktur*, manajer*, manager*, dewan direksi*, kepemimpinan*, komisaris*, ceo, petinggi*, ketua*: leadership executive
harian*, setiap hari*, tiap hari*, sehari-hari*: daily
tindak lanjut*, follow up*, follow-up*, menindaklanjuti*, tindak lanjuti*, menagih kabar*, followup*, susulan*, difollow up*: follow-up
email dingin*, cold email*, cold call*, cold calling*, telemarketing*, kanvasing*, canvassing*: cold outreach
menjangkau*, prospekting*, cari pelanggan*, mencari pelanggan*, akuisisi pelanggan*, menarik pelanggan*, cari klien*, mencari klien*, pelanggan baru*, klien baru*, email penawaran*, dapat klien*, dapetin klien*, menggaet*, prospecting*, outreach*, mendekati klien*: outreach prospecting
prospek*, calon pelanggan*, calon klien*, calon pembeli*, calon konsumen*, calon customer*, calon nasabah*: prospect
leads*, lead, daftar prospek*, generasi leads*, daftar calon pelanggan*, database pelanggan*, lead generation*: lead
viral*, fyp, trending*, ngehits*, lagi hits*, tren*, booming*: viral
pelatihan*, kursus*, diklat*, training*, materi pelatihan*, kurikulum*, silabus*, kelas online*, melatih*, modul*, modul pelatihan*, trainer*, bimtek*, edukasi*: training course
rencana pelajaran*, rpp, rencana pelaksanaan pembelajaran*, modul ajar*, bahan ajar*, pelajaran*, siswa*, guru*, murid*, mengajar*, soal*, soal ujian*, kuis*, ujian*, pembelajaran*, lkpd, latihan soal*, mahasiswa*, soal latihan*, ulangan*, materi pelajaran*, pr sekolah*, pilihan ganda*, kartu belajar*: lesson plan training
lokakarya*, workshop*, seminar*, webinar*, bengkel kerja*: workshop
jelaskan*, menjelaskan*, penjelasan*, jelasin*, terangkan*, menerangkan*, uraikan*, dijelaskan*, bahasa sederhana*, bahasa yang mudah*, konsep*, pahami*, memahami*: explain
seni*, lukisan*, melukis*, lukis*, gambarkan*, menggambar*, gambarin*, karya seni*, pixel art*, sketsa*, cat air*, art: art
musik*, melodi*, instrumen musik*, aransemen*, musik latar*, backsound*: music
animasi*, kartun*, menganimasikan*, gif*, animasikan*, bergerak*: animation
motion graphic*, gerakan*, motion*, transisi*, efek gerak*: motion
basis pengetahuan*, knowledge base*, wiki*, manajemen pengetahuan*, artikel bantuan*: knowledge base
pertanyaan umum*, faq*, tanya jawab*, pertanyaan yang sering*, sering ditanyakan*: faq
akun*, rekening*, pelanggan utama*, klien utama*: account
rekonsiliasi*, mencocokkan*, pencocokan*, cocokkan*, rekening koran*, rekonsiliasi bank*, mutasi bank*, mutasi rekening*: reconciliation
tutup buku*, closing bulanan*, penutupan buku*, akhir bulan*, tutup bulan*, closing akhir bulan*, tutup tahun*: month close accounting
selisih*, varians*, penyimpangan*, realisasi anggaran*, deviasi*, anggaran vs realisasi*: variance
pembersihan data*, membersihkan data*, bersihkan data*, bersihin data*, data ganda*, duplikat*, data kotor*, data duplikat*, bersihkan*, membersihkan*, dobel*, data cleaning*, data hilang*: data cleaning
siaran pers*, rilis pers*, press release*, konferensi pers*, rilis media*: press release
humas*, hubungan masyarakat*, media massa*, krisis komunikasi*, public relation*, wartawan*, public relations*, krisis humas*: public relations
hibah*, proposal hibah*, dana hibah*, bantuan dana*, beasiswa*, proposal dana*, dana penelitian*, pkm, hibah penelitian*, esai beasiswa*, proposal pkm*: grant proposal
skripsi*, tesis*, karya tulis*, disertasi*, tugas akhir*, abstrak*, esai*, paper*, karya ilmiah*, kti, skripsiku, bab 1*, bab satu, essay*, artikel ilmiah*, karya tulis ilmiah*: thesis paper
podcast*, siniar*, podcastku: podcast
transkrip*, transkripsi*, mentranskrip*, transkripkan*, ubah suara*, suara ke teks*, suara jadi teks*, audio ke teks*, audio jadi teks*, rekaman jadi teks*, rekaman ke teks*, rekaman menjadi teks*, audio menjadi teks*, transkrip wawancara*, transkripin*, speech to text*: transcribe transcript
logo*, logonya, lambang*: logo design
ikon*, icon*, favicon*: icon
pengembangan game*, bikin game*, membuat game*, buat game*, buatkan game*, game development*, unity, game sederhana*, membuat permainan*, bikinin game*, game mobile*: game development
game*, permainan*, gim*: game
kontrak pintar*, smart contract*, solidity: smart contract
blockchain*, kripto*, crypto*, token*, nft, web3, mata uang kripto*: blockchain
pembelajaran mesin*, machine learning*, melatih model*, deep learning*, model*, jaringan saraf*, neural network*, klasifikasi gambar*, fine tuning*, model prediksi*, ml: machine learning model
prompt*, kecerdasan buatan*, ai, llm, agen ai*, ai agent*, chatgpt*: llm prompt
chatbot*, bot, bot wa*, bot whatsapp*, bot telegram*, auto reply*: chatbot agent
api*, apinya, endpoint*, rest api*, sdk: api
docker*, kontainer*, kubernetes*, container*, k8s: docker kubernetes
refaktor*, refactor*, merapikan kode*, rapikan kode*, bersihkan kode*, hutang teknis*, merefaktor*, rapiin kode*, rapikan kodingan*: refactor
tinjauan kode*, review kode*, code review*, tinjau kode*, periksa kode*, cek kode*, review code*, mereview kode*, cek kodingan*, review kodingan*: code review
commit*, pesan commit*, git*: git commit
pull request*, pr github*, merge request*: pull request
cerita pengguna*, user story*, user stories*: user story
draf*, draft*, rancangan surel*, konsep surat*, draf email*, draft email*, konsep email*: email draft
tata bahasa*, ejaan*, grammar*, salah ketik*, typo*, koreksi bahasa*, puebi, eyd, tanda baca*, proofread*, salah eja*, koreksi grammar*, kesalahan tata bahasa*, kesalahan ketik*: grammar proofread
gaya bahasa*, nada bicara*, nada*, tone*, bahasa formal*, lebih formal*, lebih sopan*, lebih santai*, formal*, sopan*, gaya penulisan*, bahasa santai*, bahasa sopan*, lebih profesional*: tone of voice
infografis*, infografik*, infographic*: infographic
wireframe*, mockup*, purwarupa*, prototipe*, prototype*, rancangan tampilan*, prototyping*: mockup wireframe
model data*, pemodelan data*, erd, skema database*, skema*, rancangan database*, desain database*, struktur database*, perancangan database*: data model
uji penetrasi*, pentest*, penetration test*, pengujian penetrasi*, pentesting*: pentest security
laporan insiden*, insiden*, pascainsiden*, postmortem*, laporan kejadian*, server down*, akar masalah*, laporan kecelakaan kerja*, berita acara*, post mortem*: incident postmortem
pemantauan*, monitoring*, memantau*, log, log server*, pantau*: logging monitoring
kinerja*, performa*, lambat*, lemot*, kecepatan*, lelet*, percepat*, mempercepat*, loading*, performance: performance
frontend*, front end*, front-end*, responsif*, komponen*: frontend
react, reactjs, react.js: react
vue, vuejs: vue
python, python nya, phyton: python
java, javanya: java
javascript, js: javascript
typescript,: typescript
html, css: html css
php,: php
github,: github
figma,: figma
notion,: notion
slack,: slack
wordpress*,: wordpress
shopify,: shopify
wa, whatsapp*, telegram*, line official: messaging
json,: json
migrasi*, memigrasikan*, memindahkan data*, upgrade*, memutakhirkan*: migration upgrade
arsitektur*, rancangan sistem*, desain sistem*, perancangan sistem*, arsitektur sistem*: architecture
regex, ekspresi reguler*: regex
program referral*, referral*, ajak teman*, program rujukan*: referral
influencer*, pemengaruh*, endorse*, endorsement*, afiliasi*, affiliate*, selebgram*, kol: influencer
negosiasi*, bernegosiasi*, tawar menawar*, menawar harga*, nego*, nego harga*, negosiasi gaji*: negotiation
keberatan*, kemahalan*, terlalu mahal*, harga mahal*, menangani penolakan*, penolakan*: objection
crm, manajemen pelanggan*, data pelanggan*: crm
pipeline*, pipeline penjualan*, pipeline sales*: sales pipeline
tanda tangan*, ttd, tandatangan*, tanda tangan digital*, menandatangani*, ditandatangani*: signature
templat*, template*, format surat*, contoh format*: template
daftar periksa*, checklist*, ceklis*, cek list*, daftar cek*: checklist
kebijakan*, peraturan perusahaan*, aturan perusahaan*, peraturan*, tata tertib*, aturan kantor*, kebijakan perusahaan*, aturan*: policy
pemosisian*, positioning*, proposisi nilai*, keunggulan*, keunikan*, usp, nilai jual*, nilai tambah*: positioning
produk*, produkku, barang dagangan*, produknya, product: product
manajer produk*, product manager*, manajemen produk*, product owner*: product manager
swot*, analisis swot*, analisa swot*: swot
uji a/b, a/b testing, a/b test, ab testing: ab testing
sprint*, scrum*, agile*, backlog*: sprint planning
retrospektif*, retro*, evaluasi sprint*, pelajaran yang dipetik: retrospective
keputusan*, pengambilan keputusan*, memutuskan*, mengambil keputusan*: decision
perbandingan*, bandingkan*, membandingkan*, bandingin*, komparasi*, banding*: comparison
pencarian*, search: search
tanda air*, watermark*: watermark
audit*, audit internal*, auditor*, iso: audit
cetak 3d*, 3d printing*, model 3d*, 3d: 3d model
storyboard*, papan cerita*, skenario*, naskah film*, naskah drama*: storyboard
pengiriman*, logistik*, ekspedisi*, ongkir*, kirim barang*: shipping
acara*, event*, pameran*, konser*, panitia*, susunan acara*, rundown*, gathering*: event
kualitas produk*, kendali mutu*, quality control*, mutu*, qc, pengendalian mutu*: quality
insinyur*, engineer*, teknik mesin*, teknik sipil*: engineering
seninya, senin*, keluhan tetangga*, idealnya, ideal*, tesmak, karangan bunga*, karang taruna*, moderator, modern*, kasih*, kasur*, kasus*, tarian*, jualah, malaria, bukankah, formula*, suratan, produksi*, produktif*, produktivitas*, tumbuhan*, tiket kereta*, tiket konser*, tokoh*, identik*, identifikasi*, format*, tatap*, usahakan*, usahain*, tekstur*, tekstil*, belahan*, belah ketupat*, gambaran*, kerabat*, sosis*, listrik*, kodein, kodok*, uangkap, gengsi*, laparoskopi, kreditur, bedak*, pasaran bola, tujuannya apa:
anak perusahaan*, anak usaha*: company
`,
};
