import Chart from 'chart.js/auto';

document.addEventListener('DOMContentLoaded', async () => {
    const ctx = document.getElementById('myPieChart');

    if (!ctx) {
        console.error("Canvas tidak ditemukan!");
        return;
    }

    try {
        const response = await fetch('https://script.google.com/macros/s/AKfycbza0OIfZ_R3hT2If8IR-Jma4TApkgXK5wm7_oEaLElGmtYCWH9rVjf-Szab2MkMIG_r1Q/exec'); // ganti URL
        const data = await response.json();

        let pria = 0;
        let wanita = 0;

        data.forEach(item => {
            if (item.gender == 1) pria++;
            else if (item.gender == 2) wanita++;
        });

        new Chart(ctx, {
            type: 'pie',
            data: {
                labels: ['Pria', 'Wanita'],
                datasets: [{
                    label: 'Jumlah Peserta',
                    data: [pria, wanita],
                    backgroundColor: [
                        'rgb(54, 162, 235)', // Pria
                        'rgb(255, 99, 132)'  // Wanita
                    ]
                }]
            },
            options: {
                responsive: true
            }
        });

    } catch (error) {
        console.error("Gagal fetch data:", error);
    }
});


document.addEventListener('DOMContentLoaded', () => {
    const ctx = document.getElementById('myBarChart');

    if (ctx) {
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Bun', 'Node', 'Deno'],
                datasets: [{
                    label: 'Runtime Preference',
                    data: [300, 50, 100],
                    backgroundColor: [
                        'rgb(255, 99, 132)',
                        'rgb(54, 162, 235)',
                        'rgb(255, 205, 86)'
                    ]
                }]
            },
            options: {
                responsive: true
            }
        });
    } else {
        console.error("Canvas tidak ditemukan!");
    }
});

