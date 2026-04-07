function drawPicture() {
    g_shapesList = [];

    // Helper function to draw custom triangles
    function addTriangle(x1, y1, x2, y2, x3, y3, color) {
        // Create a regular Triangle
        let triangle = new Triangle();
        
        // Store custom vertices
        triangle.customVertices = [x1, y1, x2, y2, x3, y3];
        triangle.color = color;
        
        // Override the render method for this specific triangle
        triangle.render = function() {
            gl.uniform4f(u_FragColor, this.color[0], this.color[1], this.color[2], this.color[3]);
            drawTriangle(this.customVertices);
        };
        
        g_shapesList.push(triangle);
    }
    
    function sx(x) { return x }
    function sy(y) { return y }

    // SKY (2 large triangles covering top half)
    addTriangle(sx(-1.0), sy(-0.2), sx(1.0), sy(-0.2), sx(-1.0), sy(1.0), [0.5, 0.7, 0.9, 1.0]);
    addTriangle(sx(1.0), sy(-0.2), sx(1.0), sy(1.0), sx(-1.0), sy(1.0), [0.5, 0.7, 0.9, 1.0]);

    // GROUND (2 large triangles covering bottom half)
    addTriangle(sx(-1.0), sy(-0.2), sx(1.0), sy(-0.2), sx(-1.0), sy(-1.0), [0.3, 0.6, 0.2, 1.0]);
    addTriangle(sx(1.0), sy(-0.2), sx(1.0), sy(-1.0), sx(-1.0), sy(-1.0), [0.3, 0.6, 0.2, 1.0]);

    // MOUNTAINS
    addTriangle(sx(-0.5), sy(-0.2), sx(-0.1), sy(-0.2), sx(-0.3), sy(0.3), [0.5, 0.4, 0.3, 1.0]);
    addTriangle(sx(-0.1), sy(-0.2), sx(0.3), sy(-0.2), sx(0.1), sy(0.28), [0.5, 0.4, 0.3, 1.0]);
    addTriangle(sx(0.3), sy(-0.2), sx(0.7), sy(-0.2), sx(0.5), sy(0.22), [0.5, 0.4, 0.3, 1.0]);

    // HOUSE - body (two triangles to make a square)
    addTriangle(sx(-0.95), sy(-0.25), sx(-0.65), sy(-0.25), sx(-0.95), sy(0.0), [0.6, 0.4, 0.2, 1.0]);
    addTriangle(sx(-0.65), sy(-0.25), sx(-0.65), sy(0.0), sx(-0.95), sy(0.0), [0.6, 0.4, 0.2, 1.0]);

    // HOUSE ROOF
    addTriangle(sx(-0.98), sy(0.0), sx(-0.62), sy(0.0), sx(-0.8), sy(0.25), [0.8, 0.2, 0.1, 1.0]);
    
    // DOOR
    addTriangle(sx(-0.82), sy(-0.25), sx(-0.78), sy(-0.25), sx(-0.8), sy(-0.1), [0.4, 0.2, 0.1, 1.0]);
    
    // WINDOW
    addTriangle(sx(-0.9), sy(-0.12), sx(-0.85), sy(-0.12), sx(-0.875), sy(-0.02), [0.3, 0.5, 0.8, 1.0]);

    // TREE TRUNK
    addTriangle(sx(0.55), sy(-0.2), sx(0.65), sy(-0.2), sx(0.6), sy(0.0), [0.5, 0.3, 0.1, 1.0]);
    
    // TREE LEAVES
    addTriangle(sx(0.52), sy(0.0), sx(0.68), sy(0.0), sx(0.6), sy(0.18), [0.2, 0.7, 0.2, 1.0]);
    addTriangle(sx(0.54), sy(0.12), sx(0.66), sy(0.12), sx(0.6), sy(0.28), [0.2, 0.7, 0.2, 1.0]);
    addTriangle(sx(0.56), sy(0.22), sx(0.64), sy(0.22), sx(0.6), sy(0.38), [0.2, 0.7, 0.2, 1.0]);

    // FLOWERS
    addTriangle(sx(-0.25), sy(-0.25), sx(-0.2), sy(-0.25), sx(-0.225), sy(-0.18), [1.0, 0.5, 0.8, 1.0]);
    addTriangle(sx(0.15), sy(-0.25), sx(0.2), sy(-0.25), sx(0.175), sy(-0.18), [1.0, 0.5, 0.8, 1.0]);
    addTriangle(sx(-0.05), sy(-0.28), sx(0.0), sy(-0.28), sx(-0.025), sy(-0.2), [1.0, 1.0, 0.2, 1.0]);
    addTriangle(sx(0.35), sy(-0.28), sx(0.4), sy(-0.28), sx(0.375), sy(-0.2), [1.0, 1.0, 0.2, 1.0]);

    // CLOUDS
    addTriangle(sx(-0.45), sy(0.6), sx(-0.3), sy(0.6), sx(-0.375), sy(0.7), [1.0, 1.0, 1.0, 1.0]);
    addTriangle(sx(-0.35), sy(0.65), sx(-0.2), sy(0.65), sx(-0.275), sy(0.75), [1.0, 1.0, 1.0, 1.0]);
    addTriangle(sx(0.15), sy(0.55), sx(0.3), sy(0.55), sx(0.225), sy(0.65), [1.0, 1.0, 1.0, 1.0]);
    addTriangle(sx(0.25), sy(0.6), sx(0.4), sy(0.6), sx(0.325), sy(0.68), [1.0, 1.0, 1.0, 1.0]);

    // SUN (yellow)
    addTriangle(sx(0.75), sy(0.65), sx(0.85), sy(0.65), sx(0.8), sy(0.78), [1.0, 0.9, 0.1, 1.0]);
    addTriangle(sx(0.7), sy(0.7), sx(0.8), sy(0.7), sx(0.75), sy(0.82), [1.0, 0.9, 0.1, 1.0]);
    addTriangle(sx(0.78), sy(0.6), sx(0.88), sy(0.68), sx(0.83), sy(0.72), [1.0, 0.9, 0.1, 1.0]);

    // Initials "H Y"
    let darkGreen = [0.0, 0.5, 0.0, 1.0];

    // H - Left vertical
    addTriangle(sx(-0.88), sy(-0.48), sx(-0.82), sy(-0.48), sx(-0.88), sy(-0.35), darkGreen);
    addTriangle(sx(-0.82), sy(-0.48), sx(-0.82), sy(-0.35), sx(-0.88), sy(-0.35), darkGreen);

    // H - Right vertical
    addTriangle(sx(-0.76), sy(-0.48), sx(-0.70), sy(-0.48), sx(-0.76), sy(-0.35), darkGreen);
    addTriangle(sx(-0.70), sy(-0.48), sx(-0.70), sy(-0.35), sx(-0.76), sy(-0.35), darkGreen);

    // H - Horizontal bar
    addTriangle(sx(-0.87), sy(-0.43), sx(-0.71), sy(-0.43), sx(-0.87), sy(-0.39), darkGreen);
    addTriangle(sx(-0.71), sy(-0.43), sx(-0.71), sy(-0.39), sx(-0.87), sy(-0.39), darkGreen);

    // Y - Left diagonal (from top center to bottom left)
    addTriangle(sx(-0.55), sy(-0.48), sx(-0.62), sy(-0.35), sx(-0.55), sy(-0.45), darkGreen);
    addTriangle(sx(-0.62), sy(-0.35), sx(-0.58), sy(-0.38), sx(-0.55), sy(-0.45), darkGreen);

    // Y - Right diagonal (from top center to bottom right)
    addTriangle(sx(-0.55), sy(-0.48), sx(-0.48), sy(-0.35), sx(-0.55), sy(-0.45), darkGreen);
    addTriangle(sx(-0.48), sy(-0.35), sx(-0.52), sy(-0.38), sx(-0.55), sy(-0.45), darkGreen);

    // Y - Top stem (vertical line at top)
    addTriangle(sx(-0.57), sy(-0.48), sx(-0.53), sy(-0.48), sx(-0.55), sy(-0.41), darkGreen);


    // Count: 2 for sky + 2 for ground + 3 for mountains + 2 for house body + 1 for roof + 1 for door + 1 for window + 1 for tree trunk + 3 for tree leaves + 4 for flowers + 4 for clouds + 3 for sun = 27 triangles total
    console.log('Picture drawn with ' + g_shapesList.length + ' triangles.');
    renderAllShapes();
}