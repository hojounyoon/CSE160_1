// ColoredPoint.js (c) 2012 matsuda
// Vertex shader program
var VSHADER_SOURCE =
  'attribute vec4 a_Position;\n' +
    'uniform float u_Size;\n' +
  'void main() {\n' +
  '  gl_Position = a_Position;\n' +
  // '  gl_PointSize = 30.0;\n' +
    '  gl_PointSize = u_Size;\n' +
  '}\n';

// Fragment shader program
var FSHADER_SOURCE =
  'precision mediump float;\n' +
  'uniform vec4 u_FragColor;\n' +  
  'void main() {\n' +
  '  gl_FragColor = u_FragColor;\n' +
  '}\n';

// Global variables
let canvas;
let gl;
let a_Position;
let u_FragColor;
let u_Size;
let g_history = [];
let g_historyIndex = -1;

function setupWebGL() {
    // Retrieve <canvas> element
    canvas = document.getElementById('webgl');

    // Get the rendering context for WebGL
    // gl = getWebGLContext(canvas);
    gl = canvas.getContext("webgl", {preserveDrawingBuffer: true});
    if (!gl) {
        console.log('Failed to get the rendering context for WebGL');
        return;
    }
}

function connectVariablesToGLSL() {
    // Initialize shaders
    if (!initShaders(gl, VSHADER_SOURCE, FSHADER_SOURCE)) {
        console.log('Failed to intialize shaders.');
        return;
    }

    // // Get the storage location of a_Position
    a_Position = gl.getAttribLocation(gl.program, 'a_Position');
    if (a_Position < 0) {
        console.log('Failed to get the storage location of a_Position');
        return;
    }

    // Get the storage location of u_FragColor
    u_FragColor = gl.getUniformLocation(gl.program, 'u_FragColor');
    if (!u_FragColor) {
        console.log('Failed to get the storage location of u_FragColor');
        return;
    }

    // Get the storage location of u_Size
    u_Size = gl.getUniformLocation(gl.program, 'u_Size');
    if (!u_Size) {
        console.log('Failed to get the storage location of u_Size');
        return;
    }
}

// Constants
const POINT = 0;
const TRIANGLE = 1;
const CIRCLE = 2;

// Global related to UI elements
let g_selectedColor = [1.0, 1.0, 1.0, 1.0]; // The initial color is white
let g_selectedSize = 5.0; // The initial size of a point is 5.0
let g_selectedType = POINT;
let g_selectedSegments = 10; // The initial number of segments for a circle is 10

function addActionsForHtmlUI() {
    // Button Events
    document.getElementById('green').onclick = function() { g_selectedColor = [0.0, 1.0, 0.0, 1.0]; };
    document.getElementById('red').onclick = function() { g_selectedColor = [1.0, 0.0, 0.0, 1.0]; };
    document.getElementById('clearButton').onclick = function() { 
        g_shapesList=[]; 
        saveState();
        renderAllShapes();
    };

    document.getElementById('pointButton').onclick = function() { g_selectedType = POINT};
    document.getElementById('triButton').onclick = function() { g_selectedType = TRIANGLE};
    document.getElementById('circleButton').onclick = function() { g_selectedType = CIRCLE};

    document.getElementById('pictureButton').onclick = function() { drawPicture(); };

    // Color Slider Events
    document.getElementById('redSlide').addEventListener('input', function(e) { 
        g_selectedColor[0] = e.target.value / 100; });
    document.getElementById('greenSlide').addEventListener('input', function(e) { 
        g_selectedColor[1] = e.target.value / 100; });
    document.getElementById('blueSlide').addEventListener('input', function(e) { 
        g_selectedColor[2] = e.target.value / 100; });

    // Size Slider Event
    document.getElementById('sizeSlide').addEventListener('input', function(e) { 
        g_selectedSize = e.target.value; });

    // Circle Segments Slider Event
    document.getElementById('segmentsSlide').addEventListener('input', function(e) { 
        g_selectedSegments = parseFloat(e.target.value); });

    // Undo/Redo Button Events
    document.getElementById('undoButton').onclick = function() { undo(); };
    document.getElementById('redoButton').onclick = function() { redo(); };
}

function main() {

    // Set up canvas and gl variable
    setupWebGL();
    // Set up GLSL shader programs and connect GLSL variables
    connectVariablesToGLSL();

    // Set up actions for the HTML UI elements
    addActionsForHtmlUI();

    // Register function (event handler) to be called on a mouse press
    canvas.onmousedown = click;
    // canvas.onmousemove = click;
    canvas.onmousemove = function(ev) { if(ev.buttons == 1) { click(ev) } };

    // Specify the color for clearing <canvas>
    gl.clearColor(0.0, 0.0, 0.0, 1.0);

    // Clear <canvas>
    gl.clear(gl.COLOR_BUFFER_BIT);
}


