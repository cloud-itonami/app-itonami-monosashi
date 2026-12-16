import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ScoreResidual } from './ScoreResidual.js';
import type { BandCoherenceCheck } from './BandCoherenceCheck.js';
import type { ForecastActor } from './ForecastActor.js';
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

export namespace SkillBand {
  export type PropertyKeys =
    | 'actorId'
    | 'bandId'
    | 'canonicalTargetId'
    | 'computationTimestamp'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'p10Quantile'
    | 'p50Quantile'
    | 'p90Quantile'
    | 'repositoryAnchorId'
    | 'residualId'
    | 'rewardForbiddenFlag'
    | 'sampleCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly aggregatingResidual: $SingleLinkAccessor<ScoreResidual>;
    readonly subjectedChecks: BandCoherenceCheck.ObjectSet;
    readonly subjectingActor: $SingleLinkAccessor<ForecastActor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorId'
     */
    readonly actorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BandId'
     */
    readonly bandId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComputationTimestamp'
     */
    readonly computationTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'P10Quantile'
     */
    readonly p10Quantile: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'P50Quantile'
     */
    readonly p50Quantile: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'P90Quantile'
     */
    readonly p90Quantile: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResidualId'
     */
    readonly residualId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RewardForbiddenFlag'
     */
    readonly rewardForbiddenFlag: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SampleCount'
     */
    readonly sampleCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SkillBand, SkillBand.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SkillBand.Props = keyof SkillBand.Props,
  > = $Osdk.Instance<SkillBand, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SkillBand.Props = keyof SkillBand.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SkillBand extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SkillBand';
  primaryKeyApiName: 'bandId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SkillBand.ObjectSet;
    props: SkillBand.Props;
    linksType: SkillBand.Links;
    strictProps: SkillBand.StrictProps;
    requiredProps: 'bandId';
    apiName: 'SkillBand';
    description: 'A distribution-only skill band computed per (actor, baseline) pair, containing p10/p50/p90 quantiles; structurally forbidden from becoming a reward target.';
    displayName: 'Skill Band';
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
      aggregatingResidual: $ObjectMetadata.Link<ScoreResidual, false>;
      subjectedChecks: $ObjectMetadata.Link<BandCoherenceCheck, true>;
      subjectingActor: $ObjectMetadata.Link<ForecastActor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'bandId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorId'
       */
      actorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BandId'
       */
      bandId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComputationTimestamp'
       */
      computationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'P10Quantile'
       */
      p10Quantile: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'P50Quantile'
       */
      p50Quantile: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'P90Quantile'
       */
      p90Quantile: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResidualId'
       */
      residualId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RewardForbiddenFlag'
       */
      rewardForbiddenFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SampleCount'
       */
      sampleCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.SkillBand';
    status: 'ACTIVE';
    titleProperty: 'bandId';
    type: 'object';
    visibility: undefined;
  };
}

export const SkillBand = {
  type: 'object',
  apiName: 'SkillBand',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'bandId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SkillBand',
  },
} satisfies SkillBand & { internalDoNotUseMetadata: { rid: string } } as SkillBand;
