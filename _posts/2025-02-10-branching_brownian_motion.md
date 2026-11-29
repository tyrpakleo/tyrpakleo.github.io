---
layout: default
title: Branching Brownian Motion and Fisher-KPP
description: Notes and simulations on Brownian motion, branching processes, branching Brownian motion, and the McKean representation for the Fisher-KPP equation.
---

<p class="meta"><a href="{{ '/blog.html' | relative_url }}">← Back to Blog</a> · February 2025</p>

# Branching Brownian Motion and Fisher–KPP

These notes are adapted from a talk on Brownian motion, branching processes, branching Brownian motion (BBM), and how the Fisher–KPP reaction–diffusion equation emerges via the McKean representation.

## Overview

1. Brownian motion and random walk scaling limits
2. Relation between Brownian motion and the heat equation
3. Branching processes (the Yule process)
4. Branching Brownian motion
5. The Fisher–KPP equation and travelling waves

---

## Brownian motion in 1D and 2D

Brownian motion describes the random continuous trajectory of a particle diffusing in a medium, arising as the scaling limit of a symmetric random walk.

<figure>
  <video controls playsinline preload="metadata" width="640" height="480"
         poster="{{ '/assets/blog/branching-bm/BM1d.jpg' | relative_url }}" aria-label="One-dimensional Brownian motion">
    <source src="{{ '/assets/blog/branching-bm/BM1d.mp4' | relative_url }}" type="video/mp4">
    <source src="{{ '/assets/blog/branching-bm/BM1d.webm' | relative_url }}" type="video/webm">
  </video>
  <figcaption>Simulation of 1D Brownian motion. <a href="{{ '/assets/blog/branching-bm/BM1d.mp4' | relative_url }}">Open video</a></figcaption>
</figure>

<figure>
  <video controls playsinline preload="metadata" width="640" height="480"
         poster="{{ '/assets/blog/branching-bm/BM2d.jpg' | relative_url }}" aria-label="Two-dimensional Brownian motion">
    <source src="{{ '/assets/blog/branching-bm/BM2d.mp4' | relative_url }}" type="video/mp4">
    <source src="{{ '/assets/blog/branching-bm/BM2d.webm' | relative_url }}" type="video/webm">
  </video>
  <figcaption>Simulation of 2D Brownian motion. <a href="{{ '/assets/blog/branching-bm/BM2d.mp4' | relative_url }}">Open video</a></figcaption>
</figure>

### Definition and Donsker's invariance principle

> **Theorem (Central Limit Theorem).** Let $$X_1, \dots, X_n$$ be i.i.d. with $$\E{X_1} = 0$$ and $$\E{X_1^2} = 1$$. Then
>
> $$
> \frac{X_1 + \dots + X_n}{\sqrt{n}} \convdist \cN,
> $$
>
> where $$\cN \sim \cN(0,1)$$ is standard normal.

- Brownian motion describes the random motion of particles in a medium.
- Let $$X_1, X_2, \dots$$ be i.i.d. with $$\E{X_1} = 0$$ and $$\E{X_1^2} = 1$$, for example $$X_1 = 2\,\mathrm{Ber}(1/2) - 1$$.
- Define the random walk $$S^n_t = \sum_{i=1}^{\lfloor tn \rfloor} X_i$$.
- **Donsker's invariance principle**: the rescaled path $$\left(\frac{1}{\sqrt{n}} S^n_t\right)_{t \geq 0}$$ converges in distribution as $$n \to \infty$$ to a standard Brownian motion $$(B_t)_{t \geq 0}$$.
- This discrete approximation is also used to simulate Brownian motion and BBM in practice.

---

## Connection to the heat equation

> **Theorem (Feynman–Kac formula).** Let $$u(t, x)$$ be the unique bounded solution to the heat equation with initial condition $$u(0, x) = g(x)$$ and
>
> $$
> \partial_t u = \frac{1}{2} \Delta u.
> $$
>
> Then $$u(t, x) = \E{g(B_t + x)}$$, where $$B$$ is a standard Brownian motion started at $$B_0 = 0$$.

- $$(B_t)_{t \geq 0}$$ is a random continuous path with $$B_t \sim \cN(0, t)$$ (in 1D), so it has transition density

  $$
  G_t(x, y) = \frac{1}{\sqrt{2\pi t}} \exp\!\left(-\frac{(x - y)^2}{2t}\right).
  $$

- In $$\R^d$$, the solution is $$u(t, x) = \int_{\R^d} G_t(x, y)\, g(y)\, dy$$, allowing one to approximate solutions to PDEs by simulating Brownian motion (Monte Carlo).

### Sketch proof

For $$d = 1$$, define $$u_n(t, x) = \E{g\!\left(\frac{1}{\sqrt{n}} S^n_t + x\right)}$$, so that $$\frac{1}{2}\Delta u_n = \frac{1}{2}\E{g''\!\left(\frac{1}{\sqrt{n}} S^n_t + x\right)}$$. By Taylor expansion over one time step of size $$1/n$$ (using independence of $$X_{\lfloor nt \rfloor + 1}$$ from $$S^n_t$$, $$\E{X_{\lfloor nt \rfloor + 1}} = 0$$, and $$\E{X_{\lfloor nt \rfloor + 1}^2} = 1$$):

