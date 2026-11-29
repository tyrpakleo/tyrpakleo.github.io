---
layout: default
title: Statistics
permalink: /teaching/statistics.html
---

<p class="meta"><a href="{{ '/teaching.html' | relative_url }}">← Back to Teaching</a></p>

# Statistics: Extra Questions and References

## Recommended textbook

- George Casella and Roger L. Berger, *Statistical Inference* (2nd edition), Duxbury/Thomson Learning (2002).

## Sheet 1

### Helpful notes and references

- **Asymptotic normality of the MLE**: Why, under suitable regularity conditions, does $$\sqrt{n}(\hat{\theta}_n-\theta)$$ converge in distribution to $$\cN(0, 1/I_1(\theta))$$, where $$I_1(\theta)$$ is the Fisher information in one observation? A derivation can be found in [Asymptotic Normality of MLE (Gregory Gundersen)](https://gregorygundersen.com/blog/2019/11/28/asymptotic-normality-mle/).
- **Delta method**: How can we justify the delta method rigorously? It states that if a random sample (or estimator) is asymptotically normal, then applying a $$C^1$$ function preserves asymptotic normality; see Section 5.5.4 of Casella and Berger (p. 240).
- **Order statistics expectation**: Are there nice proofs that the $$r$$-th order statistic of $$n$$ i.i.d. $$\mathrm{Uniform}(0,1)$$ random variables satisfies $$\E{X_{(r)}} = \frac{r}{n+1}$$?
- **Cramér–Rao bound**: A proof and explanation can be found on [Wikipedia: Cramér–Rao bound](https://en.wikipedia.org/wiki/Cram%C3%A9r%E2%80%93Rao_bound#A_standalone_proof_for_the_general_scalar_case) or Theorem 7.3.9 (Cramér–Rao Inequality) on p. 335 of Casella and Berger. This says that for an unbiased estimator, its variance is bounded below by $$1$$ over the Fisher information, implying that the MLE is asymptotically unbiased with asymptotically optimal variance. The problems on this sheet build towards this result.
- **Q5 (Truncation / finite precision)**: This question illustrates what happens to estimators when data are truncated — as happens unavoidably when storing numbers in finite precision on a computer. The Fisher information remaining very close shows that the asymptotic variance of the MLE is only slightly worse than with untruncated data. One also needs to account for the bias from estimating a slightly different quantity, though with precision $$\delta$$ this difference is at most $$\delta$$.

### Extra questions

- Prove the two equivalent formulations of the Fisher information:

  $$
  \E{\left(\frac{\partial l(X;\theta)}{\partial \theta}\right)^2} = \E{-\frac{\partial^2 l(X;\theta)}{\partial \theta^2}},
  $$

  where $$l(X;\theta)$$ is the log-likelihood.
- **Q2**: Which order statistics of the uniform sample have the highest and lowest variance? Prove that the variance is uniformly bounded by $$\frac{1}{4n}$$, which justifies approximating quantiles by their mean. What are the covariance and correlation of two order statistics $$X_{(i)}$$ and $$X_{(j)}$$? Section 5.4 of Casella and Berger deals with order statistics and derives the joint density of two order statistics.

## Probability prerequisites

- Prove **Slutsky's theorem**: if $$X_n \to X$$ in distribution and $$Y_n \to c$$ (a constant) in probability, then $$X_n + Y_n \to X + c$$ and $$X_n Y_n \to Xc$$ in distribution. See [Wikipedia: Slutsky's theorem](https://en.wikipedia.org/wiki/Slutsky%27s_theorem) or Theorem 5.5.17 in Casella and Berger (p. 239).
