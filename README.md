# Neeraj

I find and fix bugs in open-source databases, search engines and infrastructure tools, mostly in Go, Rust, Java and Python.

Each fix starts with a test that fails on main and passes with the change, and the full test suite of every module I touch has to stay green.

## Merged upstream work

More than 50 merged pull requests in 16 projects. These are the main ones.

| Project | Merged | Some of the fixes |
|---|---|---|
| [sourcegraph/zoekt](https://github.com/sourcegraph/zoekt/pulls?q=is%3Apr+author%3AIndian-boult+is%3Amerged) | 34 | BM25 terms for regexp and word matches, compound shards kept safe through vacuum and merge, submodules indexed at the commit the superproject pins |
| [ava-labs/firewood](https://github.com/ava-labs/firewood/pulls?q=is%3Apr+author%3AIndian-boult+is%3Amerged) | 4 | eth_get_proof for an absent account, account fields lost on rebase under ethhash, change proofs with an empty end key |
| [apache/incubator-xtable](https://github.com/apache/incubator-xtable/pulls?q=is%3Apr+author%3AIndian-boult+is%3Amerged) | 4 | Delta column stats under column mapping, nested column stats in the Delta Kernel source, Iceberg data files without column stats |
| [argoproj/argo-cd](https://github.com/argoproj/argo-cd/pull/31146) | 1 | A resumed Job reported as finished, which ended hook Jobs early |
| [woocommerce/woocommerce](https://github.com/woocommerce/woocommerce/pulls?q=is%3Apr+author%3AIndian-boult+is%3Amerged) | 2 | Analytics reports refreshed when Week Starts On changes, legacy gateway errors shown in the Checkout block |
| [lance-format/lance](https://github.com/lance-format/lance/pull/11316) | 1 | Wide FixedSizeList of Boolean columns written correctly |
| [juju/juju](https://github.com/juju/juju/pull/23917) | 1 | Azure Cobalt arm64 VM sizes treated as amd64 |
| [apache/pinot](https://github.com/apache/pinot/pull/20331) | 1 | ClassCastException in range filters on version 1 range indexes |
| [apache/hudi](https://github.com/apache/hudi/pull/20742) | 1 | Wrong data skipping through BitwiseOr and non-constant operands |
| [VictoriaMetrics/VictoriaMetrics](https://github.com/VictoriaMetrics/VictoriaMetrics/pull/11988) | 1 | Regexp literal prefix kept when a word boundary follows it |
| [supabase/realtime](https://github.com/supabase/realtime/pulls?q=is%3Apr+author%3AIndian-boult+is%3Amerged) | 2 | Request id baggage key read at runtime, flaky log capture tests |
| [oxidecomputer/typify](https://github.com/oxidecomputer/typify/pull/1112) and [typespace](https://github.com/oxidecomputer/typespace/pull/74) | 2 | format ignored on non-string schemas, newtype defaults kept under typify_compat |
| [canonical/operator](https://github.com/canonical/operator/pull/2917) | 1 | Pebble notices filtered by type in ops.testing |

## Side projects

- [trade-ai](https://github.com/Indian-boult/trade-ai) is an LLM-driven NIFTY options paper-trading system with hard risk guards and a daily trade journal.
- [fade-screener](https://github.com/Indian-boult/fade-screener) finds NSE stocks that spike 5% by 09:45 and fade back by noon, with a 60-day backtest.

Open to remote backend and infrastructure roles.
