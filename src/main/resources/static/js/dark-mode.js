/* 
=========================================================
   GLOBAL DARK MODE JAVASCRIPT (Beginner Friendly)
=========================================================
This script controls the dark mode feature. It remembers
your choice and applies it to every page.
*/

// Wait for the HTML page to fully load before running our code
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Get the body element (this is where we will apply the dark theme)
    let bodyElement = document.body;

    // 2. Check if the user previously saved a theme preference in their browser
    // localStorage is like a small memory bank in the browser
    let savedTheme = localStorage.getItem('theme');

    // 3. If they saved a theme, apply it immediately
    if (savedTheme === 'dark') {
        // Set the attribute data-theme="dark" to activate our CSS
        bodyElement.setAttribute('data-theme', 'dark');
    }

    // 4. Find all the dark mode toggle buttons on the page
    // (We use querySelectorAll because there might be more than one, or zero)
    let toggleButtons = document.querySelectorAll('.global-theme-toggle');
    
    // 5. Setup each toggle button
    // A 'for' loop is an easy way to go through a list of items
    for (let i = 0; i < toggleButtons.length; i++) {
        let button = toggleButtons[i];
        let icon = button.querySelector('i'); // Get the <i> tag (the FontAwesome icon)

        // Step A: Update the icon to match the current saved theme
        if (icon) {
            if (savedTheme === 'dark') {
                icon.classList.remove('fa-moon'); // Remove moon
                icon.classList.add('fa-sun');     // Add sun
            } else {
                icon.classList.remove('fa-sun');  // Remove sun
                icon.classList.add('fa-moon');    // Add moon
            }
        }

        // Step B: What happens when the user clicks the button?
        button.addEventListener('click', function() {
            
            // Check if dark mode is currently active
            let isDarkMode = bodyElement.hasAttribute('data-theme');

            if (isDarkMode) {
                // If it is dark, turn it off (switch to light mode)
                bodyElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light'); // Save preference
                
                // Change icon back to moon
                if (icon) {
                    icon.classList.remove('fa-sun');
                    icon.classList.add('fa-moon');
                }
            } else {
                // If it is light, turn it on (switch to dark mode)
                bodyElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark'); // Save preference
                
                // Change icon to sun
                if (icon) {
                    icon.classList.remove('fa-moon');
                    icon.classList.add('fa-sun');
                }
            }
        });
    }
});
