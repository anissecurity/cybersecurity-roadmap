# 24-Week Cybersecurity Roadmap

This plan is a flexible starting point for someone new to cybersecurity. Use the suggested pace as a guide, not a deadline. If a topic is unclear, spend more time on it before moving on.

**Weekly rhythm:** Learn the concepts, do a safe hands-on exercise, then write down what you learned. Aim for a few focused hours a week; consistency matters more than long sessions.

## Phase 1 — Computer and network foundations

### Weeks 1–2: Operating systems and command line

- Learn files, processes, users, permissions, services, and software updates.
- Practice basic Linux shell commands and Windows system tools.
- Use a local machine or a guided training environment; don't change systems you don't administer.
- **Save:** A short command-line reference in your own words.

### Weeks 3–4: Networking and the web

- Learn IP addresses, subnets at a basic level, TCP and UDP, DNS, ports, routing, and firewalls.
- Understand a browser request, HTTP methods and status codes, TLS, cookies, and sessions.
- **Practice:** Draw the path from a browser to a website and label the protocols involved.
- **Save:** A one-page network diagram with no real personal or network details.

### Weeks 5–6: Scripting and version control

- Learn basic Python: variables, conditions, loops, functions, files, and error handling.
- Learn Git basics: status, add, commit, branches, and README files.
- **Practice:** Write a small script that organizes sample data or summarizes a local text file.
- **Save:** A documented project using fake or public sample data.

## Phase 2 — Security foundations

### Weeks 7–8: Core security concepts

- Study confidentiality, integrity, availability, least privilege, authentication, and authorization.
- Learn the difference between vulnerability, threat, risk, and impact.
- Understand encryption's purpose and common security controls.
- **Practice:** Review a fictional small-business scenario and suggest prioritized safeguards.
- **Save:** A short risk register for the fictional scenario.

### Weeks 9–10: Systems, identity, and hardening

- Learn account security, MFA, patching, backups, endpoint protection, and secure configuration.
- Understand how system and authentication logs support investigations.
- **Practice:** Review security settings on a device you own, without disabling protections.
- **Save:** A checklist of safe improvements and why they matter.

### Weeks 11–12: Web security and responsible practice

- Learn common web application risks and secure design principles.
- Use [PortSwigger Web Security Academy](https://portswigger.net/web-security) or [OWASP Juice Shop](https://owasp.org/www-project-juice-shop/) in the provided training environment.
- Learn authorization, scope, and responsible disclosure basics.
- **Save:** A lab note describing the concept and mitigation, without targeting real services.

## Phase 3 — Try different roles

### Weeks 13–14: Defensive security

- Learn alert triage, event timelines, log sources, and incident-response stages.
- Practice with sample data on [CyberDefenders](https://cyberdefenders.org/) or [Blue Team Labs Online](https://blueteamlabs.online/).
- **Save:** A fictional incident summary: alert, evidence, assessment, and next steps.

### Weeks 15–16: CTF fundamentals

- Start with Linux and beginner puzzles on [OverTheWire: Bandit](https://overthewire.org/wargames/bandit/) and [picoCTF](https://picoctf.org/).
- Try more categories only in authorized challenge environments.
- Read the [CTF guide](CTF.md) and follow each platform's rules.
- **Save:** A learning-focused write-up for a completed challenge, if publication is allowed.

## Phase 4 — Choose a specialization

Choose **one** path for the next month. You can explore others later.

### Defensive security

- Study endpoint and network telemetry, SIEM workflows, detection logic, and incident handling.
- Build a small investigation from public sample data; document uncertainty and evidence.
- Explore the [MITRE ATT&CK knowledge base](https://attack.mitre.org/) as a way to organize adversary behaviors.

### Application security

- Study secure coding, input handling, access control, dependency management, and code review.
- Complete relevant PortSwigger Academy or Juice Shop labs.
- Write a remediation-focused report for a deliberately vulnerable training app.

### Penetration testing

- Study assessment planning, scope, evidence handling, validation, and clear reporting.
- Practice only on platforms that explicitly authorize the exercise.
- Focus on explaining impact and remediation, not just completing a challenge.

### Cloud security

- Pick one cloud platform and learn its identity, networking, logging, and shared-responsibility model.
- Use a personal sandbox with billing controls; review and remove resources when done.
- Document secure configuration choices without publishing keys, account identifiers, or sensitive configuration.

## Phase 5 — Build proof of learning

### Weeks 21–24: Project and next steps

- Complete one small project related to your chosen path.
- Write a README with the project's goal, safe scope, setup, results, limitations, and references.
- Ask for feedback, then improve the documentation.
- Decide whether a certification supports your next goal using the [certification guide](CERTIFICATIONS.md).

**Portfolio project ideas:** a sample-log investigation, a hardening checklist, a secure coding review of a toy app, or a CTF write-up permitted by the event rules.

## Track your progress

- [ ] Weeks 1–2: OS and command line
- [ ] Weeks 3–4: Networking and web
- [ ] Weeks 5–6: Scripting and Git
- [ ] Weeks 7–8: Security concepts
- [ ] Weeks 9–10: Systems, identity, and hardening
- [ ] Weeks 11–12: Web security
- [ ] Weeks 13–14: Defensive security
- [ ] Weeks 15–16: CTF fundamentals
- [ ] Weeks 17–20: One specialization
- [ ] Weeks 21–24: Portfolio project and next steps

## Keep learning

- [NIST NICE Framework](https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center) — roles and skills across cybersecurity.
- [OWASP Top 10](https://owasp.org/www-project-top-ten/) — awareness of major web application risks.
- [CISA Cybersecurity Best Practices](https://www.cisa.gov/topics/cybersecurity-best-practices) — practical defensive guidance.

Training content, certification objectives, and platform rules can change. Check the original source before relying on a resource or starting an exercise.
