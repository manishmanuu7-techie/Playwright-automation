
import type {
  FullConfig,
  FullResult,
  Reporter,
  Suite
} from '@playwright/test/reporter';

import fs from 'fs';
import path from 'path';

class CustomHtmlReporter implements Reporter {

  private suite!: Suite;

  // Called when test execution starts
  onBegin(config: FullConfig, suite: Suite) {
    this.suite = suite;

    console.log('Custom HTML Reporter Started');
  }

  // Called after all tests finish
  async onEnd(result: FullResult) {

    const tests = this.suite.allTests();

    const summary = {
      total: tests.length,
      passed: 0,
      failed: 0,
      skipped: 0,
      flaky: 0
    };

    // Collect test execution details
    const testDetails = tests.map((test) => {

      const outcome = test.outcome();

      let status = 'Skipped';

      if (outcome === 'expected') {
        summary.passed++;
        status = 'Passed';

      } else if (outcome === 'unexpected') {
        summary.failed++;
        status = 'Failed';

      } else if (outcome === 'flaky') {
        summary.flaky++;
        status = 'Flaky';

      } else {
        summary.skipped++;
      }

      return {
        title: test.title,
        file: test.location.file,
        status
      };
    });

    // Calculate percentages
    const passPercentage = summary.total
      ? ((summary.passed / summary.total) * 100).toFixed(2)
      : '0.00';

    const failPercentage = summary.total
      ? ((summary.failed / summary.total) * 100).toFixed(2)
      : '0.00';

    // Prepare test case rows
    const rows = testDetails.map((test) => `
      <tr>
        <td>${this.escapeHtml(test.title)}</td>
        <td>${this.escapeHtml(test.file)}</td>
        <td class="${test.status.toLowerCase()}">
          ${test.status}
        </td>
      </tr>
    `).join('');

    // HTML dashboard
    const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Playwright Automation Dashboard</title>

      <style>
        body {
          font-family: Arial, sans-serif;
          background: #f4f6f9;
          padding: 30px;
          color: #263238;
        }

        h1 {
          text-align: center;
        }

        .cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 15px;
        }

        .card {
          background: white;
          padding: 22px;
          border-radius: 10px;
          text-align: center;
          box-shadow: 0 2px 8px #ddd;
        }

        .number {
          font-size: 32px;
          font-weight: bold;
        }

        .passed { color: #16a34a; }
        .failed { color: #dc2626; }
        .skipped { color: #64748b; }
        .flaky { color: #d97706; }

        .bar {
          height: 14px;
          background: #ddd;
          border-radius: 10px;
          overflow: hidden;
          margin: 10px 0 20px;
        }

        .fill {
          height: 100%;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          background: white;
          margin-top: 20px;
        }

        th, td {
          padding: 13px;
          border-bottom: 1px solid #ddd;
          text-align: left;
        }

        th {
          background: #1e293b;
          color: white;
        }
      </style>
    </head>

    <body>

      <h1>Playwright Automation Dashboard</h1>

      <div class="cards">

        <div class="card">
          <div class="number">${summary.total}</div>
          Total Tests
        </div>

        <div class="card">
          <div class="number passed">${summary.passed}</div>
          Passed
        </div>

        <div class="card">
          <div class="number failed">${summary.failed}</div>
          Failed
        </div>

        <div class="card">
          <div class="number skipped">${summary.skipped}</div>
          Skipped
        </div>

        <div class="card">
          <div class="number flaky">${summary.flaky}</div>
          Flaky
        </div>

      </div>

      <h2>Pass Percentage: ${passPercentage}%</h2>

      <div class="bar">
        <div class="fill"
          style="width:${passPercentage}%; background:#16a34a">
        </div>
      </div>

      <h2>Fail Percentage: ${failPercentage}%</h2>

      <div class="bar">
        <div class="fill"
          style="width:${failPercentage}%; background:#dc2626">
        </div>
      </div>

      <h2>Test Execution Details</h2>

      <table>
        <tr>
          <th>Test Case</th>
          <th>File</th>
          <th>Status</th>
        </tr>

        ${rows}

      </table>

      <p>Execution Status: ${result.status}</p>

    </body>
    </html>
    `;

    // Create report folder
    const outputDir = path.join(
      process.cwd(),
      'custom-report'
    );

    await fs.promises.mkdir(outputDir, {
      recursive: true
    });

    // Generate HTML report
    await fs.promises.writeFile(
      path.join(outputDir, 'index.html'),
      html,
      'utf-8'
    );

    console.log('--------------------------------');
    console.log('Custom HTML Report Generated');
    console.log('Total Tests:', summary.total);
    console.log('Passed:', summary.passed);
    console.log('Failed:', summary.failed);
    console.log('Skipped:', summary.skipped);
    console.log('Flaky:', summary.flaky);
    console.log('Pass Percentage:', passPercentage + '%');
    console.log('Fail Percentage:', failPercentage + '%');
    console.log('--------------------------------');
  }

  // Escape HTML characters in test names
  private escapeHtml(value: string): string {
    return value.replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]!);
  }
}

// IMPORTANT: Default export
export default CustomHtmlReporter;
