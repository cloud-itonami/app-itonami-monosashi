import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SkillBand } from './SkillBand.js';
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

export namespace BandCoherenceCheck {
  export type PropertyKeys =
    | 'bandId'
    | 'canonicalTargetId'
    | 'checkId'
    | 'checkTimestamp'
    | 'coherenceRatio'
    | 'coherentFlag'
    | 'createdAt'
    | 'egressPermitted'
    | 'ensembleP10'
    | 'ensembleP50'
    | 'ensembleP90'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly subjectingBand: $SingleLinkAccessor<SkillBand>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BandId'
     */
    readonly bandId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckId'
     */
    readonly checkId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CheckTimestamp'
     */
    readonly checkTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CoherenceRatio'
     */
    readonly coherenceRatio: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CoherentFlag'
     */
    readonly coherentFlag: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnsembleP10'
     */
    readonly ensembleP10: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnsembleP50'
     */
    readonly ensembleP50: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnsembleP90'
     */
    readonly ensembleP90: $PropType['double'] | undefined;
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
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<BandCoherenceCheck, BandCoherenceCheck.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BandCoherenceCheck.Props = keyof BandCoherenceCheck.Props,
  > = $Osdk.Instance<BandCoherenceCheck, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BandCoherenceCheck.Props = keyof BandCoherenceCheck.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BandCoherenceCheck extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BandCoherenceCheck';
  primaryKeyApiName: 'checkId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BandCoherenceCheck.ObjectSet;
    props: BandCoherenceCheck.Props;
    linksType: BandCoherenceCheck.Links;
    strictProps: BandCoherenceCheck.StrictProps;
    requiredProps: 'checkId';
    apiName: 'BandCoherenceCheck';
    description: 'A diagnostic cross-check comparing skill band widths against system-dynamics ensemble band widths from tsuchifumi to detect incoherence.';
    displayName: 'Band Coherence Check';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      subjectingBand: $ObjectMetadata.Link<SkillBand, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'checkId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BandId'
       */
      bandId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckId'
       */
      checkId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckTimestamp'
       */
      checkTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CoherenceRatio'
       */
      coherenceRatio: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CoherentFlag'
       */
      coherentFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnsembleP10'
       */
      ensembleP10: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnsembleP50'
       */
      ensembleP50: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnsembleP90'
       */
      ensembleP90: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.BandCoherenceCheck';
    status: 'ACTIVE';
    titleProperty: 'checkId';
    type: 'object';
    visibility: undefined;
  };
}

export const BandCoherenceCheck = {
  type: 'object',
  apiName: 'BandCoherenceCheck',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'checkId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BandCoherenceCheck',
  },
} satisfies BandCoherenceCheck & { internalDoNotUseMetadata: { rid: string } } as BandCoherenceCheck;
