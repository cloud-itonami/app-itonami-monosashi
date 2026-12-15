import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SkillBand } from './SkillBand.js';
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

export namespace BaselineForecast {
  export type PropertyKeys =
    | 'actorId'
    | 'bandId'
    | 'baselineId'
    | 'baselineName'
    | 'baselineType'
    | 'createdAt'
    | 'creationTimestamp'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly evaluatingBaseline: $SingleLinkAccessor<SkillBand>;
    readonly forecastedBaselines: $SingleLinkAccessor<ForecastActor>;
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
    readonly bandId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BaselineId'
     */
    readonly baselineId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BaselineName'
     */
    readonly baselineName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BaselineType'
     */
    readonly baselineType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreationTimestamp'
     */
    readonly creationTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<BaselineForecast, BaselineForecast.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BaselineForecast.Props = keyof BaselineForecast.Props,
  > = $Osdk.Instance<BaselineForecast, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BaselineForecast.Props = keyof BaselineForecast.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BaselineForecast extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BaselineForecast';
  primaryKeyApiName: 'baselineId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BaselineForecast.ObjectSet;
    props: BaselineForecast.Props;
    linksType: BaselineForecast.Links;
    strictProps: BaselineForecast.StrictProps;
    requiredProps: 'baselineId';
    apiName: 'BaselineForecast';
    description: 'A reference forecast (e.g., climatology) against which actor forecasts are scored. Skill is never pooled across different baselines.';
    displayName: 'ベースライン予測 (Baseline Forecast)';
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
      evaluatingBaseline: $ObjectMetadata.Link<SkillBand, false>;
      forecastedBaselines: $ObjectMetadata.Link<ForecastActor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'baselineId';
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
      bandId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BaselineId'
       */
      baselineId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BaselineName'
       */
      baselineName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BaselineType'
       */
      baselineType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreationTimestamp'
       */
      creationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.BaselineForecast';
    status: 'ACTIVE';
    titleProperty: 'baselineId';
    type: 'object';
    visibility: undefined;
  };
}

export const BaselineForecast = {
  type: 'object',
  apiName: 'BaselineForecast',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'baselineId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BaselineForecast',
  },
} satisfies BaselineForecast & { internalDoNotUseMetadata: { rid: string } } as BaselineForecast;
