import { canvasSurface } from "./demo-canvas.js";

const size = 64;
const leftBoundary = 1;
const rightBoundary = 2;
const bothBoundaries = leftBoundary | rightBoundary;

// A seeded 32-bit generator gives each bond the same mark on every redraw.
function randomFromSeed(seed) {
    let state = seed;
    return () => {
        state = (state + 0x6d2b79f5) >>> 0;
        let value = Math.imul(state ^ (state >>> 15), state | 1);
        value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
        return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
}

function makeGrid(seed) {
    const random = randomFromSeed(seed);
    const edges = [];
    for (let row = 0; row < size; row++) {
        for (let column = 0; column < size; column++) {
            const vertex = row * size + column;
            if (column + 1 < size) edges.push({ from: vertex, to: vertex + 1, mark: random() });
            if (row + 1 < size) edges.push({ from: vertex, to: vertex + size, mark: random() });
        }
    }
    return edges;
}

function classifyEdges(edges, probability) {
    const parent = new Int32Array(size * size);
    const componentSize = new Uint16Array(parent.length).fill(1);
    const boundary = new Uint8Array(parent.length);
    for (let vertex = 0; vertex < parent.length; vertex++) parent[vertex] = vertex;
    for (let row = 0; row < size; row++) {
        boundary[row * size] = leftBoundary;
        boundary[(row + 1) * size - 1] = rightBoundary;
    }

    function find(vertex) {
        while (vertex !== parent[vertex]) {
            parent[vertex] = parent[parent[vertex]];
            vertex = parent[vertex];
        }
        return vertex;
    }

    const open = [];
    for (const edge of edges) {
        if (edge.mark >= probability) continue;
        open.push(edge);
        let first = find(edge.from);
        let second = find(edge.to);
        if (first === second) continue;
        if (componentSize[first] < componentSize[second]) [first, second] = [second, first];
        parent[second] = first;
        componentSize[first] += componentSize[second];
        boundary[first] |= boundary[second];
    }

    const ordinary = [];
    const crossing = [];
    for (const edge of open) {
        const spanning = boundary[find(edge.from)] === bothBoundaries;
        (spanning ? crossing : ordinary).push(edge);
    }
    return { ordinary, crossing };
}

function drawGrid(canvas, ordinary, crossing) {
    const surface = canvasSurface(canvas);
    if (!surface) return;
    const { context, width, height } = surface;
    const padding = 10;
    const spacing = (Math.min(width, height) - 2 * padding) / (size - 1);
    if (spacing <= 0) return;
    const x = (vertex) => padding + (vertex % size) * spacing;
    const y = (vertex) => padding + Math.floor(vertex / size) * spacing;

    context.fillStyle = "#a6b5c2";
    const dot = Math.max(0.7, Math.min(1.5, spacing / 4));
    for (let vertex = 0; vertex < size * size; vertex++) {
        context.fillRect(x(vertex) - dot / 2, y(vertex) - dot / 2, dot, dot);
    }

    function drawEdges(edges, color, thickness) {
        context.beginPath();
        context.strokeStyle = color;
        context.lineWidth = thickness;
        context.lineCap = "round";
        for (const { from, to } of edges) {
            context.moveTo(x(from), y(from));
            context.lineTo(x(to), y(to));
        }
        context.stroke();
    }

    drawEdges(ordinary, "#24578a", Math.max(0.85, spacing * 0.17));
    drawEdges(crossing, "#a74412", Math.max(1.2, spacing * 0.23));
}

const canvas = document.querySelector(".percolation-grid");
const probability = document.querySelector("#percolation-probability");
const value = document.querySelector("#percolation-value");
const seed = document.querySelector("#percolation-seed");
const result = document.querySelector("#percolation-result");
let edges = makeGrid(seed.valueAsNumber);
let pendingFrame = false;

function update() {
    const p = probability.valueAsNumber;
    value.value = p.toFixed(3);
    if (pendingFrame) return;
    pendingFrame = true;
    requestAnimationFrame(() => {
        pendingFrame = false;
        const { ordinary, crossing } = classifyEdges(edges, probability.valueAsNumber);
        const total = ordinary.length + crossing.length;
        const status = crossing.length ? "Left-to-right crossing" : "No left-to-right crossing";
        result.textContent = `${total.toLocaleString()} of ${edges.length.toLocaleString()} edges open. ${status}.`;
        drawGrid(canvas, ordinary, crossing);
    });
}

function updateSeed() {
    if (!seed.reportValidity()) return;
    edges = makeGrid(seed.valueAsNumber);
    update();
}

probability.addEventListener("input", update);
seed.addEventListener("change", updateSeed);
document.querySelector("#percolation-randomize").addEventListener("click", () => {
    seed.value = crypto.getRandomValues(new Uint32Array(1))[0];
    updateSeed();
});
new ResizeObserver(update).observe(canvas);
update();
