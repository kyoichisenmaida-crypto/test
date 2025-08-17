// Delaunay Triangulation (Bowyer–Watson) Scaffold
let points = [];
let triangles = [];

function setup() {
  createCanvas(800, 600);
  // 1. Generate random points or allow user input
  for (let i = 0; i < 20; i++) {
    points.push(createVector(random(width), random(height)));
  }
  // 2. Create a super-triangle that contains all points
  let superTriangle = createSuperTriangle(points);
  triangles.push(superTriangle);
  // 3. Add each point one by one
  for (let p of points) {
    addPoint(p);
  }
  // 4. Remove triangles connected to super-triangle vertices
  triangles = triangles.filter(tri => !usesSuperTriangleVertex(tri, superTriangle));
}

function draw() {
  background(220);
}
