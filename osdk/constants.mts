export const REPO_FULL_NAME = "cloud-itonami/app-itonami-anime" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-anime-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.animeregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAnime" as const;
export const ONTOLOGY_DISPLAY_NAME = "Anime Title Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for registering anime titles, seasons, episodes, broadcast schedules, and viewer reviews on the etzhayyim substrate." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "animeRegistryToRepositoryAnchor",
    "fromObject": "AnimeTitle",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "animeRegistryToCanonicalParent",
    "fromObject": "AnimeTitle",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/anime-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AnimeTitle": "entityId",
  "AnimeSeason": "entityId",
  "AnimeEpisode": "entityId",
  "BroadcastSchedule": "entityId",
  "ViewerReview": "entityId",
  "IngestPipelineRun": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-anime-title": {
    "objectType": "AnimeTitle",
    "primaryKey": "entityId"
  },
  "attach-season-to-title": {
    "objectType": "AnimeSeason",
    "primaryKey": "entityId"
  },
  "log-episode-broadcast": {
    "objectType": "AnimeEpisode",
    "primaryKey": "entityId"
  },
  "update-broadcast-schedule": {
    "objectType": "BroadcastSchedule",
    "primaryKey": "entityId"
  },
  "submit-viewer-review": {
    "objectType": "ViewerReview",
    "primaryKey": "entityId"
  },
  "trigger-ingest-pipeline": {
    "objectType": "IngestPipelineRun",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
