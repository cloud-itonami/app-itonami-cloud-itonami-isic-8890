export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8890" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-889-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isic8890socialworkcasework" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8890" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 8890 Social Work Casework Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for non-residential social work casework operations covering intake, jurisdiction assessment, risk screening, eligibility determination, and referral finalization under ISIC Rev.5 clas" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isic-8890-social-work-casework-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CaseworkIntake": "entityId",
  "JurisdictionAssessment": "entityId",
  "RiskScreening": "entityId",
  "EligibilityDetermination": "entityId",
  "ReferralFinalization": "entityId",
  "CaseworkPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-casework-intake": {
    "objectType": "CaseworkIntake",
    "primaryKey": "entityId"
  },
  "complete-jurisdiction-assessment": {
    "objectType": "JurisdictionAssessment",
    "primaryKey": "entityId"
  },
  "conduct-risk-screening": {
    "objectType": "RiskScreening",
    "primaryKey": "entityId"
  },
  "finalize-eligibility-determination": {
    "objectType": "EligibilityDetermination",
    "primaryKey": "entityId"
  },
  "close-referral-finalization": {
    "objectType": "ReferralFinalization",
    "primaryKey": "entityId"
  },
  "advance-casework-phase": {
    "objectType": "CaseworkPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
