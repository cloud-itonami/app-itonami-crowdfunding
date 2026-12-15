import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace remitTithe {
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
    remittedAt: {
      displayName: 'RemittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    titheAmount: {
      displayName: 'TitheAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    tithePercentage: {
      displayName: 'TithePercentage';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    titheStatus: {
      displayName: 'TitheStatus';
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
   * Remits the accrued tithe amount from a settlement to the designated Itonami governance account.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly remittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly titheAmount: ActionParam.PrimitiveType<'double'>;

    readonly tithePercentage: ActionParam.PrimitiveType<'double'>;

    readonly titheStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Remits the accrued tithe amount from a settlement to the designated Itonami governance account.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: remitTithe.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<remitTithe.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Remits the accrued tithe amount from a settlement to the designated Itonami governance account.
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
 * @param {ActionParam.PrimitiveType<"timestamp">} [remittedAt]
 * @param {ActionParam.PrimitiveType<"double">} titheAmount
 * @param {ActionParam.PrimitiveType<"double">} tithePercentage
 * @param {ActionParam.PrimitiveType<"string">} titheStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface remitTithe extends ActionDefinition<remitTithe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'remitTithe';
    description: 'Remits the accrued tithe amount from a settlement to the designated Itonami governance account.';
    displayName: 'Remit Tithe';
    modifiedEntities: {
      TitheRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: remitTithe.ParamsDefinition;
    rid: 'ri.action.remit-tithe';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'remit-tithe';

    signatures: remitTithe.Signatures;
  };
  apiName: 'remitTithe';
  type: 'action';
  unsanitizedApiName: 'remit-tithe';
  osdkMetadata: typeof $osdkMetadata;
}

export const remitTithe: remitTithe = {
  apiName: 'remitTithe',
  type: 'action',
  unsanitizedApiName: 'remit-tithe',
  osdkMetadata: $osdkMetadata,
};
