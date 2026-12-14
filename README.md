<p align="center">
  <img src="assets/cybersecurity-banner.png" alt="Cybersecurity Roadmap: learn with purpose, practice in safe labs, build skills you can demonstrate" width="100%">
</p>

<p align="center">
  <img src="assets/logo.svg" alt="AnisSecurity shield and A monogram" width="64" height="64">
</p>

<h1 align="center">Cybersecurity Roadmap</h1>

<p align="center">
  <a href="ROADMAP.md"><img src="https://img.shields.io/badge/ROADMAP-24%20WEEKS-c7ff50?style=for-the-badge&labelColor=101714" alt="24-week roadmap"></a>
  <a href="CERTIFICATIONS.md"><img src="https://img.shields.io/badge/CERTIFICATIONS-ROLE--BASED-dfa668?style=for-the-badge&labelColor=101714" alt="Role-based certification guide"></a>
  <a href="CTF.md"><img src="https://img.shields.io/badge/PRACTICE-AUTHORIZED%20LABS-8edbc2?style=for-the-badge&labelColor=101714" alt="Practice only in authorized labs"></a>
</p>

<p align="center"><a href="https://anissecurity.github.io/cybersecurity-roadmap/"><strong>Visit the website →</strong></a></p>

<p align="center">Created and maintained by <a href="https://github.com/anissecurity"><strong>AnisSecurity</strong></a>.</p>

<p align="center"><sub>Server-room photo via <a href="assets/IMAGE-CREDITS.md">Unsplash</a>. Banner artwork created for this project.</sub></p>

**A practical, beginner-friendly guide to learning cybersecurity through fundamentals, hands-on labs, certifications, and CTFs.**

This is a self-study path, not a promise of a job or a race to collect certificates. Learn the foundations, practice in authorized environments, and keep evidence of what you can do.

> **Stay in scope:** Only test systems you own or have explicit permission to assess. Use purpose-built training labs for offensive exercises, follow CTF rules, and never publish credentials, personal data, or sensitive findings.

## Start here

1. If you're new to IT, start with the **Foundations** phase in the [roadmap](ROADMAP.md).
2. Set aside a few focused hours each week. The roadmap is paced over 24 weeks, but you can take longer.
3. Keep a learning journal: the question, what you tried, what you observed, and what you learned.
4. Choose a direction after the foundations: defensive security, application security, penetration testing, or cloud security.
5. Treat certifications as optional milestones. Pick one that matches your goals in the [certification guide](CERTIFICATIONS.md).

## What's inside

| Guide | What it covers |
|---|---|
| [24-week roadmap](ROADMAP.md) | Weekly study goals, safe practice, and portfolio milestones |
| [Certification guide](CERTIFICATIONS.md) | How to choose entry-level and role-focused certifications |
| [CTF guide](CTF.md) | A beginner-to-intermediate practice ladder and write-up template |
| [Live website](https://anissecurity.github.io/cybersecurity-roadmap/) | Responsive 3D learning hub with browser-local progress tracking |
| [Design system](DESIGN.md) | AnisSecurity identity, tokens, motion, and accessibility principles |

## Website

The site is static HTML, CSS, and vanilla JavaScript; there is no build step or npm dependency. Its animated 3D network globe is drawn locally in the browser, and roadmap progress is stored only in local browser storage.

To preview it locally:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000`. The site respects reduced-motion settings and pauses the globe when it is off-screen.

## The learning loop

**Learn a concept → practice in a lab → explain it in your own words → save a safe portfolio artifact → review and repeat.**

You do not need expensive equipment. A computer, free learning resources, and isolated practice platforms are enough to get started. Avoid exposing lab machines or services to the public internet.

## Suggested outcomes

By the end of the foundations phase, aim to:

- Explain basic networking, operating-system, and web concepts.
- Use Linux and Windows comfortably for everyday administration.
- Read simple logs and describe what evidence they contain.
- Use Git to keep notes or small projects organized.

By the end of a chosen specialization, aim to demonstrate one or two practical projects and clearly explain their scope, method, results, limitations, and recommendations.

## Contributing

Corrections and beginner-friendly resource suggestions are welcome. Please see [CONTRIBUTING.md](CONTRIBUTING.md). Share only legal, original material and respect each training platform's and competition's rules.

## License

No license has been added yet. Until one is chosen, the repository contents remain under the default copyright rules; please don't assume they are licensed for reuse.

© 2026 AnisSecurity. All rights reserved.
