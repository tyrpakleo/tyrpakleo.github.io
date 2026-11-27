---
layout: default
title: CV
permalink: /cv.html
---

# Curriculum Vitae

## Education

- DPhil in Statistics, University of Oxford (ongoing)

<!-- Add earlier degrees, dates and institutions. -->

## Research and professional experience

<!-- Add your positions, dates and concise descriptions. -->

## Full CV

{% assign cv_file = site.static_files | where: 'path', '/assets/cv.pdf' | first %}
{% if cv_file %}
[Download my CV (PDF)]({{ '/assets/cv.pdf' | relative_url }})
{% endif %}

<!-- To enable the download link, place your public CV at assets/cv.pdf. -->
