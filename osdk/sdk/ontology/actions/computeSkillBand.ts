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
    calibrationDeviation: {
      displayName: 'CalibrationDeviation';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    p10Score: {
      displayName: 'P10Score';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    p50Score: {
      displayName: 'P50Score';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    p90Score: {
      displayName: 'P90Score';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Computes a distribution-only skill band (p10/p50/p90) for a given (actor, baseline) pair from score residuals. Enforces that skill is never pooled across baselines.
   */
  export interface Params {
    readonly actorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly bandId: ActionParam.PrimitiveType<'string'>;

    readonly calibrationDeviation?: ActionParam.PrimitiveType<'double'> | null;

    readonly computationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly p10Score: ActionParam.PrimitiveType<'double'>;

    readonly p50Score: ActionParam.PrimitiveType<'double'>;

    readonly p90Score: ActionParam.PrimitiveType<'double'>;

    readonly sampleCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Computes a distribution-only skill band (p10/p50/p90) for a given (actor, baseline) pair from score residuals. Enforces that skill is never pooled across baselines.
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
 * Computes a distribution-only skill band (p10/p50/p90) for a given (actor, baseline) pair from score residuals. Enforces that skill is never pooled across baselines.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actorId]
 * @param {ActionParam.PrimitiveType<"string">} bandId
 * @param {ActionParam.PrimitiveType<"double">} [calibrationDeviation]
 * @param {ActionParam.PrimitiveType<"timestamp">} [computationTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} p10Score
 * @param {ActionParam.PrimitiveType<"double">} p50Score
 * @param {ActionParam.PrimitiveType<"double">} p90Score
 * @param {ActionParam.PrimitiveType<"integer">} [sampleCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeSkillBand extends ActionDefinition<computeSkillBand.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeSkillBand';
    description: 'Computes a distribution-only skill band (p10/p50/p90) for a given (actor, baseline) pair from score residuals. Enforces that skill is never pooled across baselines.';
    displayName: 'スキル帯域算出 (Compute Skill Band)';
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
