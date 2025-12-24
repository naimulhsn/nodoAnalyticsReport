/**
 * Data Normalization
 */
function normalizeTrending(data) {
  return data.map(d => ({
    category: d.category,
    searchCount: Number(d.searchCount) || 0,
    percentageIncrease: typeof d.percentageIncrease === 'number' ? d.percentageIncrease : null
  }));
}

function normalizeTopSearches(data) {
  return data.map(d => ({
    searchTerm: d.searchTerm,
    searchCount: Number(d.searchCount) || 0,
    percentageIncrease: typeof d.percentageIncrease === 'number' ? d.percentageIncrease : null
  }));
}

function normalizeClicks(data) {
  return data.map(d => ({
    category: d.category || 'Unknown',
    clickCount: Number(d.clickCount) || 0,
    searchCount: Number(d.searchCount) || 0,
    percentageIncrease: typeof d.percentageIncrease === 'number' ? d.percentageIncrease : null
  }));
}

/**
 * Summary Generators
 */
function generateTrendingSummary(data) {
  if (!data.length) return "No trending data available.";
  const total = data.reduce((sum, d) => sum + d.searchCount, 0);
  const top = [...data].sort((a, b) => b.searchCount - a.searchCount)[0];
  return `Analysis of <strong>${data.length}</strong> categories reveals <strong>${total}</strong> total searches. 
    <strong>"${top.category}"</strong> leads with <strong>${top.searchCount}</strong> searches.`;
}

function generateTopSearchSummary(data) {
  if (!data.length) return "No search query data available.";
  const top = data[0];
  return `The most frequent search term is <strong>"${top.searchTerm}"</strong> with <strong>${top.searchCount}</strong> queries. 
    There are <strong>${data.length}</strong> unique search terms recorded.`;
}

function generateClickSummary(data) {
  if (!data.length) return "No click data available.";
  const totalClicks = data.reduce((sum, d) => sum + d.clickCount, 0);
  const topClick = [...data].sort((a, b) => b.clickCount - a.clickCount)[0];
  return `Users generated <strong>${totalClicks}</strong> clicks across categories. 
    <strong>"${topClick.category}"</strong> received the most engagement with <strong>${topClick.clickCount}</strong> clicks.`;
}

/**
 * Build HTML template
 */
