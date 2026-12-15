import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8890 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCaseworkIntake = defineObject({
  apiName: "CaseworkIntake",
  displayName: "Casework Intake Record",
  pluralDisplayName: "Casework Intake Records",
  description: "Initial intake record capturing the presenting issue, household composition, and urgency triage for a social work engagement under ISIC 8890.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    intakeTimestamp: ts(),
    presentingIssueCode: str(),
    householdSize: int(),
    urgencyLevel: str(),
    referralSource: str(),
    consentObtained: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAssessment = defineObject({
  apiName: "JurisdictionAssessment",
  displayName: "Jurisdiction Assessment",
  pluralDisplayName: "Jurisdiction Assessments",
  description: "Assessment record determining which agency or jurisdiction holds responsibility for the casework engagement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentTimestamp: ts(),
    jurisdictionCode: str(),
    mandateType: str(),
    crossBorderFlag: bool(),
    confidenceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRiskScreening = defineObject({
  apiName: "RiskScreening",
  displayName: "Risk Screening Record",
  pluralDisplayName: "Risk Screening Records",
  description: "Structured risk screening capturing safety indicators, protective factors, and scored risk level for the casework subject.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningTimestamp: ts(),
    riskLevel: str(),
    riskScore: dbl(),
    protectiveFactorsCount: int(),
    safetyPlanActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEligibilityDetermination = defineObject({
  apiName: "EligibilityDetermination",
  displayName: "Eligibility Determination",
  pluralDisplayName: "Eligibility Determinations",
  description: "Record documenting the eligibility decision for social work services under ISIC 8890 criteria.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    determinationTimestamp: ts(),
    eligibilityStatus: str(),
    criteriaMetCount: int(),
    criteriaTotalCount: int(),
    appealable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReferralFinalization = defineObject({
  apiName: "ReferralFinalization",
  displayName: "Referral Finalization",
  pluralDisplayName: "Referral Finalizations",
  description: "Record capturing the finalization of a referral to an external service provider or program.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    finalizationTimestamp: ts(),
    receivingAgencyCode: str(),
    referralType: str(),
    followUpScheduled: bool(),
    serviceCategory: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCaseworkPhase = defineObject({
  apiName: "CaseworkPhase",
  displayName: "Casework Phase",
  pluralDisplayName: "Casework Phases",
  description: "Represents a discrete phase in the casework lifecycle (intake, assessment, intervention, closure) with state tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    startedAt: ts(),
    completedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCaseworkIntakeHasPhase = defineLink({
  apiName: "caseworkIntakeHasPhase",
  one: {
    object: objCaseworkIntake,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaseworkPhase,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseworkIntakeTriggersAssessment = defineLink({
  apiName: "caseworkIntakeTriggersAssessment",
  one: {
    object: objCaseworkIntake,
    metadata: {
      apiName: "jurisdictionAssessments",
      displayName: "jurisdictionAssessments",
      pluralDisplayName: "jurisdictionAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "triggeringIntake",
      displayName: "triggeringIntake",
      pluralDisplayName: "triggeringIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionAssessmentFeedsRiskScreening = defineLink({
  apiName: "jurisdictionAssessmentFeedsRiskScreening",
  one: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "riskScreenings",
      displayName: "riskScreenings",
      pluralDisplayName: "riskScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRiskScreening,
    metadata: {
      apiName: "sourceAssessment",
      displayName: "sourceAssessment",
      pluralDisplayName: "sourceAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRiskScreeningInformsEligibility = defineLink({
  apiName: "riskScreeningInformsEligibility",
  one: {
    object: objRiskScreening,
    metadata: {
      apiName: "eligibilityDeterminations",
      displayName: "eligibilityDeterminations",
      pluralDisplayName: "eligibilityDeterminations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEligibilityDetermination,
    metadata: {
      apiName: "sourceScreening",
      displayName: "sourceScreening",
      pluralDisplayName: "sourceScreening",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEligibilityDeterminationDrivesReferral = defineLink({
  apiName: "eligibilityDeterminationDrivesReferral",
  one: {
    object: objEligibilityDetermination,
    metadata: {
      apiName: "referralFinalizations",
      displayName: "referralFinalizations",
      pluralDisplayName: "referralFinalizations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReferralFinalization,
    metadata: {
      apiName: "sourceDetermination",
      displayName: "sourceDetermination",
      pluralDisplayName: "sourceDetermination",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCaseworkIntake = defineCreateObjectAction({
  objectType: objCaseworkIntake,
  apiName: "register-casework-intake",
  displayName: "Register Casework Intake",
  description: "Creates a new CaseworkIntake record from presenting issue data, validates consent, and assigns urgency level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    intakeTimestamp: reqTs(),
    presentingIssueCode: reqStr(),
    householdSize: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteJurisdictionAssessment = defineCreateObjectAction({
  objectType: objJurisdictionAssessment,
  apiName: "complete-jurisdiction-assessment",
  displayName: "Complete Jurisdiction Assessment",
  description: "Finalizes a jurisdiction assessment by determining the responsible authority and computing confidence score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentTimestamp: reqTs(),
    jurisdictionCode: reqStr(),
    mandateType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductRiskScreening = defineCreateObjectAction({
  objectType: objRiskScreening,
  apiName: "conduct-risk-screening",
  displayName: "Conduct Risk Screening",
  description: "Executes the structured risk screening protocol, computes the composite risk score, and flags safety plan requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningTimestamp: reqTs(),
    riskLevel: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeEligibilityDetermination = defineCreateObjectAction({
  objectType: objEligibilityDetermination,
  apiName: "finalize-eligibility-determination",
  displayName: "Finalize Eligibility Determination",
  description: "Evaluates all ISIC 8890 eligibility criteria and produces a final eligibility status with appealability flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    determinationTimestamp: reqTs(),
    eligibilityStatus: reqStr(),
    criteriaMetCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseReferralFinalization = defineCreateObjectAction({
  objectType: objReferralFinalization,
  apiName: "close-referral-finalization",
  displayName: "Close Referral Finalization",
  description: "Marks a referral as finalized, records the receiving agency, and schedules any required follow-up.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    finalizationTimestamp: reqTs(),
    receivingAgencyCode: reqStr(),
    referralType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCaseworkPhase = defineCreateObjectAction({
  objectType: objCaseworkPhase,
  apiName: "advance-casework-phase",
  displayName: "Advance Casework Phase",
  description: "Transitions the casework lifecycle to the next phase by deactivating the current phase and activating the successor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
