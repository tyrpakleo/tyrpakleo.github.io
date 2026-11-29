---
layout: default
title: Part A Numerical Analysis
permalink: /teaching/numerical-analysis.html
---

<p class="meta"><a href="{{ '/teaching.html' | relative_url }}">← Back to Teaching</a></p>

# Part A Numerical Analysis: Extra Questions and Notes

These are notes and extra questions for the Part A (second year) course *Numerical Analysis* taught in Hilary term (January–March) in Oxford.

Try the [interactive Newton’s method demo]({{ '/projects/newtons-method/' | relative_url }}) to see how the starting point affects convergence.

## Recommended textbook

- Endre Süli and David F. Mayers, *An Introduction to Numerical Analysis*, Cambridge University Press (2006).

All section and exercise references below are to this book unless stated otherwise.

## Interpolating polynomials

- **Reading**: Section 6 covers all the material, plus additional material on Hermite polynomials.
- **Questions**: All questions at the end of Section 6 (p. 195) are worth doing; especially relevant for marking are **Q6.4–Q6.9, Q6.10, and Q6.12**.

### Numerical integration

To see the payoff of polynomial approximation, read **Chapter 7** on numerical integration schemes and try some of the exercises.

## LU factorisation

- **Reading**: Read through **Section 2** to understand LU factorisation; the Oxford course mostly covers **Sections 2.2–2.5**.
- **Questions**: **Q2.1–Q2.6** (p. 82) follow the course closely.
- **Computational exercise**:
  1. Implement a function in your favourite programming language that takes a square $$n \times n$$ matrix $$A$$ and outputs two $$n \times n$$ matrices $$L$$ and $$U$$ giving its LU factorisation.
  2. Implement a second function that takes $$L$$, $$U$$, and a vector $$b$$ and returns $$x$$ such that $$LUx = b$$ via forward and back substitution.

### Condition number

To learn about condition numbers, read **Sections 2.6–2.8** and do **Q2.7–Q2.14** at the end of the chapter.
