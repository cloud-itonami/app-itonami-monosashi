import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ForecastActor } from './ForecastActor.js';
import type { BaselineForecast } from './BaselineForecast.js';
import type { ScoreResidual } from './ScoreResidual.js';
import type { BandCoherenceCheck } from './BandCoherenceCheck.js';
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
    | 'calibrationDeviation'
    | 'computationTimestamp'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'p10Score'
    | 'p50Score'
    | 'p90Score'
    | 'sampleCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coherenceChecks: BandCoherenceCheck.ObjectSet;
    readonly containedResiduals: ScoreResidual.ObjectSet;
    readonly evaluatedBands: BaselineForecast.ObjectSet;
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
     *   display name: 'BandId'
     */
    readonly bandId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CalibrationDeviation'
     */
    readonly calibrationDeviation: $PropType['double'] | undefined;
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
     *   display name: 'P10Score'
     */
    readonly p10Score: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'P50Score'
     */
    readonly p50Score: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'P90Score'
     */
    readonly p90Score: $PropType['double'] | undefined;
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
    description: 'A distribution-only skill measurement for a specific (actor, baseline) pair. Skill is never pooled across baselines; output is always a distribution band (p10/p50/p90).';
    displayName: 'スキル帯域 (Skill Band)';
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
      coherenceChecks: $ObjectMetadata.Link<BandCoherenceCheck, true>;
      containedResiduals: $ObjectMetadata.Link<ScoreResidual, true>;
      evaluatedBands: $ObjectMetadata.Link<BaselineForecast, true>;
      producingActor: $ObjectMetadata.Link<ForecastActor, false>;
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
       *   display name: 'CalibrationDeviation'
       */
      calibrationDeviation: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'P10Score'
       */
      p10Score: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'P50Score'
       */
      p50Score: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'P90Score'
       */
      p90Score: $PropertyDef<'double', 'nullable', 'single'>;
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
