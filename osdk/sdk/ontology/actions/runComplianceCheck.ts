import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runComplianceCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkedAt: {
      displayName: 'CheckedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    checkId: {
      displayName: 'CheckId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkType: {
      displayName: 'CheckType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    passed: {
      displayName: 'Passed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    thresholdValue: {
      displayName: 'ThresholdValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Executes a responsible-gaming compliance evaluation against a session's loss, time, or exclusion thresholds.
   */
  export interface Params {
    readonly checkedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly checkId: ActionParam.PrimitiveType<'string'>;

    readonly checkType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly passed: ActionParam.PrimitiveType<'boolean'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly thresholdValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a responsible-gaming compliance evaluation against a session's loss, time, or exclusion thresholds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runComplianceCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runComplianceCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a responsible-gaming compliance evaluation against a session's loss, time, or exclusion thresholds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [checkedAt]
 * @param {ActionParam.PrimitiveType<"string">} checkId
 * @param {ActionParam.PrimitiveType<"string">} checkType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} passed
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"double">} [thresholdValue]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runComplianceCheck extends ActionDefinition<runComplianceCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runComplianceCheck';
    description: "Executes a responsible-gaming compliance evaluation against a session's loss, time, or exclusion thresholds.";
    displayName: 'Run Compliance Check';
    modifiedEntities: {
      ResponsibleGamingCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: runComplianceCheck.ParamsDefinition;
    rid: 'ri.action.run-compliance-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-compliance-check';

    signatures: runComplianceCheck.Signatures;
  };
  apiName: 'runComplianceCheck';
  type: 'action';
  unsanitizedApiName: 'run-compliance-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const runComplianceCheck: runComplianceCheck = {
  apiName: 'runComplianceCheck',
  type: 'action',
  unsanitizedApiName: 'run-compliance-check',
  osdkMetadata: $osdkMetadata,
};
