import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCaseworkIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentObtained: {
      displayName: 'ConsentObtained';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    householdSize: {
      displayName: 'HouseholdSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    presentingIssueCode: {
      displayName: 'PresentingIssueCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    referralSource: {
      displayName: 'ReferralSource';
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
    urgencyLevel: {
      displayName: 'UrgencyLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new CaseworkIntake record from presenting issue data, validates consent, and assigns urgency level.
   */
  export interface Params {
    readonly consentObtained?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly householdSize: ActionParam.PrimitiveType<'integer'>;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly presentingIssueCode: ActionParam.PrimitiveType<'string'>;

    readonly referralSource?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly urgencyLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new CaseworkIntake record from presenting issue data, validates consent, and assigns urgency level.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCaseworkIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCaseworkIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new CaseworkIntake record from presenting issue data, validates consent, and assigns urgency level.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [consentObtained]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} householdSize
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"string">} presentingIssueCode
 * @param {ActionParam.PrimitiveType<"string">} [referralSource]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [urgencyLevel]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCaseworkIntake extends ActionDefinition<registerCaseworkIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCaseworkIntake';
    description: 'Creates a new CaseworkIntake record from presenting issue data, validates consent, and assigns urgency level.';
    displayName: 'Register Casework Intake';
    modifiedEntities: {
      CaseworkIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCaseworkIntake.ParamsDefinition;
    rid: 'ri.action.register-casework-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-casework-intake';

    signatures: registerCaseworkIntake.Signatures;
  };
  apiName: 'registerCaseworkIntake';
  type: 'action';
  unsanitizedApiName: 'register-casework-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCaseworkIntake: registerCaseworkIntake = {
  apiName: 'registerCaseworkIntake',
  type: 'action',
  unsanitizedApiName: 'register-casework-intake',
  osdkMetadata: $osdkMetadata,
};
