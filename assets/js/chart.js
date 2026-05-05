import Chart from 'chart.js/auto';

document.addEventListener('DOMContentLoaded', () => {
    const ctx = document.getElementById('myPieChart');

    if (ctx) {
        new Chart(ctx, {
            type: 'pie',
            data: {
                labels: ['Pria', 'Wanita'],
                datasets: [{
                    label: 'Runtime Preference',
                    data: [300, 50],
                    backgroundColor: [
                        'rgb(255, 99, 132)',
                        'rgb(54, 162, 235)'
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

