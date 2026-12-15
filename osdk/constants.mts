export const REPO_FULL_NAME = "cloud-itonami/app-itonami-anime" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-anime-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.animeregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAnime" as const;
export const ONTOLOGY_DISPLAY_NAME = "Anime Title Registry Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for structured anime metadata — titles, seasons, episodes, broadcast schedules, and viewer reviews — registered on the etzhayyim substrate as PDS-hosted structured records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "submit-viewer-review": {
    "objectType": "ViewerReview",
    "primaryKey": "entityId"
  },
  "trigger-ingest-pipeline": {
    "objectType": "IngestPipelineRun",
    "primaryKey": "entityId"
  },
  "update-broadcast-schedule": {
    "objectType": "BroadcastSchedule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