$$
\begin{align*}
u_n\!\left(t + \frac{1}{n}, x\right)
&= \E{g\!\left(\frac{1}{\sqrt{n}} S^n_t + \frac{1}{\sqrt{n}} X_{\lfloor nt \rfloor + 1} + x\right)} \\
&\approx \E{g\!\left(\frac{1}{\sqrt{n}} S^n_t + x\right)}
  + \E{\frac{1}{\sqrt{n}} X_{\lfloor nt \rfloor + 1}\, g'\!\left(\frac{1}{\sqrt{n}} S^n_t + x\right)} \\
&\quad + \frac{1}{2} \E{\left(\frac{1}{\sqrt{n}} X_{\lfloor nt \rfloor + 1}\right)^2 g''\!\left(\frac{1}{\sqrt{n}} S^n_t + x\right)} \\
&= u_n(t, x) + 0 + \frac{1}{2n}\Delta u_n(t, x).
\end{align*}
$$

Rearranging gives

$$
\frac{u_n(t + \frac{1}{n}, x) - u_n(t, x)}{1/n} \approx \frac{1}{2} \Delta u_n(t, x).
$$

This idea generalises broadly to linear evolution equations $$\partial_t u = A u$$ via Markov generators.

---

## Branching processes

<figure>
  <img src="{{ '/assets/blog/branching-bm/fission.png' | relative_url }}" alt="Branching diagram from cell division / fission">
  <figcaption>Branching from binary fission.</figcaption>
</figure>

- Let $$N_t$$ count the number of individuals (e.g. bacteria) at time $$t$$.
- Start with $$N_0 = 1$$; each individual divides into $$2$$ after an independent $$\mathrm{Exp}(1)$$ waiting time.
- After division, the $$2$$ offspring evolve independently according to the same rule.
- This models reproducing populations, nuclear fission, and cascades; it is called the **Yule process**, and satisfies $$\E{N_t} = e^t$$.

---

## Branching Brownian motion

Combining spatial diffusion with binary branching gives **branching Brownian motion (BBM)**:

- Start with $$1$$ particle at time $$0$$ at position $$0$$.
- Each particle moves independently as a standard Brownian motion.
- After an independent $$\mathrm{Exp}(1)$$ lifetime, a particle splits into $$2$$ offspring at its current position.
- Each child evolves independently as a branching Brownian motion.
- The total particle count $$N_t$$ at time $$t$$ is a Yule process.

<figure>
  <video controls playsinline preload="metadata" width="640" height="480"
         poster="{{ '/assets/blog/branching-bm/BBM.jpg' | relative_url }}" aria-label="Branching Brownian motion">
    <source src="{{ '/assets/blog/branching-bm/BBM.mp4' | relative_url }}" type="video/mp4">
    <source src="{{ '/assets/blog/branching-bm/BBM.webm' | relative_url }}" type="video/webm">
  </video>
  <figcaption>Simulation of 1D branching Brownian motion. <a href="{{ '/assets/blog/branching-bm/BBM.mp4' | relative_url }}">Open video</a></figcaption>
</figure>

---

## Fisher–KPP and travelling waves

Consider the **Fisher–KPP equation**:

$$
\partial_t u = \frac{1}{2}\Delta u + u(1 - u), \qquad u(0, x) = g(x).
$$

- Used to model spatial population growth with carrying capacity $$1$$, diffusion $$\frac{1}{2}\Delta u$$, and logistic growth $$u(1-u)$$.
- Stationary homogeneous solutions: $$u \equiv 1$$ is stable and $$u \equiv 0$$ is unstable.
- Solutions converge to a **travelling wave** of speed $$c$$ of the form $$u(t, x) = w(x - ct)$$, where $$w$$ satisfies

  $$
  \frac{1}{2}w'' + c w' + w(1 - w) = 0.
  $$

### Kolmogorov–Petrovsky–Piscounov and McKean's representation

- **Kolmogorov–Petrovsky–Piscounov (1937)**: There exists a centring $$m_t$$ such that $$u(t, x + m_t) \to w(x)$$ uniformly in $$x$$ as $$t \to \infty$$, with $$m_t = \sqrt{2}\,t + o(t)$$ and $$\frac{1}{2}w'' + \sqrt{2}\,w' + w(1-w) = 0$$.
- **McKean representation (1975)**: Using BBM with particles at locations $$X_1(t), \dots, X_{N_t}(t)$$,

  $$
  u(t, x) = 1 - \E{\prod_{i=1}^{N_t} \bigl(1 - g(X_i(t) + x)\bigr)}.
  $$

  This has an elegant proof via martingales.
- Taking the Heaviside initial condition $$g(y) = \mathbf{1}_{y \leq 0}$$ (and using symmetry $$X_i(t) \eqdist -X_i(t)$$),

  $$
  u(t, x) = 1 - \p{X_i(t) + x > 0 \;\text{for all } 1 \leq i \leq N_t} = \p{\max_{1 \leq i \leq N_t} X_i(t) \geq x}.
  $$

### First moment bound for the wave speed

To see why the critical speed is $$c = \sqrt{2}$$, apply Markov's inequality (the first moment method):

$$
\begin{align*}
u(t, ct) &= \p{\exists\, 1 \leq i \leq N_t : X_i(t) \geq ct} \\
&\leq \E{\sum_{i=1}^{N_t} \mathbf{1}_{[X_i(t) \geq ct]}} \\
&= e^t\, \p{B_t \geq ct} = e^t\, \p{\cN \geq c\sqrt{t}} \\
&\leq e^t \frac{\exp(-c^2 t / 2)}{c\sqrt{2\pi t}} = \frac{\exp\!\bigl(t(1 - c^2/2)\bigr)}{c\sqrt{2\pi t}}.
\end{align*}
$$

Thus for $$c \geq \sqrt{2}$$, the upper bound tends to $$0$$ as $$t \to \infty$$. (For $$c < \sqrt{2}$$, the first moment tends to $$\infty$$, though showing the probability itself stays bounded away from $$0$$ requires a second-moment or barrier argument.)
