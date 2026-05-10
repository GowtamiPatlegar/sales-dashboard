// ============================================
// CHART CONFIGURATION
// ============================================

const chartConfig = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: true,
            labels: {
                padding: 15,
                font: {
                    size: 12,
                    weight: '500'
                },
                usePointStyle: true
            }
        }
    },
    animation: {
        duration: 1000,
        easing: 'easeInOutQuart'
    }
};

// ============================================
// THEME MANAGEMENT
// ============================================

const themeToggle = document.getElementById('themeToggle');
const body = document.body;
let charts = {};

// Initialize theme
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
}

// Toggle theme
themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    
    // Update chart colors
    updateChartsTheme();
});

// ============================================
// NAVIGATION AND PAGE MANAGEMENT
// ============================================

let currentPage = 'dashboard';
const pageTitle = document.querySelector('.page-title');

function navigateToPage(pageName) {
    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-page="${pageName}"]`).classList.add('active');

    // Hide current page and show new page
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(`${pageName}-page`).classList.add('active');

    // Update page title
    const titles = {
        'dashboard': 'Dashboard',
        'sales': 'Sales Analytics',
        'customers': 'Customer Management',
        'products': 'Product Inventory',
        'settings': 'Settings & Configuration'
    };
    pageTitle.textContent = titles[pageName];
    
    currentPage = pageName;

    // Close sidebar on mobile
    if (window.innerWidth <= 768) {
        sidebar.classList.add('collapsed');
    }
}

// Add click handlers to nav items
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const pageName = item.getAttribute('data-page');
        navigateToPage(pageName);
    });
});

// Make stat cards interactive
document.querySelectorAll('.stat-card').forEach((card, index) => {
    card.addEventListener('click', () => {
        const value = card.querySelector('.stat-value').textContent;
        console.log(`Stat ${index + 1} clicked: ${value}`);
    });
});

// ============================================
// SIDEBAR TOGGLE
// ============================================

const toggleSidebarBtn = document.getElementById('toggleSidebar');
const sidebar = document.querySelector('.sidebar');

toggleSidebarBtn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
});

// ============================================
// COLOR SCHEMES
// ============================================

const lightColors = {
    primary: '#667eea',
    secondary: '#764ba2',
    success: '#43e97b',
    danger: '#f5576c',
    warning: '#f5a623',
    info: '#4facfe',
    text: '#1a202c',
    textSecondary: '#718096',
    border: '#e2e8f0',
    background: '#ffffff'
};

const darkColors = {
    primary: '#667eea',
    secondary: '#764ba2',
    success: '#43e97b',
    danger: '#f5576c',
    warning: '#f5a623',
    info: '#4facfe',
    text: '#f7fafc',
    textSecondary: '#cbd5e0',
    border: '#4a5568',
    background: '#2d3748'
};

function getColors() {
    return body.classList.contains('dark-mode') ? darkColors : lightColors;
}

function getChartTextColor() {
    return body.classList.contains('dark-mode') ? '#cbd5e0' : '#1a202c';
}

// ============================================
// SAMPLE DATA
// ============================================

const salesData = {
    monthly: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        data: [12000, 15000, 13000, 18000, 22000, 20000, 25000, 23000, 26000, 28000, 24000, 30000]
    },
    productCategory: {
        labels: ['Electronics', 'Clothing', 'Food & Beverage', 'Home & Garden', 'Sports'],
        data: [28, 22, 18, 16, 16]
    },
    yearlyRevenue: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        data2022: [45000, 48000, 50000, 52000, 54000, 56000, 58000, 60000, 62000, 65000, 68000, 70000],
        data2023: [65000, 68000, 70000, 73000, 75000, 78000, 80000, 82000, 85000, 87000, 90000, 92000],
        data2024: [85000, 88000, 90000, 92000, 95000, 98000, 100000, 102000, 105000, 107000, 110000, 112000]
    },
    regionalSales: {
        labels: ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East'],
        data: [35, 25, 20, 12, 8]
    },
    profitGrowth: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        data: [8000, 9500, 10200, 12000, 14000, 15500, 17000, 16500, 18000, 19500, 21000, 22500]
    }
};

// ============================================
// CHART INITIALIZATION
// ============================================

function initCharts() {
    const colors = getColors();
    const textColor = getChartTextColor();

    // 1. Monthly Sales Bar Chart
    const ctx1 = document.getElementById('monthlySalesChart').getContext('2d');
    charts.monthlySales = new Chart(ctx1, {
        type: 'bar',
        data: {
            labels: salesData.monthly.labels,
            datasets: [{
                label: 'Sales',
                data: salesData.monthly.data,
                backgroundColor: 'rgba(102, 126, 234, 0.7)',
                borderColor: colors.primary,
                borderWidth: 2,
                borderRadius: 5,
                tension: 0.1,
                hoverBackgroundColor: colors.secondary,
                hoverBorderWidth: 3
            }]
        },
        options: {
            ...chartConfig,
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: colors.border,
                        drawBorder: false
                    },
                    ticks: {
                        color: textColor,
                        font: { size: 11 }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: textColor,
                        font: { size: 11 }
                    }
                }
            },
            plugins: {
                ...chartConfig.plugins,
                legend: {
                    ...chartConfig.plugins.legend,
                    labels: {
                        ...chartConfig.plugins.legend.labels,
                        color: textColor
                    }
                }
            }
        }
    });

    // 2. Product Category Pie Chart
    const ctx2 = document.getElementById('productCategoryChart').getContext('2d');
    charts.productCategory = new Chart(ctx2, {
        type: 'pie',
        data: {
            labels: salesData.productCategory.labels,
            datasets: [{
                data: salesData.productCategory.data,
                backgroundColor: [
                    'rgba(102, 126, 234, 0.8)',
                    'rgba(240, 147, 251, 0.8)',
                    'rgba(79, 172, 254, 0.8)',
                    'rgba(67, 233, 123, 0.8)',
                    'rgba(245, 86, 108, 0.8)'
                ],
                borderColor: [colors.primary, '#f093fb', colors.info, colors.success, colors.danger],
                borderWidth: 2,
                hoverOffset: 8
            }]
        },
        options: {
            ...chartConfig,
            plugins: {
                ...chartConfig.plugins,
                legend: {
                    ...chartConfig.plugins.legend,
                    labels: {
                        ...chartConfig.plugins.legend.labels,
                        color: textColor
                    }
                }
            }
        }
    });

    // 3. Yearly Revenue Line Chart
    const ctx3 = document.getElementById('yearlyRevenueChart').getContext('2d');
    charts.yearlyRevenue = new Chart(ctx3, {
        type: 'line',
        data: {
            labels: salesData.yearlyRevenue.labels,
            datasets: [
                {
                    label: '2022',
                    data: salesData.yearlyRevenue.data2022,
                    borderColor: 'rgba(102, 126, 234, 0.5)',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    pointBackgroundColor: colors.primary,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                },
                {
                    label: '2023',
                    data: salesData.yearlyRevenue.data2023,
                    borderColor: 'rgba(240, 147, 251, 0.7)',
                    backgroundColor: 'rgba(240, 147, 251, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    pointBackgroundColor: '#f093fb',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                },
                {
                    label: '2024',
                    data: salesData.yearlyRevenue.data2024,
                    borderColor: colors.secondary,
                    backgroundColor: 'rgba(118, 75, 162, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    pointBackgroundColor: colors.secondary,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                }
            ]
        },
        options: {
            ...chartConfig,
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: colors.border,
                        drawBorder: false
                    },
                    ticks: {
                        color: textColor,
                        font: { size: 11 }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: textColor,
                        font: { size: 11 }
                    }
                }
            },
            plugins: {
                ...chartConfig.plugins,
                legend: {
                    ...chartConfig.plugins.legend,
                    labels: {
                        ...chartConfig.plugins.legend.labels,
                        color: textColor
                    }
                }
            }
        }
    });

    // 4. Regional Sales Doughnut Chart
    const ctx4 = document.getElementById('regionalSalesChart').getContext('2d');
    charts.regionalSales = new Chart(ctx4, {
        type: 'doughnut',
        data: {
            labels: salesData.regionalSales.labels,
            datasets: [{
                data: salesData.regionalSales.data,
                backgroundColor: [
                    'rgba(102, 126, 234, 0.8)',
                    'rgba(240, 147, 251, 0.8)',
                    'rgba(67, 233, 123, 0.8)',
                    'rgba(245, 172, 35, 0.8)',
                    'rgba(79, 172, 254, 0.8)'
                ],
                borderColor: [colors.primary, '#f093fb', colors.success, '#faac23', colors.info],
                borderWidth: 2,
                hoverOffset: 10
            }]
        },
        options: {
            ...chartConfig,
            plugins: {
                ...chartConfig.plugins,
                legend: {
                    ...chartConfig.plugins.legend,
                    labels: {
                        ...chartConfig.plugins.legend.labels,
                        color: textColor
                    }
                }
            }
        }
    });

    // 5. Profit Growth Area Chart
    const ctx5 = document.getElementById('profitGrowthChart').getContext('2d');
    charts.profitGrowth = new Chart(ctx5, {
        type: 'line',
        data: {
            labels: salesData.profitGrowth.labels,
            datasets: [{
                label: 'Profit',
                data: salesData.profitGrowth.data,
                borderColor: colors.success,
                backgroundColor: 'rgba(67, 233, 123, 0.2)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 5,
                pointHoverRadius: 7,
                pointBackgroundColor: colors.success,
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointStyle: 'circle',
                cubicInterpolationMode: 'monotone'
            }]
        },
        options: {
            ...chartConfig,
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: colors.border,
                        drawBorder: false
                    },
                    ticks: {
                        color: textColor,
                        font: { size: 11 }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: textColor,
                        font: { size: 11 }
                    }
                }
            },
            plugins: {
                ...chartConfig.plugins,
                legend: {
                    ...chartConfig.plugins.legend,
                    labels: {
                        ...chartConfig.plugins.legend.labels,
                        color: textColor
                    }
                }
            }
        }
    });
}

// ============================================
// THEME UPDATE FOR CHARTS
// ============================================

function updateChartsTheme() {
    const colors = getColors();
    const textColor = getChartTextColor();

    // Update all chart text colors
    Object.values(charts).forEach(chart => {
        if (chart) {
            // Update legend
            chart.options.plugins.legend.labels.color = textColor;
            
            // Update axis colors if they exist
            if (chart.options.scales) {
                if (chart.options.scales.y) {
                    chart.options.scales.y.grid.color = colors.border;
                    chart.options.scales.y.ticks.color = textColor;
                }
                if (chart.options.scales.x) {
                    chart.options.scales.x.ticks.color = textColor;
                    chart.options.scales.x.grid.color = colors.border;
                }
            }
            
            chart.update('none');
        }
    });
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    initCharts();
});

// Refresh charts on window resize for responsiveness
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        Object.values(charts).forEach(chart => {
            if (chart) chart.resize();
        });
    }, 250);
});

// ============================================
// INTERACTIVE FEATURES
// ============================================

// Profile menu click handler
document.querySelector('.profile').addEventListener('click', () => {
    console.log('Profile menu clicked');
});

// Additional interactivity for hover effects on chart periods
document.querySelectorAll('.chart-period').forEach(period => {
    period.addEventListener('click', (e) => {
        e.stopPropagation();
        console.log('Chart period:', period.textContent);
    });
});
