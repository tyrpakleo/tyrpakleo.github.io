---
layout: default
title: Graph Theory
permalink: /teaching/graph-theory.html
---

<p class="meta"><a href="{{ '/teaching.html' | relative_url }}">&larr; Back to Teaching</a></p>

# Graph Theory

Notes and extra questions for Sheet 1 (2025) of [Prelims Probability]({{ '/teaching/prelims-probability.html' | relative_url }}).

Explore connected components on a square lattice in the [bond percolation demo]({{ '/projects/percolation/' | relative_url }}).

Reference book: Béla Bollobás, [Modern Graph Theory](https://liutianren.com/discrete/ref/Probabilistic%20Method/Modern%20Graph%20Theory%20(B%C3%A9la%20Bollob%C3%A1s).pdf).

## Notes

- **Question 10**: The answer can be found in the book; it is called Mantel's theorem and is a nice application of Cauchy–Schwarz. This is developed further in Chapter 4.

## Extra questions

- Prove that if a graph has at least one edge and all its vertices have even degree then the graph contains a cycle. Extend this by induction to prove that the graph can be decomposed as a union of edge-disjoint cycles. Use this to prove that the graph has an Euler tour if $$G$$ is connected.
- Prove the following procedure works to get a minimum-cost spanning tree: start with a connected graph and order its edges from most to least expensive, successively removing edges in order (from most to least) while keeping the graph connected. Prove the result is a minimum-cost spanning tree.
- Prove that $$G$$ contains no triangle if it is 2-colourable (i.e., vertices can be coloured with only 2 colours such that no adjacent vertices have the same colour). Prove that a graph is 2-colourable if and only if it is bipartite (i.e., it can be partitioned into 2 sets of vertices such that there are only edges between the sets and not within them).
- Do Question 10 and then extend to the case of not containing $$K_4$$, the complete graph on 4 vertices.
- Do the questions in Chapter 1 of *Modern Graph Theory* and read the relevant sections (especially Q1–12).
