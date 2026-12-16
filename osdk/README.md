<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-monosashi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-monosashi-v1`
- **Display Name**: Monosashi Predictive-Actor Skill Yardstick
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `monosashiSkillYardstickToRepositoryAnchor` -> `gov.RepositoryAnchor`, `monosashiSkillYardstickToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `ForecastActor` (PK: `actorId`) — A registered predictive actor whose forecasts are scored by monosashi; actors are evaluated per-baseline and never pooled across baselines.
- `BaselineForecast` (PK: `baselineId`) — A climatology or reference baseline against which actor forecasts are scored; skill is never pooled across different baselines.
- `ScoreResidual` (PK: `residualId`) — An empirical, outcome-verified skill measurement for a specific (actor, baseline) pair, capturing CRPS, pinball, logscore, skill-vs-baseline, and PIT metrics.
- `SkillBand` (PK: `bandId`) — A distribution-only skill band computed per (actor, baseline) pair, containing p10/p50/p90 quantiles; structurally forbidden from becoming a reward target.
- `BandCoherenceCheck` (PK: `checkId`) — A diagnostic cross-check comparing skill band widths against system-dynamics ensemble band widths from tsuchifumi to detect incoherence.
