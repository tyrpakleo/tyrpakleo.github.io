---
layout: default
title: Lookdown Construction
permalink: /lookdown_construction.html
description: Notes on exchangeability, de Finetti’s theorem, and the Moran approximation to the Fleming–Viot process.
---

# Lookdown Construction

The lookdown construction equips a population process with levels, which let us track genealogies. Exchangeability explains how an infinite sequence of particle types can represent a random population measure.

[Exchangeability and de Finetti’s theorem](#exchangeability-and-de-finettis-theorem) · [Fleming–Viot example](#flemingviot-example)

## Exchangeability and de Finetti’s theorem

### Exchangeable and tail σ-algebras

Let $$E$$ be a Polish space with its Borel σ-algebra. We may work on $$\Omega=E^{\N}$$ with the product σ-algebra $$\cF$$ and coordinate maps $$X_n(\omega)=\omega_n$$. The sequence is **exchangeable** if for every $$n$$ and permutation $$\pi$$ of $$\{1,\ldots,n\}$$,

$$
(X_1,\ldots,X_n)\eqdist(X_{\pi(1)},\ldots,X_{\pi(n)}).
$$

A probability measure on $$E^n$$ is exchangeable if it is invariant under all coordinate permutations. A probability measure on $$E^{\N}$$ is exchangeable if its projection onto the first $$n$$ coordinates is exchangeable for every $$n$$.

Let $$\Pi_n$$ be the group of coordinate permutations fixing $$n+1,n+2,\ldots$$. The **exchangeable σ-algebra** is $$\cE=\bigcap_{n\geq1}\cE_n$$, where

$$
\cE_n=\{A\in\cF:\pi^{-1}(A)=A\text{ for every }\pi\in\Pi_n\}.
$$

The **tail σ-algebra** is $$\cF_\infty=\bigcap_{n\geq1}\cF_n$$, with $$\cF_n=\sigma(X_{n+1},X_{n+2},\ldots)$$.

### Kolmogorov’s zero–one law

If $$X_1,X_2,\ldots$$ are independent, every event in $$\cF_\infty$$ has probability zero or one.

**Proof.** For each $$n$$, the σ-algebra $$\cF_n$$ is independent of $$\cG_n=\sigma(X_1,\ldots,X_n)$$, so $$\cF_\infty$$ is also independent of $$\cG_n$$. The union of the increasing family $$\cG_n$$ is a π-system generating $$\cG_\infty=\sigma(X_1,X_2,\ldots)$$. Thus $$\cF_\infty$$ is independent of $$\cG_\infty$$. Since $$\cF_\infty\subseteq\cG_\infty$$, every tail event is independent of itself.

For real-valued $$X_i$$, let $$S_n=\sum_{i=1}^nX_i$$. If $$a_n\to\infty$$, then $$\limsup_n S_n/a_n$$ and $$\liminf_n S_n/a_n$$ are tail-measurable. The events $$\{\limsup_n S_n=+\infty\}$$ and $$\{\limsup_n S_n=-\infty\}$$ are also tail events. In each case changing finitely many summands leaves the quantity or event unchanged.

### Symmetric averages and the Hewitt–Savage zero–one law

For a bounded measurable function $$\phi:E^k\to\R$$ and $$n\geq k$$, let $$I_{n,k}$$ be the set of ordered $$k$$-tuples of distinct indices in $$\{1,\ldots,n\}$$. Its size is $$(n)_k=n(n-1)\cdots(n-k+1)$$. Define

$$
A_n(\phi)=\frac{1}{(n)_k}\sum_{\boldsymbol i\in I_{n,k}}
\phi(X_{i_1},\ldots,X_{i_k}).
$$

Under exchangeability, averaging over permutations gives

$$
A_n(\phi)=\E{\phi(X_1,\ldots,X_k)\mid\cE_n}
\longrightarrow \E{\phi(X_1,\ldots,X_k)\mid\cE}
\qquad\text{almost surely}.
$$

For the first equality, the permutation average is $$\cE_n$$-measurable and its integral over any event in $$\cE_n$$ equals that of $$\phi(X_1,\ldots,X_k)$$. The limit follows from the reverse martingale convergence theorem.

**Lemma.** If the $$X_i$$ are i.i.d., then $$A_n(\phi)\to\E{\phi(X_1,\ldots,X_k)}$$ almost surely.

**Proof.** In the average, discard tuples using any of the indices $$1,\ldots,k$$. There are at most $$k^2(n-1)_{k-1}$$ such tuples. With the original denominator, the discarded contribution is bounded by

$$
\frac{k^2(n-1)_{k-1}}{(n)_k}\lVert\phi\rVert_\infty
=\frac{k^2}{n}\lVert\phi\rVert_\infty\longrightarrow0.
$$

The truncated averages depend only on $$X_{k+1},X_{k+2},\ldots$$. The limit $$W=\E{\phi(X_1,\ldots,X_k)\mid\cE}$$ therefore has a $$\cF_k$$-measurable version. For i.i.d. variables, $$W$$ is independent of $$\phi(X_1,\ldots,X_k)$$. The next exercise shows that $$W$$ is almost surely constant.

**Exercise.** If $$U\in L^2$$ and $$W=\E{U\mid\cG}$$ is independent of $$U$$, prove that $$W$$ is almost surely constant. Use the identity $$\E{UW}=\E{W^2}$$ from conditional expectation and compare it with the factorisation from independence.

**Hewitt–Savage zero–one law.** If $$X_1,X_2,\ldots$$ are i.i.d., the exchangeable σ-algebra $$\cE$$ is trivial.

**Proof.** The lemma gives $$\E{\phi(X_1,\ldots,X_k)\mid\cE}=\E{\phi(X_1,\ldots,X_k)}$$ for every bounded measurable $$\phi$$ and every $$k$$. Hence $$\cE$$ is independent of every $$\sigma(X_1,\ldots,X_k)$$, and therefore of $$\sigma(X_1,X_2,\ldots)$$ by the same π-system argument used above. Each event in $$\cE$$ is independent of itself.

### De Finetti’s theorem

If $$X_1,X_2,\ldots$$ are exchangeable, they are i.i.d. conditional on $$\cE$$.

**Proof.** The conditional marginals agree because interchanging $$i$$ and $$j$$ leaves $$A\in\cE$$ invariant. For any bounded measurable $$h:E\to\R$$, this gives $$\E{h(X_i)\mathbf{1}_A}=\E{h(X_j)\mathbf{1}_A}$$.

To prove conditional independence, take bounded measurable $$f:E^{k-1}\to\R$$ and $$g:E\to\R$$, and write $$\phi(x_1,\ldots,x_k)=f(x_1,\ldots,x_{k-1})g(x_k)$$. In the product of the averages $$A_n(f)A_n(g)$$, the index used for $$g$$ is either distinct from the $$k-1$$ indices used for $$f$$ or coincides with one of them. Separating these cases gives

$$
(n)_{k-1}n A_n(f)A_n(g)
=(n)_k A_n(\phi)+(n)_{k-1}\sum_{j=1}^{k-1}A_n(\phi_j),
$$

where $$\phi_j(x_1,\ldots,x_{k-1})=f(x_1,\ldots,x_{k-1})g(x_j)$$. Divide by $$n(n)_{k-1}$$ and let $$n\to\infty$$. The terms involving $$\phi_j$$ vanish because they are bounded, and the symmetric averages converge to conditional expectations given $$\cE$$. This yields

$$
\E{f(X_1,\ldots,X_{k-1})g(X_k)\mid\cE}
=\E{f(X_1,\ldots,X_{k-1})\mid\cE}
\E{g(X_k)\mid\cE}.
$$

Taking $$f(x_1,\ldots,x_{k-1})=\prod_{j=1}^{k-1}f_j(x_j)$$ and inducting on $$k$$ gives the required factorisation.

## Fleming–Viot example

### The finite Moran model

Consider $$N$$ particles with types in $$\R$$ and write their vector of types at time $$t$$ as $$V^N(t)=(Y_1(t),\ldots,Y_N(t))$$. Start with law $$\nu_0$$ on $$\R^N$$ and fix $$\gamma\in[0,1]$$. With the rate normalisation below, each ordered pair $$(i,j)$$ with $$i\ne j$$ has a clock of rate $$1/2$$. When it rings, particle $$j$$ is replaced by an offspring of particle $$i$$. The offspring inherits its parent’s type with probability $$1-\gamma$$ and otherwise draws a type from the mutation kernel $$\eta_N(y_i,dz)$$. For example, the kernel can add Gaussian noise to $$y_i$$.

Write $$\theta_{i,j}(y)$$ for the vector obtained by replacing $$y_j$$ by $$y_i$$. For a bounded test function $$f:\R^N\to\R$$, the contribution of one event is

$$
\begin{aligned}
Q_{i,j}^N f(y)={}&(1-\gamma) f(\theta_{i,j}(y))\\
&+\gamma\int_{\R} f(y_1,\ldots,y_{j-1},z,y_{j+1},\ldots,y_N)\,\eta_N(y_i,dz)-f(y).
\end{aligned}
$$

The càdlàg Moran jump process $$V^N$$ has generator

$$
C_N f=\frac12\sum_{i\ne j}Q_{i,j}^N f.
$$

### The scaling limit

The mutation scaling is described by the one-particle operators

$$
B^N g(x)=\frac{N\gamma}{2}\int_{\R}\bigl(g(z)-g(x)\bigr)\,\eta_N(x,dz).
$$

We seek a scaling for which $$B^N$$ converges to the generator $$B$$ of a Markov process on $$\R$$. The population is represented by the empirical measure

$$
Z^N(t)=\frac1N\sum_{j=1}^N\delta_{Y_j(t)}.
$$

With suitable initial laws and convergence assumptions, the empirical-measure processes $$Z^N$$ converge in distribution to the Fleming–Viot process $$Z$$ with mutation generator $$B$$.

### The lookdown representation

The aim is to put the population on a single system of levels $$X_1(t),X_2(t),\ldots$$ with consistent restrictions to the first $$N$$ levels. In the lookdown representation a reproduction event lets a higher level copy a lower level, so a lineage can be traced backwards through the copying events. At a fixed time the level types are exchangeable under an exchangeable initial law. Their de Finetti measure is the population measure. [Donnelly and Kurtz’s original construction](https://doi.org/10.1214/aop/1039639359)
