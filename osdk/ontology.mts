import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-anime under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAnimeTitle = defineObject({
  apiName: "AnimeTitle",
  displayName: "Anime Title",
  pluralDisplayName: "Anime Titles",
  description: "A registered anime work (作品) with core metadata such as Japanese title, romanized title, production studio, and release year.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    japaneseTitle: str(),
    romanizedTitle: str(),
    productionStudio: str(),
    releaseYear: int(),
    isicCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimeSeason = defineObject({
  apiName: "AnimeSeason",
  displayName: "Anime Season",
  pluralDisplayName: "Anime Seasons",
  description: "A seasonal broadcast or production cycle belonging to a title (例: 2013年 第1期).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    seasonLabel: str(),
    startYear: int(),
    episodeCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimeEpisode = defineObject({
  apiName: "AnimeEpisode",
  displayName: "Anime Episode",
  pluralDisplayName: "Anime Episodes",
  description: "An individual episode within a season, carrying broadcast date, duration, and episode title.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    episodeNumber: int(),
    episodeTitle: str(),
    broadcastDate: ts(),
    durationMinutes: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBroadcastSchedule = defineObject({
  apiName: "BroadcastSchedule",
  displayName: "Broadcast Schedule",
  pluralDisplayName: "Broadcast Schedules",
  description: "A scheduled broadcast slot for an episode or season, including network and time zone information.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    networkName: str(),
    timeSlot: str(),
    timezone: str(),
    isRecurring: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objViewerReview = defineObject({
  apiName: "ViewerReview",
  displayName: "Viewer Review",
  pluralDisplayName: "Viewer Reviews",
  description: "A structured viewer review (視聴者レビュー) attached to a title or episode, capturing rating and commentary.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ratingScore: dbl(),
    reviewText: str(),
    reviewerHandle: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIngestPipelineRun = defineObject({
  apiName: "IngestPipelineRun",
  displayName: "Ingest Pipeline Run",
  pluralDisplayName: "Ingest Pipeline Runs",
  description: "A record of a BPMN-driven ingest pipeline execution (bpmn/ingest-anime.bpmn) that populates the registry from upstream sources.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineId: str(),
    status: str(),
    recordsProcessed: int(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasSeason = defineLink({
  apiName: "hasSeason",
  one: {
    object: objAnimeTitle,
    metadata: {
      apiName: "seasons",
      displayName: "seasons",
      pluralDisplayName: "seasons",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimeSeason,
    metadata: {
      apiName: "parentTitle",
      displayName: "parentTitle",
      pluralDisplayName: "parentTitle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasEpisode = defineLink({
  apiName: "hasEpisode",
  one: {
    object: objAnimeSeason,
    metadata: {
      apiName: "episodes",
      displayName: "episodes",
      pluralDisplayName: "episodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimeEpisode,
    metadata: {
      apiName: "parentSeason",
      displayName: "parentSeason",
      pluralDisplayName: "parentSeason",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScheduledFor = defineLink({
  apiName: "scheduledFor",
  one: {
    object: objAnimeEpisode,
    metadata: {
      apiName: "schedules",
      displayName: "schedules",
      pluralDisplayName: "schedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBroadcastSchedule,
    metadata: {
      apiName: "scheduledEpisode",
      displayName: "scheduledEpisode",
      pluralDisplayName: "scheduledEpisode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewedAgainst = defineLink({
  apiName: "reviewedAgainst",
  one: {
    object: objViewerReview,
    metadata: {
      apiName: "reviews",
      displayName: "reviews",
      pluralDisplayName: "reviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimeTitle,
    metadata: {
      apiName: "reviewedTitle",
      displayName: "reviewedTitle",
      pluralDisplayName: "reviewedTitle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducedByPipeline = defineLink({
  apiName: "producedByPipeline",
  one: {
    object: objIngestPipelineRun,
    metadata: {
      apiName: "ingestedTitles",
      displayName: "ingestedTitles",
      pluralDisplayName: "ingestedTitles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimeTitle,
    metadata: {
      apiName: "sourcePipeline",
      displayName: "sourcePipeline",
      pluralDisplayName: "sourcePipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterAnimeTitle = defineCreateObjectAction({
  objectType: objAnimeTitle,
  apiName: "register-anime-title",
  displayName: "Register Anime Title",
  description: "Create a new AnimeTitle record on the etzhayyim substrate with required metadata fields and ISIC classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    japaneseTitle: reqStr(),
    romanizedTitle: reqStr(),
    productionStudio: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAttachSeasonToTitle = defineCreateObjectAction({
  objectType: objAnimeSeason,
  apiName: "attach-season-to-title",
  displayName: "Attach Season to Title",
  description: "Create a new AnimeSeason and link it to an existing AnimeTitle via the hasSeason link.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    seasonLabel: reqStr(),
    startYear: reqInt(),
    episodeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogEpisodeBroadcast = defineCreateObjectAction({
  objectType: objAnimeEpisode,
  apiName: "log-episode-broadcast",
  displayName: "Log Episode Broadcast",
  description: "Record a new episode within a season, including broadcast date, duration, and episode title.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    episodeNumber: reqInt(),
    episodeTitle: reqStr(),
    broadcastDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitViewerReview = defineCreateObjectAction({
  objectType: objViewerReview,
  apiName: "submit-viewer-review",
  displayName: "Submit Viewer Review",
  description: "Create a ViewerReview record linked to an AnimeTitle, capturing rating score and commentary.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ratingScore: reqDbl(),
    reviewText: reqStr(),
    reviewerHandle: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerIngestPipeline = defineCreateObjectAction({
  objectType: objIngestPipelineRun,
  apiName: "trigger-ingest-pipeline",
  displayName: "Trigger Ingest Pipeline",
  description: "Initiate a new BPMN ingest pipeline run (ingest-anime.bpmn) to batch-import records from upstream sources.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineId: reqStr(),
    status: reqStr(),
    recordsProcessed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateBroadcastSchedule = defineCreateObjectAction({
  objectType: objBroadcastSchedule,
  apiName: "update-broadcast-schedule",
  displayName: "Update Broadcast Schedule",
  description: "Modify an existing BroadcastSchedule record to reflect network changes, time slot adjustments, or timezone corrections.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    networkName: reqStr(),
    timeSlot: reqStr(),
    timezone: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
