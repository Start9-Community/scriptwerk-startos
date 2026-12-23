# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **The application is the `scriptwerk/` submodule and is never edited here.** Fixes to Scriptwerk
  go to <https://github.com/kwadde-cmyk/scriptwerk-startos>; this repo moves the pin once the fix
  is tagged. That repo also carries a `deploy/startos/` wrapper of its own — it is not this package
  and nothing here reads it.
- **Don't replace Bitcoin's cookie auth with a `generate-rpc-dependent` task** — the package
  creates no RPC user on the node by design.
