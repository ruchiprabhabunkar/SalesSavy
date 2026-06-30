const fs = require('fs');
const path = require('path');

const files = [
    'index.html',
    'login.html',
    'adminlogin.html',
    'register.html',
    'customer_home.html',
    'admin_home.html',
    'add_product.html',
    'view_products.html',
    'cart.html'
];

const toggleFiles = ['index.html', 'customer_home.html', 'admin_home.html'];

files.forEach(file => {
    const filePath = path.join(__dirname, file);
    if (!fs.existsSync(filePath)) return;
    
    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;

    // 1. Add CSS
    if (!content.includes('css/dark-mode.css')) {
        content = content.replace('</head>', '    <link rel="stylesheet" href="css/dark-mode.css">\n</head>');
        changed = true;
    }

    // 2. Add JS
    if (!content.includes('js/dark-mode.js')) {
        content = content.replace('</body>', '    <script src="js/dark-mode.js"></script>\n</body>');
        changed = true;
    }

    // 3. Add Toggle Button (if applicable)
    if (toggleFiles.includes(file) && !content.includes('global-theme-toggle')) {
        const toggleHtml = `\n            <button class="global-theme-toggle" aria-label="Toggle Dark Mode">\n                <i class="fa-solid fa-moon"></i>\n            </button>`;
        
        if (file === 'index.html') {
            // Find existing nav-links and replace inline theme-toggle
            // Wait, we need to remove the inline theme-toggle first if it exists
            content = content.replace(/<button id="theme-toggle" class="theme-toggle"[\s\S]*?<\/button>/, '');
            // Also remove inline dark mode css in index.html
            content = content.replace(/\[data-theme="dark"\]\s*{[\s\S]*?}/, '');
            content = content.replace(/<!-- Theme Toggle Script -->[\s\S]*?<\/script>/, '');
            // Re-insert global toggle
            content = content.replace(/<div class="nav-links">([\s\S]*?)<\/div>/, `<div class="nav-links">$1${toggleHtml}\n        </div>`);
        } else if (file === 'customer_home.html') {
            content = content.replace(/<div class="nav-links">([\s\S]*?)<\/div>/, `<div class="nav-links">$1${toggleHtml}\n        </div>`);
        } else if (file === 'admin_home.html') {
            content = content.replace(/<div class="nav-links">([\s\S]*?)<\/div>/, `<div class="nav-links">$1${toggleHtml}\n        </div>`);
        }
        changed = true;
    }

    if (changed) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated ${file}`);
    }
});
