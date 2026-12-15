import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAnimeTitle {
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
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    japaneseTitle: {
      displayName: 'JapaneseTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    productionStudio: {
      displayName: 'ProductionStudio';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    releaseYear: {
      displayName: 'ReleaseYear';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    romanizedTitle: {
      displayName: 'RomanizedTitle';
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
   * Create a new AnimeTitle record on the etzhayyim substrate with required metadata fields and ISIC classification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly japaneseTitle: ActionParam.PrimitiveType<'string'>;

    readonly productionStudio: ActionParam.PrimitiveType<'string'>;

    readonly releaseYear?: ActionParam.PrimitiveType<'integer'> | null;

    readonly romanizedTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new AnimeTitle record on the etzhayyim substrate with required metadata fields and ISIC classification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAnimeTitle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAnimeTitle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new AnimeTitle record on the etzhayyim substrate with required metadata fields and ISIC classification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [isicCode]
 * @param {ActionParam.PrimitiveType<"string">} japaneseTitle
 * @param {ActionParam.PrimitiveType<"string">} productionStudio
 * @param {ActionParam.PrimitiveType<"integer">} [releaseYear]
 * @param {ActionParam.PrimitiveType<"string">} romanizedTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAnimeTitle extends ActionDefinition<registerAnimeTitle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAnimeTitle';
    description: 'Create a new AnimeTitle record on the etzhayyim substrate with required metadata fields and ISIC classification.';
    displayName: 'Register Anime Title';
    modifiedEntities: {
      AnimeTitle: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAnimeTitle.ParamsDefinition;
    rid: 'ri.action.register-anime-title';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-anime-title';

    signatures: registerAnimeTitle.Signatures;
  };
  apiName: 'registerAnimeTitle';
  type: 'action';
  unsanitizedApiName: 'register-anime-title';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAnimeTitle: registerAnimeTitle = {
  apiName: 'registerAnimeTitle',
  type: 'action',
  unsanitizedApiName: 'register-anime-title',
  osdkMetadata: $osdkMetadata,
};
