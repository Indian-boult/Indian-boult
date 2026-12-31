<h1 align="center">Hi, I'm Neeraj 👋</h1>
<h3 align="center">Backend Engineer • Data Infrastructure • Open Source Contributor</h3>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=20&pause=1000&color=58A6FF&center=true&vCenter=true&width=760&lines=Backend+engineer+building+data+infrastructure;Contributor+to+zoekt%2C+Lance%2C+Argo+CD+and+Apache+projects;Go+%E2%80%A2+Rust+%E2%80%A2+Java+%E2%80%A2+Python;Open+to+remote+backend+roles" alt="Typing SVG" />
</p>

<p align="center">
  <a href="https://github.com/search?q=is%3Apr+author%3AIndian-boult+is%3Amerged+-user%3AIndian-boult&type=pullrequests"><img src="https://img.shields.io/github/issues-search?query=is%3Apr%20author%3AIndian-boult%20is%3Amerged%20-user%3AIndian-boult&label=merged%20PRs&style=for-the-badge&color=8957e5&logo=github" alt="Merged PRs" /></a>
  <a href="https://github.com/sourcegraph/zoekt/pulls?q=is%3Apr+author%3AIndian-boult+is%3Amerged"><img src="https://img.shields.io/github/issues-search?query=is%3Apr%20author%3AIndian-boult%20is%3Amerged%20repo%3Asourcegraph%2Fzoekt&label=zoekt%20merged&style=for-the-badge&color=2ea44f&logo=sourcegraph&logoColor=white" alt="zoekt" /></a>
  <a href="https://github.com/lance-format/lance/pulls?q=is%3Apr+author%3AIndian-boult+is%3Amerged"><img src="https://img.shields.io/github/issues-search?query=is%3Apr%20author%3AIndian-boult%20is%3Amerged%20repo%3Alance-format%2Flance&label=lance%20merged&style=for-the-badge&color=0969da&logo=rust&logoColor=white" alt="lance" /></a>
  <img src="https://img.shields.io/badge/based%20in-India-FF9933?style=for-the-badge" alt="India" />
  <a href="mailto:neeraj.bryant1998@gmail.com"><img src="https://img.shields.io/badge/email-neeraj.bryant1998%40gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
</p>

---

## 👨‍💻 About Me

- 🧠 Backend engineer who works deep inside databases, search engines, storage engines and lakehouse formats
- 🏗️ Most of my merged work is in Sourcegraph's zoekt, Lance, Ava Labs Firewood and Apache XTable
- 🎯 I care most about correctness, so queries return the right rows, indexes agree with full scans and committed data stays safe
- 📚 I get productive fast in large unfamiliar codebases, with merged changes in more than 20 open source repositories
- 🔭 Currently working on Lance, Firewood, Sourcegraph, Apache Hudi, Apache XTable, Dapr and ClickHouse
- 🌍 Based in India and open to remote backend and infrastructure roles
- 📫 Reach me at neeraj.bryant1998@gmail.com
- 💬 Ask me about Go, Rust, Java, Python, search indexing, query engines and table formats

## 🛠️ Tech Stack

<p>
  <img src="https://skillicons.dev/icons?i=go,rust,java,python,kubernetes,docker,postgres,linux,git,githubactions&perline=10" alt="Tech stack" />
</p>

## ⭐ Highlights

