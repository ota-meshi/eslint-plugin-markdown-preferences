---
"eslint-plugin-markdown-preferences": patch
---

Fixed rules such as `markdown-preferences/link-destination-style` crashing with `Custom getLoc() method must be implemented in the subclass.` on escaped autolink literals like `http\://example.com`.
