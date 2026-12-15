import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeSettlement {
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
    feeAmount: {
      displayName: 'FeeAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grossAmount: {
      displayName: 'GrossAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    netAmount: {
      displayName: 'NetAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    settlementStatus: {
      displayName: 'SettlementStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    titheAmount: {
      displayName: 'TitheAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Processes the financial settlement for a completed campaign, computing gross, tithe, fee, and net amounts.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feeAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grossAmount: ActionParam.PrimitiveType<'double'>;

    readonly netAmount: ActionParam.PrimitiveType<'double'>;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly settlementStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly titheAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Processes the financial settlement for a completed campaign, computing gross, tithe, fee, and net amounts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeSettlement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeSettlement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Processes the financial settlement for a completed campaign, computing gross, tithe, fee, and net amounts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [feeAmount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} grossAmount
 * @param {ActionParam.PrimitiveType<"double">} netAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"string">} [settlementStatus]
 * @param {ActionParam.PrimitiveType<"double">} titheAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeSettlement extends ActionDefinition<executeSettlement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeSettlement';
    description: 'Processes the financial settlement for a completed campaign, computing gross, tithe, fee, and net amounts.';
    displayName: 'Execute Settlement';
    modifiedEntities: {
      Settlement: {
        created: true;
        modified: false;
      };
    };
    parameters: executeSettlement.ParamsDefinition;
    rid: 'ri.action.execute-settlement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-settlement';

    signatures: executeSettlement.Signatures;
  };
  apiName: 'executeSettlement';
  type: 'action';
  unsanitizedApiName: 'execute-settlement';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeSettlement: executeSettlement = {
  apiName: 'executeSettlement',
  type: 'action',
  unsanitizedApiName: 'execute-settlement',
  osdkMetadata: $osdkMetadata,
};
