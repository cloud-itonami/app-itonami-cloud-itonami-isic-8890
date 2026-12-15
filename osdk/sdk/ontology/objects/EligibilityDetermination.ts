import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RiskScreening } from './RiskScreening.js';
import type { ReferralFinalization } from './ReferralFinalization.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace EligibilityDetermination {
  export type PropertyKeys =
    | 'appealable'
    | 'createdAt'
    | 'criteriaMetCount'
    | 'criteriaTotalCount'
    | 'determinationTimestamp'
    | 'egressPermitted'
    | 'eligibilityStatus'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly referralFinalizations: ReferralFinalization.ObjectSet;
    readonly sourceScreening: $SingleLinkAccessor<RiskScreening>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Appealable'
     */
    readonly appealable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CriteriaMetCount'
     */
    readonly criteriaMetCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CriteriaTotalCount'
     */
    readonly criteriaTotalCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeterminationTimestamp'
     */
    readonly determinationTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EligibilityStatus'
     */
    readonly eligibilityStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EligibilityDetermination, EligibilityDetermination.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EligibilityDetermination.Props = keyof EligibilityDetermination.Props,
  > = $Osdk.Instance<EligibilityDetermination, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EligibilityDetermination.Props = keyof EligibilityDetermination.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EligibilityDetermination extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EligibilityDetermination';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EligibilityDetermination.ObjectSet;
    props: EligibilityDetermination.Props;
    linksType: EligibilityDetermination.Links;
    strictProps: EligibilityDetermination.StrictProps;
    requiredProps: 'entityId';
    apiName: 'EligibilityDetermination';
    description: 'Record documenting the eligibility decision for social work services under ISIC 8890 criteria.';
    displayName: 'Eligibility Determination';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      referralFinalizations: $ObjectMetadata.Link<ReferralFinalization, true>;
      sourceScreening: $ObjectMetadata.Link<RiskScreening, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Appealable'
       */
      appealable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CriteriaMetCount'
       */
      criteriaMetCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CriteriaTotalCount'
       */
      criteriaTotalCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeterminationTimestamp'
       */
      determinationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EligibilityStatus'
       */
      eligibilityStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.EligibilityDetermination';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const EligibilityDetermination = {
  type: 'object',
  apiName: 'EligibilityDetermination',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EligibilityDetermination',
  },
} satisfies EligibilityDetermination & { internalDoNotUseMetadata: { rid: string } } as EligibilityDetermination;
