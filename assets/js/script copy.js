// script.js
import Chart from 'chart.js/auto';

// 1. Dapatkan elemen canvas
const ctx = document.getElementById('myChart');

// 2. Inisialisasi Chart

// besar = 300
// sedang= 150
// kecil = 100
new Chart(ctx, {
  type: 'doughnut', // Tipe grafik
  data: {
    labels: ['Januari', 'Februari', 'Maret', 'April'], // Label sumbu X
    datasets: [{
      label: 'Penjualan Bulanan',
      data: [12, 19, 3, 5], // Data angka
      backgroundColor: 'rgba(75, 192, 192, 0.2)',
      borderColor: 'rgba(75, 192, 192, 1)',
      borderWidth: 1
    }]
    // datasets: [{
    //     label: 'My First Dataset',
    //     data: [besar, kecil, sedang],
    //     backgroundColor: [
    //       'rgb(255, 99, 132)',
    //       'rgb(54, 162, 235)',
    //       'rgb(255, 205, 86)'
    //     ],
    //     hoverOffset: 4
    //   }]
  },
//   options: {
//     scales: {
//       y: {
//         beginAtZero: true // Grafik dimulai dari angka 0
//       }
//     }
//   }
});