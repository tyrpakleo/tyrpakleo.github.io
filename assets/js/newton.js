import { canvasSurface } from "./demo-canvas.js";

const functions = {
    square: { value: (x) => x * x - 2, derivative: (x) => 2 * x },
    cubic: { value: (x) => x ** 3 - 2 * x + 2, derivative: (x) => 3 * x * x - 2 },
};
const maxSteps = 20;
const tolerance = 1e-10;
const xMin = -3;
const xMax = 3;
const yMin = -6;
const yMax = 8;

function newtonTrace(fn, start) {
    const rows = [];
    let x = start;
    for (let step = 0; step <= maxSteps; step++) {
        const value = fn.value(x);
        if (!Number.isFinite(x) || !Number.isFinite(value)) {
            return { rows, message: "The next step exceeds the numeric range." };
        }
        const repeated = rows.findIndex((row) => row.x === x);
        rows.push({ x, value });
        if (Math.abs(value) <= tolerance) {
            return { rows, message: `Converged to x ≈ ${format(x)}.` };
        }
        if (repeated !== -1) {
            return { rows, message: `The iterate repeats after ${step - repeated} step(s).` };
        }
        const slope = fn.derivative(x);
        if (Math.abs(slope) < 1e-12) {
            return { rows, message: "Stopped because the derivative is too close to zero." };
        }
        x -= value / slope;
    }
    return { rows, message: `Stopped after ${maxSteps} steps.` };
}

function format(number) {
    if (number === 0) return "0";
    const magnitude = Math.abs(number);
    return magnitude < 0.0001 || magnitude >= 1e6
        ? number.toExponential(4)
        : Number(number.toPrecision(11)).toString();
}

function drawPlot(canvas, fn, rows) {
    const surface = canvasSurface(canvas);
    if (!surface) return;
    const { context, width, height } = surface;
    const left = 30;
    const top = 12;
    const plotWidth = width - left - 12;
    const plotHeight = height - top - 20;
    if (plotWidth <= 0 || plotHeight <= 0) return;
    const x = (value) => left + (value - xMin) * plotWidth / (xMax - xMin);
    const y = (value) => top + (yMax - value) * plotHeight / (yMax - yMin);

    context.font = "12px Georgia, serif";
    context.fillStyle = "#475768";
    context.strokeStyle = "#e0e6eb";
    context.lineWidth = 1;
    context.beginPath();
    context.textAlign = "center";
    for (let tick = xMin; tick <= xMax; tick++) {
        context.moveTo(x(tick), y(yMin));
        context.lineTo(x(tick), y(yMax));
        context.fillText(tick, x(tick), height - 4);
    }
    context.textAlign = "right";
    for (let tick = yMin; tick <= yMax; tick += 2) {
        context.moveTo(x(xMin), y(tick));
        context.lineTo(x(xMax), y(tick));
        context.fillText(tick, left - 6, y(tick) + 4);
    }
    context.stroke();

    context.save();
    context.beginPath();
    context.rect(left, top, plotWidth, plotHeight);
    context.clip();
    context.strokeStyle = "#778797";
    context.beginPath();
    context.moveTo(x(xMin), y(0));
    context.lineTo(x(xMax), y(0));
    context.moveTo(x(0), y(yMin));
    context.lineTo(x(0), y(yMax));
    context.stroke();

    context.strokeStyle = "#24578a";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(x(xMin), y(fn.value(xMin)));
    for (let pixel = 1; pixel <= plotWidth; pixel++) {
        const coordinate = xMin + pixel * (xMax - xMin) / plotWidth;
        context.lineTo(x(coordinate), y(fn.value(coordinate)));
    }
    context.stroke();

    context.strokeStyle = "#a74412";
    context.fillStyle = "#a74412";
    context.beginPath();
    for (let i = 1; i < rows.length; i++) {
        const previous = rows[i - 1];
        const next = rows[i];
        context.moveTo(x(previous.x), y(0));
        context.lineTo(x(previous.x), y(previous.value));
        context.lineTo(x(next.x), y(0));
    }
    context.stroke();
    for (const row of rows) {
        context.beginPath();
        context.arc(x(row.x), y(0), 3.4, 0, 2 * Math.PI);
        context.fill();
    }
    context.restore();
}

const canvas = document.querySelector(".newton-plot");
const choice = document.querySelector("#newton-function");
const start = document.querySelector("#newton-start");
const step = document.querySelector("#newton-step");
const run = document.querySelector("#newton-run");
const result = document.querySelector("#newton-result");
const tableBody = document.querySelector("#newton-iterations");
let trace;
let visibleSteps = 0;

function renderPlot() {
    if (trace) drawPlot(canvas, functions[choice.value], trace.rows.slice(0, visibleSteps + 1));
}

function render() {
    const points = trace.rows.slice(0, visibleSteps + 1);
    tableBody.replaceChildren();
    points.forEach((point, index) => {
        const row = tableBody.insertRow();
        for (const content of [index, format(point.x), format(point.value)]) {
            row.insertCell().textContent = content;
        }
    });
    const done = points.length === trace.rows.length;
    const outside = points.some(({ x, value }) => x < xMin || x > xMax || value < yMin || value > yMax);
    const message = done ? trace.message : `Step ${visibleSteps}. Choose Next step or Run to continue.`;
    result.textContent = outside ? `${message} Some points are outside the plot.` : message;
    step.disabled = done;
    run.disabled = done;
    renderPlot();
}

function reset() {
    if (!start.validity.valid) {
        result.textContent = "Enter a starting point between −3 and 3.";
        step.disabled = true;
        run.disabled = true;
        return;
    }
    trace = newtonTrace(functions[choice.value], start.valueAsNumber);
    visibleSteps = 0;
    render();
}

start.addEventListener("input", reset);
choice.addEventListener("change", reset);
document.querySelector("#newton-reset").addEventListener("click", reset);
step.addEventListener("click", () => {
    visibleSteps++;
    render();
});
run.addEventListener("click", () => {
    visibleSteps = trace.rows.length - 1;
    render();
});
new ResizeObserver(renderPlot).observe(canvas);
reset();
