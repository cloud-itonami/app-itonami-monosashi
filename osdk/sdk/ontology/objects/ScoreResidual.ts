import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ForecastActor } from './ForecastActor.js';
import type { BaselineForecast } from './BaselineForecast.js';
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

export namespace ScoreResidual {
  export type PropertyKeys =
    | 'actorId'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'crpsValue'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'ingestionTimestamp'
    | 'logscoreValue'
    | 'ontologyVerificationState'
    | 'pinballValue'
    | 'pitValue'
    | 'repositoryAnchorId'
    | 'residualId'
    | 'skillVsBaseline'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly aggregatedBands: SkillBand.ObjectSet;
    readonly basisBaselines: BaselineForecast.ObjectSet;
    readonly producingActor: $SingleLinkAccessor<ForecastActor>;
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
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CrpsValue'
     */
    readonly crpsValue: $PropType['double'] | undefined;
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
     *   display name: 'IngestionTimestamp'
     */
    readonly ingestionTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LogscoreValue'
     */
    readonly logscoreValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PinballValue'
     */
    readonly pinballValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PitValue'
     */
    readonly pitValue: $PropType['double'] | undefined;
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
    readonly residualId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SkillVsBaseline'
     */
    readonly skillVsBaseline: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ScoreResidual, ScoreResidual.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ScoreResidual.Props = keyof ScoreResidual.Props,
  > = $Osdk.Instance<ScoreResidual, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ScoreResidual.Props = keyof ScoreResidual.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ScoreResidual extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ScoreResidual';
  primaryKeyApiName: 'residualId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ScoreResidual.ObjectSet;
    props: ScoreResidual.Props;
    linksType: ScoreResidual.Links;
    strictProps: ScoreResidual.StrictProps;
    requiredProps: 'residualId';
    apiName: 'ScoreResidual';
    description: 'An empirical, outcome-verified skill measurement for a specific (actor, baseline) pair, capturing CRPS, pinball, logscore, skill-vs-baseline, and PIT metrics.';
    displayName: 'Score Residual';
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
      aggregatedBands: $ObjectMetadata.Link<SkillBand, true>;
      basisBaselines: $ObjectMetadata.Link<BaselineForecast, true>;
      producingActor: $ObjectMetadata.Link<ForecastActor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'residualId';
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
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CrpsValue'
       */
      crpsValue: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'IngestionTimestamp'
       */
      ingestionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LogscoreValue'
       */
      logscoreValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PinballValue'
       */
      pinballValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PitValue'
       */
      pitValue: $PropertyDef<'double', 'nullable', 'single'>;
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
      residualId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SkillVsBaseline'
       */
      skillVsBaseline: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.ScoreResidual';
    status: 'ACTIVE';
    titleProperty: 'residualId';
    type: 'object';
    visibility: undefined;
  };
}

export const ScoreResidual = {
  type: 'object',
  apiName: 'ScoreResidual',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'residualId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ScoreResidual',
  },
} satisfies ScoreResidual & { internalDoNotUseMetadata: { rid: string } } as ScoreResidual;
