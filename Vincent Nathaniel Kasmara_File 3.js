
        //  Penjelasan: Ini adalah event listener yang memastikan seluruh kode JavaScript di dalamnya baru akan berjalan setelah semua elemen HTML di halaman selesai dimuat.
        document.addEventListener('DOMContentLoaded', function() {
            
            //  Penjelasan: Bagian ini mendeklarasikan variabel konstanta untuk menyimpan referensi ke elemen-elemen HTML penting (layar display, gambar status, dan semua tombol kalkulator) agar lebih mudah dipanggil dan dimuat oleh JavaScript. 
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            //  Penjelasan: Variabel ini menyimpan link URL untuk setiap gambar status (normal, sukses, error) agar mudah diganti-ganti oleh fungsi changeImage. 
            const imgNormal = 'https://placehold.co/400x100/374151/E5E7EB?text=Kalkulator';
            const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!';
            const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';

            /**
              Penjelasan: Bagian ini adalah sebuah function yang tugasnya mengubah gambar status. Fungsi ini menerima satu parameter state (success atau error). Berdasarkan state yang diberikan, fungsi ini akan mengubah atribut src (sumber gambar) dari elemen statusImage.
             */
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    //  Penjelasan: Jika state bukan success atau error, gambar akan dikembalikan ke kondisi normal/awal. 
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
              Penjelasan: Fungsi ini digunakan untuk membersihkan layar kalkulator dengan mengosongkan nilai pada display dan memanggil fungsi changeImage untuk mengembalikan gambar status ke normal. 
             */
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar
            }

            /**
              JPenjelasan: Fungsi ini untuk menghapus satu karakter terakhir dari layar display menggunakan metode slice(0, -1) untuk mengambil semua string kecuali karakter terakhir. 
             */
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
              Penjelasan: Fungsi ini menambahkan angka atau operator yang ditekan ke akhir string yang ada di layar display.
             */
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
              Penjelasan: Ini adalah fungsi utama untuk melakukan kalkulasi. Fungsi ini dipanggil saat tombol = ditekan. 
             */
            function calculateResult() {
                //  Penjelasan: Fungsi bagian ini adalah untuk pengecekan awal, jika layar kosong dan = ditekan, tampilkan pesan "Kosong!"" dan gambar error. 
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    //  Penjelasan: setTimeout adalah fungsi JS untuk menjalankan kode setelah jeda waktu tertentu. Di sini, fungsi clearDisplay akan dipanggil setelah 1.5 detik (1500 milidetik).
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    //  Penjelasan: eval() adalah fungsi JS yang bisa mengeksekusi string sebagai kode. Di sini, fungsi ini digunakan untuk menghitung matematika yang ada di layar display.
                    let result = eval(display.value
                        .replace(/%/g, '/100') //  Penjelasan: Sebelum dievaluasi, semua karakter % diubah menjadi /100 agar bisa dihitung dengan benar. 
                    ); 
                    
                    //  Penjelasan: Pengecekan isFinite untuk memastikan hasilnya adalah angka yang valid (bukan Infinity seperti hasil 1/0). 
                    if (isFinite(result)) {
                        display.value = result;
                        changeImage('success'); //  Penjelasan: Jika berhasil, panggil fungsi untuk menampilkan gambar "Sukses!".
                    } else {
                        throw new Error("Hasil tidak valid");
                    }

                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error'); //  Penjelasan: Jika terjadi error saat kalkulasi, tampilkan pesan Error dan gambar error, lalu bersihkan layar setelah 1.5 detik. 
                    setTimeout(clearDisplay, 1500);
                }
            }


            //  Penjelasan: Kode ini menambahkan event listener ke setiap tombol kalkulator untuk mendengar atau memantau fungsi click.
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    //  Penjelasan: switch adalah struktur kontrol seperti if-else yang lebih rapi untuk banyak kondisi untuk memeriksa nilai dari value tombol yang ditekan.
                    switch(value) {
                        case 'C':
                            //  Penjelasan: Jika tombol C ditekan, panggil fungsi clearDisplay. 
                            clearDisplay();
                            break;
                        case 'DEL':
                            //  Penjelasan: Jika tombol DEL ditekan, panggil fungsi deleteLastChar.
                            deleteLastChar();
                            break;
                        case '=':
                            //  Penjelasan: Jika tombol = ditekan, panggil fungsi calculateResult. 
                            calculateResult();
                            break;
                        default:
                            //  Penjelasan: default dijalankan jika tidak ada case yang cocok (artinya, tombol angka atau operator lain yang ditekan).
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            //  Penjelasan: Event listener disini memantau atau mendengarkan penekanan tombol keyboard di seluruh halaman yang memungkinkan pengguna untuk menggunakan kalkulator dengan keyboard. 
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                } else if (key === 'Enter' || key === '=') {
                    calculateResult();
                    e.preventDefault();
                } else if (key === 'Backspace') {
                    deleteLastChar();
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });
    