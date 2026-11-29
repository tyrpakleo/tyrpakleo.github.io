---
layout: default
title: Newton’s method
permalink: /projects/newtons-method/
project: true
---

<p class="meta"><a href="{{ '/projects/' | relative_url }}">← Back to Projects</a></p>

# Newton’s method

Starting at $$x_0$$, draw the tangent to the graph of $$f$$. Where the tangent intersects the horizontal axis gives the next iterate.

$$
x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}.
$$

<div class="demo" id="newton-demo">
  <div class="demo-controls">
    <div class="demo-control">
      <label for="newton-function">Function</label>
      <select id="newton-function">
        <option value="square">x² − 2</option>
        <option value="cubic">x³ − 2x + 2</option>
      </select>
    </div>
    <div class="demo-control">
      <label for="newton-start">Starting point <i>x</i><sub>0</sub></label>
      <input type="number" id="newton-start" min="-3" max="3" step="any" value="2.75" required>
    </div>
    <div class="demo-actions">
      <button type="button" id="newton-step">Next step</button>
      <button type="button" id="newton-run">Run</button>
      <button type="button" id="newton-reset">Reset</button>
    </div>
  </div>
  <p class="demo-result" id="newton-result" role="status"></p>
  <figure class="demo-figure">
    <canvas class="newton-plot" width="720" height="440" role="img" aria-label="Graph of the function and the tangent steps of Newton’s method">
      The iteration table below contains the points used to draw the graph.
    </canvas>
    <figcaption class="demo-legend">
      <span class="legend-open">Function</span>
      <span class="legend-crossing">Tangent steps</span>
    </figcaption>
  </figure>
  <div class="demo-table">
    <table aria-label="Newton iteration values">
      <thead><tr><th scope="col">Step</th><th scope="col"><i>x</i><sub>n</sub></th><th scope="col"><i>f</i>(<i>x</i><sub>n</sub>)</th></tr></thead>
      <tbody id="newton-iterations"></tbody>
    </table>
  </div>
  <noscript><p>Enable JavaScript to run the iteration.</p></noscript>
</div>

Start at $$2.75$$ with $$f(x)=x^2-2$$ to approximate $$\sqrt{2}$$. Then switch to the cubic and start at $$0$$ to see a two-step cycle.

[Numerical Analysis notes]({{ '/teaching/numerical-analysis.html' | relative_url }}) · [Python implementation in Mathematics](https://github.com/tyrpakleo/Mathematics/blob/main/Numerical%20analysis/newton_iteration.py)

<script type="module" src="{{ '/assets/js/newton.js' | relative_url }}"></script>
