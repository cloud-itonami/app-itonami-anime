import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitViewerReview {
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ratingScore: {
      displayName: 'RatingScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    reviewerHandle: {
      displayName: 'ReviewerHandle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewText: {
      displayName: 'ReviewText';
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
   * Create a ViewerReview record linked to an AnimeTitle, capturing rating score and commentary.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ratingScore: ActionParam.PrimitiveType<'double'>;

    readonly reviewerHandle: ActionParam.PrimitiveType<'string'>;

    readonly reviewText: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a ViewerReview record linked to an AnimeTitle, capturing rating score and commentary.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitViewerReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitViewerReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a ViewerReview record linked to an AnimeTitle, capturing rating score and commentary.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"double">} ratingScore
 * @param {ActionParam.PrimitiveType<"string">} reviewerHandle
 * @param {ActionParam.PrimitiveType<"string">} reviewText
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitViewerReview extends ActionDefinition<submitViewerReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitViewerReview';
    description: 'Create a ViewerReview record linked to an AnimeTitle, capturing rating score and commentary.';
    displayName: 'Submit Viewer Review';
    modifiedEntities: {
      ViewerReview: {
        created: true;
        modified: false;
      };
    };
    parameters: submitViewerReview.ParamsDefinition;
    rid: 'ri.action.submit-viewer-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-viewer-review';

    signatures: submitViewerReview.Signatures;
  };
  apiName: 'submitViewerReview';
  type: 'action';
  unsanitizedApiName: 'submit-viewer-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitViewerReview: submitViewerReview = {
  apiName: 'submitViewerReview',
  type: 'action',
  unsanitizedApiName: 'submit-viewer-review',
  osdkMetadata: $osdkMetadata,
};
