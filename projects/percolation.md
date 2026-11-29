---
layout: default
title: Bond percolation
permalink: /projects/percolation/
project: true
---

<p class="meta"><a href="{{ '/projects/' | relative_url }}">← Back to Projects</a></p>

# Bond percolation

Each edge of the 64 × 64 lattice gets a uniform random threshold between 0 and 1. An edge is open when its threshold is below $$p$$. The thresholds stay fixed as you move the slider, so increasing $$p$$ only opens edges and lowering it closes those same edges.

<div class="demo" id="percolation-demo">
  <div class="demo-controls">
    <div class="demo-control probability-control">
      <div class="probability-label">
        <label for="percolation-probability">Probability <i>p</i></label>
        <output id="percolation-value" for="percolation-probability">0.500</output>
      </div>
      <input type="range" id="percolation-probability" min="0" max="1" step="0.001" value="0.5">
    </div>
    <div class="demo-control">
      <label for="percolation-seed">Grid seed</label>
      <input type="number" id="percolation-seed" min="0" max="4294967295" step="1" value="2026" required>
    </div>
    <button type="button" id="percolation-randomize">New grid</button>
  </div>
  <p class="demo-result" id="percolation-result" role="status"></p>
  <figure class="demo-figure">
    <canvas class="percolation-grid" width="640" height="640" role="img" aria-label="Square lattice of open bonds, with left-to-right spanning clusters highlighted">
      The lattice is drawn on a canvas. The edge count and crossing result appear above.
    </canvas>
    <figcaption class="demo-legend">
      <span class="legend-open">Open edge</span>
      <span class="legend-crossing">Edge in a left-to-right spanning cluster</span>
    </figcaption>
  </figure>
  <noscript><p>Enable JavaScript to explore the lattice.</p></noscript>
</div>

Try sweeping past $$p=1/2$$, the critical probability for bond percolation on the infinite square lattice. The first crossing in this finite grid depends on the seed. [Kesten’s proof](https://sites.math.northwestern.edu/~auffing/papers/K12.pdf)

[Graph Theory notes]({{ '/teaching/graph-theory.html' | relative_url }}) · [Related site percolation script in Mathematics](https://github.com/tyrpakleo/Mathematics/blob/main/Probability%20models/Percolation.py)

<script type="module" src="{{ '/assets/js/percolation.js' | relative_url }}"></script>
