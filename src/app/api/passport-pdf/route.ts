import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get('title') || 'Kanchipuram Silk Saree';
  const artisan = searchParams.get('artisan') || 'Murugan K.';
  const region = searchParams.get('region') || 'Kanchipuram, Tamil Nadu';
  const price = searchParams.get('price') || '18,500';

  // Exportable HTML printable layout that browsers convert to clean PDF on Ctrl+P / window.print()
  const printableHtml = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Provenance Passport - ${title}</title>
  <style>
    @page { size: 3in 5in; margin: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      margin: 0;
      padding: 16px;
      background: #FFFFEB;
      color: #1A2421;
      box-sizing: border-box;
      -webkit-print-color-adjust: exact;
    }
    .card {
      border: 2px solid #0F4A40;
      padding: 14px;
      border-radius: 8px;
      background: #ffffff;
      height: 92%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .header {
      border-bottom: 1.5px solid #E8DEC8;
      padding-bottom: 8px;
      text-align: center;
    }
    .title {
      font-family: Georgia, serif;
      font-size: 15px;
      font-weight: bold;
      color: #0F4A40;
      margin: 4px 0;
    }
    .badge {
      font-size: 8px;
      text-transform: uppercase;
      font-weight: bold;
      background: #C85A32;
      color: #ffffff;
      padding: 2px 6px;
      border-radius: 4px;
      display: inline-block;
    }
    .meta {
      font-size: 10px;
      color: #4A5568;
      margin: 8px 0;
      line-height: 1.4;
    }
    .qr-box {
      text-align: center;
      margin: 10px 0;
      padding: 8px;
      background: #FFFFEB;
      border: 1px dashed #0F4A40;
      border-radius: 6px;
    }
    .qr-text {
      font-size: 8px;
      font-weight: bold;
      color: #0F4A40;
      margin-top: 4px;
    }
    .quote {
      font-family: Georgia, serif;
      font-style: italic;
      font-size: 9px;
      text-align: center;
      color: #0F4A40;
      margin-top: 6px;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <span class="badge">Official Provenance Passport</span>
      <div class="title">${title}</div>
      <div style="font-size: 9px; color: #6B726C;">Geographical Indication GI-IN-TN-02</div>
    </div>
    <div class="meta">
      <div><strong>Master Artisan:</strong> ${artisan}</div>
      <div><strong>Origin:</strong> ${region}</div>
      <div><strong>Fair Direct Price:</strong> ₹${price}</div>
      <div><strong>Silk Mark Serial:</strong> SMOI-TN-98241</div>
    </div>
    <div class="qr-box">
      <img src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=http://localhost:3000/verify/kanchi-silk-saree-murugan-01" width="80" height="80" alt="QR" />
      <div class="qr-text">SCAN FOR ARTISAN VOICE PROVENANCE</div>
    </div>
    <div class="quote">
      “Artisans cannot type, but they are master storytellers when they speak.”
    </div>
  </div>
  <script>
    window.onload = function() { window.print(); }
  </script>
</body>
</html>`;

  return new Response(printableHtml, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
    },
  });
}
