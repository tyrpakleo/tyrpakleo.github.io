---
layout: default
title: Prelims Probability
permalink: /teaching/prelims-probability.html
---

<p class="meta"><a href="{{ '/teaching.html' | relative_url }}">← Back to Teaching</a></p>

# Prelims Probability: Extra Questions and Notes

Notes and extra questions for [Oxford Prelims Probability](https://courses.maths.ox.ac.uk/course/view.php?id=6537). References to Grimmett are to *Probability and Random Processes* (or *One Thousand Exercises in Probability* by Grimmett and Stirzaker, as used on the problem sheets).

## Graph Theory (Sheet 1, 2025)

Reference book: Béla Bollobás, [Modern Graph Theory](https://liutianren.com/discrete/ref/Probabilistic%20Method/Modern%20Graph%20Theory%20(B%C3%A9la%20Bollob%C3%A1s).pdf).

### Notes

- **Question 10**: The answer can be found in the book; it is called Mantel's theorem and is a nice application of Cauchy–Schwarz. This is developed further in Chapter 4.

### Extra questions

- Prove that if all vertices of a graph have even degree then the graph contains a cycle. Extend this by induction to prove that the graph can be decomposed as a union of edge-disjoint cycles. Use this to prove that the graph has an Euler tour if $$G$$ is connected.
- Prove the following procedure works to get a minimum-cost spanning tree: consider the whole graph and order the edges from most to least expensive, successively removing edges in order (from most to least) while keeping the graph connected. Prove the result is a minimum-cost spanning tree.
- Prove that $$G$$ contains no triangle if it is 2-colourable (i.e., vertices can be coloured with only 2 colours such that no adjacent vertices have the same colour). Prove that a graph is 2-colourable if and only if it is bipartite (i.e., it can be partitioned into 2 sets of vertices such that there are only edges between the sets and not within them).
- Do Question 10 and then extend to the case of not containing $$K_4$$, the complete graph on 4 vertices.
- Do the questions in Chapter 1 of *Modern Graph Theory* and read the relevant sections (especially Q1–12).

---

## Problem Sheets (Sheets 1–8)

### Sheet 1: Recap

#### Grimmett:

- Q 1.2 (all)
- Q 1.3.1, 1.3.6, 1.3.7

### Sheet 2: Independence

#### Extra

- **Q1**: Find $$4$$ events which are $$3$$-way independent but not $$4$$-way independent, and see if your construction generalises.
- **Q5 extra**: Estimate the probabilities of (a) and (b) replacing $$13$$ by $$n$$, $$26$$ by $$2n$$, and $$52$$ by $$4n$$. These are both related to the Central Limit Theorem and local Central Limit Theorem.
- **Q6 extra**:
  - Prove that if $$\{A_i : i \in I\}$$ are independent then $$\{A_i^c : i \in I\}$$ are independent.
  - Prove that if $$\{A_i : i \in I\}$$ are independent then $$\p{\bigcap_{i \geq 1} A_i} = \prod_{i \geq 1} \p{A_i}$$.
  - Using the Euler product equality $$\sum_{n \geq 1} \frac{1}{n^s} = \prod_{p \text{ prime}} \left(1 - \frac{1}{p^s}\right)^{-1}$$, prove there are infinitely many primes.

#### Grimmett:

- Q 1.5.2–1.5.5, 1.5.7, 1.5.9

### Sheet 3: Analysis

#### Notes

- **Q1**: One needs to state exactly how we represent a binomial random variable as a sum of independent Bernoulli random variables.
- **Q2**: About Fubini's theorem (interchanging order of integration) and a neat formula for expectation. Can be extended to the continuous case.
- **Q3**: About the memoryless property of Geometric random variables. This completely characterises the geometric distribution.
- **Q4**: About approximating Poisson with a suitably scaled Binomial; this should be done rigorously with the notion of convergence of sequences learned in analysis. For part (b) you need to numerically compute what was asked.
- **Q5**: About calculating the moment generating function of the Poisson distribution. The moment generating function completely characterises a random variable (see [Wikipedia: Moment-generating function](https://en.wikipedia.org/wiki/Moment-generating_function)).
- **Q7(c)**: Give an asymptotic expansion of $$\sum_{i=1}^n \frac{1}{i}$$; see [Wikipedia: Harmonic series (Integral test)](https://en.wikipedia.org/wiki/Harmonic_series_(mathematics)#Integral_test).

#### Extra

- **Q1**: Prove that if $$E_1, \dots, E_n$$ are i.i.d. $$\mathrm{Ber}(p)$$ then $$X = \sum_{i=1}^n E_i$$ is $$\mathrm{Bin}(n, p)$$.
- **Q5**: Calculate the MGF of Bernoulli, Binomial, Geometric, and Uniform random variables.
- **Q3**: Prove that if a random variable on $$\N$$ has the memoryless property then it is geometric.
- **Q6**: Expectation before seeing $$3, 4, \dots$$ heads $$H$$ in a row; what about a generic pattern of $$H, T$$?

### Sheet 4: Independence

#### Notes

- **Q2**: Shows covariance zero doesn't imply independence (the converse is true).
- **Q5**: About the thinning property of Poisson distributions.
- **Q6**: About different equivalent definitions of independence.
- **Q7**: There is a nice way to solve the homogeneous problem using linear algebra: if you have a recurrence relation of degree $$k$$ for $$u_n$$, you get a matrix equation for $$v_n = (u_{n+k-1}, \dots, u_{n+1}, u_n)^T$$.

#### Extra

- **Q4(a, b)**: Generalise $$X, Y$$ to $$X \sim \mathrm{Geo}(p)$$ and $$Y \sim \mathrm{Geo}(q)$$.
- Reprove **Q6** carefully, saying which axioms you use.

#### Grimmett:

- All of Section 3.2 and 3.3

### Sheet 5: Markov Chains

#### Notes

- Questions 1, 2, 3, 5, 6 can all be put into the framework of Markov chains — probabilistic objects of a system evolving over time where the evolution depends only on the current state, not on the whole past. States are called terminal/absorbing if the chain stays there once reached. An equilibrium distribution is one where if the chain starts in that distribution, at the next step it has the same distribution. This is discussed more thoroughly in Part A Probability.
- **Q1**: Finding the equilibrium of that Markov chain and showing exponential convergence to equilibrium.
- **Q2 & Q3**: Finding the expected time to reach the absorbing state(s) of the Markov chain.
- **Q6(a)**: Finding the expected cover time of the Markov chain, i.e. the expected number of steps required to visit every state.

#### Extra

- **Q1, 2, 3, 5, 6**: Draw the associated Markov chain. What are the absorbing states, equilibrium distributions, and transition matrices for each?
- **Q1**: Consider the same question on a square, pentagon, and then an $$n$$-gon — what do you get?
- **Q3**: Consider the same question with probability $$p$$ of winning $$£1$$ and probability $$1-p$$ of losing $$£1$$. What about probability $$1/3$$ of getting $$\{-1, 1, 2\}$$ after each round?
- **Q5**: Consider the same question with probability $$p$$ of Heads. Can we characterise the distribution of $$Y$$ easily?
- **Q6**: Suppose we consider this question on an undirected graph, moving along an edge to a neighbour at each step (in Q6 the graph is a cycle). Prove that if the distribution of the last vertex to be visited is uniform, then the graph is a cycle or a complete graph.

#### Waiting times for coin patterns

Sheet 3 Question 6 asks how long you have to wait on average to see 2 heads in a row, and Sheet 5 Question 5 asks for the exact distribution. Consider a biased coin with probability $$p$$ of Heads:

- How long do you have to wait on average to get $$k$$ heads in a row, where $$k \in \N$$?
- What is $$r_n = \p{X > n}$$, where $$X$$ is the first time you see $$k$$ heads in a row?
- Let $$Z$$ be the first time you see $$HTH$$. What is $$\E{Z}$$ and $$\p{Z > n}$$?
- Let $$Z$$ be the first time you see $$HTTH$$. What is $$\E{Z}$$?
- Try to extend your methods to any finite sequence.

### Sheet 6: Generating functions

#### Extra

- **Q2**: Prove that the sum of $$m$$ independent Geometric random variables with parameter $$p$$ has the distribution of a negative Binomial (e.g. prove both have the same probability mass function).
- **Q3**: Prove that the formulae in part (a) hold assuming only that $$\{N \geq k\}$$ is independent of $$X_k$$.
- **Q4**: Find an expression involving generating functions for the probability that $$n$$ divides $$X \in \Z_+$$.
- **Q5**: Find the probability that there are $$1, 2, 3$$ individuals after $$2$$ minutes.
- **Q6**: Prove that the probability the process eventually dies out is the smallest non-negative solution to $$G(s) = s$$ (Hint: consider $$\alpha_n = \p{X_n = 0}$$ and let $$n \to \infty$$).

### Sheet 7: Continuous variables

#### Extra

- Does there exist a function with a root at $$0, 1/2$$ which is always positive? How can we tell if there is a sign change at a root? Give a complete characterisation and prove it is correct.
- **Q2**: Is there a normalising constant for $$x^\alpha (1-x)^\beta$$ for $$x \in (0,1)$$? If so, find it.
- **Q3**: Find $$\E{U^k}$$ and $$\E{\exp(\lambda U)}$$.

#### Grimmett:

- All of 4.1, 4.3

### Sheet 8: Continuous variables

#### Extra

- **Q2**: Give a few more terms of the asymptotic expansion of the quantity you get and give precise error bounds (Hint: Taylor). Calculate $$\p{M_n \leq \log(n) + c}$$ as a function of $$c$$. Does this tend to anything as $$n \to \infty$$? If so, find $$c$$ such that $$\lim_{n\to\infty} \p{M_n \leq \log(n) + c} = \frac{1}{2}$$.
- **Q4**: Use other means to get a more precise upper bound or an exact quantity (Hint: MGF). What sort of bound would the Central Limit Theorem tell us we should expect?
- **Q6**: Explain intuitively why we have a lower variance for (d) than for (c). Does lower variance with the same mean imply concentration around the mean? Why? Calculate higher-order moments for the random variables in parts (c) and (d), at least to leading order in $$n$$, and see if the scaling is right for a Central Limit Theorem to hold.
- **Q7**: What happens when $$p = a, b$$? Prove the law of large numbers for Bernoulli random variables. How would you start this question? Does your answer change if we consider $$[a,b)$$ or $$(a,b]$$? What is $$\p{S_n = \lfloor np \rfloor}$$ as $$n \to \infty$$?

---

## Topic Extensions

### Sums of random variables

Suppose $$X_1, \dots, X_n$$ are i.i.d. with $$\E{X_1} = 0$$, and let $$S_n = X_1 + \dots + X_n$$.

- Suppose $$\E{|X_1|^k} < \infty$$ for $$k \in \N$$. What is $$\E{S_n^k}$$? What is $$M_{S_n}(t)$$ in terms of $$M_{X_1}(t)$$?
- Calculate $$\E{N^k}$$ where $$N \sim \cN(0, 1)$$.
- Now suppose $$\E{X_1} = 0$$, $$\E{X_1^2} = 1$$, and $$\E{|X_1|^k} < \infty$$. Let $$\alpha_{n,k} = \E{\left(\frac{S_n}{\sqrt{n}}\right)^k}$$. Prove that $$\lim_{n\to\infty} \alpha_{n,k} = \E{N^k}$$.

This goes towards proving the Central Limit Theorem via the **method of moments**, which also appears in the 4th-year course Random Matrix Theory and in Terence Tao's [Topics in Random Matrix Theory](https://terrytao.wordpress.com/wp-content/uploads/2011/02/matrix-book.pdf).

### Combinatorics

1. For Sheet 8 Question 7, what happens if $$p = a$$ or $$p = b$$? What does the limit approach, and why?
2. Let $$U_1, \dots, U_n$$ be i.i.d. $$\mathrm{Uniform}[0,1]$$ random variables. What is $$\p{U_1 + \dots + U_n \leq 1}$$?
3. During a game of poker you are dealt a hand of 5 cards uniformly at random (with aces high or low for a straight). What is the probability of 1 pair, 2 pairs, 3 of a kind, straight, flush, full house, 4 of a kind, and straight flush? (See [Wikipedia: List of poker hands](https://en.wikipedia.org/wiki/List_of_poker_hands).)
4. 8 pawns are placed uniformly at random on a chessboard, no more than one per square. What is the probability that no 2 are in the same row or column?
5. Players A, B, C throw a fair die in the order $$ABCABCABC\dots$$ independently. What is the probability that A throws a 6 first? What is the probability that A throws a 6 first, B second, and C third?
6. Each member of a group of $$n$$ players rolls a die. For any pair of players who roll the same number, the group scores 1 point. Find the mean and variance of the total score. Find the mean and variance if each matching pair instead scores that rolled number.

### Probabilistic method

This is also called probabilistic combinatorics. Let $$G = (V, E)$$ be a finite simple graph (no loops or multiple edges), and write $$d_v$$ for the degree of a vertex $$v$$.

1. An independent set is a set of vertices no 2 of which share an edge. Denote by $$\alpha(G)$$ the size of the largest independent set. Prove that

   $$
   \alpha(G) \geq \sum_{v \in V} \frac{1}{d_v + 1}.
   $$

2. For any $$W \subseteq V$$ and edge $$e \in E$$, define $$\mathbf{1}_W(e) = 1$$ if $$e$$ connects $$W$$ and $$W^c$$ (and $$0$$ otherwise). If $$N_W = \sum_{e \in E} \mathbf{1}_W(e)$$, prove that there exists $$W$$ such that $$N_W \geq \frac{1}{2}|E|$$.

### Analysis, MGFs, and PGFs

1. Prove **Bonferroni's inequality**:

   $$
   \p{\bigcup_{r=1}^n A_r} \geq \sum_{r=1}^n \p{A_r} - \sum_{r < k} \p{A_r \cap A_k}.
   $$

2. Prove **Kounias's inequality**:

   $$
   \p{\bigcup_{r=1}^n A_r} \leq \min_k \left\{ \sum_{r=1}^n \p{A_r} - \sum_{r \neq k} \p{A_r \cap A_k} \right\}.
   $$

#### Moment generating functions

Sheet 3 Question 5 asks you to prove that $$\E{\exp(tX)} = \exp(\lambda(e^t - 1))$$ for $$X \sim \mathrm{Poisson}(\lambda)$$. We write $$M_X(t) = \E{\exp(tX)}$$ for the moment generating function (MGF) at $$t$$, a powerful analytical tool for concentration inequalities and uniqueness of distributions.

- Calculate the MGF of:
  1. $$\mathrm{Geo}(p)$$
  2. $$\mathrm{Ber}(p)$$
  3. $$\mathrm{Uniform}\{1, \dots, n\}$$
  4. $$\mathrm{Bin}(n, p)$$
  5. $$\mathrm{Exp}(\lambda)$$
  6. $$\cN(\mu, \sigma^2)$$
- For constants $$a, b$$, what is the MGF of $$Z_1 = aX + b$$?
- If $$X, Y$$ are independent, what is the MGF of $$Z_2 = X + Y$$?
- Can you construct an example of a random variable where $$\E{\exp(tX)} = \infty$$ for all $$t \neq 0$$?
- By differentiating (setting aside the analytical justification for later), relate the moments $$\E{X^k}$$ to the MGF, and use this to find expressions for the mean and variance of $$X$$. Check these on the distributions above.
- Prove that for all $$t \geq 0$$,

  $$
  \p{X > x} \leq M_X(t) \exp(-tx).
  $$

  For $$X \sim \mathrm{Ber}(p), \mathrm{Geo}(p), \mathrm{Bin}(n,p), \mathrm{Poi}(\lambda), \mathrm{Exp}(\lambda)$$, optimise the right-hand side over $$t$$ to get optimal tail bounds.
- Investigate

  $$
  \lim_{x \to \infty} \frac{\log \p{X > x}}{x},
  $$

  which captures the tail behaviour of $$X$$ and connects to Large Deviation Theory (a 4th-year course).

#### Probability generating functions

Sheet 5 Question 4 asks for the probability generating function (PGF) of a Geometric distribution.

- Calculate the PGF of:
  1. $$\mathrm{Ber}(p)$$
  2. $$\mathrm{Bin}(n, p)$$
  3. $$\mathrm{Poisson}(\lambda)$$
  4. $$\mathrm{Uniform}\{1, \dots, n\}$$
  5. $$\mathrm{Negative\ Binomial}(r, p)$$ with PMF $$p_k = \binom{k+r-1}{k}(1-p)^k p^r$$
- For constants $$a, b$$, what is the PGF of $$Z_1 = aX + b$$?
- If $$X, Y$$ are independent, what is the PGF of $$Z_2 = X + Y$$?
- Can we recover the distribution of a random variable from its PGF?

### General puzzles and brainteasers

- You are given a biased coin, but you do not know the heads probability. How do you use this to sample a fair coin? (Discuss optimality, expected number of tosses, etc.)
- You are given a fair coin and a number $$p \in (0, 1)$$. How can you use the fair coin to generate a biased coin with probability $$p$$ using only finitely many flips on average? (Discuss optimality, expected number of flips, etc.)
