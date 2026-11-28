---
layout: default
title: Integration and Measure Theory
permalink: /teaching/integration.html
---

<p class="meta"><a href="{{ '/teaching.html' | relative_url }}">← Back to Teaching</a></p>

# Integration and Measure Theory: Extra Questions and References

## Recommended reading

- Elias M. Stein and Rami Shakarchi, *Real Analysis: Measure Theory, Integration, and Hilbert Spaces* — Chapters 1 and 2 ([PDF link](https://www.cmat.edu.uy/~mordecki/courses/medida2013/book.pdf)).

## Sheet 1

### Notes

- **Q3**: Another way to think about integrals is as linear functionals on the vector space of continuous and bounded functions on $$\R^d$$. A measure $$\mu$$ allows you to integrate functions $$f$$ via $$\int f\,d\mu$$, and the map $$f \mapsto \int f\,d\mu$$ is a continuous linear functional (in the sense that if $$f_n \to f$$ then $$\int f_n\,d\mu \to \int f\,d\mu$$, made precise via appropriate norms/topologies). The **Riesz representation theorem** gives the converse: positive linear functionals on continuous functions are represented by measures.

### Extra questions

- **Q1**: Calculate $$\limsup$$ and $$\liminf$$ for the sequences $$a_n = \cos(n)$$ and $$a_n = \cos(n^2)$$.
- **Q1**: Prove that if $$g$$ is continuous and increasing then $$g(\limsup a_n) = \limsup g(a_n)$$. Prove the corresponding statement for $$\liminf$$ and for $$g$$ continuous and decreasing (how do the statements compare?). Is it enough for $$g$$ to be continuous only, or increasing only? If not, find a counterexample.
- **Q1**: Prove that a limit exists if and only if $$\limsup = \liminf$$ for a sequence. How would you define $$\limsup_{t \to a} g(t)$$ for real-variable limits $$t \to a$$, and how does this relate to $$\limsup$$ of sequences?
- **Q5**: Does (c) still hold if $$f$$ is only assumed to be continuous? Find a proof or counterexample. What if $$f$$ is assumed to be differentiable almost everywhere, without assuming the derivative is continuous?
- Work through the exercises at the end of Chapters 1 and 2 of Stein and Shakarchi.
