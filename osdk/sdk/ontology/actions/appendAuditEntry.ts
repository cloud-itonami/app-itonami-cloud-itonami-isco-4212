import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendAuditEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceObjectId: {
      displayName: 'SourceObjectId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceObjectType: {
      displayName: 'SourceObjectType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tamperEvident: {
      displayName: 'TamperEvident';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    transition: {
      displayName: 'Transition';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Writes an immutable, tamper-evident audit record capturing a state transition or governance action.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceObjectId: ActionParam.PrimitiveType<'string'>;

    readonly sourceObjectType: ActionParam.PrimitiveType<'string'>;

    readonly tamperEvident?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly transition: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Writes an immutable, tamper-evident audit record capturing a state transition or governance action.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendAuditEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendAuditEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Writes an immutable, tamper-evident audit record capturing a state transition or governance action.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"string">} sourceObjectId
 * @param {ActionParam.PrimitiveType<"string">} sourceObjectType
 * @param {ActionParam.PrimitiveType<"boolean">} [tamperEvident]
 * @param {ActionParam.PrimitiveType<"string">} transition
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendAuditEntry extends ActionDefinition<appendAuditEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendAuditEntry';
    description: 'Writes an immutable, tamper-evident audit record capturing a state transition or governance action.';
    displayName: 'Append Audit Entry';
    modifiedEntities: {
      AuditLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: appendAuditEntry.ParamsDefinition;
    rid: 'ri.action.append-audit-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-audit-entry';

    signatures: appendAuditEntry.Signatures;
  };
  apiName: 'appendAuditEntry';
  type: 'action';
  unsanitizedApiName: 'append-audit-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendAuditEntry: appendAuditEntry = {
  apiName: 'appendAuditEntry',
  type: 'action',
  unsanitizedApiName: 'append-audit-entry',
  osdkMetadata: $osdkMetadata,
};
