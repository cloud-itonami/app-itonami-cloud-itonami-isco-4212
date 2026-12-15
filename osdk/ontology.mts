import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-4212 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objGamingTableSession = defineObject({
  apiName: "GamingTableSession",
  displayName: "Gaming Table Session",
  pluralDisplayName: "Gaming Table Sessions",
  description: "A single live or recorded gaming-table session managed by the operations actor, tracking deal rounds, chip flow, and settlement state.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    tableCode: str(),
    startedAt: ts(),
    endedAt: ts(),
    active: bool(),
    totalChipsIssued: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWagerRecord = defineObject({
  apiName: "WagerRecord",
  displayName: "Wager Record",
  pluralDisplayName: "Wager Records",
  description: "An individual wager placed during a gaming-table session, including stake, outcome, and settlement amount.",
  primaryKeyPropertyApiName: "wagerId",
  titlePropertyApiName: "wagerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    wagerId: str(),
    sessionId: str(),
    stakeAmount: dbl(),
    outcome: str(),
    settlementAmount: dbl(),
    settledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChipHandlingEvent = defineObject({
  apiName: "ChipHandlingEvent",
  displayName: "Chip Handling Event",
  pluralDisplayName: "Chip Handling Events",
  description: "A discrete chip-handling action performed by the table-management robot, such as dealing, collecting, or paying out.",
  primaryKeyPropertyApiName: "eventId",
  titlePropertyApiName: "eventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    eventId: str(),
    sessionId: str(),
    actionType: str(),
    chipCount: int(),
    occurredAt: ts(),
    robotVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A decision record produced by the GamingOperationsGovernor during the :govern phase of the actor state graph.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    sessionId: str(),
    verdict: str(),
    reasonCode: str(),
    decidedAt: ts(),
    humanEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResponsibleGamingCheck = defineObject({
  apiName: "ResponsibleGamingCheck",
  displayName: "Responsible Gaming Check",
  pluralDisplayName: "Responsible Gaming Checks",
  description: "A compliance check evaluating whether a session or participant meets responsible-gaming thresholds under consumer-protection rules.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    sessionId: str(),
    checkType: str(),
    passed: bool(),
    checkedAt: ts(),
    thresholdValue: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing state transitions, decisions, and events for regulatory traceability.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    sourceObjectType: str(),
    sourceObjectId: str(),
    transition: str(),
    recordedAt: ts(),
    tamperEvident: bool(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSessionHasWagers = defineLink({
  apiName: "sessionHasWagers",
  one: {
    object: objGamingTableSession,
    metadata: {
      apiName: "wagerRecords",
      displayName: "wagerRecords",
      pluralDisplayName: "wagerRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWagerRecord,
    metadata: {
      apiName: "parentSession",
      displayName: "parentSession",
      pluralDisplayName: "parentSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkSessionHasChipEvents = defineLink({
  apiName: "sessionHasChipEvents",
  one: {
    object: objGamingTableSession,
    metadata: {
      apiName: "chipEvents",
      displayName: "chipEvents",
      pluralDisplayName: "chipEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChipHandlingEvent,
    metadata: {
      apiName: "parentSession",
      displayName: "parentSession",
      pluralDisplayName: "parentSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkSessionHasGovernanceDecisions = defineLink({
  apiName: "sessionHasGovernanceDecisions",
  one: {
    object: objGamingTableSession,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "parentSession",
      displayName: "parentSession",
      pluralDisplayName: "parentSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkSessionHasComplianceChecks = defineLink({
  apiName: "sessionHasComplianceChecks",
  one: {
    object: objGamingTableSession,
    metadata: {
      apiName: "complianceChecks",
      displayName: "complianceChecks",
      pluralDisplayName: "complianceChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResponsibleGamingCheck,
    metadata: {
      apiName: "parentSession",
      displayName: "parentSession",
      pluralDisplayName: "parentSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkDecisionLoggedToAudit = defineLink({
  apiName: "decisionLoggedToAudit",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceDecision",
      displayName: "sourceDecision",
      pluralDisplayName: "sourceDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionOpenTableSession = defineCreateObjectAction({
  objectType: objGamingTableSession,
  apiName: "open-table-session",
  displayName: "Open Table Session",
  description: "Creates a new GamingTableSession record, initializing chip inventory and assigning a table code for the ISCO-4212 practice.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    tableCode: reqStr(),
    startedAt: reqTs(),
    endedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleWager = defineCreateObjectAction({
  objectType: objWagerRecord,
  apiName: "settle-wager",
  displayName: "Settle Wager",
  description: "Resolves the outcome of an open WagerRecord, computing settlement amount and marking the record as settled.",
  status: "active",
  parameterConfiguration: {
    wagerId: reqStr(),
    sessionId: reqStr(),
    stakeAmount: reqDbl(),
    outcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordChipEvent = defineCreateObjectAction({
  objectType: objChipHandlingEvent,
  apiName: "record-chip-event",
  displayName: "Record Chip Event",
  description: "Logs a discrete chip-handling action performed by the table-management robot during a live session.",
  status: "active",
  parameterConfiguration: {
    eventId: reqStr(),
    sessionId: reqStr(),
    actionType: reqStr(),
    chipCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernanceVerdict = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "render-governance-verdict",
  displayName: "Render Governance Verdict",
  description: "Produces a governance decision for a session based on governor rules, risk thresholds, and responsible-gaming constraints.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    sessionId: reqStr(),
    verdict: reqStr(),
    reasonCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunComplianceCheck = defineCreateObjectAction({
  objectType: objResponsibleGamingCheck,
  apiName: "run-compliance-check",
  displayName: "Run Compliance Check",
  description: "Executes a responsible-gaming compliance evaluation against a session's loss, time, or exclusion thresholds.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    sessionId: reqStr(),
    checkType: reqStr(),
    passed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Writes an immutable, tamper-evident audit record capturing a state transition or governance action.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    sourceObjectType: reqStr(),
    sourceObjectId: reqStr(),
    transition: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