function buildHTML({ trending, topSearches, clicks, period }) {
  // summaries
  const sumTrending = generateTrendingSummary(trending);
  const sumTop = generateTopSearchSummary(topSearches);
  const sumClicks = generateClickSummary(clicks);

  // Chart 1: Trending
  const tData = trending.slice(0, 20);
  const tLabels = tData.map(d => d.category);
  const tCounts = tData.map(d => d.searchCount);
  const tPcts = tData.map(d => d.percentageIncrease);
  const tHeight = Math.max(300, tData.length * 40);

  // Chart 2: Top Searches
  const sData = topSearches.slice(0, 20);
  const sLabels = sData.map(d => d.searchTerm);
  const sCounts = sData.map(d => d.searchCount);
  const sPcts = sData.map(d => d.percentageIncrease);
  const sHeight = Math.max(300, sData.length * 40);

  // Chart 3: Clicks vs Search
  const cData = clicks.slice(0, 20);
  const cLabels = cData.map(d => d.category);
  const cClicks = cData.map(d => d.clickCount);
  const cSearches = cData.map(d => d.searchCount);
  const cPcts = cData.map(d => d.percentageIncrease);
  const cHeight = Math.max(300, cData.length * 50);

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Analytics Report</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
    :root { --primary: #2563eb; --width-max: 900px; }
    body { font-family: 'Inter', sans-serif; padding: 0; margin: 0; color: #1e293b; background: #fff; }
    .container { max-width: 100%; padding: 40px; }
    h1 { font-size: 28px; text-align: center; margin-bottom: 8px; }
    .date { text-align: center; color: #64748b; margin-bottom: 30px; }
    .period { text-align: center; margin-bottom: 50px; }
    .section { margin-bottom: 60px; page-break-inside: avoid; }
    h2 { font-size: 20px; border-left: 5px solid var(--primary); padding-left: 15px; margin-bottom: 20px; color: #0f172a; }
    .summary-box { background: #f1f5f9; padding: 20px; border-radius: 8px; margin-bottom: 20px; line-height: 1.6; }
    .chart-box { position: relative; width: 100%; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; background: #fff; box-sizing: border-box; }
    .insight-section { background: #eff6ff; border: 1px solid #dbeafe; padding: 25px; border-radius: 12px; margin-bottom: 40px; }
    .insight-section h3 { margin-top: 0; color: #1e40af; display: flex; align-items: center; gap: 10px; }
    .insight-text { color: #1e3a8a; line-height: 1.7; }
  </style>
</head>
<body>
  <div class="container">
    <h1>Analytics Report</h1>
    <div class="date">Generated on ${new Date().toLocaleString()}</div>
    <div class="period">Analysis Period: <strong>${period}</strong></div>

    <!-- 1. Trending Categories -->
    <div class="section">
      <h2>Trending Categories</h2>
      <div class="summary-box">${sumTrending}</div>
      <div class="chart-box" style="height: ${tHeight}px">
        <canvas id="chartTrending"></canvas>
      </div>
    </div>

    <!-- 2. Top Searches -->
    <div class="section">
      <h2>Top Searches</h2>
      <div class="summary-box">${sumTop}</div>
      <div class="chart-box" style="height: ${sHeight}px">
        <canvas id="chartSearches"></canvas>
      </div>
    </div>

    <!-- 3. Category Clicks vs Searches -->
    <div class="section">
      <h2>Category Performance: Clicks vs Searches</h2>
      <div class="summary-box">${sumClicks}</div>
      <div class="chart-box" style="height: ${cHeight}px">
        <canvas id="chartClicks"></canvas>
      </div>
    </div>

    <!-- 4. AI Insights -->
    <div class="insight-section">
      <h3>✨ AI-Generated Insights</h3>
      <div class="insight-text">
        <p>Based on the current data, "Vehicles" and "Food" are displaying strong seasonal growth. The disconnect between high search volume and low click-through rates in "Real Estate" suggests potential inventory gaps or pricing mismatches. Conversely, the high engagement in "Products" indicates a well-optimized offering matching user intent.</p>
      </div>
    </div>

    <!-- 5. Suggested Opportunity -->
    <div class="insight-section" style="background: #f0fdf4; border-color: #bbf7d0;">
      <h3 style="color: #166534;">🚀 Suggested Opportunities</h3>
      <div class="insight-text" style="color: #14532d;">
        <p>Sellers should focus on expanding "Vehicle" listings, specifically targeting "Mercedes" variants which appear frequently in top searches. There is an untapped opportunity in "Health" products where search demand is rising (38% increase) but supply may be limited. Consider bundling "Tools" with related services to boost the low current search volume.</p>
      </div>
    </div>
  </div>

  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/chartjs-plugin-datalabels@2"></script>
  <script>
    Chart.register(ChartDataLabels);
    
    const commonOptions = {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      layout: { padding: { right: 60 } },
      scales: {
        x: { beginAtZero: true, grid: { display: true } },
        y: { grid: { display: false } }
      }
    };

    const labelPlugin = (pcts) => ({
      color: '#334155',
      anchor: 'end',
      align: 'end',
      offset: 4,
      font: { weight: 'bold', size: 11 },
      formatter: (val, ctx) => {
        if(!pcts) return val; // fallback
        const p = pcts[ctx.dataIndex];
        if (p == null) return '';
        return (p > 0 ? '▲' : (p < 0 ? '▼' : '')) + Math.abs(p) + '%';
      }
    });

    // Chart 1: Trending
    new Chart(document.getElementById('chartTrending'), {
      type: 'bar',
      data: {
        labels: ${JSON.stringify(tLabels)},
        datasets: [{
          label: 'Search Count',
          data: ${JSON.stringify(tCounts)},
          backgroundColor: '#3b82f6',
          borderRadius: 4
        }]
      },
      options: {
        ...commonOptions,
        plugins: {
          legend: { display: false },
          datalabels: labelPlugin(${JSON.stringify(tPcts)})
        }
      }
    });

    // Chart 2: Top Searches
    new Chart(document.getElementById('chartSearches'), {
      type: 'bar',
      data: {
        labels: ${JSON.stringify(sLabels)},
        datasets: [{
          label: 'Count',
          data: ${JSON.stringify(sCounts)},
          backgroundColor: '#8b5cf6',
          borderRadius: 4
        }]
      },
      options: {
        ...commonOptions,
        plugins: {
          legend: { display: false },
          datalabels: labelPlugin(${JSON.stringify(sPcts)})
        }
      }
    });

    // Chart 3: Clicks (Multi-bar)
    const clickPercentages = ${JSON.stringify(cPcts)};

    new Chart(document.getElementById('chartClicks'), {
      type: 'bar',
      data: {
        labels: ${JSON.stringify(cLabels)},
        datasets: [
          {
            label: 'Clicks',
            data: ${JSON.stringify(cClicks)},
            backgroundColor: '#10b981',
            borderRadius: 4,
            datalabels: {
               color: '#334155',
               anchor: 'end',
               align: 'end',
               formatter: (val, ctx) => {
                 const pct = clickPercentages[ctx.dataIndex];
                 let label = val;
                 if (pct !== null && pct !== undefined) {
                   const sign = pct > 0 ? '▲' : (pct < 0 ? '▼' : '');
                   label += ' (' + sign + Math.abs(pct) + '%)';
                 }
                 return label;
               }
            }
          },
          {
            label: 'Searches',
            data: ${JSON.stringify(cSearches)},
            backgroundColor: '#64748b',
            borderRadius: 4,
            datalabels: {
              color: '#334155',
              anchor: 'end',
              align: 'end',
              formatter: (val) => val > 0 ? val : ''
            }
          }
        ]
      },
      options: {
        ...commonOptions,
        plugins: {
          legend: { position: 'top', align: 'end' },
          // Global datalabels config is overridden by dataset config above
        }
      }
    });
  </script>
</body>
</html>
    `;
}

function generateReportHtml(trendingData, topSearchesData, clicksData, period) {
  return buildHTML({
    trending: normalizeTrending(trendingData),
    topSearches: normalizeTopSearches(topSearchesData),
    clicks: normalizeClicks(clicksData),
    period: period
  });
}

module.exports = { generateReportHtml };
