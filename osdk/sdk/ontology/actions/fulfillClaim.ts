import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fulfillClaim {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimedAt: {
      displayName: 'ClaimedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    claimStatus: {
      displayName: 'ClaimStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    fulfilledAt: {
      displayName: 'FulfilledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rewardDescription: {
      displayName: 'RewardDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shippingAddress: {
      displayName: 'ShippingAddress';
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
   * Marks a claim as fulfilled and records the fulfillment timestamp for reward delivery.
   */
  export interface Params {
    readonly claimedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly claimStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fulfilledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly rewardDescription: ActionParam.PrimitiveType<'string'>;

    readonly shippingAddress: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a claim as fulfilled and records the fulfillment timestamp for reward delivery.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fulfillClaim.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fulfillClaim.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a claim as fulfilled and records the fulfillment timestamp for reward delivery.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [claimedAt]
 * @param {ActionParam.PrimitiveType<"string">} claimStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [fulfilledAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} rewardDescription
 * @param {ActionParam.PrimitiveType<"string">} shippingAddress
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fulfillClaim extends ActionDefinition<fulfillClaim.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fulfillClaim';
    description: 'Marks a claim as fulfilled and records the fulfillment timestamp for reward delivery.';
    displayName: 'Fulfill Claim';
    modifiedEntities: {
      Claim: {
        created: true;
        modified: false;
      };
    };
    parameters: fulfillClaim.ParamsDefinition;
    rid: 'ri.action.fulfill-claim';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'fulfill-claim';

    signatures: fulfillClaim.Signatures;
  };
  apiName: 'fulfillClaim';
  type: 'action';
  unsanitizedApiName: 'fulfill-claim';
  osdkMetadata: typeof $osdkMetadata;
}

export const fulfillClaim: fulfillClaim = {
  apiName: 'fulfillClaim',
  type: 'action',
  unsanitizedApiName: 'fulfill-claim',
  osdkMetadata: $osdkMetadata,
};
