// Application logic for Insight Hub

// Generate synthetic data for demonstration purposes
function generateSyntheticData() {
    const metrics = ['temperature', 'humidity', 'air_quality'];
    const data = [];

    for (let i = 0; i < 50; i++) {
        const date = new Date();
        date.setDate(date.getDate() - i);

        metrics.forEach(metric => {
            data.push({
                date: date.toISOString().split('T')[0],
                metric: metric,
                value: (Math.random() * 100).toFixed(2)
            });
        });
    }

    return data;
}

// Application state
const state = {
    data: generateSyntheticData(),
    filteredMetric: 'temperature'
};

// Populate the raw data table
function renderDataTable() {
    const tbody = document.getElementById('data-table-body');
    tbody.innerHTML = '';

    const filteredData = state.data.filter(row => row.metric === state.filteredMetric);
    filteredData.forEach(row => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${row.date}</td>
            <td>${row.metric}</td>
            <td>${row.value}</td>
        `;
        tbody.appendChild(tr);
    });
}

// Render the analytics chart
function renderAnalyticsChart() {
    const canvas = document.getElementById('analytics-chart');
    const ctx = canvas.getContext('2d');

    // Clear the canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Get filtered data
    const filteredData = state.data.filter(row => row.metric === state.filteredMetric);

    // Prepare data for chart
    const labels = filteredData.map(row => row.date).reverse();
    const values = filteredData.map(row => parseFloat(row.value)).reverse();

    // Draw axes
    const padding = 40;
    const chartWidth = canvas.width - 2 * padding;
    const chartHeight = canvas.height - 2 * padding;

    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.strokeStyle = '#000';
    ctx.stroke();

    // Plot the data
    const maxValue = Math.max(...values);
    const xStep = chartWidth / (values.length - 1);
    const yStep = chartHeight / maxValue;

    ctx.beginPath();
    ctx.strokeStyle = 'green';
    ctx.lineWidth = 2;

    values.forEach((value, index) => {
        const x = padding + index * xStep;
        const y = canvas.height - padding - value * yStep;
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.stroke();

    // Draw labels
    ctx.font = '12px Arial';
    ctx.fillStyle = '#000';
    labels.forEach((label, index) => {
        const x = padding + index * xStep;
        const y = canvas.height - padding + 15;
        ctx.fillText(label, x, y);
    });
}

// Handle metric filter change
function handleFilterChange(event) {
    state.filteredMetric = event.target.value;
    renderDataTable();
    renderAnalyticsChart();
}

// Handle preset metric change
function handlePresetChange(event) {
    state.filteredMetric = event.target.value;
    renderDataTable();
    renderAnalyticsChart();
}

// Reset filters
function resetFilters() {
    const filterDropdown = document.getElementById('filter');
    const presetDropdown = document.getElementById('preset-metric');
    filterDropdown.value = 'temperature';
    presetDropdown.value = '';
    state.filteredMetric = 'temperature';
    renderDataTable();
    renderAnalyticsChart();
}

// Initialize application
function init() {
    // Wire up filter change event
    const filterDropdown = document.getElementById('filter');
    filterDropdown.addEventListener('change', handleFilterChange);

    const presetDropdown = document.getElementById('preset-metric');
    presetDropdown.addEventListener('change', handlePresetChange);

    const resetButton = document.getElementById('reset-filters');
    resetButton.addEventListener('click', resetFilters);

    // Update active state for navigation
    document.querySelectorAll('.sidebar nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelectorAll('.sidebar nav a').forEach(a => a.classList.remove('active'));
            this.classList.add('active');
            document.querySelectorAll('section').forEach(section => section.classList.remove('active'));
            document.querySelector(this.getAttribute('href')).classList.add('active');
        });
    });

    // Render initial views
    renderDataTable();
    renderAnalyticsChart();
}

// Run the application
init();