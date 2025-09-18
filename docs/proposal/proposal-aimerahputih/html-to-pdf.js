const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

async function generatePDF() {
    console.log('🚀 Starting PDF generation...');
    
    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    try {
        const page = await browser.newPage();
        
        // Read HTML content
        const htmlPath = path.resolve('docs/proposal/aimerahputih.html');
        const htmlContent = fs.readFileSync(htmlPath, 'utf8');
        
        // Set content and wait for fonts to load
        await page.setContent(htmlContent, { 
            waitUntil: 'networkidle0',
            timeout: 30000 
        });
        
        // Wait a bit more for Google Fonts to load
        await page.evaluateHandle('document.fonts.ready');
        await page.waitForTimeout(2000);
        
        console.log('📄 Generating PDF...');
        
        // Generate PDF
        const pdfPath = path.resolve('docs/proposal/aimerahputih.pdf');
        await page.pdf({
            path: pdfPath,
            format: 'A4',
            margin: {
                top: '20mm',
                right: '15mm',
                bottom: '20mm',
                left: '15mm'
            },
            printBackground: true,
            preferCSSPageSize: false,
            displayHeaderFooter: false,
        });
        
        console.log('✅ PDF generated successfully!');
        console.log(`📄 File saved: ${pdfPath}`);
        
        // Check file size
        const stats = fs.statSync(pdfPath);
        const fileSizeInKB = Math.round(stats.size / 1024);
        console.log(`📊 File size: ${fileSizeInKB} KB`);
        
    } catch (error) {
        console.error('❌ Error generating PDF:', error);
    } finally {
        await browser.close();
    }
}

// Run the function
generatePDF().catch(console.error); 