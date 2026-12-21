# Introducing gdp-ts: Ghosts of Departed Proofs for TypeScript.

- **Tác giả:** Guillermo Rauch (@rauchg)
- **Thời gian:** 2026-10-05 21:44:46 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/rauchg/status/2107119811444748555
- **Loại:** post

Introducing gdp-ts: Ghosts of Departed Proofs for TypeScript.

gdp-ts is a library, linter and AI skill for safer API design. Under this contract, sensitive functions require 'proofs' that the caller performed an authorization check.

The typechecker verifies these proofs at compile time, preventing your team and agents from shipping catastrophic security (and other kinds of) bugs.

While these patterns have existed for quite some time, especially in ecosystems like Haskell, ① human code review and ② cognitive and syntactic overhead made these solutions niche.

The situation is now inverted. Agents are writing more code than we can review, and they *thrive* in tight loops with hard constraints that would frustrate us. We see this with the rise of Rust, borrow checker, code aesthetics debate and all.

The README and examples model a real-world Vercel API product constraint: changing the password on a Project requires a proof of a certain role + a certain entitlement. Thanks to Matt Noonan and Ollie Charles for their research in this space.

https://github.com/rauchg/gdp-ts

[![Video](image_01.jpg)](https://x.com/rauchg/status/2107119811444748555)

*Video (6s) — bấm vào ảnh để xem trên X.*
