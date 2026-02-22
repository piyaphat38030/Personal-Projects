let chaos = 5;
let density = 60;
let shapeType = 'ellipse';
let bgColor = '#ffffff';
let strokeStyle = 'none';
let symmetry = false;
let animate = false;
let palette = 'vivid';
let palettes = {
    vivid: ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93'],
    pastel: ['#ffd6e0', '#e2f0cb', '#b5ead7', '#c7ceea', '#f6dfeb'],
    mono: ['#22223b', '#4a4e69', '#9a8c98', '#c9ada7', '#f2e9e4']
};
let artSeed;

function pickPalette() {
    return palettes[palette] || palettes['vivid'];
}

function setup() {
    const canvas = createCanvas(500, 500);
    canvas.parent('canvas-holder');
    noLoop();
    generateArt();
}

function generateArt() {
    clear();
    background(bgColor);
    randomSeed(artSeed || millis());
    let colors = pickPalette();
    let n = Math.floor(chaos * density);
    for (let i = 0; i < n; i++) {
        let x = random(width);
        let y = random(height);
        let r = random(20, 120);
        let c = random(colors);
        fill(c + '80');
        // Stroke style
        if (strokeStyle === 'none') {
            noStroke();
        } else {
            stroke(c);
            strokeWeight(random(1, 4));
            if (strokeStyle === 'dashed') {
                drawingContext.setLineDash([8, 8]);
            } else {
                drawingContext.setLineDash([]);
            }
        }
        // Shape type
        let shape = shapeType;
        if (shapeType === 'mix') {
            const shapes = ['ellipse', 'rect', 'triangle'];
            shape = random(shapes);
        }
        drawShape(x, y, r, shape, c);
        // Symmetry
        if (symmetry) {
            drawShape(width - x, y, r, shape, c);
            drawShape(x, height - y, r, shape, c);
            drawShape(width - x, height - y, r, shape, c);
        }
    }
}

function drawShape(x, y, r, shape, c) {
    if (shape === 'ellipse') {
        ellipse(x, y, r, r);
    } else if (shape === 'rect') {
        rectMode(CENTER);
        rect(x, y, r, r);
    } else if (shape === 'triangle') {
        triangle(x, y - r/2, x - r/2, y + r/2, x + r/2, y + r/2);
    }
}

function draw() {
    if (animate) {
        artSeed = millis();
        generateArt();
    }
}

function refreshArt() {
    artSeed = millis();
    generateArt();
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('chaos-slider').addEventListener('input', e => {
        chaos = +e.target.value;
        generateArt();
    });
    document.getElementById('density-slider').addEventListener('input', e => {
        density = +e.target.value;
        generateArt();
    });
    document.getElementById('shape-select').addEventListener('change', e => {
        shapeType = e.target.value;
        generateArt();
    });
    document.getElementById('bg-color').addEventListener('input', e => {
        bgColor = e.target.value;
        generateArt();
    });
    document.getElementById('stroke-select').addEventListener('change', e => {
        strokeStyle = e.target.value;
        generateArt();
    });
    document.getElementById('symmetry-toggle').addEventListener('change', e => {
        symmetry = e.target.checked;
        generateArt();
    });
    document.getElementById('animate-toggle').addEventListener('change', e => {
        animate = e.target.checked;
        if (animate) {
            loop();
        } else {
            noLoop();
        }
        generateArt();
    });
    document.getElementById('palette-select').addEventListener('change', e => {
        palette = e.target.value;
        generateArt();
    });
    document.getElementById('download-btn').addEventListener('click', () => {
        saveCanvas('generative-art', 'png');
    });
    // Refresh art on page load
    artSeed = millis();
});

window.setup = setup;
window.draw = draw;
window.generateArt = generateArt;
window.refreshArt = refreshArt;
