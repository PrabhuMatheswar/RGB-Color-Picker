const rSlider = document.getElementById('rSlider');
const gSlider = document.getElementById('gSlider');
const bSlider = document.getElementById('bSlider');
const rValue = document.getElementById('rValue');
const gValue = document.getElementById('gValue');
const bValue = document.getElementById('bValue');
const colorDisplay = document.getElementById('colorDisplay');
const copyBtn = document.getElementById('copyBtn');
const randomBtn = document.getElementById('randomBtn');

// Function to update background and display
function updateColor(r, g, b) {
    const rgbColor = `rgb(${r}, ${g}, ${b})`;
    document.body.style.backgroundColor = rgbColor;
    colorDisplay.textContent = rgbColor;
}

// Event: Sliders
[rSlider, gSlider, bSlider].forEach(slider => {
    slider.addEventListener('input', () => {
        const r = rSlider.value;
        const g = gSlider.value;
        const b = bSlider.value;

        rValue.textContent = r;
        gValue.textContent = g;
        bValue.textContent = b;

        updateColor(r, g, b);
    });
});

// Function: Random RGB
function getRandomRGB() {
    const r = Math.floor(Math.random()*256);
    const g = Math.floor(Math.random()*256);
    const b = Math.floor(Math.random()*256);
    return {r, g, b};
}

// Event: Random Color button
randomBtn.addEventListener('click', () => {
    const {r, g, b} = getRandomRGB();
    rSlider.value = r;
    gSlider.value = g;
    bSlider.value = b;
    rValue.textContent = r;
    gValue.textContent = g;
    bValue.textContent = b;
    updateColor(r, g, b);
});

// Event: Copy to clipboard
copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(colorDisplay.textContent)
        .then(() => alert(`Copied ${colorDisplay.textContent} to clipboard!`))
        .catch(err => console.error('Failed to copy:', err));
});

// Initialize default color
updateColor(rSlider.value, gSlider.value, bSlider.value);
