// Get DOM elements
const redInput = document.getElementById('redInput');
const greenInput = document.getElementById('greenInput');
const blueInput = document.getElementById('blueInput');
const colorPreview = document.getElementById('colorPreview');
const hexCode = document.getElementById('hexCode');
const rgbCode = document.getElementById('rgbCode');
const randomColorBtn = document.getElementById('randomColorBtn');

// Function to convert RGB to Hex
function rgbToHex(r, g, b) {
    const toHex = (value) => {
        const hex = parseInt(value).toString(16);
        return hex.length === 1 ? '0' + hex : hex;
    };
    
    return '#' + toHex(r) + toHex(g) + toHex(b);
}

// Function to update color display
function updateColor() {
    // Get RGB values from inputs
    const r = parseInt(redInput.value) || 0;
    const g = parseInt(greenInput.value) || 0;
    const b = parseInt(blueInput.value) || 0;
    
    // Validate RGB values
    const validR = Math.max(0, Math.min(255, r));
    const validG = Math.max(0, Math.min(255, g));
    const validB = Math.max(0, Math.min(255, b));
    
    // Update color preview
    const rgbString = `rgb(${validR}, ${validG}, ${validB})`;
    colorPreview.style.backgroundColor = rgbString;
    
    // Update hex code display
    const hex = rgbToHex(validR, validG, validB);
    hexCode.textContent = hex.toUpperCase();
    
    // Update RGB code display
    rgbCode.textContent = rgbString;
    
    // Update input values to valid values
    redInput.value = validR;
    greenInput.value = validG;
    blueInput.value = validB;
}

// Function to generate random color
function generateRandomColor() {
    const randomR = Math.floor(Math.random() * 256);
    const randomG = Math.floor(Math.random() * 256);
    const randomB = Math.floor(Math.random() * 256);
    
    redInput.value = randomR;
    greenInput.value = randomG;
    blueInput.value = randomB;
    
    updateColor();
}

// Event listeners
redInput.addEventListener('input', updateColor);
greenInput.addEventListener('input', updateColor);
blueInput.addEventListener('input', updateColor);
randomColorBtn.addEventListener('click', generateRandomColor);

// Initialize with default color
updateColor();