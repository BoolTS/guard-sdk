import type { TPolicyDefinition, TResourceDefinition, TRoleDefinition } from "../types";
import type { TDeepReadonly, TEnforceUnique } from "../ultils/types";
export declare const defineResources: <const T extends readonly TResourceDefinition[], D extends TDeepReadonly<T>>(resources: T & TEnforceUnique<T, "alias">) => Readonly<{
    resources: TDeepReadonly<T & TEnforceUnique<T, "alias">>;
    getResource: <K extends (D extends never ? never : D[number]["alias"]), R extends Extract<D[number], {
        alias: K;
    }>>(alias: K) => R | undefined;
    definePolicies: <const K extends readonly TPolicyDefinition<T>[]>(policies: TEnforceUnique<K, "alias">) => Readonly<{
        policies: TDeepReadonly<TEnforceUnique<K, "alias">>;
    }>;
    defineRoles: <const R extends readonly TRoleDefinition<T>[] = readonly TRoleDefinition<T>[], L extends TDeepReadonly<R> = TDeepReadonly<R>>(roles: TEnforceUnique<{ [K in keyof R]: R[K] & {
        readonly permissions: R[K]["permissions"] & TEnforceUnique<R[K]["permissions"], "resource">;
    }; }, "alias">) => Readonly<{
        roles: TDeepReadonly<TEnforceUnique<{ [K in keyof R]: R[K] & {
            readonly permissions: R[K]["permissions"] & TEnforceUnique<R[K]["permissions"], "resource">;
        }; }, "alias">>;
        getRole: <K extends (L extends never ? never : L[number]["alias"]), R_1 extends Extract<L[number], {
            alias: K;
        }>>(alias: K) => R_1 | undefined;
    }>;
}>;
