import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateBroadcastSchedule {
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
    isRecurring: {
      displayName: 'IsRecurring';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    networkName: {
      displayName: 'NetworkName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    timeSlot: {
      displayName: 'TimeSlot';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    timezone: {
      displayName: 'Timezone';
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
   * Modify an existing BroadcastSchedule record to reflect network changes, time slot adjustments, or timezone corrections.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRecurring?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly networkName: ActionParam.PrimitiveType<'string'>;

    readonly timeSlot: ActionParam.PrimitiveType<'string'>;

    readonly timezone: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Modify an existing BroadcastSchedule record to reflect network changes, time slot adjustments, or timezone corrections.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateBroadcastSchedule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateBroadcastSchedule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Modify an existing BroadcastSchedule record to reflect network changes, time slot adjustments, or timezone corrections.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isRecurring]
 * @param {ActionParam.PrimitiveType<"string">} networkName
 * @param {ActionParam.PrimitiveType<"string">} timeSlot
 * @param {ActionParam.PrimitiveType<"string">} timezone
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateBroadcastSchedule extends ActionDefinition<updateBroadcastSchedule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateBroadcastSchedule';
    description: 'Modify an existing BroadcastSchedule record to reflect network changes, time slot adjustments, or timezone corrections.';
    displayName: 'Update Broadcast Schedule';
    modifiedEntities: {
      BroadcastSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: updateBroadcastSchedule.ParamsDefinition;
    rid: 'ri.action.update-broadcast-schedule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-broadcast-schedule';

    signatures: updateBroadcastSchedule.Signatures;
  };
  apiName: 'updateBroadcastSchedule';
  type: 'action';
  unsanitizedApiName: 'update-broadcast-schedule';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateBroadcastSchedule: updateBroadcastSchedule = {
  apiName: 'updateBroadcastSchedule',
  type: 'action',
  unsanitizedApiName: 'update-broadcast-schedule',
  osdkMetadata: $osdkMetadata,
};