- **[Faster shard selection in zoekt](https://github.com/sourcegraph/zoekt/pull/1285)** uses every repository filter in a query to pick shards. With 3,000 shards, a benchmark query went from searching all of them to searching one, and from 5.5 ms to 0.6 ms.
- **[Nested field updates in Lance](https://github.com/lance-format/lance/pull/12371)** let an update set one field inside a struct column, with the same null handling as Postgres and Spark.
- **[Search as you type in Lance](https://github.com/lance-format/lance/pull/12853)** matches the last word of a full-text query as a prefix, with BM25 scoring, on indexed and unindexed data.
- **[Safe reads from open proposals in Firewood](https://github.com/ava-labs/firewood/pull/2455)** keep the parent revision alive while a proposal is open, so later commits can't reuse the disk space it still reads.
- **[Iceberg tables from Glue and Hive Metastore in XTable](https://github.com/apache/incubator-xtable/pull/1061)** can now be used as a sync source, including tables created by Athena, Spark and Trino.
- **[Resumed Job health in Argo CD](https://github.com/argoproj/argo-cd/pull/31146)** makes a sync wait for a resumed Kubernetes Job to finish. It shipped in Argo CD 3.6.3.

## 🚀 Open Source Contributions

| Project | Merged | What I worked on |
|---|:---:|---|
| <img src="https://github.com/sourcegraph.png?size=40" width="20" /> [sourcegraph/zoekt](https://github.com/sourcegraph/zoekt/pulls?q=is%3Apr+author%3AIndian-boult+is%3Amerged) | 34 | Shard selection, search ranking with BM25, the compound shard lifecycle in the index server, git submodule and delta indexing |
| <img src="https://github.com/lance-format.png?size=40" width="20" /> [lance-format/lance](https://github.com/lance-format/lance/pulls?q=is%3Apr+author%3AIndian-boult+is%3Amerged) | 22 | Nested struct updates, full-text prefix search, MemWAL reads, columnar encoding of lists and structs, BTree, FM, MinHash and PQ indexes |
| <img src="https://github.com/ava-labs.png?size=40" width="20" /> [ava-labs/firewood](https://github.com/ava-labs/firewood/pulls?q=is%3Apr+author%3AIndian-boult+is%3Amerged) | 12 | Merkle and range proofs for Ethereum state, go-ethereum compatible hashing, the revision manager, proposal rebase and reconstruction, value size limits and database creation |
| <img src="https://github.com/apache.png?size=40" width="20" /> [apache/incubator-xtable](https://github.com/apache/incubator-xtable/pulls?q=is%3Apr+author%3AIndian-boult+is%3Amerged) | 9 | Column statistics translation across Delta Lake, Iceberg, Hudi and Paimon, Delta Kernel sync semantics and Iceberg catalogs in Glue and HMS |
| <img src="https://github.com/apache.png?size=40" width="20" /> [apache/pinot](https://github.com/apache/pinot/pulls?q=is%3Apr+author%3AIndian-boult+is%3Amerged) | 5 | DISTINCT aggregates, IN subqueries with NULLs and ORDER BY collation in the multi-stage engine, range index filtering under null handling, upsert segment offload |
| <img src="https://github.com/canonical.png?size=40" width="20" /> [canonical](https://github.com/search?q=is%3Apr+author%3AIndian-boult+is%3Amerged+org%3Acanonical&type=pullrequests) | 5 | Action parameter defaults, Pebble notices and the consistency checker in ops.testing, tracing in ops, file copy in jubilant |
| <img src="https://github.com/supabase.png?size=40" width="20" /> [supabase](https://github.com/search?q=is%3Apr+author%3AIndian-boult+is%3Amerged+org%3Asupabase&type=pullrequests) | 5 | Presence and request tracing in Realtime, failed resumable uploads and S3 POST uploads in Storage |
| <img src="https://github.com/oxidecomputer.png?size=40" width="20" /> [oxidecomputer](https://github.com/search?q=is%3Apr+author%3AIndian-boult+is%3Amerged+org%3Aoxidecomputer&type=pullrequests) | 4 | JSON Schema to Rust type generation in typify and typespace, serde support for non self-describing formats in iddqd |
| <img src="https://github.com/ClickHouse.png?size=40" width="20" /> [ClickHouse](https://github.com/search?q=is%3Apr+author%3AIndian-boult+is%3Amerged+org%3AClickHouse&type=pullrequests) | 4 | Role settings on INSERT requests and FORMAT clause errors in clickhouse-rs, Dynamic column encoding in clickhouse-java |
| <img src="https://github.com/woocommerce.png?size=40" width="20" /> [woocommerce/woocommerce](https://github.com/woocommerce/woocommerce/pulls?q=is%3Apr+author%3AIndian-boult+is%3Amerged) | 4 | Analytics report caching, refund and coupon sync in the order lookup tables, payment error handling in the Checkout block |
| <img src="https://github.com/apache.png?size=40" width="20" /> [apache/hudi](https://github.com/apache/hudi/pulls?q=is%3Apr+author%3AIndian-boult+is%3Amerged) | 3 | Data skipping and expression index statistics in Spark query planning, schema evolution through Spark SQL |
| <img src="https://github.com/argoproj.png?size=40" width="20" /> [argoproj/argo-cd](https://github.com/argoproj/argo-cd/pulls?q=is%3Apr+author%3AIndian-boult+is%3Amerged) | 2 | Health assessment of resumed Kubernetes Jobs, negated namespaces in AppProject destinations |
| <img src="https://github.com/trinodb.png?size=40" width="20" /> [trinodb/trino](https://github.com/trinodb/trino/pulls?q=is%3Apr+author%3AIndian-boult+is%3Amerged) | 1 | NULL semantics of quantified comparisons in the SQL engine |
| <img src="https://github.com/VictoriaMetrics.png?size=40" width="20" /> [VictoriaMetrics](https://github.com/VictoriaMetrics/VictoriaMetrics/pulls?q=is%3Apr+author%3AIndian-boult+is%3Amerged) | 1 | Regex literal prefix optimization in the query path |
| <img src="https://github.com/dapr.png?size=40" width="20" /> [dapr/dapr-agents](https://github.com/dapr/dapr-agents/pulls?q=is%3Apr+author%3AIndian-boult+is%3Amerged) | 1 | Async tool execution in the Claude agent executor |
| <img src="https://github.com/juju.png?size=40" width="20" /> [juju/juju](https://github.com/juju/juju/pulls?q=is%3Apr+author%3AIndian-boult+is%3Amerged) | 1 | Azure provider support for arm64 Cobalt VM sizes |

## 📊 GitHub Stats

<p align="center">
  <img height="170" src="https://raw.githubusercontent.com/Indian-boult/Indian-boult/output/streak-card.svg" alt="Contribution streak" />
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Indian-boult/Indian-boult/output/github-contribution-grid-snake-dark.svg" />
    <img src="https://raw.githubusercontent.com/Indian-boult/Indian-boult/output/github-contribution-grid-snake.svg" alt="Contribution snake" />
  </picture>
</p>
