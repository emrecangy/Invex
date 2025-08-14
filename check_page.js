const puppeteer = require('puppeteer');

(async () => {
  try {
    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    
    // Listen for console messages
    page.on('console', msg => {
      console.log('BROWSER:', msg.type().toUpperCase(), msg.text());
    });
    
    // Listen for errors
    page.on('error', err => {
      console.log('ERROR:', err.message);
    });
    
    page.on('pageerror', err => {
      console.log('PAGE ERROR:', err.message);
    });
    
    console.log('Navigating to device catalog page...');
    await page.goto('http://localhost:3001/device-catalog', { waitUntil: 'networkidle2' });
    
    // Wait for page to load
    await page.waitForTimeout(5000);
    
    // Get page title
    const title = await page.title();
    console.log('Page title:', title);
    
    // Check if loading indicator is present
    const loading = await page.$('.animate-spin');
    if (loading) {
      console.log('Loading indicator found - page is still loading');
    } else {
      console.log('Loading indicator not found - page has loaded');
    }
    
    // Check for error messages
    const errorElements = await page.$$eval('[class*="error"], [class*="destructive"]', elements => 
      elements.map(el => el.textContent)
    );
    
    if (errorElements.length > 0) {
      console.log('Error messages found:', errorElements);
    } else {
      console.log('No error messages found on page');
    }
    
    // Get device count
    const deviceCount = await page.evaluate(() => {
      const countElement = document.querySelector('p[class*="muted-foreground"]');
      return countElement ? countElement.textContent : 'Not found';
    });
    console.log('Device count text:', deviceCount);
    
    // Check for device cards
    const deviceCards = await page.$$('.group');
    console.log('Number of device cards found:', deviceCards.length);
    
    // Get page content for debugging
    const bodyText = await page.evaluate(() => document.body.innerText);
    console.log('Page content preview:', bodyText.substring(0, 500) + '...');
    
    await browser.close();
  } catch (error) {
    console.error('Error:', error.message);
  }
})();