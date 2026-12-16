import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAnimeTitle = defineObject({
  apiName: "AnimeTitle",
  displayName: "Anime Title",
  pluralDisplayName: "Anime Titles",
  description: "A registered anime work with core metadata including title, studio, genre, and release year.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    titleRomaji: str(),
    titleKanji: str(),
    studioName: str(),
    genreCategory: str(),
    releaseYear: int(),
    isCurrentlyAiring: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimeSeason = defineObject({
  apiName: "AnimeSeason",
  displayName: "Anime Season",
  pluralDisplayName: "Anime Seasons",
  description: "A seasonal run of an anime title, typically corresponding to a broadcast quarter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    seasonLabel: str(),
    episodeCount: int(),
    startBroadcastDate: ts(),
    endBroadcastDate: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimeEpisode = defineObject({
  apiName: "AnimeEpisode",
  displayName: "Anime Episode",
  pluralDisplayName: "Anime Episodes",
  description: "An individual episode within an anime season, carrying broadcast and metadata details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    episodeNumber: int(),
    episodeTitle: str(),
    durationMinutes: dbl(),
    firstAiredAt: ts(),
    hasSubtitles: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBroadcastSchedule = defineObject({
  apiName: "BroadcastSchedule",
  displayName: "Broadcast Schedule",
  pluralDisplayName: "Broadcast Schedules",
  description: "A scheduled broadcast slot for an anime episode on a specific network or platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    networkName: str(),
    scheduledTime: ts(),
    timezoneOffset: int(),
    isConfirmed: bool(),
    lastUpdatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objViewerReview = defineObject({
  apiName: "ViewerReview",
  displayName: "Viewer Review",
  pluralDisplayName: "Viewer Reviews",
  description: "A viewer-submitted review or rating for an anime episode or season.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewerHandle: str(),
    ratingScore: dbl(),
    reviewText: str(),
    submittedAt: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIngestPipelineRun = defineObject({
  apiName: "IngestPipelineRun",
  displayName: "Ingest Pipeline Run",
  pluralDisplayName: "Ingest Pipeline Runs",
  description: "A record of a single execution of the anime metadata ingestion pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineVersion: str(),
    recordsProcessed: int(),
    startedAt: ts(),
    completedAt: ts(),
    isSuccessful: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkContainsEpisode = defineLink({
  apiName: "containsEpisode",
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

export const linkScheduledForEpisode = defineLink({
  apiName: "scheduledForEpisode",
  one: {
    object: objBroadcastSchedule,
    metadata: {
      apiName: "scheduledEpisodes",
      displayName: "scheduledEpisodes",
      pluralDisplayName: "scheduledEpisodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimeEpisode,
    metadata: {
      apiName: "scheduleRecord",
      displayName: "scheduleRecord",
      pluralDisplayName: "scheduleRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewedEpisode = defineLink({
  apiName: "reviewedEpisode",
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
    object: objAnimeEpisode,
    metadata: {
      apiName: "reviewedEpisode",
      displayName: "reviewedEpisode",
      pluralDisplayName: "reviewedEpisode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcessedTitle = defineLink({
  apiName: "processedTitle",
  one: {
    object: objIngestPipelineRun,
    metadata: {
      apiName: "processedTitles",
      displayName: "processedTitles",
      pluralDisplayName: "processedTitles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimeTitle,
    metadata: {
      apiName: "pipelineRun",
      displayName: "pipelineRun",
      pluralDisplayName: "pipelineRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "animeRegistryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "animeRegistryGovernedRecords",
      displayName: "animeRegistryGovernedRecords",
      pluralDisplayName: "animeRegistryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimeTitle,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "animeRegistryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "animeRegistryDomainItems",
      displayName: "animeRegistryDomainItems",
      pluralDisplayName: "animeRegistryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimeTitle,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterAnimeTitle = defineCreateObjectAction({
  objectType: objAnimeTitle,
  apiName: "register-anime-title",
  displayName: "Register Anime Title",
  description: "Creates a new AnimeTitle record with core metadata including title, studio, genre, and release year.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    titleRomaji: reqStr(),
    titleKanji: reqStr(),
    studioName: reqStr(),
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
  description: "Creates a new AnimeSeason record and links it to an existing AnimeTitle via the hasSeason link.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    seasonLabel: reqStr(),
    episodeCount: reqInt(),
    startBroadcastDate: reqTs(),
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
  description: "Creates a new AnimeEpisode record within a season, recording broadcast metadata and first air date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    episodeNumber: reqInt(),
    episodeTitle: reqStr(),
    durationMinutes: reqDbl(),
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
  description: "Creates or updates a BroadcastSchedule record linking an episode to a network broadcast slot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    networkName: reqStr(),
    scheduledTime: reqTs(),
    timezoneOffset: reqInt(),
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
  description: "Creates a new ViewerReview record with rating score and text, linked to a specific episode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewerHandle: reqStr(),
    ratingScore: reqDbl(),
    reviewText: reqStr(),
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
  description: "Initiates a new IngestPipelineRun record to process anime metadata from external sources.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineVersion: reqStr(),
    recordsProcessed: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
