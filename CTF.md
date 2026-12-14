# CTF Practice Guide

Capture-the-flag (CTF) challenges are puzzles designed to teach security concepts in a defined environment. They are useful practice, but they are not permission to test real websites, networks, or accounts.

## Safety and competition rules

- Use only the platform's intended challenge environment and targets.
- Read the event rules before starting; do not scan or attack infrastructure outside the stated scope.
- Don't disrupt services, target other players, or access data beyond the challenge.
- Keep secrets, flags, and private challenge materials private when rules require it.
- Publish a solution only if the platform or event permits write-ups.
- Stop and ask an organizer if scope or rules are unclear.

## Beginner-to-intermediate ladder

1. **Linux and command-line basics:** [OverTheWire: Bandit](https://overthewire.org/wargames/bandit/)
2. **Beginner mixed challenges:** [picoCTF](https://picoctf.org/)
3. **Guided security learning:** [TryHackMe](https://tryhackme.com/) and [Hack The Box Academy](https://academy.hackthebox.com/)
4. **Web security concepts:** [PortSwigger Web Security Academy](https://portswigger.net/web-security)
5. **Defensive investigation:** [CyberDefenders](https://cyberdefenders.org/) and [Blue Team Labs Online](https://blueteamlabs.online/)
6. **Find events:** [CTFtime](https://ctftime.org/) lists competitions; check each event's eligibility, rules, and level before joining.

Platforms have their own terms, free and paid content, and changing challenge catalogs. Use their official instructions and don't assume every listed event is beginner-friendly.

## Explore challenge categories

- **General skills:** file formats, shell use, encoding, and basic scripting.
- **Web:** requests, sessions, input handling, and access control in a training app.
- **Forensics:** timelines, metadata, and artifacts from provided files.
- **Cryptography:** recognize common concepts and reason about toy examples.
- **Reverse engineering:** inspect intentionally provided programs and understand their behavior.
- **Binary exploitation:** study memory-safety concepts only in purpose-built, isolated challenges.

If a category is frustrating, step back and review the underlying foundations. Looking up hints is fine; record what the hint taught you instead of copying a flag.

## Learning-focused write-up template

Use this template for personal notes. Before publishing, verify that the event allows solutions and that your write-up doesn't disclose prohibited material.

```markdown
# Challenge name

- Platform/event:
- Category:
- Date completed:
- Permission to publish: yes / no / not checked

## Goal
What was the challenge asking me to understand?

## What I tried
Summarize the approach without exposing secrets or out-of-scope targets.

## What I learned
Which concept was new, and what would I do differently next time?

## Defensive lesson
Where relevant, what design or configuration would reduce this risk?

## References
Link to public learning resources used.
```

## After each challenge

- Write down the key concept in your own words.
- Note what you misunderstood and revisit the prerequisite.
- Keep event-specific flags and restricted solutions private.
- Don't reuse techniques against systems outside the authorized lab.
