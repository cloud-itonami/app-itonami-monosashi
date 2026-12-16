import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeSkillBand {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    bandId: {
      displayName: 'BandId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    computationTimestamp: {
      displayName: 'ComputationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    p10Quantile: {
      displayName: 'P10Quantile';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    p50Quantile: {
      displayName: 'P50Quantile';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    p90Quantile: {
      displayName: 'P90Quantile';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    residualId: {
      displayName: 'ResidualId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rewardForbiddenFlag: {
      displayName: 'RewardForbiddenFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sampleCount: {
      displayName: 'SampleCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Computes a distribution-only skill band (p10/p50/p90) from aggregated residuals for a specific (actor, baseline) pair.
   */
  export interface Params {
    readonly actorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly bandId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly computationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly p10Quantile: ActionParam.PrimitiveType<'double'>;

    readonly p50Quantile: ActionParam.PrimitiveType<'double'>;

    readonly p90Quantile: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly residualId?: ActionParam.PrimitiveType<'string'> | null;

    readonly rewardForbiddenFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sampleCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Computes a distribution-only skill band (p10/p50/p90) from aggregated residuals for a specific (actor, baseline) pair.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeSkillBand.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeSkillBand.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Computes a distribution-only skill band (p10/p50/p90) from aggregated residuals for a specific (actor, baseline) pair.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actorId]
 * @param {ActionParam.PrimitiveType<"string">} bandId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [computationTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} p10Quantile
 * @param {ActionParam.PrimitiveType<"double">} p50Quantile
 * @param {ActionParam.PrimitiveType<"double">} p90Quantile
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [residualId]
 * @param {ActionParam.PrimitiveType<"boolean">} [rewardForbiddenFlag]
 * @param {ActionParam.PrimitiveType<"integer">} [sampleCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeSkillBand extends ActionDefinition<computeSkillBand.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeSkillBand';
    description: 'Computes a distribution-only skill band (p10/p50/p90) from aggregated residuals for a specific (actor, baseline) pair.';
    displayName: 'Compute Skill Band';
    modifiedEntities: {
      SkillBand: {
        created: true;
        modified: false;
      };
    };
    parameters: computeSkillBand.ParamsDefinition;
    rid: 'ri.action.compute-skill-band';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-skill-band';

    signatures: computeSkillBand.Signatures;
  };
  apiName: 'computeSkillBand';
  type: 'action';
  unsanitizedApiName: 'compute-skill-band';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeSkillBand: computeSkillBand = {
  apiName: 'computeSkillBand',
  type: 'action',
  unsanitizedApiName: 'compute-skill-band',
  osdkMetadata: $osdkMetadata,
};
