import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace attachSeasonToTitle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    episodeCount: {
      displayName: 'EpisodeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    seasonLabel: {
      displayName: 'SeasonLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startYear: {
      displayName: 'StartYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a new AnimeSeason and link it to an existing AnimeTitle via the hasSeason link.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly episodeCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly seasonLabel: ActionParam.PrimitiveType<'string'>;

    readonly startYear: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new AnimeSeason and link it to an existing AnimeTitle via the hasSeason link.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: attachSeasonToTitle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<attachSeasonToTitle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new AnimeSeason and link it to an existing AnimeTitle via the hasSeason link.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} episodeCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} seasonLabel
 * @param {ActionParam.PrimitiveType<"integer">} startYear
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface attachSeasonToTitle extends ActionDefinition<attachSeasonToTitle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'attachSeasonToTitle';
    description: 'Create a new AnimeSeason and link it to an existing AnimeTitle via the hasSeason link.';
    displayName: 'Attach Season to Title';
    modifiedEntities: {
      AnimeSeason: {
        created: true;
        modified: false;
      };
    };
    parameters: attachSeasonToTitle.ParamsDefinition;
    rid: 'ri.action.attach-season-to-title';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'attach-season-to-title';

    signatures: attachSeasonToTitle.Signatures;
  };
  apiName: 'attachSeasonToTitle';
  type: 'action';
  unsanitizedApiName: 'attach-season-to-title';
  osdkMetadata: typeof $osdkMetadata;
}

export const attachSeasonToTitle: attachSeasonToTitle = {
  apiName: 'attachSeasonToTitle',
  type: 'action',
  unsanitizedApiName: 'attach-season-to-title',
  osdkMetadata: $osdkMetadata,
};
