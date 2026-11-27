---
layout: default
title: Blog
permalink: /blog.html
---

# Blog

Mathematical notes and articles on probability, stochastic processes, statistics and machine learning.

{% for post in site.posts %}
- [{{ post.title | escape }}]({{ post.url | relative_url }}) — {{ post.date | date: "%d %B %Y" }}{% if post.description %}: {{ post.description }}{% endif %}
{% else %}
*No posts yet.*
{% endfor %}
