export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4212" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-421-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gamingtableoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4212" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Gaming Table & Wagering Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 4212 (Bookmakers, Croupiers and Related Gaming Workers) covering table sessions, wager records, chip handling, governance decisions, and responsible-gaming compliance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gaming-table-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GamingTableSession": "sessionId",
  "WagerRecord": "wagerId",
  "ChipHandlingEvent": "eventId",
  "GovernanceDecision": "decisionId",
  "ResponsibleGamingCheck": "checkId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "open-table-session": {
    "objectType": "GamingTableSession",
    "primaryKey": "sessionId"
  },
  "settle-wager": {
    "objectType": "WagerRecord",
    "primaryKey": "wagerId"
  },
  "record-chip-event": {
    "objectType": "ChipHandlingEvent",
    "primaryKey": "eventId"
  },
  "render-governance-verdict": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "run-compliance-check": {
    "objectType": "ResponsibleGamingCheck",
    "primaryKey": "checkId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
