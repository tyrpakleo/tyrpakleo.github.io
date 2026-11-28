---
layout: default
title: McDiarmid's and Talagrand's Inequalities via the Entropy Method
description: Slides and proof outlines on concentration inequalities using the Herbst/entropy method, covering McDiarmid's bounded differences inequality and Talagrand's upper tail inequality.
---

<p class="meta"><a href="{{ '/blog.html' | relative_url }}">← Back to Blog</a> · 2026</p>

# McDiarmid's and Talagrand's Inequalities via the Entropy Method

These notes are adapted from reading-group slides on Section 3.3 of Boucheron, Lugosi, and Massart (*Concentration Inequalities*), proving **McDiarmid's bounded differences inequality** and **Talagrand's upper tail inequality** via the entropy method.

---

## Part I: McDiarmid's inequality

> **Theorem (McDiarmid's inequality).** Let $$X_1, \dots, X_n$$ be independent random variables and suppose $$f$$ satisfies the bounded differences condition with constants $$c_1, \dots, c_n$$, i.e., for every $$i$$ and all $$x_1, \dots, x_{i-1}, x_{i+1}, \dots, x_n$$,
>
> $$
> \sup_{x} f(x_1, \dots, x_{i-1}, x, x_{i+1}, \dots, x_n) - \inf_{x} f(x_1, \dots, x_{i-1}, x, x_{i+1}, \dots, x_n) \leq c_i.
> $$
>
> Letting $$Z = f(X_1, \dots, X_n)$$ and $$c^2 = \sum_{i=1}^n c_i^2$$, we have for all $$\lambda \in \R$$,
>
> $$
> \E{e^{\lambda(Z - \E{Z})}} \leq e^{\lambda^2 c^2 / 8}.
> $$

> **Corollary.** For all $$t > 0$$,
>
> $$
> \p{Z > \E{Z} + t} \leq e^{-2t^2/c^2}, \qquad \mathrm{Var}(Z) \leq \frac{c^2}{4}.
> $$

### Proof strategy

1. Reduce to proving a quadratic bound on the log-Laplace transform.
2. Prove the $$n = 1$$ case (Hoeffding's lemma).
3. Relate the log-Laplace transform to entropy.
4. Tensorise entropy across the $$n$$ independent coordinates.
5. Translate this into a differential inequality for the log-Laplace transform.
6. Solve the differential inequality.
7. Deduce the tail bound via the exponential Markov inequality and optimising over $$\lambda$$.

### Base case $$n = 1$$ (Hoeffding's lemma)

Suppose $$Y$$ is centred ($$\E{Y} = 0$$) with $$a \leq Y \leq b$$. We want to show $$\E{e^{\lambda Y}} \leq e^{\lambda^2 (b-a)^2 / 8}$$. Let $$F_Y(\lambda) = \E{e^{\lambda Y}}$$ and $$L_Y(\lambda) = \log F_Y(\lambda)$$. Then $$L_Y(0) = L_Y'(0) = 0$$, and by Taylor's theorem,

$$
L_Y(\lambda) \leq \frac{\lambda^2}{2} \sup_{0 \leq \xi \leq \lambda} |L_Y''(\xi)|.
$$

Differentiating twice gives the variance under the exponentially tilted measure $$dQ^\lambda / dP = e^{\lambda Y} / \E{e^{\lambda Y}}$$:

$$
L_Y''(\lambda) = \frac{\E{Y^2 e^{\lambda Y}} \E{e^{\lambda Y}} - \E{Y e^{\lambda Y}}^2}{\E{e^{\lambda Y}}^2} = \mathrm{Var}_{Q^\lambda}(Y).
$$

Since any random variable taking values in $$[a, b]$$ satisfies

$$
\mathrm{Var}(Y) \leq \E{\left(Y - \frac{a+b}{2}\right)^2} \leq \left(\frac{b-a}{2}\right)^2,
$$

we obtain $$L_Y''(\lambda) \leq (b-a)^2 / 4$$, and hence $$L_Y(\lambda) \leq \lambda^2 (b-a)^2 / 8$$.

### Entropy lemmas

For a non-negative function $$f$$ and probability measure $$\mu$$, define the entropy

$$
\mathrm{Ent}_\mu(f) = \int f \log f\, d\mu - \left(\int f\, d\mu\right)\left(\log \int f\, d\mu\right).
$$

Key properties:

- **Homogeneity**: $$\mathrm{Ent}_\mu(\alpha f) = \alpha\,\mathrm{Ent}_\mu(f)$$ for $$\alpha > 0$$.
- **Dual (variational) formulation**:

  $$
  \mathrm{Ent}_\mu(f) = \sup\left\{\int f g\, d\mu : \int e^g\, d\mu \leq 1\right\}.
  $$

- **Tensorisation**: If $$P = \mu_1 \times \dots \times \mu_n$$ and $$f \geq 0$$, then

  $$
  \mathrm{Ent}_P(f) \leq \sum_{i=1}^n \int \mathrm{Ent}_{\mu_i}(f)\, dP.
  $$

### Proof of McDiarmid's inequality

#### Step 1: Coordinate-wise entropy bound

For $$Y$$ centred with $$a \leq Y \leq b$$ and $$\mu = \cL(Y)$$, a direct computation gives

$$
\mathrm{Ent}_\mu(e^{\lambda Y}) = F_Y(\lambda)\bigl(\lambda L_Y'(\lambda) - L_Y(\lambda)\bigr).
$$

Integrating by parts and using $$L_Y''(t) \leq (b-a)^2/4$$,

$$
\lambda L_Y'(\lambda) - L_Y(\lambda) = \int_0^\lambda t L_Y''(t)\, dt \leq \frac{\lambda^2 (b-a)^2}{8}.
$$

Now let $$\mathbf{E}_i$$ denote expectation with respect to $$X_i$$ conditional on $$(X_j)_{j \neq i}$$. By the bounded differences hypothesis, conditional on $$(X_j)_{j \neq i}$$, the variable $$Y = Z - \mathbf{E}_i[Z]$$ is centred and takes values in an interval of length at most $$c_i$$. Applying the 1D bound with $$\mu_i = \cL(X_i)$$ gives

$$
\mathrm{Ent}_{\mu_i}\!\bigl(e^{\lambda(Z - \mathbf{E}_i[Z])}\bigr) \leq \mathbf{E}_i\!\left[e^{\lambda(Z - \mathbf{E}_i[Z])}\right] \frac{\lambda^2 c_i^2}{8}.
$$

#### Step 2: Tensorisation and differential inequality

By homogeneity of entropy, tensorisation yields

$$
\begin{align*}
\mathrm{Ent}_P(e^{\lambda Z})
&\leq \sum_{i=1}^n \E{\mathrm{Ent}_{\mu_i}(e^{\lambda Z})} \\
&\leq \sum_{i=1}^n \E{\mathbf{E}_i[e^{\lambda Z}] \frac{\lambda^2 c_i^2}{8}}
= \E{e^{\lambda Z}} \frac{\lambda^2 c^2}{8}.
\end{align*}
$$

Since $$\mathrm{Ent}_P(e^{\lambda Z}) = F_Z(\lambda)\bigl(\lambda L_Z'(\lambda) - L_Z(\lambda)\bigr)$$ (where we may assume $$\E{Z} = 0$$ without loss of generality), dividing by $$F_Z(\lambda)$$ gives

$$
\lambda L_Z'(\lambda) - L_Z(\lambda) \leq \frac{\lambda^2 c^2}{8}.
$$

Multiplying by the integrating factor $$1/\lambda^2$$ (since $$\frac{d}{d\lambda}(L_Z(\lambda)/\lambda) = (\lambda L_Z'(\lambda) - L_Z(\lambda))/\lambda^2$$) and integrating from $$0$$ using $$L_Z(0) = L_Z'(0) = 0$$ gives

$$
L_Z(\lambda) \leq \frac{\lambda^2 c^2}{8}.
$$

### Examples

- Applying the result to $$-Z$$ gives the two-sided tail bound.
- Sums of independent bounded variables: $$Z = X_1 + \dots + X_n$$ with $$X_i \in [a_i, b_i]$$ recovers Hoeffding's inequality.
- Empirical process supremum: for a class $$\cF$$ of functions taking values in $$[a, b]$$,

  $$
  \|P_n - P\|_{\cF} = \sup_{f \in \cF} |P_n(f) - P(f)|
  $$

  has bounded differences with $$c_i = (b-a)/n$$, so $$c^2 = (b-a)^2/n$$.

---

## Part II: Talagrand's upper tail inequality

In empirical processes for independent (not necessarily identically distributed) random variables, there is a key distinction between

$$
v_n = 2U \E{S_n} + \sum_{k=1}^n \sup_{f \in \cF} \E{f^2(X_k)}
\quad \text{and} \quad
V_n = 2U \E{S_n} + \sup_{f \in \cF} \sum_{k=1}^n \E{f^2(X_k)}.
$$

When $$X_k$$ are i.i.d., $$v_n = V_n$$, whereas in general $$v_n \geq V_n$$. Talagrand's inequality captures the tighter variance proxy.

> **Theorem (Talagrand's upper tail bound).** Let $$X_1, \dots, X_n$$ be independent, and let $$\cF = \{f_1, \dots, f_m\}$$ (or countable) be a class of vectors of functions $$f_i = (f_i^1, \dots, f_i^n)$$ with $$f_i^k : S \to [-1, 1]$$ and $$\E{f_i^k(X_k)} = 0$$. Set
>
> $$
> T_n(f) = \sum_{k=1}^n f^k(X_k), \qquad Z = \sup_{f \in \cF} T_n(f), \qquad V_n = \sup_{f \in \cF} \sum_{k=1}^n \E{(f^k(X_k))^2}.
> $$
>
> Then for $$t \in (0, 1)$$,
>
> $$
> L(t) = \log \E{e^{tZ}} \leq t\E{Z} + \frac{t^2}{1 - t}\E{Z} + \frac{t(e^t - 1)}{2(1 - t)} V_n.
> $$

### Proof strategy

1. Follow the same Herbst/entropy framework as McDiarmid's inequality.
2. Bound $$\mathrm{Ent}_P(e^{tZ})$$ via a **replacement lemma** using simpler surrogate functions $$g_k$$.
3. Bound the replacement error and the entropy of $$g_k$$.
4. Solve the resulting differential inequality for $$L(t)$$.

### Replacement lemma

Let $$g(t, X_1, \dots, X_n) = e^{tZ}$$ and $$F(t) = \E{g}$$, so $$\mathrm{Ent}_P(g) = F(t)\bigl(tL'(t) - L(t)\bigr)$$.

> **Lemma (Replacement lemma).** For any non-negative functions $$g_k(t, X_1, \dots, X_n)$$,
>
> $$
> \mathrm{Ent}_P(g) \leq \sum_{k=1}^n \E{g_k \log \frac{g_k}{\mathbf{E}_k[g_k]}} + \sum_{k=1}^n \E{(g - g_k) \log \frac{g}{\mathbf{E}_k[g]}}.
> $$

**Proof.** By tensorisation,

$$
\begin{align*}
\mathrm{Ent}_P(g)
&\leq \sum_{k=1}^n \E{\mathrm{Ent}_{\mu_k}(g)} \\
&= \sum_{k=1}^n \E{\mathbf{E}_k[g \log g] - \mathbf{E}_k[g] \log \mathbf{E}_k[g]} \\
&= \sum_{k=1}^n \E{\mathbf{E}_k\!\left[g \log \frac{g}{\mathbf{E}_k[g]}\right]} \\
&= \sum_{k=1}^n \E{\mathbf{E}_k\!\left[g_k \log \frac{g}{\mathbf{E}_k[g]}\right]} + \sum_{k=1}^n \E{(g - g_k) \log \frac{g}{\mathbf{E}_k[g]}}.
\end{align*}
$$

Since $$\int e^{\log(g / \mathbf{E}_k[g])}\, d\mu_k = 1$$, the dual formulation of entropy gives

$$
\mathbf{E}_k\!\left[g_k \log \frac{g}{\mathbf{E}_k[g]}\right] \leq \mathrm{Ent}_{\mu_k}(g_k) = \mathbf{E}_k\!\left[g_k \log \frac{g_k}{\mathbf{E}_k[g_k]}\right],
$$

and taking expectations completes the proof.

### Choice of $$g_k$$ and penalty bound

Let $$\tau = \inf\{i \leq m : Z = T_n(f_i)\}$$ be the first index achieving the supremum, and define

$$
g_k(t, X_1, \dots, X_n) = \sum_{i=1}^m \mu_k\{\tau = i\}\, e^{t T_n(f_i)}.
$$

We show the penalty term satisfies

$$
\sum_{k=1}^n \E{(g - g_k) \log \frac{g}{\mathbf{E}_k[g]}} \leq t^2 F'(t).
$$

#### Step 1: Bound $$\log(g / \mathbf{E}_k[g]) \leq t$$

Let $$T_n^k(f) = T_n(f) - f^k(X_k)$$, which is independent of $$X_k$$, and let $$\tau_k$$ achieve $$Z_k = \sup_f T_n^k(f) = T_n^k(f_{\tau_k})$$. Since $$\tau_k$$ is independent of $$X_k$$ and $$\mathbf{E}_k[f_{\tau_k}^k(X_k)] = 0$$,

$$
Z_k = T_n^k(f_{\tau_k}) = \mathbf{E}_k[T_n(f_{\tau_k})] \leq \mathbf{E}_k[Z].
$$

Because $$f^k \in [-1, 1]$$, we have $$Z - Z_k \leq 1$$, and by conditional Jensen's inequality,

$$
g = e^{tZ} \leq e^t e^{t Z_k} \leq e^t e^{t \mathbf{E}_k[Z]} \leq e^t \mathbf{E}_k[e^{tZ}] = e^t \mathbf{E}_k[g].
$$

Hence $$\log(g / \mathbf{E}_k[g]) \leq t$$ almost surely.

#### Step 2: Bound $$\sum_{k=1}^n \E{g - g_k}$$

Setting $$h_k = \mathbf{E}_k\!\left[e^{t T_n^k(f_\tau)}\right] = \sum_{i=1}^m \mu_k\{\tau = i\}\, e^{t T_n^k(f_i)}$$ and using Jensen's inequality with $$\sum_{k=1}^n T_n^k(f_\tau) = (n-1)Z$$, convexity of $$F(t) = \E{e^{tZ}}$$ gives

$$
\sum_{k=1}^n \E{g - g_k} \leq n\bigl(F(t) - F(t(n-1)/n)\bigr) \leq t F'(t).
$$

### Entropy bound for $$g_k$$ and differential inequality

By Young's inequality ($$u \log(u/v) - u + v \geq 0$$ applied appropriately),

$$
\mathbf{E}_k\!\left[g_k \log \frac{g_k}{\mathbf{E}_k[g_k]}\right] \leq \mathbf{E}_k\!\left[g_k \log \frac{g_k}{h_k}\right] - \mathbf{E}_k[g_k] + h_k.
$$

Summing over $$k$$ and combining with the penalty estimate reduces the problem to bounding

$$
\sum_{k=1}^n \E{g_k \log \frac{g_k}{h_k} + (1 + t)(h_k - g_k)} \leq \frac{t^2 e^t V_n}{2} F(t)
$$

(Lemma 3.3.19 in Boucheron–Lugosi–Massart). Substituting this back into the entropy inequality for $$g = e^{tZ}$$ and dividing by $$F(t)$$ yields the differential inequality

$$
t(1 - t) L'(t) - L(t) \leq \frac{t^2 e^t V_n}{2}.
$$

Using the integrating factor $$\frac{1 - t}{t^2}$$,

$$
\frac{d}{dt}\!\left(\frac{1 - t}{t} L(t)\right) = \frac{1 - t}{t} L'(t) - \frac{1}{t^2} L(t) \leq \frac{e^t V_n}{2}.
$$

Integrating from $$0$$ to $$t$$ and using $$\lim_{s \to 0^+} \frac{1 - s}{s} L(s) = L'(0) = \E{Z}$$, we conclude

$$
\frac{1 - t}{t} L(t) - \E{Z} \leq \frac{e^t - 1}{2} V_n,
$$

which rearranges to the stated bound on $$L(t)$$.
