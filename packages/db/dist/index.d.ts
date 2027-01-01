import { ClientContract } from '@zenstackhq/orm';
import { SchemaType } from './zenstack/schema.js';
import { PostgresDialect } from 'kysely';
export declare const base: ClientContract<SchemaType, {
    dialect: PostgresDialect;
    log: ("error" | "query")[];
}, {}, {}, {}>;
export declare const db: ClientContract<SchemaType, {
    dialect: PostgresDialect;
    log: ("error" | "query")[];
}, {
    readonly $read: {
        cache?: {
            ttl?: number | undefined;
            swr?: number | undefined;
            tags?: string[] | undefined;
        } | undefined;
    };
}, {
    readonly $cache: {
        readonly invalidate: (options: import("@visualbravo/zenstack-cache/types").CacheInvalidationOptions) => Promise<void>;
        readonly invalidateAll: () => Promise<void>;
        readonly status: import("@visualbravo/zenstack-cache/types").CacheStatus | null;
        readonly revalidation: Promise<unknown> | null;
    };
}, {}>;
export declare const allDb: ClientContract<SchemaType, {
    dialect: PostgresDialect;
    log: ("error" | "query")[];
}, {
    readonly $read: {
        cache?: {
            ttl?: number | undefined;
            swr?: number | undefined;
            tags?: string[] | undefined;
        } | undefined;
    };
}, {
    readonly $cache: {
        readonly invalidate: (options: import("@visualbravo/zenstack-cache/types").CacheInvalidationOptions) => Promise<void>;
        readonly invalidateAll: () => Promise<void>;
        readonly status: import("@visualbravo/zenstack-cache/types").CacheStatus | null;
        readonly revalidation: Promise<unknown> | null;
    };
}, {}>;
export declare const authDb: ClientContract<SchemaType, {
    dialect: PostgresDialect;
    log: ("error" | "query")[];
}, {}, {}, {}>;
export declare const getUserDb: (userId: string, orgId: string | null) => Promise<ClientContract<SchemaType, {
    dialect: PostgresDialect;
    log: ("error" | "query")[];
}, {}, {}, {}>>;
export declare function asPlainClient<T>(client: T): ClientContract<SchemaType>;
