# Cybersecurity Roadmap

A practical, hands-on path from computing fundamentals to cybersecurity specializations, certifications, and capture-the-flag (CTF) challenges. Move at your own pace: understanding the material matters more than finishing quickly.

> **Use these skills responsibly.** Practice only on systems you own or have explicit permission to test. Keep all scanning, exploitation, and CTF activity inside authorized labs and challenge environments.

## How to use this roadmap

- Work through the phases in order, but choose a specialization that matches your interests.
- Keep notes and write short, clear reports about what you learn.
- Build small projects and revisit earlier topics as you progress.
- Check current exam objectives, prerequisites, and prices on certification providers' official sites before booking an exam.

## Phase 1 — IT and computing fundamentals

- [ ] Learn how operating systems, filesystems, processes, and permissions work.
- [ ] Get comfortable with the Linux command line and basic Windows administration.
- [ ] Learn networking fundamentals: TCP/IP, DNS, HTTP(S), routing, ports, and firewalls.
- [ ] Write basic scripts in Python and shell; use Git and GitHub.
- [ ] Practice Linux basics with [OverTheWire: Bandit](https://overthewire.org/wargames/bandit/).

**Milestone:** Explain what happens when a browser loads a website, and use the command line to inspect files, processes, and network configuration.

## Phase 2 — Security foundations

- [ ] Study the CIA triad, identity and access management, authentication, encryption, and threat modeling.
- [ ] Learn common vulnerability classes and secure configuration principles.
- [ ] Understand logs, backups, patching, endpoint protection, and incident response basics.
- [ ] Explore web security concepts using legal training labs such as [PortSwigger Web Security Academy](https://portswigger.net/web-security).
- [ ] Start a glossary and document labs with the objective, approach, result, and lessons learned.

**Milestone:** Describe a basic security incident and recommend practical steps to reduce its impact.

## Phase 3 — Choose a starting direction

### Blue team / defensive security

- [ ] Learn Windows event logs, Linux logs, SIEM concepts, alert triage, and incident response.
- [ ] Practice investigating sample events and writing concise incident notes.
- [ ] Explore [CyberDefenders](https://cyberdefenders.org/) and [Blue Team Labs Online](https://blueteamlabs.online/).

### Penetration testing / offensive security

- [ ] Learn reconnaissance, web and network fundamentals, and vulnerability validation.
- [ ] Practice only in deliberately vulnerable labs and CTF environments.
- [ ] Build a repeatable workflow for evidence, impact, remediation, and reporting.
- [ ] Explore [TryHackMe](https://tryhackme.com/) and [Hack The Box Academy](https://academy.hackthebox.com/).

### Cloud security

- [ ] Learn one cloud platform's identity, networking, logging, and shared-responsibility model.
- [ ] Practice reviewing configurations in a personal sandbox and securing sample workloads.
- [ ] Study cloud threat detection, secrets management, and least privilege.

### Application security

- [ ] Learn secure coding, code review, dependency risks, and the OWASP Top 10.
- [ ] Use [OWASP Juice Shop](https://owasp.org/www-project-juice-shop/) and PortSwigger Academy for authorized practice.
- [ ] Practice explaining findings with clear reproduction context and remediation guidance.

## Certifications — optional milestones

Certifications can structure study, but they do not replace hands-on practice. Pick one that fits your goals and budget; confirm current requirements and exam details with the issuer.

| Stage | Examples | Focus |
|---|---|---|
| Entry level | [ISC2 Certified in Cybersecurity](https://www.isc2.org/certifications/cc), [CompTIA Security+](https://www.comptia.org/certifications/security) | Broad security foundations |
| Defensive | [CompTIA CySA+](https://www.comptia.org/certifications/cybersecurity-analyst), [Microsoft SC-200](https://learn.microsoft.com/credentials/certifications/security-operations-analyst/) | Detection, analysis, and security operations |
| Offensive | [eJPT](https://ine.com/learning/certifications/internal/elearnsecurity-junior-penetration-tester-cert), [OSCP](https://www.offsec.com/courses/pen-200/) | Practical penetration-testing skills |
| Cloud | AWS, Microsoft Azure, or Google Cloud security learning paths | Platform-specific security skills |

## CTF practice ladder

1. **Start:** Bandit and [picoCTF](https://picoctf.org/) for Linux, scripting, and beginner challenges.
2. **Build breadth:** Try beginner tracks on TryHackMe or Hack The Box Academy.
3. **Explore categories:** Practice web, forensics, cryptography, reverse engineering, and binary exploitation in isolated challenge environments.
4. **Compete and collaborate:** Join beginner-friendly events listed on [CTFtime](https://ctftime.org/); agree on team rules and write up what you learned.
5. **Reflect:** Keep private notes for active events when rules prohibit publishing solutions. Share write-ups only when the event permits it.

For every challenge, record the category, key concept, hint or resource used, and one lesson to revisit. Avoid copying flags or write-ups without understanding the solution.

## Portfolio ideas

- [ ] A home lab diagram with a clear scope and no exposed services.
- [ ] A sample incident-response report based on a public training dataset.
- [ ] A security checklist or hardening guide for a test virtual machine.
- [ ] A small defensive script with usage instructions and safe sample data.
- [ ] CTF notes or write-ups published only when the platform's rules allow it.

Never publish credentials, personal data, exploit details for real targets, or material that violates a lab or competition's rules.

## Useful references

- [NIST NICE Workforce Framework](https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [MITRE ATT&CK](https://attack.mitre.org/)
- [CISA Cybersecurity Best Practices](https://www.cisa.gov/topics/cybersecurity-best-practices)

## Progress

Update the checkboxes as you go, and add links to your own notes or projects when they are safe to share. This roadmap is a starting point, not a fixed sequence or a guarantee of employment.
