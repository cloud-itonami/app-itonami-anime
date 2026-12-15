import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logEpisodeBroadcast {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    broadcastDate: {
      displayName: 'BroadcastDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationMinutes: {
      displayName: 'DurationMinutes';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    episodeNumber: {
      displayName: 'EpisodeNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    episodeTitle: {
      displayName: 'EpisodeTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Record a new episode within a season, including broadcast date, duration, and episode title.
   */
  export interface Params {
    readonly broadcastDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationMinutes?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly episodeNumber: ActionParam.PrimitiveType<'integer'>;

    readonly episodeTitle: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new episode within a season, including broadcast date, duration, and episode title.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logEpisodeBroadcast.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logEpisodeBroadcast.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new episode within a season, including broadcast date, duration, and episode title.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} broadcastDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [durationMinutes]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} episodeNumber
 * @param {ActionParam.PrimitiveType<"string">} episodeTitle
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logEpisodeBroadcast extends ActionDefinition<logEpisodeBroadcast.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logEpisodeBroadcast';
    description: 'Record a new episode within a season, including broadcast date, duration, and episode title.';
    displayName: 'Log Episode Broadcast';
    modifiedEntities: {
      AnimeEpisode: {
        created: true;
        modified: false;
      };
    };
    parameters: logEpisodeBroadcast.ParamsDefinition;
    rid: 'ri.action.log-episode-broadcast';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-episode-broadcast';

    signatures: logEpisodeBroadcast.Signatures;
  };
  apiName: 'logEpisodeBroadcast';
  type: 'action';
  unsanitizedApiName: 'log-episode-broadcast';
  osdkMetadata: typeof $osdkMetadata;
}

export const logEpisodeBroadcast: logEpisodeBroadcast = {
  apiName: 'logEpisodeBroadcast',
  type: 'action',
  unsanitizedApiName: 'log-episode-broadcast',
  osdkMetadata: $osdkMetadata,
};
