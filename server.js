const express = require('express');
const puppeteer = require('puppeteer');
const {
    trendingCategoryAnalytics,
    topSearchesAnalytics,
    categoryClickAnalytics,
    reportPeriod
} = require('./data');
const { generateReportHtml } = require('./report-generator');

const app = express();
const port = process.env.PORT || 3000;

/**
 * ROUTE: HOME DASHBOARD
 */
app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8" />
      <title>Analytics Dashboard</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
        body {
          font-family: 'Inter', sans-serif;
          background: #f8fafc;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100vh;
          margin: 0;
        }
        .card {
          background: white;
          padding: 40px;
          border-radius: 16px;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
          text-align: center;
          max-width: 400px;
          width: 100%;
        }
        h1 { margin-top: 0; color: #1e293b; }
        p { color: #64748b; margin-bottom: 30px; }
        .btn {
          display: block;
          width: 100%;
          padding: 12px;
          margin-bottom: 12px;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.2s;
          box-sizing: border-box;
        }
        .btn-primary {
          background: #2563eb;
          color: white;
        }
        .btn-primary:hover { background: #1d4ed8; }
        .btn-secondary {
          background: #e2e8f0;
          color: #1e293b;
        }
        .btn-secondary:hover { background: #cbd5e1; }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>Analytics Dashboard</h1>
        <p>Select an action to proceed</p>
        <a href="/view" class="btn btn-secondary">View Report</a>
        <a href="/download" class="btn btn-primary">Download PDF</a>
      </div>
    </body>
    </html>
  `);
});

/**
 * ROUTE: VIEW HTML (For debugging)
 */
app.get('/view', (req, res) => {
    const html = generateReportHtml(
        trendingCategoryAnalytics,
        topSearchesAnalytics,
        categoryClickAnalytics,
        reportPeriod
    );
    res.send(html);
});

/**
 * ROUTE: DOWNLOAD PDF
 */
app.get('/download', async (req, res) => {
    const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    try {
        const page = await browser.newPage();
        const html = generateReportHtml(
            trendingCategoryAnalytics,
            topSearchesAnalytics,
            categoryClickAnalytics,
            reportPeriod
        );

        await page.setContent(html, { waitUntil: 'networkidle0' });

        const pdfBuffer = await page.pdf({
            format: 'A4',
            printBackground: true,
            margin: {
                top: '20mm',
                bottom: '20mm',
                left: '15mm',
                right: '15mm'
            }
        });

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename="analytics-report.pdf"');
        res.send(pdfBuffer);
    } catch (err) {
        console.error(err);
        res.status(500).send('Failed to generate PDF');
    } finally {
        await browser.close();
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
    console.log(`View Report   → http://localhost:${port}/view`);
    console.log(`Download PDF  → http://localhost:${port}/download`);
});
