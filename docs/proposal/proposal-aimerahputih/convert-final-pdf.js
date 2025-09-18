const puppeteer = require('puppeteer');
const path = require('path');

async function convertToPDF() {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    
    // Load the final HTML file
    const htmlPath = path.join(__dirname, 'aimerahputih-final.html');
    await page.goto(`file://${htmlPath}`, {
        waitUntil: 'networkidle0'
    });
    
    // Generate PDF with optimal settings
    await page.pdf({
        path: 'proposal-ai-merah-putih-final.pdf',
        format: 'A4',
        margin: {
            top: '1.2cm',
            right: '1.2cm',
            bottom: '1.2cm',
            left: '1.2cm'
        },
        printBackground: true,
        preferCSSPageSize: true,
        displayHeaderFooter: false,
        scale: 0.8
    });
    
    await browser.close();
    console.log('✅ PDF Final TERBARU berhasil dibuat: proposal-ai-merah-putih-final.pdf');
    console.log('📊 Font size: 14px (optimal untuk readability)');
    console.log('🖼️  Diagram: HD quality dengan background transparan');
    console.log('📄 Layout: Margin optimal untuk konten maksimal');
    console.log('✨ Semua revisi telah diterapkan!');
}

convertToPDF().catch(console.error); 