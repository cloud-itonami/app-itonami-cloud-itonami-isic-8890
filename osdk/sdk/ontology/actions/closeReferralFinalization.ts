import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeReferralFinalization {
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
    finalizationTimestamp: {
      displayName: 'FinalizationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    followUpScheduled: {
      displayName: 'FollowUpScheduled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    receivingAgencyCode: {
      displayName: 'ReceivingAgencyCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    referralType: {
      displayName: 'ReferralType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serviceCategory: {
      displayName: 'ServiceCategory';
      multiplicity: false;
      nullable: true;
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
   * Marks a referral as finalized, records the receiving agency, and schedules any required follow-up.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalizationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly followUpScheduled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly receivingAgencyCode: ActionParam.PrimitiveType<'string'>;

    readonly referralType: ActionParam.PrimitiveType<'string'>;

    readonly serviceCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a referral as finalized, records the receiving agency, and schedules any required follow-up.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeReferralFinalization.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeReferralFinalization.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a referral as finalized, records the receiving agency, and schedules any required follow-up.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} finalizationTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [followUpScheduled]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} receivingAgencyCode
 * @param {ActionParam.PrimitiveType<"string">} referralType
 * @param {ActionParam.PrimitiveType<"string">} [serviceCategory]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface closeReferralFinalization extends ActionDefinition<closeReferralFinalization.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeReferralFinalization';
    description: 'Marks a referral as finalized, records the receiving agency, and schedules any required follow-up.';
    displayName: 'Close Referral Finalization';
    modifiedEntities: {
      ReferralFinalization: {
        created: true;
        modified: false;
      };
    };
    parameters: closeReferralFinalization.ParamsDefinition;
    rid: 'ri.action.close-referral-finalization';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-referral-finalization';

    signatures: closeReferralFinalization.Signatures;
  };
  apiName: 'closeReferralFinalization';
  type: 'action';
  unsanitizedApiName: 'close-referral-finalization';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeReferralFinalization: closeReferralFinalization = {
  apiName: 'closeReferralFinalization',
  type: 'action',
  unsanitizedApiName: 'close-referral-finalization',
  osdkMetadata: $osdkMetadata,
};
