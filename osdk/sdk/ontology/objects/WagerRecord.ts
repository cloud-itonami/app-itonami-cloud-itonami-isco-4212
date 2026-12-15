import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GamingTableSession } from './GamingTableSession.js';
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

export namespace WagerRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'outcome'
    | 'sessionId'
    | 'settledAt'
    | 'settlementAmount'
    | 'stakeAmount'
    | 'updatedAt'
    | 'validationDigest'
    | 'wagerId';

  export interface Links {
    readonly parentSession: $SingleLinkAccessor<GamingTableSession>;
  }

  export interface Props {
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
     *   display name: 'Outcome'
     */
    readonly outcome: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SettledAt'
     */
    readonly settledAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SettlementAmount'
     */
    readonly settlementAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StakeAmount'
     */
    readonly stakeAmount: $PropType['double'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WagerId'
     */
    readonly wagerId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WagerRecord, WagerRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WagerRecord.Props = keyof WagerRecord.Props,
  > = $Osdk.Instance<WagerRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WagerRecord.Props = keyof WagerRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WagerRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WagerRecord';
  primaryKeyApiName: 'wagerId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WagerRecord.ObjectSet;
    props: WagerRecord.Props;
    linksType: WagerRecord.Links;
    strictProps: WagerRecord.StrictProps;
    requiredProps: 'wagerId';
    apiName: 'WagerRecord';
    description: 'An individual wager placed during a gaming-table session, including stake, outcome, and settlement amount.';
    displayName: 'Wager Record';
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
      parentSession: $ObjectMetadata.Link<GamingTableSession, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'wagerId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'Outcome'
       */
      outcome: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettledAt'
       */
      settledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettlementAmount'
       */
      settlementAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StakeAmount'
       */
      stakeAmount: $PropertyDef<'double', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WagerId'
       */
      wagerId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.WagerRecord';
    status: 'ACTIVE';
    titleProperty: 'wagerId';
    type: 'object';
    visibility: undefined;
  };
}

export const WagerRecord = {
  type: 'object',
  apiName: 'WagerRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'wagerId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WagerRecord',
  },
} satisfies WagerRecord & { internalDoNotUseMetadata: { rid: string } } as WagerRecord;
