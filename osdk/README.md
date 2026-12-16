<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-anime — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-anime-v1`
- **Display Name**: Anime Title Registry
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `animeRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `animeRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AnimeTitle` (PK: `entityId`) — A registered anime work with core metadata including title, studio, genre, and release year.
- `AnimeSeason` (PK: `entityId`) — A seasonal run of an anime title, typically corresponding to a broadcast quarter.
- `AnimeEpisode` (PK: `entityId`) — An individual episode within an anime season, carrying broadcast and metadata details.
- `BroadcastSchedule` (PK: `entityId`) — A scheduled broadcast slot for an anime episode on a specific network or platform.
- `ViewerReview` (PK: `entityId`) — A viewer-submitted review or rating for an anime episode or season.
- `IngestPipelineRun` (PK: `entityId`) — A record of a single execution of the anime metadata ingestion pipeline.