var g_shapesList = []; // The array for the shapes that have been drawn

function click(ev) {

    // Extract the event click and return it in WebGL coordinates
    let [x, y] = convertCoordinatesEventToGL(ev);

    // Create and store the new point
    let point;
    if (g_selectedType == POINT) {
        point = new Point();
    } else if (g_selectedType == TRIANGLE) {
        point = new Triangle();
    } else if (g_selectedType == CIRCLE) {
        point = new Circle();
        point.segments = g_selectedSegments;
    }

    point.position = [x, y];
    point.color = g_selectedColor.slice();
    point.size = g_selectedSize;
    g_shapesList.push(point);

    saveState();
//   Draw every shape that is supposed to be in the canvas
    renderAllShapes();
}

// Extract the event click and return it in WebGL coordinates
function convertCoordinatesEventToGL(ev) {
    var x = ev.clientX; // x coordinate of a mouse pointer
    var y = ev.clientY; // y coordinate of a mouse pointer
    var rect = ev.target.getBoundingClientRect();

    x = ((x - rect.left) - canvas.width/2)/(canvas.width/2);
    y = (canvas.height/2 - (y - rect.top))/(canvas.height/2);

    return [x, y];
}

// Draw every shape that is supposed to be in the canvas
function renderAllShapes() {
    // Check the time at the start of this function
    var startTime = performance.now();

    // Clear <canvas>
    gl.clear(gl.COLOR_BUFFER_BIT);

    // var len = g_points.length;
    var len = g_shapesList.length;
    for(var i = 0; i < len; i++) {
        g_shapesList[i].render();
    }

    // Check the time at the end of this function, and show on web page
    var duration = performance.now() - startTime;
    sendTextToHTML("numdot: " + len + " ms: " + Math.floor(duration) + " fps: " + Math.floor(10000/duration)/10, "numdot");
}

// Set the text of a HTML element
function sendTextToHTML(text, htmlID) {
    var htmlElm = document.getElementById(htmlID);
    if (!htmlElm) {
        console.log("Failed to get " + htmlID + " from HTML");
        return;
    }
    htmlElm.innerHTML = text;
}

function saveState() {
    // If we're not at the end of history, remove all future states
    if (g_historyIndex < g_history.length - 1) {
        g_history = g_history.slice(0, g_historyIndex + 1);
    }
    
    // Save only the data (not the functions)
    let stateData = [];
    for (let i = 0; i < g_shapesList.length; i++) {
        let shape = g_shapesList[i];
        stateData.push({
            type: shape.type,
            position: shape.position ? [...shape.position] : null,
            color: [...shape.color],
            size: shape.size,
            segments: shape.segments || null,
        });
    }
    
    g_history.push(stateData);
    g_historyIndex = g_history.length - 1;
    
    // Keep history to a reasonable length
    if (g_history.length > 30) {
        g_history.shift();
        g_historyIndex--;
    }
    console.log("Saved state. History length: " + g_history.length + ", Index: " + g_historyIndex);
}

// Restore shapes from saved data
function restoreShapes(stateData) {
    let newShapesList = [];
    for (let i = 0; i < stateData.length; i++) {
        let data = stateData[i];
        let shape;
        
        if (data.type === 'point') {
            shape = new Point();
            shape.position = data.position;
            shape.color = data.color;
            shape.size = data.size;
        } else if (data.type === 'triangle') {
            shape = new Triangle();
            shape.position = data.position;
            shape.color = data.color;
            shape.size = data.size;
        } else if (data.type === 'circle') {
            shape = new Circle();
            shape.position = data.position;
            shape.color = data.color;
            shape.size = data.size;
            shape.segments = data.segments || 10;
        } else if (data.type === 'customTriangle') {
            // Handle custom triangles from picture
            shape = new Triangle();
            shape.customVertices = data.vertices;
            shape.color = data.color;
            shape.render = function() {
                gl.uniform4f(u_FragColor, this.color[0], this.color[1], this.color[2], this.color[3]);
                drawTriangle(this.customVertices);
            };
        }
        newShapesList.push(shape);
    }
    return newShapesList;
}

// Undo function
function undo() {
    if (g_historyIndex > 0) {
        g_historyIndex--;
        g_shapesList = restoreShapes(g_history[g_historyIndex]);
        renderAllShapes();
    }
}

// Redo function
function redo() {
    if (g_historyIndex < g_history.length - 1) {
        g_historyIndex++;
        g_shapesList = restoreShapes(g_history[g_historyIndex]);
        renderAllShapes();
    }
}