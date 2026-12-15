import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductRiskScreening {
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
    protectiveFactorsCount: {
      displayName: 'ProtectiveFactorsCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    safetyPlanActive: {
      displayName: 'SafetyPlanActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    screeningTimestamp: {
      displayName: 'ScreeningTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Executes the structured risk screening protocol, computes the composite risk score, and flags safety plan requirements.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly protectiveFactorsCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly riskLevel: ActionParam.PrimitiveType<'string'>;

    readonly riskScore: ActionParam.PrimitiveType<'double'>;

    readonly safetyPlanActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly screeningTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes the structured risk screening protocol, computes the composite risk score, and flags safety plan requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductRiskScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductRiskScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes the structured risk screening protocol, computes the composite risk score, and flags safety plan requirements.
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
 * @param {ActionParam.PrimitiveType<"integer">} [protectiveFactorsCount]
 * @param {ActionParam.PrimitiveType<"string">} riskLevel
 * @param {ActionParam.PrimitiveType<"double">} riskScore
 * @param {ActionParam.PrimitiveType<"boolean">} [safetyPlanActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductRiskScreening extends ActionDefinition<conductRiskScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductRiskScreening';
    description: 'Executes the structured risk screening protocol, computes the composite risk score, and flags safety plan requirements.';
    displayName: 'Conduct Risk Screening';
    modifiedEntities: {
      RiskScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: conductRiskScreening.ParamsDefinition;
    rid: 'ri.action.conduct-risk-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-risk-screening';

    signatures: conductRiskScreening.Signatures;
  };
  apiName: 'conductRiskScreening';
  type: 'action';
  unsanitizedApiName: 'conduct-risk-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductRiskScreening: conductRiskScreening = {
  apiName: 'conductRiskScreening',
  type: 'action',
  unsanitizedApiName: 'conduct-risk-screening',
  osdkMetadata: $osdkMetadata,
};
