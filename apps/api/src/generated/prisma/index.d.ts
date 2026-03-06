
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Tenant
 * 
 */
export type Tenant = $Result.DefaultSelection<Prisma.$TenantPayload>
/**
 * Model TenantConnection
 * 
 */
export type TenantConnection = $Result.DefaultSelection<Prisma.$TenantConnectionPayload>
/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model AuditLog
 * 
 */
export type AuditLog = $Result.DefaultSelection<Prisma.$AuditLogPayload>
/**
 * Model Regulation
 * 
 */
export type Regulation = $Result.DefaultSelection<Prisma.$RegulationPayload>
/**
 * Model Requirement
 * 
 */
export type Requirement = $Result.DefaultSelection<Prisma.$RequirementPayload>
/**
 * Model RegulationCountry
 * 
 */
export type RegulationCountry = $Result.DefaultSelection<Prisma.$RegulationCountryPayload>
/**
 * Model Workstream
 * 
 */
export type Workstream = $Result.DefaultSelection<Prisma.$WorkstreamPayload>
/**
 * Model RequirementWorkstream
 * 
 */
export type RequirementWorkstream = $Result.DefaultSelection<Prisma.$RequirementWorkstreamPayload>
/**
 * Model Document
 * 
 */
export type Document = $Result.DefaultSelection<Prisma.$DocumentPayload>

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Tenants
 * const tenants = await prisma.tenant.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   * 
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Tenants
   * const tenants = await prisma.tenant.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.tenant`: Exposes CRUD operations for the **Tenant** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Tenants
    * const tenants = await prisma.tenant.findMany()
    * ```
    */
  get tenant(): Prisma.TenantDelegate<ExtArgs>;

  /**
   * `prisma.tenantConnection`: Exposes CRUD operations for the **TenantConnection** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TenantConnections
    * const tenantConnections = await prisma.tenantConnection.findMany()
    * ```
    */
  get tenantConnection(): Prisma.TenantConnectionDelegate<ExtArgs>;

  /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs>;

  /**
   * `prisma.auditLog`: Exposes CRUD operations for the **AuditLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AuditLogs
    * const auditLogs = await prisma.auditLog.findMany()
    * ```
    */
  get auditLog(): Prisma.AuditLogDelegate<ExtArgs>;

  /**
   * `prisma.regulation`: Exposes CRUD operations for the **Regulation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Regulations
    * const regulations = await prisma.regulation.findMany()
    * ```
    */
  get regulation(): Prisma.RegulationDelegate<ExtArgs>;

  /**
   * `prisma.requirement`: Exposes CRUD operations for the **Requirement** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Requirements
    * const requirements = await prisma.requirement.findMany()
    * ```
    */
  get requirement(): Prisma.RequirementDelegate<ExtArgs>;

  /**
   * `prisma.regulationCountry`: Exposes CRUD operations for the **RegulationCountry** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RegulationCountries
    * const regulationCountries = await prisma.regulationCountry.findMany()
    * ```
    */
  get regulationCountry(): Prisma.RegulationCountryDelegate<ExtArgs>;

  /**
   * `prisma.workstream`: Exposes CRUD operations for the **Workstream** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Workstreams
    * const workstreams = await prisma.workstream.findMany()
    * ```
    */
  get workstream(): Prisma.WorkstreamDelegate<ExtArgs>;

  /**
   * `prisma.requirementWorkstream`: Exposes CRUD operations for the **RequirementWorkstream** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RequirementWorkstreams
    * const requirementWorkstreams = await prisma.requirementWorkstream.findMany()
    * ```
    */
  get requirementWorkstream(): Prisma.RequirementWorkstreamDelegate<ExtArgs>;

  /**
   * `prisma.document`: Exposes CRUD operations for the **Document** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Documents
    * const documents = await prisma.document.findMany()
    * ```
    */
  get document(): Prisma.DocumentDelegate<ExtArgs>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError
  export import NotFoundError = runtime.NotFoundError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics 
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Tenant: 'Tenant',
    TenantConnection: 'TenantConnection',
    User: 'User',
    AuditLog: 'AuditLog',
    Regulation: 'Regulation',
    Requirement: 'Requirement',
    RegulationCountry: 'RegulationCountry',
    Workstream: 'Workstream',
    RequirementWorkstream: 'RequirementWorkstream',
    Document: 'Document'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "tenant" | "tenantConnection" | "user" | "auditLog" | "regulation" | "requirement" | "regulationCountry" | "workstream" | "requirementWorkstream" | "document"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Tenant: {
        payload: Prisma.$TenantPayload<ExtArgs>
        fields: Prisma.TenantFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TenantFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TenantPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TenantFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TenantPayload>
          }
          findFirst: {
            args: Prisma.TenantFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TenantPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TenantFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TenantPayload>
          }
          findMany: {
            args: Prisma.TenantFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TenantPayload>[]
          }
          create: {
            args: Prisma.TenantCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TenantPayload>
          }
          createMany: {
            args: Prisma.TenantCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TenantCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TenantPayload>[]
          }
          delete: {
            args: Prisma.TenantDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TenantPayload>
          }
          update: {
            args: Prisma.TenantUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TenantPayload>
          }
          deleteMany: {
            args: Prisma.TenantDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TenantUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.TenantUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TenantPayload>
          }
          aggregate: {
            args: Prisma.TenantAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTenant>
          }
          groupBy: {
            args: Prisma.TenantGroupByArgs<ExtArgs>
            result: $Utils.Optional<TenantGroupByOutputType>[]
          }
          count: {
            args: Prisma.TenantCountArgs<ExtArgs>
            result: $Utils.Optional<TenantCountAggregateOutputType> | number
          }
        }
      }
      TenantConnection: {
        payload: Prisma.$TenantConnectionPayload<ExtArgs>
        fields: Prisma.TenantConnectionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TenantConnectionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TenantConnectionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TenantConnectionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TenantConnectionPayload>
          }
          findFirst: {
            args: Prisma.TenantConnectionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TenantConnectionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TenantConnectionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TenantConnectionPayload>
          }
          findMany: {
            args: Prisma.TenantConnectionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TenantConnectionPayload>[]
          }
          create: {
            args: Prisma.TenantConnectionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TenantConnectionPayload>
          }
          createMany: {
            args: Prisma.TenantConnectionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TenantConnectionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TenantConnectionPayload>[]
          }
          delete: {
            args: Prisma.TenantConnectionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TenantConnectionPayload>
          }
          update: {
            args: Prisma.TenantConnectionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TenantConnectionPayload>
          }
          deleteMany: {
            args: Prisma.TenantConnectionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TenantConnectionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.TenantConnectionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TenantConnectionPayload>
          }
          aggregate: {
            args: Prisma.TenantConnectionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTenantConnection>
          }
          groupBy: {
            args: Prisma.TenantConnectionGroupByArgs<ExtArgs>
            result: $Utils.Optional<TenantConnectionGroupByOutputType>[]
          }
          count: {
            args: Prisma.TenantConnectionCountArgs<ExtArgs>
            result: $Utils.Optional<TenantConnectionCountAggregateOutputType> | number
          }
        }
      }
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      AuditLog: {
        payload: Prisma.$AuditLogPayload<ExtArgs>
        fields: Prisma.AuditLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AuditLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AuditLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          findFirst: {
            args: Prisma.AuditLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AuditLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          findMany: {
            args: Prisma.AuditLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          create: {
            args: Prisma.AuditLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          createMany: {
            args: Prisma.AuditLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AuditLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          delete: {
            args: Prisma.AuditLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          update: {
            args: Prisma.AuditLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          deleteMany: {
            args: Prisma.AuditLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AuditLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.AuditLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          aggregate: {
            args: Prisma.AuditLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAuditLog>
          }
          groupBy: {
            args: Prisma.AuditLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<AuditLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.AuditLogCountArgs<ExtArgs>
            result: $Utils.Optional<AuditLogCountAggregateOutputType> | number
          }
        }
      }
      Regulation: {
        payload: Prisma.$RegulationPayload<ExtArgs>
        fields: Prisma.RegulationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RegulationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegulationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RegulationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegulationPayload>
          }
          findFirst: {
            args: Prisma.RegulationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegulationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RegulationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegulationPayload>
          }
          findMany: {
            args: Prisma.RegulationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegulationPayload>[]
          }
          create: {
            args: Prisma.RegulationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegulationPayload>
          }
          createMany: {
            args: Prisma.RegulationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RegulationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegulationPayload>[]
          }
          delete: {
            args: Prisma.RegulationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegulationPayload>
          }
          update: {
            args: Prisma.RegulationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegulationPayload>
          }
          deleteMany: {
            args: Prisma.RegulationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RegulationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.RegulationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegulationPayload>
          }
          aggregate: {
            args: Prisma.RegulationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRegulation>
          }
          groupBy: {
            args: Prisma.RegulationGroupByArgs<ExtArgs>
            result: $Utils.Optional<RegulationGroupByOutputType>[]
          }
          count: {
            args: Prisma.RegulationCountArgs<ExtArgs>
            result: $Utils.Optional<RegulationCountAggregateOutputType> | number
          }
        }
      }
      Requirement: {
        payload: Prisma.$RequirementPayload<ExtArgs>
        fields: Prisma.RequirementFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RequirementFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequirementPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RequirementFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequirementPayload>
          }
          findFirst: {
            args: Prisma.RequirementFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequirementPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RequirementFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequirementPayload>
          }
          findMany: {
            args: Prisma.RequirementFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequirementPayload>[]
          }
          create: {
            args: Prisma.RequirementCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequirementPayload>
          }
          createMany: {
            args: Prisma.RequirementCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RequirementCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequirementPayload>[]
          }
          delete: {
            args: Prisma.RequirementDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequirementPayload>
          }
          update: {
            args: Prisma.RequirementUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequirementPayload>
          }
          deleteMany: {
            args: Prisma.RequirementDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RequirementUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.RequirementUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequirementPayload>
          }
          aggregate: {
            args: Prisma.RequirementAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRequirement>
          }
          groupBy: {
            args: Prisma.RequirementGroupByArgs<ExtArgs>
            result: $Utils.Optional<RequirementGroupByOutputType>[]
          }
          count: {
            args: Prisma.RequirementCountArgs<ExtArgs>
            result: $Utils.Optional<RequirementCountAggregateOutputType> | number
          }
        }
      }
      RegulationCountry: {
        payload: Prisma.$RegulationCountryPayload<ExtArgs>
        fields: Prisma.RegulationCountryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RegulationCountryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegulationCountryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RegulationCountryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegulationCountryPayload>
          }
          findFirst: {
            args: Prisma.RegulationCountryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegulationCountryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RegulationCountryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegulationCountryPayload>
          }
          findMany: {
            args: Prisma.RegulationCountryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegulationCountryPayload>[]
          }
          create: {
            args: Prisma.RegulationCountryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegulationCountryPayload>
          }
          createMany: {
            args: Prisma.RegulationCountryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RegulationCountryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegulationCountryPayload>[]
          }
          delete: {
            args: Prisma.RegulationCountryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegulationCountryPayload>
          }
          update: {
            args: Prisma.RegulationCountryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegulationCountryPayload>
          }
          deleteMany: {
            args: Prisma.RegulationCountryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RegulationCountryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.RegulationCountryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegulationCountryPayload>
          }
          aggregate: {
            args: Prisma.RegulationCountryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRegulationCountry>
          }
          groupBy: {
            args: Prisma.RegulationCountryGroupByArgs<ExtArgs>
            result: $Utils.Optional<RegulationCountryGroupByOutputType>[]
          }
          count: {
            args: Prisma.RegulationCountryCountArgs<ExtArgs>
            result: $Utils.Optional<RegulationCountryCountAggregateOutputType> | number
          }
        }
      }
      Workstream: {
        payload: Prisma.$WorkstreamPayload<ExtArgs>
        fields: Prisma.WorkstreamFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WorkstreamFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WorkstreamPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WorkstreamFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WorkstreamPayload>
          }
          findFirst: {
            args: Prisma.WorkstreamFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WorkstreamPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WorkstreamFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WorkstreamPayload>
          }
          findMany: {
            args: Prisma.WorkstreamFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WorkstreamPayload>[]
          }
          create: {
            args: Prisma.WorkstreamCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WorkstreamPayload>
          }
          createMany: {
            args: Prisma.WorkstreamCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WorkstreamCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WorkstreamPayload>[]
          }
          delete: {
            args: Prisma.WorkstreamDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WorkstreamPayload>
          }
          update: {
            args: Prisma.WorkstreamUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WorkstreamPayload>
          }
          deleteMany: {
            args: Prisma.WorkstreamDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WorkstreamUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.WorkstreamUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WorkstreamPayload>
          }
          aggregate: {
            args: Prisma.WorkstreamAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWorkstream>
          }
          groupBy: {
            args: Prisma.WorkstreamGroupByArgs<ExtArgs>
            result: $Utils.Optional<WorkstreamGroupByOutputType>[]
          }
          count: {
            args: Prisma.WorkstreamCountArgs<ExtArgs>
            result: $Utils.Optional<WorkstreamCountAggregateOutputType> | number
          }
        }
      }
      RequirementWorkstream: {
        payload: Prisma.$RequirementWorkstreamPayload<ExtArgs>
        fields: Prisma.RequirementWorkstreamFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RequirementWorkstreamFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequirementWorkstreamPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RequirementWorkstreamFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequirementWorkstreamPayload>
          }
          findFirst: {
            args: Prisma.RequirementWorkstreamFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequirementWorkstreamPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RequirementWorkstreamFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequirementWorkstreamPayload>
          }
          findMany: {
            args: Prisma.RequirementWorkstreamFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequirementWorkstreamPayload>[]
          }
          create: {
            args: Prisma.RequirementWorkstreamCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequirementWorkstreamPayload>
          }
          createMany: {
            args: Prisma.RequirementWorkstreamCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RequirementWorkstreamCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequirementWorkstreamPayload>[]
          }
          delete: {
            args: Prisma.RequirementWorkstreamDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequirementWorkstreamPayload>
          }
          update: {
            args: Prisma.RequirementWorkstreamUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequirementWorkstreamPayload>
          }
          deleteMany: {
            args: Prisma.RequirementWorkstreamDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RequirementWorkstreamUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.RequirementWorkstreamUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequirementWorkstreamPayload>
          }
          aggregate: {
            args: Prisma.RequirementWorkstreamAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRequirementWorkstream>
          }
          groupBy: {
            args: Prisma.RequirementWorkstreamGroupByArgs<ExtArgs>
            result: $Utils.Optional<RequirementWorkstreamGroupByOutputType>[]
          }
          count: {
            args: Prisma.RequirementWorkstreamCountArgs<ExtArgs>
            result: $Utils.Optional<RequirementWorkstreamCountAggregateOutputType> | number
          }
        }
      }
      Document: {
        payload: Prisma.$DocumentPayload<ExtArgs>
        fields: Prisma.DocumentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DocumentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DocumentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          findFirst: {
            args: Prisma.DocumentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DocumentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          findMany: {
            args: Prisma.DocumentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>[]
          }
          create: {
            args: Prisma.DocumentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          createMany: {
            args: Prisma.DocumentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DocumentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>[]
          }
          delete: {
            args: Prisma.DocumentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          update: {
            args: Prisma.DocumentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          deleteMany: {
            args: Prisma.DocumentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DocumentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.DocumentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          aggregate: {
            args: Prisma.DocumentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDocument>
          }
          groupBy: {
            args: Prisma.DocumentGroupByArgs<ExtArgs>
            result: $Utils.Optional<DocumentGroupByOutputType>[]
          }
          count: {
            args: Prisma.DocumentCountArgs<ExtArgs>
            result: $Utils.Optional<DocumentCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type TenantCountOutputType
   */

  export type TenantCountOutputType = {
    users: number
    auditLogs: number
    documents: number
  }

  export type TenantCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | TenantCountOutputTypeCountUsersArgs
    auditLogs?: boolean | TenantCountOutputTypeCountAuditLogsArgs
    documents?: boolean | TenantCountOutputTypeCountDocumentsArgs
  }

  // Custom InputTypes
  /**
   * TenantCountOutputType without action
   */
  export type TenantCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TenantCountOutputType
     */
    select?: TenantCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TenantCountOutputType without action
   */
  export type TenantCountOutputTypeCountUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }

  /**
   * TenantCountOutputType without action
   */
  export type TenantCountOutputTypeCountAuditLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuditLogWhereInput
  }

  /**
   * TenantCountOutputType without action
   */
  export type TenantCountOutputTypeCountDocumentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DocumentWhereInput
  }


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    auditLogs: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    auditLogs?: boolean | UserCountOutputTypeCountAuditLogsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountAuditLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuditLogWhereInput
  }


  /**
   * Count Type RegulationCountOutputType
   */

  export type RegulationCountOutputType = {
    requirements: number
    countries: number
  }

  export type RegulationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    requirements?: boolean | RegulationCountOutputTypeCountRequirementsArgs
    countries?: boolean | RegulationCountOutputTypeCountCountriesArgs
  }

  // Custom InputTypes
  /**
   * RegulationCountOutputType without action
   */
  export type RegulationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegulationCountOutputType
     */
    select?: RegulationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RegulationCountOutputType without action
   */
  export type RegulationCountOutputTypeCountRequirementsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RequirementWhereInput
  }

  /**
   * RegulationCountOutputType without action
   */
  export type RegulationCountOutputTypeCountCountriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RegulationCountryWhereInput
  }


  /**
   * Count Type RequirementCountOutputType
   */

  export type RequirementCountOutputType = {
    workstreams: number
  }

  export type RequirementCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    workstreams?: boolean | RequirementCountOutputTypeCountWorkstreamsArgs
  }

  // Custom InputTypes
  /**
   * RequirementCountOutputType without action
   */
  export type RequirementCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequirementCountOutputType
     */
    select?: RequirementCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RequirementCountOutputType without action
   */
  export type RequirementCountOutputTypeCountWorkstreamsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RequirementWorkstreamWhereInput
  }


  /**
   * Count Type WorkstreamCountOutputType
   */

  export type WorkstreamCountOutputType = {
    requirementMappings: number
  }

  export type WorkstreamCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    requirementMappings?: boolean | WorkstreamCountOutputTypeCountRequirementMappingsArgs
  }

  // Custom InputTypes
  /**
   * WorkstreamCountOutputType without action
   */
  export type WorkstreamCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WorkstreamCountOutputType
     */
    select?: WorkstreamCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * WorkstreamCountOutputType without action
   */
  export type WorkstreamCountOutputTypeCountRequirementMappingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RequirementWorkstreamWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Tenant
   */

  export type AggregateTenant = {
    _count: TenantCountAggregateOutputType | null
    _min: TenantMinAggregateOutputType | null
    _max: TenantMaxAggregateOutputType | null
  }

  export type TenantMinAggregateOutputType = {
    id: string | null
    name: string | null
    tenantType: string | null
    plan: string | null
    status: string | null
    region: string | null
    createdAt: Date | null
  }

  export type TenantMaxAggregateOutputType = {
    id: string | null
    name: string | null
    tenantType: string | null
    plan: string | null
    status: string | null
    region: string | null
    createdAt: Date | null
  }

  export type TenantCountAggregateOutputType = {
    id: number
    name: number
    tenantType: number
    plan: number
    status: number
    region: number
    createdAt: number
    _all: number
  }


  export type TenantMinAggregateInputType = {
    id?: true
    name?: true
    tenantType?: true
    plan?: true
    status?: true
    region?: true
    createdAt?: true
  }

  export type TenantMaxAggregateInputType = {
    id?: true
    name?: true
    tenantType?: true
    plan?: true
    status?: true
    region?: true
    createdAt?: true
  }

  export type TenantCountAggregateInputType = {
    id?: true
    name?: true
    tenantType?: true
    plan?: true
    status?: true
    region?: true
    createdAt?: true
    _all?: true
  }

  export type TenantAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Tenant to aggregate.
     */
    where?: TenantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tenants to fetch.
     */
    orderBy?: TenantOrderByWithRelationInput | TenantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TenantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tenants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tenants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Tenants
    **/
    _count?: true | TenantCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TenantMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TenantMaxAggregateInputType
  }

  export type GetTenantAggregateType<T extends TenantAggregateArgs> = {
        [P in keyof T & keyof AggregateTenant]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTenant[P]>
      : GetScalarType<T[P], AggregateTenant[P]>
  }




  export type TenantGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TenantWhereInput
    orderBy?: TenantOrderByWithAggregationInput | TenantOrderByWithAggregationInput[]
    by: TenantScalarFieldEnum[] | TenantScalarFieldEnum
    having?: TenantScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TenantCountAggregateInputType | true
    _min?: TenantMinAggregateInputType
    _max?: TenantMaxAggregateInputType
  }

  export type TenantGroupByOutputType = {
    id: string
    name: string
    tenantType: string
    plan: string | null
    status: string
    region: string | null
    createdAt: Date
    _count: TenantCountAggregateOutputType | null
    _min: TenantMinAggregateOutputType | null
    _max: TenantMaxAggregateOutputType | null
  }

  type GetTenantGroupByPayload<T extends TenantGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TenantGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TenantGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TenantGroupByOutputType[P]>
            : GetScalarType<T[P], TenantGroupByOutputType[P]>
        }
      >
    >


  export type TenantSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    tenantType?: boolean
    plan?: boolean
    status?: boolean
    region?: boolean
    createdAt?: boolean
    connection?: boolean | Tenant$connectionArgs<ExtArgs>
    users?: boolean | Tenant$usersArgs<ExtArgs>
    auditLogs?: boolean | Tenant$auditLogsArgs<ExtArgs>
    documents?: boolean | Tenant$documentsArgs<ExtArgs>
    _count?: boolean | TenantCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tenant"]>

  export type TenantSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    tenantType?: boolean
    plan?: boolean
    status?: boolean
    region?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["tenant"]>

  export type TenantSelectScalar = {
    id?: boolean
    name?: boolean
    tenantType?: boolean
    plan?: boolean
    status?: boolean
    region?: boolean
    createdAt?: boolean
  }

  export type TenantInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    connection?: boolean | Tenant$connectionArgs<ExtArgs>
    users?: boolean | Tenant$usersArgs<ExtArgs>
    auditLogs?: boolean | Tenant$auditLogsArgs<ExtArgs>
    documents?: boolean | Tenant$documentsArgs<ExtArgs>
    _count?: boolean | TenantCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TenantIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $TenantPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Tenant"
    objects: {
      connection: Prisma.$TenantConnectionPayload<ExtArgs> | null
      users: Prisma.$UserPayload<ExtArgs>[]
      auditLogs: Prisma.$AuditLogPayload<ExtArgs>[]
      documents: Prisma.$DocumentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      tenantType: string
      plan: string | null
      status: string
      region: string | null
      createdAt: Date
    }, ExtArgs["result"]["tenant"]>
    composites: {}
  }

  type TenantGetPayload<S extends boolean | null | undefined | TenantDefaultArgs> = $Result.GetResult<Prisma.$TenantPayload, S>

  type TenantCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<TenantFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: TenantCountAggregateInputType | true
    }

  export interface TenantDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Tenant'], meta: { name: 'Tenant' } }
    /**
     * Find zero or one Tenant that matches the filter.
     * @param {TenantFindUniqueArgs} args - Arguments to find a Tenant
     * @example
     * // Get one Tenant
     * const tenant = await prisma.tenant.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TenantFindUniqueArgs>(args: SelectSubset<T, TenantFindUniqueArgs<ExtArgs>>): Prisma__TenantClient<$Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Tenant that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {TenantFindUniqueOrThrowArgs} args - Arguments to find a Tenant
     * @example
     * // Get one Tenant
     * const tenant = await prisma.tenant.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TenantFindUniqueOrThrowArgs>(args: SelectSubset<T, TenantFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TenantClient<$Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Tenant that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantFindFirstArgs} args - Arguments to find a Tenant
     * @example
     * // Get one Tenant
     * const tenant = await prisma.tenant.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TenantFindFirstArgs>(args?: SelectSubset<T, TenantFindFirstArgs<ExtArgs>>): Prisma__TenantClient<$Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Tenant that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantFindFirstOrThrowArgs} args - Arguments to find a Tenant
     * @example
     * // Get one Tenant
     * const tenant = await prisma.tenant.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TenantFindFirstOrThrowArgs>(args?: SelectSubset<T, TenantFindFirstOrThrowArgs<ExtArgs>>): Prisma__TenantClient<$Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Tenants that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Tenants
     * const tenants = await prisma.tenant.findMany()
     * 
     * // Get first 10 Tenants
     * const tenants = await prisma.tenant.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const tenantWithIdOnly = await prisma.tenant.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TenantFindManyArgs>(args?: SelectSubset<T, TenantFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Tenant.
     * @param {TenantCreateArgs} args - Arguments to create a Tenant.
     * @example
     * // Create one Tenant
     * const Tenant = await prisma.tenant.create({
     *   data: {
     *     // ... data to create a Tenant
     *   }
     * })
     * 
     */
    create<T extends TenantCreateArgs>(args: SelectSubset<T, TenantCreateArgs<ExtArgs>>): Prisma__TenantClient<$Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Tenants.
     * @param {TenantCreateManyArgs} args - Arguments to create many Tenants.
     * @example
     * // Create many Tenants
     * const tenant = await prisma.tenant.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TenantCreateManyArgs>(args?: SelectSubset<T, TenantCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Tenants and returns the data saved in the database.
     * @param {TenantCreateManyAndReturnArgs} args - Arguments to create many Tenants.
     * @example
     * // Create many Tenants
     * const tenant = await prisma.tenant.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Tenants and only return the `id`
     * const tenantWithIdOnly = await prisma.tenant.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TenantCreateManyAndReturnArgs>(args?: SelectSubset<T, TenantCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Tenant.
     * @param {TenantDeleteArgs} args - Arguments to delete one Tenant.
     * @example
     * // Delete one Tenant
     * const Tenant = await prisma.tenant.delete({
     *   where: {
     *     // ... filter to delete one Tenant
     *   }
     * })
     * 
     */
    delete<T extends TenantDeleteArgs>(args: SelectSubset<T, TenantDeleteArgs<ExtArgs>>): Prisma__TenantClient<$Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Tenant.
     * @param {TenantUpdateArgs} args - Arguments to update one Tenant.
     * @example
     * // Update one Tenant
     * const tenant = await prisma.tenant.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TenantUpdateArgs>(args: SelectSubset<T, TenantUpdateArgs<ExtArgs>>): Prisma__TenantClient<$Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Tenants.
     * @param {TenantDeleteManyArgs} args - Arguments to filter Tenants to delete.
     * @example
     * // Delete a few Tenants
     * const { count } = await prisma.tenant.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TenantDeleteManyArgs>(args?: SelectSubset<T, TenantDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tenants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Tenants
     * const tenant = await prisma.tenant.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TenantUpdateManyArgs>(args: SelectSubset<T, TenantUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Tenant.
     * @param {TenantUpsertArgs} args - Arguments to update or create a Tenant.
     * @example
     * // Update or create a Tenant
     * const tenant = await prisma.tenant.upsert({
     *   create: {
     *     // ... data to create a Tenant
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Tenant we want to update
     *   }
     * })
     */
    upsert<T extends TenantUpsertArgs>(args: SelectSubset<T, TenantUpsertArgs<ExtArgs>>): Prisma__TenantClient<$Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Tenants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantCountArgs} args - Arguments to filter Tenants to count.
     * @example
     * // Count the number of Tenants
     * const count = await prisma.tenant.count({
     *   where: {
     *     // ... the filter for the Tenants we want to count
     *   }
     * })
    **/
    count<T extends TenantCountArgs>(
      args?: Subset<T, TenantCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TenantCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Tenant.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TenantAggregateArgs>(args: Subset<T, TenantAggregateArgs>): Prisma.PrismaPromise<GetTenantAggregateType<T>>

    /**
     * Group by Tenant.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TenantGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TenantGroupByArgs['orderBy'] }
        : { orderBy?: TenantGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TenantGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTenantGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Tenant model
   */
  readonly fields: TenantFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Tenant.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TenantClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    connection<T extends Tenant$connectionArgs<ExtArgs> = {}>(args?: Subset<T, Tenant$connectionArgs<ExtArgs>>): Prisma__TenantConnectionClient<$Result.GetResult<Prisma.$TenantConnectionPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    users<T extends Tenant$usersArgs<ExtArgs> = {}>(args?: Subset<T, Tenant$usersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany"> | Null>
    auditLogs<T extends Tenant$auditLogsArgs<ExtArgs> = {}>(args?: Subset<T, Tenant$auditLogsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findMany"> | Null>
    documents<T extends Tenant$documentsArgs<ExtArgs> = {}>(args?: Subset<T, Tenant$documentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Tenant model
   */ 
  interface TenantFieldRefs {
    readonly id: FieldRef<"Tenant", 'String'>
    readonly name: FieldRef<"Tenant", 'String'>
    readonly tenantType: FieldRef<"Tenant", 'String'>
    readonly plan: FieldRef<"Tenant", 'String'>
    readonly status: FieldRef<"Tenant", 'String'>
    readonly region: FieldRef<"Tenant", 'String'>
    readonly createdAt: FieldRef<"Tenant", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Tenant findUnique
   */
  export type TenantFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: TenantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantInclude<ExtArgs> | null
    /**
     * Filter, which Tenant to fetch.
     */
    where: TenantWhereUniqueInput
  }

  /**
   * Tenant findUniqueOrThrow
   */
  export type TenantFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: TenantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantInclude<ExtArgs> | null
    /**
     * Filter, which Tenant to fetch.
     */
    where: TenantWhereUniqueInput
  }

  /**
   * Tenant findFirst
   */
  export type TenantFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: TenantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantInclude<ExtArgs> | null
    /**
     * Filter, which Tenant to fetch.
     */
    where?: TenantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tenants to fetch.
     */
    orderBy?: TenantOrderByWithRelationInput | TenantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Tenants.
     */
    cursor?: TenantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tenants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tenants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tenants.
     */
    distinct?: TenantScalarFieldEnum | TenantScalarFieldEnum[]
  }

  /**
   * Tenant findFirstOrThrow
   */
  export type TenantFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: TenantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantInclude<ExtArgs> | null
    /**
     * Filter, which Tenant to fetch.
     */
    where?: TenantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tenants to fetch.
     */
    orderBy?: TenantOrderByWithRelationInput | TenantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Tenants.
     */
    cursor?: TenantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tenants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tenants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tenants.
     */
    distinct?: TenantScalarFieldEnum | TenantScalarFieldEnum[]
  }

  /**
   * Tenant findMany
   */
  export type TenantFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: TenantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantInclude<ExtArgs> | null
    /**
     * Filter, which Tenants to fetch.
     */
    where?: TenantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tenants to fetch.
     */
    orderBy?: TenantOrderByWithRelationInput | TenantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Tenants.
     */
    cursor?: TenantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tenants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tenants.
     */
    skip?: number
    distinct?: TenantScalarFieldEnum | TenantScalarFieldEnum[]
  }

  /**
   * Tenant create
   */
  export type TenantCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: TenantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantInclude<ExtArgs> | null
    /**
     * The data needed to create a Tenant.
     */
    data: XOR<TenantCreateInput, TenantUncheckedCreateInput>
  }

  /**
   * Tenant createMany
   */
  export type TenantCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Tenants.
     */
    data: TenantCreateManyInput | TenantCreateManyInput[]
  }

  /**
   * Tenant createManyAndReturn
   */
  export type TenantCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: TenantSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Tenants.
     */
    data: TenantCreateManyInput | TenantCreateManyInput[]
  }

  /**
   * Tenant update
   */
  export type TenantUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: TenantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantInclude<ExtArgs> | null
    /**
     * The data needed to update a Tenant.
     */
    data: XOR<TenantUpdateInput, TenantUncheckedUpdateInput>
    /**
     * Choose, which Tenant to update.
     */
    where: TenantWhereUniqueInput
  }

  /**
   * Tenant updateMany
   */
  export type TenantUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Tenants.
     */
    data: XOR<TenantUpdateManyMutationInput, TenantUncheckedUpdateManyInput>
    /**
     * Filter which Tenants to update
     */
    where?: TenantWhereInput
  }

  /**
   * Tenant upsert
   */
  export type TenantUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: TenantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantInclude<ExtArgs> | null
    /**
     * The filter to search for the Tenant to update in case it exists.
     */
    where: TenantWhereUniqueInput
    /**
     * In case the Tenant found by the `where` argument doesn't exist, create a new Tenant with this data.
     */
    create: XOR<TenantCreateInput, TenantUncheckedCreateInput>
    /**
     * In case the Tenant was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TenantUpdateInput, TenantUncheckedUpdateInput>
  }

  /**
   * Tenant delete
   */
  export type TenantDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: TenantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantInclude<ExtArgs> | null
    /**
     * Filter which Tenant to delete.
     */
    where: TenantWhereUniqueInput
  }

  /**
   * Tenant deleteMany
   */
  export type TenantDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Tenants to delete
     */
    where?: TenantWhereInput
  }

  /**
   * Tenant.connection
   */
  export type Tenant$connectionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TenantConnection
     */
    select?: TenantConnectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantConnectionInclude<ExtArgs> | null
    where?: TenantConnectionWhereInput
  }

  /**
   * Tenant.users
   */
  export type Tenant$usersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * Tenant.auditLogs
   */
  export type Tenant$auditLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    where?: AuditLogWhereInput
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    cursor?: AuditLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * Tenant.documents
   */
  export type Tenant$documentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    where?: DocumentWhereInput
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    cursor?: DocumentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DocumentScalarFieldEnum | DocumentScalarFieldEnum[]
  }

  /**
   * Tenant without action
   */
  export type TenantDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: TenantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantInclude<ExtArgs> | null
  }


  /**
   * Model TenantConnection
   */

  export type AggregateTenantConnection = {
    _count: TenantConnectionCountAggregateOutputType | null
    _min: TenantConnectionMinAggregateOutputType | null
    _max: TenantConnectionMaxAggregateOutputType | null
  }

  export type TenantConnectionMinAggregateOutputType = {
    tenantId: string | null
    dbMode: string | null
    dbHost: string | null
    dbName: string | null
    secretReference: string | null
    createdAt: Date | null
  }

  export type TenantConnectionMaxAggregateOutputType = {
    tenantId: string | null
    dbMode: string | null
    dbHost: string | null
    dbName: string | null
    secretReference: string | null
    createdAt: Date | null
  }

  export type TenantConnectionCountAggregateOutputType = {
    tenantId: number
    dbMode: number
    dbHost: number
    dbName: number
    secretReference: number
    createdAt: number
    _all: number
  }


  export type TenantConnectionMinAggregateInputType = {
    tenantId?: true
    dbMode?: true
    dbHost?: true
    dbName?: true
    secretReference?: true
    createdAt?: true
  }

  export type TenantConnectionMaxAggregateInputType = {
    tenantId?: true
    dbMode?: true
    dbHost?: true
    dbName?: true
    secretReference?: true
    createdAt?: true
  }

  export type TenantConnectionCountAggregateInputType = {
    tenantId?: true
    dbMode?: true
    dbHost?: true
    dbName?: true
    secretReference?: true
    createdAt?: true
    _all?: true
  }

  export type TenantConnectionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TenantConnection to aggregate.
     */
    where?: TenantConnectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TenantConnections to fetch.
     */
    orderBy?: TenantConnectionOrderByWithRelationInput | TenantConnectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TenantConnectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TenantConnections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TenantConnections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TenantConnections
    **/
    _count?: true | TenantConnectionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TenantConnectionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TenantConnectionMaxAggregateInputType
  }

  export type GetTenantConnectionAggregateType<T extends TenantConnectionAggregateArgs> = {
        [P in keyof T & keyof AggregateTenantConnection]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTenantConnection[P]>
      : GetScalarType<T[P], AggregateTenantConnection[P]>
  }




  export type TenantConnectionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TenantConnectionWhereInput
    orderBy?: TenantConnectionOrderByWithAggregationInput | TenantConnectionOrderByWithAggregationInput[]
    by: TenantConnectionScalarFieldEnum[] | TenantConnectionScalarFieldEnum
    having?: TenantConnectionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TenantConnectionCountAggregateInputType | true
    _min?: TenantConnectionMinAggregateInputType
    _max?: TenantConnectionMaxAggregateInputType
  }

  export type TenantConnectionGroupByOutputType = {
    tenantId: string
    dbMode: string
    dbHost: string | null
    dbName: string | null
    secretReference: string | null
    createdAt: Date
    _count: TenantConnectionCountAggregateOutputType | null
    _min: TenantConnectionMinAggregateOutputType | null
    _max: TenantConnectionMaxAggregateOutputType | null
  }

  type GetTenantConnectionGroupByPayload<T extends TenantConnectionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TenantConnectionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TenantConnectionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TenantConnectionGroupByOutputType[P]>
            : GetScalarType<T[P], TenantConnectionGroupByOutputType[P]>
        }
      >
    >


  export type TenantConnectionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    tenantId?: boolean
    dbMode?: boolean
    dbHost?: boolean
    dbName?: boolean
    secretReference?: boolean
    createdAt?: boolean
    tenant?: boolean | TenantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tenantConnection"]>

  export type TenantConnectionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    tenantId?: boolean
    dbMode?: boolean
    dbHost?: boolean
    dbName?: boolean
    secretReference?: boolean
    createdAt?: boolean
    tenant?: boolean | TenantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tenantConnection"]>

  export type TenantConnectionSelectScalar = {
    tenantId?: boolean
    dbMode?: boolean
    dbHost?: boolean
    dbName?: boolean
    secretReference?: boolean
    createdAt?: boolean
  }

  export type TenantConnectionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tenant?: boolean | TenantDefaultArgs<ExtArgs>
  }
  export type TenantConnectionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tenant?: boolean | TenantDefaultArgs<ExtArgs>
  }

  export type $TenantConnectionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TenantConnection"
    objects: {
      tenant: Prisma.$TenantPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      tenantId: string
      dbMode: string
      dbHost: string | null
      dbName: string | null
      secretReference: string | null
      createdAt: Date
    }, ExtArgs["result"]["tenantConnection"]>
    composites: {}
  }

  type TenantConnectionGetPayload<S extends boolean | null | undefined | TenantConnectionDefaultArgs> = $Result.GetResult<Prisma.$TenantConnectionPayload, S>

  type TenantConnectionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<TenantConnectionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: TenantConnectionCountAggregateInputType | true
    }

  export interface TenantConnectionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TenantConnection'], meta: { name: 'TenantConnection' } }
    /**
     * Find zero or one TenantConnection that matches the filter.
     * @param {TenantConnectionFindUniqueArgs} args - Arguments to find a TenantConnection
     * @example
     * // Get one TenantConnection
     * const tenantConnection = await prisma.tenantConnection.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TenantConnectionFindUniqueArgs>(args: SelectSubset<T, TenantConnectionFindUniqueArgs<ExtArgs>>): Prisma__TenantConnectionClient<$Result.GetResult<Prisma.$TenantConnectionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one TenantConnection that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {TenantConnectionFindUniqueOrThrowArgs} args - Arguments to find a TenantConnection
     * @example
     * // Get one TenantConnection
     * const tenantConnection = await prisma.tenantConnection.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TenantConnectionFindUniqueOrThrowArgs>(args: SelectSubset<T, TenantConnectionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TenantConnectionClient<$Result.GetResult<Prisma.$TenantConnectionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first TenantConnection that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantConnectionFindFirstArgs} args - Arguments to find a TenantConnection
     * @example
     * // Get one TenantConnection
     * const tenantConnection = await prisma.tenantConnection.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TenantConnectionFindFirstArgs>(args?: SelectSubset<T, TenantConnectionFindFirstArgs<ExtArgs>>): Prisma__TenantConnectionClient<$Result.GetResult<Prisma.$TenantConnectionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first TenantConnection that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantConnectionFindFirstOrThrowArgs} args - Arguments to find a TenantConnection
     * @example
     * // Get one TenantConnection
     * const tenantConnection = await prisma.tenantConnection.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TenantConnectionFindFirstOrThrowArgs>(args?: SelectSubset<T, TenantConnectionFindFirstOrThrowArgs<ExtArgs>>): Prisma__TenantConnectionClient<$Result.GetResult<Prisma.$TenantConnectionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more TenantConnections that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantConnectionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TenantConnections
     * const tenantConnections = await prisma.tenantConnection.findMany()
     * 
     * // Get first 10 TenantConnections
     * const tenantConnections = await prisma.tenantConnection.findMany({ take: 10 })
     * 
     * // Only select the `tenantId`
     * const tenantConnectionWithTenantIdOnly = await prisma.tenantConnection.findMany({ select: { tenantId: true } })
     * 
     */
    findMany<T extends TenantConnectionFindManyArgs>(args?: SelectSubset<T, TenantConnectionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TenantConnectionPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a TenantConnection.
     * @param {TenantConnectionCreateArgs} args - Arguments to create a TenantConnection.
     * @example
     * // Create one TenantConnection
     * const TenantConnection = await prisma.tenantConnection.create({
     *   data: {
     *     // ... data to create a TenantConnection
     *   }
     * })
     * 
     */
    create<T extends TenantConnectionCreateArgs>(args: SelectSubset<T, TenantConnectionCreateArgs<ExtArgs>>): Prisma__TenantConnectionClient<$Result.GetResult<Prisma.$TenantConnectionPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many TenantConnections.
     * @param {TenantConnectionCreateManyArgs} args - Arguments to create many TenantConnections.
     * @example
     * // Create many TenantConnections
     * const tenantConnection = await prisma.tenantConnection.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TenantConnectionCreateManyArgs>(args?: SelectSubset<T, TenantConnectionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TenantConnections and returns the data saved in the database.
     * @param {TenantConnectionCreateManyAndReturnArgs} args - Arguments to create many TenantConnections.
     * @example
     * // Create many TenantConnections
     * const tenantConnection = await prisma.tenantConnection.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TenantConnections and only return the `tenantId`
     * const tenantConnectionWithTenantIdOnly = await prisma.tenantConnection.createManyAndReturn({ 
     *   select: { tenantId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TenantConnectionCreateManyAndReturnArgs>(args?: SelectSubset<T, TenantConnectionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TenantConnectionPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a TenantConnection.
     * @param {TenantConnectionDeleteArgs} args - Arguments to delete one TenantConnection.
     * @example
     * // Delete one TenantConnection
     * const TenantConnection = await prisma.tenantConnection.delete({
     *   where: {
     *     // ... filter to delete one TenantConnection
     *   }
     * })
     * 
     */
    delete<T extends TenantConnectionDeleteArgs>(args: SelectSubset<T, TenantConnectionDeleteArgs<ExtArgs>>): Prisma__TenantConnectionClient<$Result.GetResult<Prisma.$TenantConnectionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one TenantConnection.
     * @param {TenantConnectionUpdateArgs} args - Arguments to update one TenantConnection.
     * @example
     * // Update one TenantConnection
     * const tenantConnection = await prisma.tenantConnection.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TenantConnectionUpdateArgs>(args: SelectSubset<T, TenantConnectionUpdateArgs<ExtArgs>>): Prisma__TenantConnectionClient<$Result.GetResult<Prisma.$TenantConnectionPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more TenantConnections.
     * @param {TenantConnectionDeleteManyArgs} args - Arguments to filter TenantConnections to delete.
     * @example
     * // Delete a few TenantConnections
     * const { count } = await prisma.tenantConnection.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TenantConnectionDeleteManyArgs>(args?: SelectSubset<T, TenantConnectionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TenantConnections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantConnectionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TenantConnections
     * const tenantConnection = await prisma.tenantConnection.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TenantConnectionUpdateManyArgs>(args: SelectSubset<T, TenantConnectionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one TenantConnection.
     * @param {TenantConnectionUpsertArgs} args - Arguments to update or create a TenantConnection.
     * @example
     * // Update or create a TenantConnection
     * const tenantConnection = await prisma.tenantConnection.upsert({
     *   create: {
     *     // ... data to create a TenantConnection
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TenantConnection we want to update
     *   }
     * })
     */
    upsert<T extends TenantConnectionUpsertArgs>(args: SelectSubset<T, TenantConnectionUpsertArgs<ExtArgs>>): Prisma__TenantConnectionClient<$Result.GetResult<Prisma.$TenantConnectionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of TenantConnections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantConnectionCountArgs} args - Arguments to filter TenantConnections to count.
     * @example
     * // Count the number of TenantConnections
     * const count = await prisma.tenantConnection.count({
     *   where: {
     *     // ... the filter for the TenantConnections we want to count
     *   }
     * })
    **/
    count<T extends TenantConnectionCountArgs>(
      args?: Subset<T, TenantConnectionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TenantConnectionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TenantConnection.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantConnectionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TenantConnectionAggregateArgs>(args: Subset<T, TenantConnectionAggregateArgs>): Prisma.PrismaPromise<GetTenantConnectionAggregateType<T>>

    /**
     * Group by TenantConnection.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantConnectionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TenantConnectionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TenantConnectionGroupByArgs['orderBy'] }
        : { orderBy?: TenantConnectionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TenantConnectionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTenantConnectionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TenantConnection model
   */
  readonly fields: TenantConnectionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TenantConnection.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TenantConnectionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    tenant<T extends TenantDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TenantDefaultArgs<ExtArgs>>): Prisma__TenantClient<$Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TenantConnection model
   */ 
  interface TenantConnectionFieldRefs {
    readonly tenantId: FieldRef<"TenantConnection", 'String'>
    readonly dbMode: FieldRef<"TenantConnection", 'String'>
    readonly dbHost: FieldRef<"TenantConnection", 'String'>
    readonly dbName: FieldRef<"TenantConnection", 'String'>
    readonly secretReference: FieldRef<"TenantConnection", 'String'>
    readonly createdAt: FieldRef<"TenantConnection", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TenantConnection findUnique
   */
  export type TenantConnectionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TenantConnection
     */
    select?: TenantConnectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantConnectionInclude<ExtArgs> | null
    /**
     * Filter, which TenantConnection to fetch.
     */
    where: TenantConnectionWhereUniqueInput
  }

  /**
   * TenantConnection findUniqueOrThrow
   */
  export type TenantConnectionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TenantConnection
     */
    select?: TenantConnectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantConnectionInclude<ExtArgs> | null
    /**
     * Filter, which TenantConnection to fetch.
     */
    where: TenantConnectionWhereUniqueInput
  }

  /**
   * TenantConnection findFirst
   */
  export type TenantConnectionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TenantConnection
     */
    select?: TenantConnectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantConnectionInclude<ExtArgs> | null
    /**
     * Filter, which TenantConnection to fetch.
     */
    where?: TenantConnectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TenantConnections to fetch.
     */
    orderBy?: TenantConnectionOrderByWithRelationInput | TenantConnectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TenantConnections.
     */
    cursor?: TenantConnectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TenantConnections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TenantConnections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TenantConnections.
     */
    distinct?: TenantConnectionScalarFieldEnum | TenantConnectionScalarFieldEnum[]
  }

  /**
   * TenantConnection findFirstOrThrow
   */
  export type TenantConnectionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TenantConnection
     */
    select?: TenantConnectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantConnectionInclude<ExtArgs> | null
    /**
     * Filter, which TenantConnection to fetch.
     */
    where?: TenantConnectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TenantConnections to fetch.
     */
    orderBy?: TenantConnectionOrderByWithRelationInput | TenantConnectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TenantConnections.
     */
    cursor?: TenantConnectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TenantConnections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TenantConnections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TenantConnections.
     */
    distinct?: TenantConnectionScalarFieldEnum | TenantConnectionScalarFieldEnum[]
  }

  /**
   * TenantConnection findMany
   */
  export type TenantConnectionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TenantConnection
     */
    select?: TenantConnectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantConnectionInclude<ExtArgs> | null
    /**
     * Filter, which TenantConnections to fetch.
     */
    where?: TenantConnectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TenantConnections to fetch.
     */
    orderBy?: TenantConnectionOrderByWithRelationInput | TenantConnectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TenantConnections.
     */
    cursor?: TenantConnectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TenantConnections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TenantConnections.
     */
    skip?: number
    distinct?: TenantConnectionScalarFieldEnum | TenantConnectionScalarFieldEnum[]
  }

  /**
   * TenantConnection create
   */
  export type TenantConnectionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TenantConnection
     */
    select?: TenantConnectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantConnectionInclude<ExtArgs> | null
    /**
     * The data needed to create a TenantConnection.
     */
    data: XOR<TenantConnectionCreateInput, TenantConnectionUncheckedCreateInput>
  }

  /**
   * TenantConnection createMany
   */
  export type TenantConnectionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TenantConnections.
     */
    data: TenantConnectionCreateManyInput | TenantConnectionCreateManyInput[]
  }

  /**
   * TenantConnection createManyAndReturn
   */
  export type TenantConnectionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TenantConnection
     */
    select?: TenantConnectionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many TenantConnections.
     */
    data: TenantConnectionCreateManyInput | TenantConnectionCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantConnectionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TenantConnection update
   */
  export type TenantConnectionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TenantConnection
     */
    select?: TenantConnectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantConnectionInclude<ExtArgs> | null
    /**
     * The data needed to update a TenantConnection.
     */
    data: XOR<TenantConnectionUpdateInput, TenantConnectionUncheckedUpdateInput>
    /**
     * Choose, which TenantConnection to update.
     */
    where: TenantConnectionWhereUniqueInput
  }

  /**
   * TenantConnection updateMany
   */
  export type TenantConnectionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TenantConnections.
     */
    data: XOR<TenantConnectionUpdateManyMutationInput, TenantConnectionUncheckedUpdateManyInput>
    /**
     * Filter which TenantConnections to update
     */
    where?: TenantConnectionWhereInput
  }

  /**
   * TenantConnection upsert
   */
  export type TenantConnectionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TenantConnection
     */
    select?: TenantConnectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantConnectionInclude<ExtArgs> | null
    /**
     * The filter to search for the TenantConnection to update in case it exists.
     */
    where: TenantConnectionWhereUniqueInput
    /**
     * In case the TenantConnection found by the `where` argument doesn't exist, create a new TenantConnection with this data.
     */
    create: XOR<TenantConnectionCreateInput, TenantConnectionUncheckedCreateInput>
    /**
     * In case the TenantConnection was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TenantConnectionUpdateInput, TenantConnectionUncheckedUpdateInput>
  }

  /**
   * TenantConnection delete
   */
  export type TenantConnectionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TenantConnection
     */
    select?: TenantConnectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantConnectionInclude<ExtArgs> | null
    /**
     * Filter which TenantConnection to delete.
     */
    where: TenantConnectionWhereUniqueInput
  }

  /**
   * TenantConnection deleteMany
   */
  export type TenantConnectionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TenantConnections to delete
     */
    where?: TenantConnectionWhereInput
  }

  /**
   * TenantConnection without action
   */
  export type TenantConnectionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TenantConnection
     */
    select?: TenantConnectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantConnectionInclude<ExtArgs> | null
  }


  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    email: string | null
    passwordHash: string | null
    role: string | null
    tenantId: string | null
    isInternal: boolean | null
    status: string | null
    cognitoSub: string | null
    createdAt: Date | null
    lastLoginAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    email: string | null
    passwordHash: string | null
    role: string | null
    tenantId: string | null
    isInternal: boolean | null
    status: string | null
    cognitoSub: string | null
    createdAt: Date | null
    lastLoginAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    passwordHash: number
    role: number
    tenantId: number
    isInternal: number
    status: number
    cognitoSub: number
    createdAt: number
    lastLoginAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    passwordHash?: true
    role?: true
    tenantId?: true
    isInternal?: true
    status?: true
    cognitoSub?: true
    createdAt?: true
    lastLoginAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    passwordHash?: true
    role?: true
    tenantId?: true
    isInternal?: true
    status?: true
    cognitoSub?: true
    createdAt?: true
    lastLoginAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    passwordHash?: true
    role?: true
    tenantId?: true
    isInternal?: true
    status?: true
    cognitoSub?: true
    createdAt?: true
    lastLoginAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    email: string
    passwordHash: string | null
    role: string
    tenantId: string | null
    isInternal: boolean
    status: string
    cognitoSub: string | null
    createdAt: Date
    lastLoginAt: Date | null
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    passwordHash?: boolean
    role?: boolean
    tenantId?: boolean
    isInternal?: boolean
    status?: boolean
    cognitoSub?: boolean
    createdAt?: boolean
    lastLoginAt?: boolean
    tenant?: boolean | User$tenantArgs<ExtArgs>
    auditLogs?: boolean | User$auditLogsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    passwordHash?: boolean
    role?: boolean
    tenantId?: boolean
    isInternal?: boolean
    status?: boolean
    cognitoSub?: boolean
    createdAt?: boolean
    lastLoginAt?: boolean
    tenant?: boolean | User$tenantArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    passwordHash?: boolean
    role?: boolean
    tenantId?: boolean
    isInternal?: boolean
    status?: boolean
    cognitoSub?: boolean
    createdAt?: boolean
    lastLoginAt?: boolean
  }

  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tenant?: boolean | User$tenantArgs<ExtArgs>
    auditLogs?: boolean | User$auditLogsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tenant?: boolean | User$tenantArgs<ExtArgs>
  }

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      tenant: Prisma.$TenantPayload<ExtArgs> | null
      auditLogs: Prisma.$AuditLogPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      passwordHash: string | null
      role: string
      tenantId: string | null
      isInternal: boolean
      status: string
      cognitoSub: string | null
      createdAt: Date
      lastLoginAt: Date | null
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    tenant<T extends User$tenantArgs<ExtArgs> = {}>(args?: Subset<T, User$tenantArgs<ExtArgs>>): Prisma__TenantClient<$Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    auditLogs<T extends User$auditLogsArgs<ExtArgs> = {}>(args?: Subset<T, User$auditLogsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */ 
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly passwordHash: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'String'>
    readonly tenantId: FieldRef<"User", 'String'>
    readonly isInternal: FieldRef<"User", 'Boolean'>
    readonly status: FieldRef<"User", 'String'>
    readonly cognitoSub: FieldRef<"User", 'String'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly lastLoginAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
  }

  /**
   * User.tenant
   */
  export type User$tenantArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: TenantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantInclude<ExtArgs> | null
    where?: TenantWhereInput
  }

  /**
   * User.auditLogs
   */
  export type User$auditLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    where?: AuditLogWhereInput
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    cursor?: AuditLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model AuditLog
   */

  export type AggregateAuditLog = {
    _count: AuditLogCountAggregateOutputType | null
    _min: AuditLogMinAggregateOutputType | null
    _max: AuditLogMaxAggregateOutputType | null
  }

  export type AuditLogMinAggregateOutputType = {
    id: string | null
    action: string | null
    tenantId: string | null
    actorUserId: string | null
    metadata: string | null
    createdAt: Date | null
  }

  export type AuditLogMaxAggregateOutputType = {
    id: string | null
    action: string | null
    tenantId: string | null
    actorUserId: string | null
    metadata: string | null
    createdAt: Date | null
  }

  export type AuditLogCountAggregateOutputType = {
    id: number
    action: number
    tenantId: number
    actorUserId: number
    metadata: number
    createdAt: number
    _all: number
  }


  export type AuditLogMinAggregateInputType = {
    id?: true
    action?: true
    tenantId?: true
    actorUserId?: true
    metadata?: true
    createdAt?: true
  }

  export type AuditLogMaxAggregateInputType = {
    id?: true
    action?: true
    tenantId?: true
    actorUserId?: true
    metadata?: true
    createdAt?: true
  }

  export type AuditLogCountAggregateInputType = {
    id?: true
    action?: true
    tenantId?: true
    actorUserId?: true
    metadata?: true
    createdAt?: true
    _all?: true
  }

  export type AuditLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuditLog to aggregate.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AuditLogs
    **/
    _count?: true | AuditLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AuditLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AuditLogMaxAggregateInputType
  }

  export type GetAuditLogAggregateType<T extends AuditLogAggregateArgs> = {
        [P in keyof T & keyof AggregateAuditLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAuditLog[P]>
      : GetScalarType<T[P], AggregateAuditLog[P]>
  }




  export type AuditLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuditLogWhereInput
    orderBy?: AuditLogOrderByWithAggregationInput | AuditLogOrderByWithAggregationInput[]
    by: AuditLogScalarFieldEnum[] | AuditLogScalarFieldEnum
    having?: AuditLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AuditLogCountAggregateInputType | true
    _min?: AuditLogMinAggregateInputType
    _max?: AuditLogMaxAggregateInputType
  }

  export type AuditLogGroupByOutputType = {
    id: string
    action: string
    tenantId: string | null
    actorUserId: string | null
    metadata: string | null
    createdAt: Date
    _count: AuditLogCountAggregateOutputType | null
    _min: AuditLogMinAggregateOutputType | null
    _max: AuditLogMaxAggregateOutputType | null
  }

  type GetAuditLogGroupByPayload<T extends AuditLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AuditLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AuditLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AuditLogGroupByOutputType[P]>
            : GetScalarType<T[P], AuditLogGroupByOutputType[P]>
        }
      >
    >


  export type AuditLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    action?: boolean
    tenantId?: boolean
    actorUserId?: boolean
    metadata?: boolean
    createdAt?: boolean
    tenant?: boolean | AuditLog$tenantArgs<ExtArgs>
    actor?: boolean | AuditLog$actorArgs<ExtArgs>
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    action?: boolean
    tenantId?: boolean
    actorUserId?: boolean
    metadata?: boolean
    createdAt?: boolean
    tenant?: boolean | AuditLog$tenantArgs<ExtArgs>
    actor?: boolean | AuditLog$actorArgs<ExtArgs>
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectScalar = {
    id?: boolean
    action?: boolean
    tenantId?: boolean
    actorUserId?: boolean
    metadata?: boolean
    createdAt?: boolean
  }

  export type AuditLogInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tenant?: boolean | AuditLog$tenantArgs<ExtArgs>
    actor?: boolean | AuditLog$actorArgs<ExtArgs>
  }
  export type AuditLogIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tenant?: boolean | AuditLog$tenantArgs<ExtArgs>
    actor?: boolean | AuditLog$actorArgs<ExtArgs>
  }

  export type $AuditLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AuditLog"
    objects: {
      tenant: Prisma.$TenantPayload<ExtArgs> | null
      actor: Prisma.$UserPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      action: string
      tenantId: string | null
      actorUserId: string | null
      metadata: string | null
      createdAt: Date
    }, ExtArgs["result"]["auditLog"]>
    composites: {}
  }

  type AuditLogGetPayload<S extends boolean | null | undefined | AuditLogDefaultArgs> = $Result.GetResult<Prisma.$AuditLogPayload, S>

  type AuditLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<AuditLogFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: AuditLogCountAggregateInputType | true
    }

  export interface AuditLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AuditLog'], meta: { name: 'AuditLog' } }
    /**
     * Find zero or one AuditLog that matches the filter.
     * @param {AuditLogFindUniqueArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AuditLogFindUniqueArgs>(args: SelectSubset<T, AuditLogFindUniqueArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one AuditLog that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {AuditLogFindUniqueOrThrowArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AuditLogFindUniqueOrThrowArgs>(args: SelectSubset<T, AuditLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first AuditLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindFirstArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AuditLogFindFirstArgs>(args?: SelectSubset<T, AuditLogFindFirstArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first AuditLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindFirstOrThrowArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AuditLogFindFirstOrThrowArgs>(args?: SelectSubset<T, AuditLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more AuditLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AuditLogs
     * const auditLogs = await prisma.auditLog.findMany()
     * 
     * // Get first 10 AuditLogs
     * const auditLogs = await prisma.auditLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AuditLogFindManyArgs>(args?: SelectSubset<T, AuditLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a AuditLog.
     * @param {AuditLogCreateArgs} args - Arguments to create a AuditLog.
     * @example
     * // Create one AuditLog
     * const AuditLog = await prisma.auditLog.create({
     *   data: {
     *     // ... data to create a AuditLog
     *   }
     * })
     * 
     */
    create<T extends AuditLogCreateArgs>(args: SelectSubset<T, AuditLogCreateArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many AuditLogs.
     * @param {AuditLogCreateManyArgs} args - Arguments to create many AuditLogs.
     * @example
     * // Create many AuditLogs
     * const auditLog = await prisma.auditLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AuditLogCreateManyArgs>(args?: SelectSubset<T, AuditLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AuditLogs and returns the data saved in the database.
     * @param {AuditLogCreateManyAndReturnArgs} args - Arguments to create many AuditLogs.
     * @example
     * // Create many AuditLogs
     * const auditLog = await prisma.auditLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AuditLogs and only return the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AuditLogCreateManyAndReturnArgs>(args?: SelectSubset<T, AuditLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a AuditLog.
     * @param {AuditLogDeleteArgs} args - Arguments to delete one AuditLog.
     * @example
     * // Delete one AuditLog
     * const AuditLog = await prisma.auditLog.delete({
     *   where: {
     *     // ... filter to delete one AuditLog
     *   }
     * })
     * 
     */
    delete<T extends AuditLogDeleteArgs>(args: SelectSubset<T, AuditLogDeleteArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one AuditLog.
     * @param {AuditLogUpdateArgs} args - Arguments to update one AuditLog.
     * @example
     * // Update one AuditLog
     * const auditLog = await prisma.auditLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AuditLogUpdateArgs>(args: SelectSubset<T, AuditLogUpdateArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more AuditLogs.
     * @param {AuditLogDeleteManyArgs} args - Arguments to filter AuditLogs to delete.
     * @example
     * // Delete a few AuditLogs
     * const { count } = await prisma.auditLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AuditLogDeleteManyArgs>(args?: SelectSubset<T, AuditLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AuditLogs
     * const auditLog = await prisma.auditLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AuditLogUpdateManyArgs>(args: SelectSubset<T, AuditLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one AuditLog.
     * @param {AuditLogUpsertArgs} args - Arguments to update or create a AuditLog.
     * @example
     * // Update or create a AuditLog
     * const auditLog = await prisma.auditLog.upsert({
     *   create: {
     *     // ... data to create a AuditLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AuditLog we want to update
     *   }
     * })
     */
    upsert<T extends AuditLogUpsertArgs>(args: SelectSubset<T, AuditLogUpsertArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of AuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogCountArgs} args - Arguments to filter AuditLogs to count.
     * @example
     * // Count the number of AuditLogs
     * const count = await prisma.auditLog.count({
     *   where: {
     *     // ... the filter for the AuditLogs we want to count
     *   }
     * })
    **/
    count<T extends AuditLogCountArgs>(
      args?: Subset<T, AuditLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AuditLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AuditLogAggregateArgs>(args: Subset<T, AuditLogAggregateArgs>): Prisma.PrismaPromise<GetAuditLogAggregateType<T>>

    /**
     * Group by AuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AuditLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AuditLogGroupByArgs['orderBy'] }
        : { orderBy?: AuditLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AuditLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAuditLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AuditLog model
   */
  readonly fields: AuditLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AuditLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AuditLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    tenant<T extends AuditLog$tenantArgs<ExtArgs> = {}>(args?: Subset<T, AuditLog$tenantArgs<ExtArgs>>): Prisma__TenantClient<$Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    actor<T extends AuditLog$actorArgs<ExtArgs> = {}>(args?: Subset<T, AuditLog$actorArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AuditLog model
   */ 
  interface AuditLogFieldRefs {
    readonly id: FieldRef<"AuditLog", 'String'>
    readonly action: FieldRef<"AuditLog", 'String'>
    readonly tenantId: FieldRef<"AuditLog", 'String'>
    readonly actorUserId: FieldRef<"AuditLog", 'String'>
    readonly metadata: FieldRef<"AuditLog", 'String'>
    readonly createdAt: FieldRef<"AuditLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AuditLog findUnique
   */
  export type AuditLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog findUniqueOrThrow
   */
  export type AuditLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog findFirst
   */
  export type AuditLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog findFirstOrThrow
   */
  export type AuditLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog findMany
   */
  export type AuditLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLogs to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog create
   */
  export type AuditLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * The data needed to create a AuditLog.
     */
    data: XOR<AuditLogCreateInput, AuditLogUncheckedCreateInput>
  }

  /**
   * AuditLog createMany
   */
  export type AuditLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AuditLogs.
     */
    data: AuditLogCreateManyInput | AuditLogCreateManyInput[]
  }

  /**
   * AuditLog createManyAndReturn
   */
  export type AuditLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many AuditLogs.
     */
    data: AuditLogCreateManyInput | AuditLogCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AuditLog update
   */
  export type AuditLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * The data needed to update a AuditLog.
     */
    data: XOR<AuditLogUpdateInput, AuditLogUncheckedUpdateInput>
    /**
     * Choose, which AuditLog to update.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog updateMany
   */
  export type AuditLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AuditLogs.
     */
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyInput>
    /**
     * Filter which AuditLogs to update
     */
    where?: AuditLogWhereInput
  }

  /**
   * AuditLog upsert
   */
  export type AuditLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * The filter to search for the AuditLog to update in case it exists.
     */
    where: AuditLogWhereUniqueInput
    /**
     * In case the AuditLog found by the `where` argument doesn't exist, create a new AuditLog with this data.
     */
    create: XOR<AuditLogCreateInput, AuditLogUncheckedCreateInput>
    /**
     * In case the AuditLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AuditLogUpdateInput, AuditLogUncheckedUpdateInput>
  }

  /**
   * AuditLog delete
   */
  export type AuditLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter which AuditLog to delete.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog deleteMany
   */
  export type AuditLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuditLogs to delete
     */
    where?: AuditLogWhereInput
  }

  /**
   * AuditLog.tenant
   */
  export type AuditLog$tenantArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: TenantSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TenantInclude<ExtArgs> | null
    where?: TenantWhereInput
  }

  /**
   * AuditLog.actor
   */
  export type AuditLog$actorArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * AuditLog without action
   */
  export type AuditLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
  }


  /**
   * Model Regulation
   */

  export type AggregateRegulation = {
    _count: RegulationCountAggregateOutputType | null
    _min: RegulationMinAggregateOutputType | null
    _max: RegulationMaxAggregateOutputType | null
  }

  export type RegulationMinAggregateOutputType = {
    id: string | null
    regCode: string | null
    regName: string | null
    regVersion: string | null
    status: string | null
    sourceUrl: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RegulationMaxAggregateOutputType = {
    id: string | null
    regCode: string | null
    regName: string | null
    regVersion: string | null
    status: string | null
    sourceUrl: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RegulationCountAggregateOutputType = {
    id: number
    regCode: number
    regName: number
    regVersion: number
    status: number
    sourceUrl: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type RegulationMinAggregateInputType = {
    id?: true
    regCode?: true
    regName?: true
    regVersion?: true
    status?: true
    sourceUrl?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RegulationMaxAggregateInputType = {
    id?: true
    regCode?: true
    regName?: true
    regVersion?: true
    status?: true
    sourceUrl?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RegulationCountAggregateInputType = {
    id?: true
    regCode?: true
    regName?: true
    regVersion?: true
    status?: true
    sourceUrl?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type RegulationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Regulation to aggregate.
     */
    where?: RegulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Regulations to fetch.
     */
    orderBy?: RegulationOrderByWithRelationInput | RegulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RegulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Regulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Regulations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Regulations
    **/
    _count?: true | RegulationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RegulationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RegulationMaxAggregateInputType
  }

  export type GetRegulationAggregateType<T extends RegulationAggregateArgs> = {
        [P in keyof T & keyof AggregateRegulation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRegulation[P]>
      : GetScalarType<T[P], AggregateRegulation[P]>
  }




  export type RegulationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RegulationWhereInput
    orderBy?: RegulationOrderByWithAggregationInput | RegulationOrderByWithAggregationInput[]
    by: RegulationScalarFieldEnum[] | RegulationScalarFieldEnum
    having?: RegulationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RegulationCountAggregateInputType | true
    _min?: RegulationMinAggregateInputType
    _max?: RegulationMaxAggregateInputType
  }

  export type RegulationGroupByOutputType = {
    id: string
    regCode: string
    regName: string
    regVersion: string
    status: string
    sourceUrl: string | null
    createdAt: Date
    updatedAt: Date
    _count: RegulationCountAggregateOutputType | null
    _min: RegulationMinAggregateOutputType | null
    _max: RegulationMaxAggregateOutputType | null
  }

  type GetRegulationGroupByPayload<T extends RegulationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RegulationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RegulationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RegulationGroupByOutputType[P]>
            : GetScalarType<T[P], RegulationGroupByOutputType[P]>
        }
      >
    >


  export type RegulationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    regCode?: boolean
    regName?: boolean
    regVersion?: boolean
    status?: boolean
    sourceUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    requirements?: boolean | Regulation$requirementsArgs<ExtArgs>
    countries?: boolean | Regulation$countriesArgs<ExtArgs>
    _count?: boolean | RegulationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["regulation"]>

  export type RegulationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    regCode?: boolean
    regName?: boolean
    regVersion?: boolean
    status?: boolean
    sourceUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["regulation"]>

  export type RegulationSelectScalar = {
    id?: boolean
    regCode?: boolean
    regName?: boolean
    regVersion?: boolean
    status?: boolean
    sourceUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type RegulationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    requirements?: boolean | Regulation$requirementsArgs<ExtArgs>
    countries?: boolean | Regulation$countriesArgs<ExtArgs>
    _count?: boolean | RegulationCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RegulationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $RegulationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Regulation"
    objects: {
      requirements: Prisma.$RequirementPayload<ExtArgs>[]
      countries: Prisma.$RegulationCountryPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      regCode: string
      regName: string
      regVersion: string
      status: string
      sourceUrl: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["regulation"]>
    composites: {}
  }

  type RegulationGetPayload<S extends boolean | null | undefined | RegulationDefaultArgs> = $Result.GetResult<Prisma.$RegulationPayload, S>

  type RegulationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<RegulationFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: RegulationCountAggregateInputType | true
    }

  export interface RegulationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Regulation'], meta: { name: 'Regulation' } }
    /**
     * Find zero or one Regulation that matches the filter.
     * @param {RegulationFindUniqueArgs} args - Arguments to find a Regulation
     * @example
     * // Get one Regulation
     * const regulation = await prisma.regulation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RegulationFindUniqueArgs>(args: SelectSubset<T, RegulationFindUniqueArgs<ExtArgs>>): Prisma__RegulationClient<$Result.GetResult<Prisma.$RegulationPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Regulation that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {RegulationFindUniqueOrThrowArgs} args - Arguments to find a Regulation
     * @example
     * // Get one Regulation
     * const regulation = await prisma.regulation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RegulationFindUniqueOrThrowArgs>(args: SelectSubset<T, RegulationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RegulationClient<$Result.GetResult<Prisma.$RegulationPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Regulation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegulationFindFirstArgs} args - Arguments to find a Regulation
     * @example
     * // Get one Regulation
     * const regulation = await prisma.regulation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RegulationFindFirstArgs>(args?: SelectSubset<T, RegulationFindFirstArgs<ExtArgs>>): Prisma__RegulationClient<$Result.GetResult<Prisma.$RegulationPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Regulation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegulationFindFirstOrThrowArgs} args - Arguments to find a Regulation
     * @example
     * // Get one Regulation
     * const regulation = await prisma.regulation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RegulationFindFirstOrThrowArgs>(args?: SelectSubset<T, RegulationFindFirstOrThrowArgs<ExtArgs>>): Prisma__RegulationClient<$Result.GetResult<Prisma.$RegulationPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Regulations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegulationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Regulations
     * const regulations = await prisma.regulation.findMany()
     * 
     * // Get first 10 Regulations
     * const regulations = await prisma.regulation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const regulationWithIdOnly = await prisma.regulation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RegulationFindManyArgs>(args?: SelectSubset<T, RegulationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RegulationPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Regulation.
     * @param {RegulationCreateArgs} args - Arguments to create a Regulation.
     * @example
     * // Create one Regulation
     * const Regulation = await prisma.regulation.create({
     *   data: {
     *     // ... data to create a Regulation
     *   }
     * })
     * 
     */
    create<T extends RegulationCreateArgs>(args: SelectSubset<T, RegulationCreateArgs<ExtArgs>>): Prisma__RegulationClient<$Result.GetResult<Prisma.$RegulationPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Regulations.
     * @param {RegulationCreateManyArgs} args - Arguments to create many Regulations.
     * @example
     * // Create many Regulations
     * const regulation = await prisma.regulation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RegulationCreateManyArgs>(args?: SelectSubset<T, RegulationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Regulations and returns the data saved in the database.
     * @param {RegulationCreateManyAndReturnArgs} args - Arguments to create many Regulations.
     * @example
     * // Create many Regulations
     * const regulation = await prisma.regulation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Regulations and only return the `id`
     * const regulationWithIdOnly = await prisma.regulation.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RegulationCreateManyAndReturnArgs>(args?: SelectSubset<T, RegulationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RegulationPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Regulation.
     * @param {RegulationDeleteArgs} args - Arguments to delete one Regulation.
     * @example
     * // Delete one Regulation
     * const Regulation = await prisma.regulation.delete({
     *   where: {
     *     // ... filter to delete one Regulation
     *   }
     * })
     * 
     */
    delete<T extends RegulationDeleteArgs>(args: SelectSubset<T, RegulationDeleteArgs<ExtArgs>>): Prisma__RegulationClient<$Result.GetResult<Prisma.$RegulationPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Regulation.
     * @param {RegulationUpdateArgs} args - Arguments to update one Regulation.
     * @example
     * // Update one Regulation
     * const regulation = await prisma.regulation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RegulationUpdateArgs>(args: SelectSubset<T, RegulationUpdateArgs<ExtArgs>>): Prisma__RegulationClient<$Result.GetResult<Prisma.$RegulationPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Regulations.
     * @param {RegulationDeleteManyArgs} args - Arguments to filter Regulations to delete.
     * @example
     * // Delete a few Regulations
     * const { count } = await prisma.regulation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RegulationDeleteManyArgs>(args?: SelectSubset<T, RegulationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Regulations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegulationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Regulations
     * const regulation = await prisma.regulation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RegulationUpdateManyArgs>(args: SelectSubset<T, RegulationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Regulation.
     * @param {RegulationUpsertArgs} args - Arguments to update or create a Regulation.
     * @example
     * // Update or create a Regulation
     * const regulation = await prisma.regulation.upsert({
     *   create: {
     *     // ... data to create a Regulation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Regulation we want to update
     *   }
     * })
     */
    upsert<T extends RegulationUpsertArgs>(args: SelectSubset<T, RegulationUpsertArgs<ExtArgs>>): Prisma__RegulationClient<$Result.GetResult<Prisma.$RegulationPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Regulations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegulationCountArgs} args - Arguments to filter Regulations to count.
     * @example
     * // Count the number of Regulations
     * const count = await prisma.regulation.count({
     *   where: {
     *     // ... the filter for the Regulations we want to count
     *   }
     * })
    **/
    count<T extends RegulationCountArgs>(
      args?: Subset<T, RegulationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RegulationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Regulation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegulationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RegulationAggregateArgs>(args: Subset<T, RegulationAggregateArgs>): Prisma.PrismaPromise<GetRegulationAggregateType<T>>

    /**
     * Group by Regulation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegulationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RegulationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RegulationGroupByArgs['orderBy'] }
        : { orderBy?: RegulationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RegulationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRegulationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Regulation model
   */
  readonly fields: RegulationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Regulation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RegulationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    requirements<T extends Regulation$requirementsArgs<ExtArgs> = {}>(args?: Subset<T, Regulation$requirementsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RequirementPayload<ExtArgs>, T, "findMany"> | Null>
    countries<T extends Regulation$countriesArgs<ExtArgs> = {}>(args?: Subset<T, Regulation$countriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RegulationCountryPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Regulation model
   */ 
  interface RegulationFieldRefs {
    readonly id: FieldRef<"Regulation", 'String'>
    readonly regCode: FieldRef<"Regulation", 'String'>
    readonly regName: FieldRef<"Regulation", 'String'>
    readonly regVersion: FieldRef<"Regulation", 'String'>
    readonly status: FieldRef<"Regulation", 'String'>
    readonly sourceUrl: FieldRef<"Regulation", 'String'>
    readonly createdAt: FieldRef<"Regulation", 'DateTime'>
    readonly updatedAt: FieldRef<"Regulation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Regulation findUnique
   */
  export type RegulationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Regulation
     */
    select?: RegulationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegulationInclude<ExtArgs> | null
    /**
     * Filter, which Regulation to fetch.
     */
    where: RegulationWhereUniqueInput
  }

  /**
   * Regulation findUniqueOrThrow
   */
  export type RegulationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Regulation
     */
    select?: RegulationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegulationInclude<ExtArgs> | null
    /**
     * Filter, which Regulation to fetch.
     */
    where: RegulationWhereUniqueInput
  }

  /**
   * Regulation findFirst
   */
  export type RegulationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Regulation
     */
    select?: RegulationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegulationInclude<ExtArgs> | null
    /**
     * Filter, which Regulation to fetch.
     */
    where?: RegulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Regulations to fetch.
     */
    orderBy?: RegulationOrderByWithRelationInput | RegulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Regulations.
     */
    cursor?: RegulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Regulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Regulations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Regulations.
     */
    distinct?: RegulationScalarFieldEnum | RegulationScalarFieldEnum[]
  }

  /**
   * Regulation findFirstOrThrow
   */
  export type RegulationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Regulation
     */
    select?: RegulationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegulationInclude<ExtArgs> | null
    /**
     * Filter, which Regulation to fetch.
     */
    where?: RegulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Regulations to fetch.
     */
    orderBy?: RegulationOrderByWithRelationInput | RegulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Regulations.
     */
    cursor?: RegulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Regulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Regulations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Regulations.
     */
    distinct?: RegulationScalarFieldEnum | RegulationScalarFieldEnum[]
  }

  /**
   * Regulation findMany
   */
  export type RegulationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Regulation
     */
    select?: RegulationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegulationInclude<ExtArgs> | null
    /**
     * Filter, which Regulations to fetch.
     */
    where?: RegulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Regulations to fetch.
     */
    orderBy?: RegulationOrderByWithRelationInput | RegulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Regulations.
     */
    cursor?: RegulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Regulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Regulations.
     */
    skip?: number
    distinct?: RegulationScalarFieldEnum | RegulationScalarFieldEnum[]
  }

  /**
   * Regulation create
   */
  export type RegulationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Regulation
     */
    select?: RegulationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegulationInclude<ExtArgs> | null
    /**
     * The data needed to create a Regulation.
     */
    data: XOR<RegulationCreateInput, RegulationUncheckedCreateInput>
  }

  /**
   * Regulation createMany
   */
  export type RegulationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Regulations.
     */
    data: RegulationCreateManyInput | RegulationCreateManyInput[]
  }

  /**
   * Regulation createManyAndReturn
   */
  export type RegulationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Regulation
     */
    select?: RegulationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Regulations.
     */
    data: RegulationCreateManyInput | RegulationCreateManyInput[]
  }

  /**
   * Regulation update
   */
  export type RegulationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Regulation
     */
    select?: RegulationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegulationInclude<ExtArgs> | null
    /**
     * The data needed to update a Regulation.
     */
    data: XOR<RegulationUpdateInput, RegulationUncheckedUpdateInput>
    /**
     * Choose, which Regulation to update.
     */
    where: RegulationWhereUniqueInput
  }

  /**
   * Regulation updateMany
   */
  export type RegulationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Regulations.
     */
    data: XOR<RegulationUpdateManyMutationInput, RegulationUncheckedUpdateManyInput>
    /**
     * Filter which Regulations to update
     */
    where?: RegulationWhereInput
  }

  /**
   * Regulation upsert
   */
  export type RegulationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Regulation
     */
    select?: RegulationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegulationInclude<ExtArgs> | null
    /**
     * The filter to search for the Regulation to update in case it exists.
     */
    where: RegulationWhereUniqueInput
    /**
     * In case the Regulation found by the `where` argument doesn't exist, create a new Regulation with this data.
     */
    create: XOR<RegulationCreateInput, RegulationUncheckedCreateInput>
    /**
     * In case the Regulation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RegulationUpdateInput, RegulationUncheckedUpdateInput>
  }

  /**
   * Regulation delete
   */
  export type RegulationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Regulation
     */
    select?: RegulationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegulationInclude<ExtArgs> | null
    /**
     * Filter which Regulation to delete.
     */
    where: RegulationWhereUniqueInput
  }

  /**
   * Regulation deleteMany
   */
  export type RegulationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Regulations to delete
     */
    where?: RegulationWhereInput
  }

  /**
   * Regulation.requirements
   */
  export type Regulation$requirementsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Requirement
     */
    select?: RequirementSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementInclude<ExtArgs> | null
    where?: RequirementWhereInput
    orderBy?: RequirementOrderByWithRelationInput | RequirementOrderByWithRelationInput[]
    cursor?: RequirementWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RequirementScalarFieldEnum | RequirementScalarFieldEnum[]
  }

  /**
   * Regulation.countries
   */
  export type Regulation$countriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegulationCountry
     */
    select?: RegulationCountrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegulationCountryInclude<ExtArgs> | null
    where?: RegulationCountryWhereInput
    orderBy?: RegulationCountryOrderByWithRelationInput | RegulationCountryOrderByWithRelationInput[]
    cursor?: RegulationCountryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RegulationCountryScalarFieldEnum | RegulationCountryScalarFieldEnum[]
  }

  /**
   * Regulation without action
   */
  export type RegulationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Regulation
     */
    select?: RegulationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegulationInclude<ExtArgs> | null
  }


  /**
   * Model Requirement
   */

  export type AggregateRequirement = {
    _count: RequirementCountAggregateOutputType | null
    _avg: RequirementAvgAggregateOutputType | null
    _sum: RequirementSumAggregateOutputType | null
    _min: RequirementMinAggregateOutputType | null
    _max: RequirementMaxAggregateOutputType | null
  }

  export type RequirementAvgAggregateOutputType = {
    autoNumber: number | null
  }

  export type RequirementSumAggregateOutputType = {
    autoNumber: number | null
  }

  export type RequirementMinAggregateOutputType = {
    id: string | null
    regulationId: string | null
    autoNumber: number | null
    reqKey: string | null
    sourceRef: string | null
    title: string | null
    requirementText: string | null
    status: string | null
    createdAt: Date | null
  }

  export type RequirementMaxAggregateOutputType = {
    id: string | null
    regulationId: string | null
    autoNumber: number | null
    reqKey: string | null
    sourceRef: string | null
    title: string | null
    requirementText: string | null
    status: string | null
    createdAt: Date | null
  }

  export type RequirementCountAggregateOutputType = {
    id: number
    regulationId: number
    autoNumber: number
    reqKey: number
    sourceRef: number
    title: number
    requirementText: number
    status: number
    createdAt: number
    _all: number
  }


  export type RequirementAvgAggregateInputType = {
    autoNumber?: true
  }

  export type RequirementSumAggregateInputType = {
    autoNumber?: true
  }

  export type RequirementMinAggregateInputType = {
    id?: true
    regulationId?: true
    autoNumber?: true
    reqKey?: true
    sourceRef?: true
    title?: true
    requirementText?: true
    status?: true
    createdAt?: true
  }

  export type RequirementMaxAggregateInputType = {
    id?: true
    regulationId?: true
    autoNumber?: true
    reqKey?: true
    sourceRef?: true
    title?: true
    requirementText?: true
    status?: true
    createdAt?: true
  }

  export type RequirementCountAggregateInputType = {
    id?: true
    regulationId?: true
    autoNumber?: true
    reqKey?: true
    sourceRef?: true
    title?: true
    requirementText?: true
    status?: true
    createdAt?: true
    _all?: true
  }

  export type RequirementAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Requirement to aggregate.
     */
    where?: RequirementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Requirements to fetch.
     */
    orderBy?: RequirementOrderByWithRelationInput | RequirementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RequirementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Requirements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Requirements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Requirements
    **/
    _count?: true | RequirementCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RequirementAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RequirementSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RequirementMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RequirementMaxAggregateInputType
  }

  export type GetRequirementAggregateType<T extends RequirementAggregateArgs> = {
        [P in keyof T & keyof AggregateRequirement]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRequirement[P]>
      : GetScalarType<T[P], AggregateRequirement[P]>
  }




  export type RequirementGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RequirementWhereInput
    orderBy?: RequirementOrderByWithAggregationInput | RequirementOrderByWithAggregationInput[]
    by: RequirementScalarFieldEnum[] | RequirementScalarFieldEnum
    having?: RequirementScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RequirementCountAggregateInputType | true
    _avg?: RequirementAvgAggregateInputType
    _sum?: RequirementSumAggregateInputType
    _min?: RequirementMinAggregateInputType
    _max?: RequirementMaxAggregateInputType
  }

  export type RequirementGroupByOutputType = {
    id: string
    regulationId: string
    autoNumber: number
    reqKey: string
    sourceRef: string | null
    title: string | null
    requirementText: string
    status: string
    createdAt: Date
    _count: RequirementCountAggregateOutputType | null
    _avg: RequirementAvgAggregateOutputType | null
    _sum: RequirementSumAggregateOutputType | null
    _min: RequirementMinAggregateOutputType | null
    _max: RequirementMaxAggregateOutputType | null
  }

  type GetRequirementGroupByPayload<T extends RequirementGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RequirementGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RequirementGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RequirementGroupByOutputType[P]>
            : GetScalarType<T[P], RequirementGroupByOutputType[P]>
        }
      >
    >


  export type RequirementSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    regulationId?: boolean
    autoNumber?: boolean
    reqKey?: boolean
    sourceRef?: boolean
    title?: boolean
    requirementText?: boolean
    status?: boolean
    createdAt?: boolean
    regulation?: boolean | RegulationDefaultArgs<ExtArgs>
    workstreams?: boolean | Requirement$workstreamsArgs<ExtArgs>
    _count?: boolean | RequirementCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["requirement"]>

  export type RequirementSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    regulationId?: boolean
    autoNumber?: boolean
    reqKey?: boolean
    sourceRef?: boolean
    title?: boolean
    requirementText?: boolean
    status?: boolean
    createdAt?: boolean
    regulation?: boolean | RegulationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["requirement"]>

  export type RequirementSelectScalar = {
    id?: boolean
    regulationId?: boolean
    autoNumber?: boolean
    reqKey?: boolean
    sourceRef?: boolean
    title?: boolean
    requirementText?: boolean
    status?: boolean
    createdAt?: boolean
  }

  export type RequirementInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    regulation?: boolean | RegulationDefaultArgs<ExtArgs>
    workstreams?: boolean | Requirement$workstreamsArgs<ExtArgs>
    _count?: boolean | RequirementCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RequirementIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    regulation?: boolean | RegulationDefaultArgs<ExtArgs>
  }

  export type $RequirementPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Requirement"
    objects: {
      regulation: Prisma.$RegulationPayload<ExtArgs>
      workstreams: Prisma.$RequirementWorkstreamPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      regulationId: string
      autoNumber: number
      reqKey: string
      sourceRef: string | null
      title: string | null
      requirementText: string
      status: string
      createdAt: Date
    }, ExtArgs["result"]["requirement"]>
    composites: {}
  }

  type RequirementGetPayload<S extends boolean | null | undefined | RequirementDefaultArgs> = $Result.GetResult<Prisma.$RequirementPayload, S>

  type RequirementCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<RequirementFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: RequirementCountAggregateInputType | true
    }

  export interface RequirementDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Requirement'], meta: { name: 'Requirement' } }
    /**
     * Find zero or one Requirement that matches the filter.
     * @param {RequirementFindUniqueArgs} args - Arguments to find a Requirement
     * @example
     * // Get one Requirement
     * const requirement = await prisma.requirement.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RequirementFindUniqueArgs>(args: SelectSubset<T, RequirementFindUniqueArgs<ExtArgs>>): Prisma__RequirementClient<$Result.GetResult<Prisma.$RequirementPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Requirement that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {RequirementFindUniqueOrThrowArgs} args - Arguments to find a Requirement
     * @example
     * // Get one Requirement
     * const requirement = await prisma.requirement.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RequirementFindUniqueOrThrowArgs>(args: SelectSubset<T, RequirementFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RequirementClient<$Result.GetResult<Prisma.$RequirementPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Requirement that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RequirementFindFirstArgs} args - Arguments to find a Requirement
     * @example
     * // Get one Requirement
     * const requirement = await prisma.requirement.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RequirementFindFirstArgs>(args?: SelectSubset<T, RequirementFindFirstArgs<ExtArgs>>): Prisma__RequirementClient<$Result.GetResult<Prisma.$RequirementPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Requirement that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RequirementFindFirstOrThrowArgs} args - Arguments to find a Requirement
     * @example
     * // Get one Requirement
     * const requirement = await prisma.requirement.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RequirementFindFirstOrThrowArgs>(args?: SelectSubset<T, RequirementFindFirstOrThrowArgs<ExtArgs>>): Prisma__RequirementClient<$Result.GetResult<Prisma.$RequirementPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Requirements that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RequirementFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Requirements
     * const requirements = await prisma.requirement.findMany()
     * 
     * // Get first 10 Requirements
     * const requirements = await prisma.requirement.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const requirementWithIdOnly = await prisma.requirement.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RequirementFindManyArgs>(args?: SelectSubset<T, RequirementFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RequirementPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Requirement.
     * @param {RequirementCreateArgs} args - Arguments to create a Requirement.
     * @example
     * // Create one Requirement
     * const Requirement = await prisma.requirement.create({
     *   data: {
     *     // ... data to create a Requirement
     *   }
     * })
     * 
     */
    create<T extends RequirementCreateArgs>(args: SelectSubset<T, RequirementCreateArgs<ExtArgs>>): Prisma__RequirementClient<$Result.GetResult<Prisma.$RequirementPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Requirements.
     * @param {RequirementCreateManyArgs} args - Arguments to create many Requirements.
     * @example
     * // Create many Requirements
     * const requirement = await prisma.requirement.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RequirementCreateManyArgs>(args?: SelectSubset<T, RequirementCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Requirements and returns the data saved in the database.
     * @param {RequirementCreateManyAndReturnArgs} args - Arguments to create many Requirements.
     * @example
     * // Create many Requirements
     * const requirement = await prisma.requirement.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Requirements and only return the `id`
     * const requirementWithIdOnly = await prisma.requirement.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RequirementCreateManyAndReturnArgs>(args?: SelectSubset<T, RequirementCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RequirementPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Requirement.
     * @param {RequirementDeleteArgs} args - Arguments to delete one Requirement.
     * @example
     * // Delete one Requirement
     * const Requirement = await prisma.requirement.delete({
     *   where: {
     *     // ... filter to delete one Requirement
     *   }
     * })
     * 
     */
    delete<T extends RequirementDeleteArgs>(args: SelectSubset<T, RequirementDeleteArgs<ExtArgs>>): Prisma__RequirementClient<$Result.GetResult<Prisma.$RequirementPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Requirement.
     * @param {RequirementUpdateArgs} args - Arguments to update one Requirement.
     * @example
     * // Update one Requirement
     * const requirement = await prisma.requirement.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RequirementUpdateArgs>(args: SelectSubset<T, RequirementUpdateArgs<ExtArgs>>): Prisma__RequirementClient<$Result.GetResult<Prisma.$RequirementPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Requirements.
     * @param {RequirementDeleteManyArgs} args - Arguments to filter Requirements to delete.
     * @example
     * // Delete a few Requirements
     * const { count } = await prisma.requirement.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RequirementDeleteManyArgs>(args?: SelectSubset<T, RequirementDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Requirements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RequirementUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Requirements
     * const requirement = await prisma.requirement.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RequirementUpdateManyArgs>(args: SelectSubset<T, RequirementUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Requirement.
     * @param {RequirementUpsertArgs} args - Arguments to update or create a Requirement.
     * @example
     * // Update or create a Requirement
     * const requirement = await prisma.requirement.upsert({
     *   create: {
     *     // ... data to create a Requirement
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Requirement we want to update
     *   }
     * })
     */
    upsert<T extends RequirementUpsertArgs>(args: SelectSubset<T, RequirementUpsertArgs<ExtArgs>>): Prisma__RequirementClient<$Result.GetResult<Prisma.$RequirementPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Requirements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RequirementCountArgs} args - Arguments to filter Requirements to count.
     * @example
     * // Count the number of Requirements
     * const count = await prisma.requirement.count({
     *   where: {
     *     // ... the filter for the Requirements we want to count
     *   }
     * })
    **/
    count<T extends RequirementCountArgs>(
      args?: Subset<T, RequirementCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RequirementCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Requirement.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RequirementAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RequirementAggregateArgs>(args: Subset<T, RequirementAggregateArgs>): Prisma.PrismaPromise<GetRequirementAggregateType<T>>

    /**
     * Group by Requirement.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RequirementGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RequirementGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RequirementGroupByArgs['orderBy'] }
        : { orderBy?: RequirementGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RequirementGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRequirementGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Requirement model
   */
  readonly fields: RequirementFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Requirement.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RequirementClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    regulation<T extends RegulationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RegulationDefaultArgs<ExtArgs>>): Prisma__RegulationClient<$Result.GetResult<Prisma.$RegulationPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    workstreams<T extends Requirement$workstreamsArgs<ExtArgs> = {}>(args?: Subset<T, Requirement$workstreamsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RequirementWorkstreamPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Requirement model
   */ 
  interface RequirementFieldRefs {
    readonly id: FieldRef<"Requirement", 'String'>
    readonly regulationId: FieldRef<"Requirement", 'String'>
    readonly autoNumber: FieldRef<"Requirement", 'Int'>
    readonly reqKey: FieldRef<"Requirement", 'String'>
    readonly sourceRef: FieldRef<"Requirement", 'String'>
    readonly title: FieldRef<"Requirement", 'String'>
    readonly requirementText: FieldRef<"Requirement", 'String'>
    readonly status: FieldRef<"Requirement", 'String'>
    readonly createdAt: FieldRef<"Requirement", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Requirement findUnique
   */
  export type RequirementFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Requirement
     */
    select?: RequirementSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementInclude<ExtArgs> | null
    /**
     * Filter, which Requirement to fetch.
     */
    where: RequirementWhereUniqueInput
  }

  /**
   * Requirement findUniqueOrThrow
   */
  export type RequirementFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Requirement
     */
    select?: RequirementSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementInclude<ExtArgs> | null
    /**
     * Filter, which Requirement to fetch.
     */
    where: RequirementWhereUniqueInput
  }

  /**
   * Requirement findFirst
   */
  export type RequirementFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Requirement
     */
    select?: RequirementSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementInclude<ExtArgs> | null
    /**
     * Filter, which Requirement to fetch.
     */
    where?: RequirementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Requirements to fetch.
     */
    orderBy?: RequirementOrderByWithRelationInput | RequirementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Requirements.
     */
    cursor?: RequirementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Requirements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Requirements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Requirements.
     */
    distinct?: RequirementScalarFieldEnum | RequirementScalarFieldEnum[]
  }

  /**
   * Requirement findFirstOrThrow
   */
  export type RequirementFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Requirement
     */
    select?: RequirementSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementInclude<ExtArgs> | null
    /**
     * Filter, which Requirement to fetch.
     */
    where?: RequirementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Requirements to fetch.
     */
    orderBy?: RequirementOrderByWithRelationInput | RequirementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Requirements.
     */
    cursor?: RequirementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Requirements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Requirements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Requirements.
     */
    distinct?: RequirementScalarFieldEnum | RequirementScalarFieldEnum[]
  }

  /**
   * Requirement findMany
   */
  export type RequirementFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Requirement
     */
    select?: RequirementSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementInclude<ExtArgs> | null
    /**
     * Filter, which Requirements to fetch.
     */
    where?: RequirementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Requirements to fetch.
     */
    orderBy?: RequirementOrderByWithRelationInput | RequirementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Requirements.
     */
    cursor?: RequirementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Requirements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Requirements.
     */
    skip?: number
    distinct?: RequirementScalarFieldEnum | RequirementScalarFieldEnum[]
  }

  /**
   * Requirement create
   */
  export type RequirementCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Requirement
     */
    select?: RequirementSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementInclude<ExtArgs> | null
    /**
     * The data needed to create a Requirement.
     */
    data: XOR<RequirementCreateInput, RequirementUncheckedCreateInput>
  }

  /**
   * Requirement createMany
   */
  export type RequirementCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Requirements.
     */
    data: RequirementCreateManyInput | RequirementCreateManyInput[]
  }

  /**
   * Requirement createManyAndReturn
   */
  export type RequirementCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Requirement
     */
    select?: RequirementSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Requirements.
     */
    data: RequirementCreateManyInput | RequirementCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Requirement update
   */
  export type RequirementUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Requirement
     */
    select?: RequirementSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementInclude<ExtArgs> | null
    /**
     * The data needed to update a Requirement.
     */
    data: XOR<RequirementUpdateInput, RequirementUncheckedUpdateInput>
    /**
     * Choose, which Requirement to update.
     */
    where: RequirementWhereUniqueInput
  }

  /**
   * Requirement updateMany
   */
  export type RequirementUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Requirements.
     */
    data: XOR<RequirementUpdateManyMutationInput, RequirementUncheckedUpdateManyInput>
    /**
     * Filter which Requirements to update
     */
    where?: RequirementWhereInput
  }

  /**
   * Requirement upsert
   */
  export type RequirementUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Requirement
     */
    select?: RequirementSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementInclude<ExtArgs> | null
    /**
     * The filter to search for the Requirement to update in case it exists.
     */
    where: RequirementWhereUniqueInput
    /**
     * In case the Requirement found by the `where` argument doesn't exist, create a new Requirement with this data.
     */
    create: XOR<RequirementCreateInput, RequirementUncheckedCreateInput>
    /**
     * In case the Requirement was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RequirementUpdateInput, RequirementUncheckedUpdateInput>
  }

  /**
   * Requirement delete
   */
  export type RequirementDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Requirement
     */
    select?: RequirementSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementInclude<ExtArgs> | null
    /**
     * Filter which Requirement to delete.
     */
    where: RequirementWhereUniqueInput
  }

  /**
   * Requirement deleteMany
   */
  export type RequirementDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Requirements to delete
     */
    where?: RequirementWhereInput
  }

  /**
   * Requirement.workstreams
   */
  export type Requirement$workstreamsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequirementWorkstream
     */
    select?: RequirementWorkstreamSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementWorkstreamInclude<ExtArgs> | null
    where?: RequirementWorkstreamWhereInput
    orderBy?: RequirementWorkstreamOrderByWithRelationInput | RequirementWorkstreamOrderByWithRelationInput[]
    cursor?: RequirementWorkstreamWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RequirementWorkstreamScalarFieldEnum | RequirementWorkstreamScalarFieldEnum[]
  }

  /**
   * Requirement without action
   */
  export type RequirementDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Requirement
     */
    select?: RequirementSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementInclude<ExtArgs> | null
  }


  /**
   * Model RegulationCountry
   */

  export type AggregateRegulationCountry = {
    _count: RegulationCountryCountAggregateOutputType | null
    _min: RegulationCountryMinAggregateOutputType | null
    _max: RegulationCountryMaxAggregateOutputType | null
  }

  export type RegulationCountryMinAggregateOutputType = {
    id: string | null
    regulationId: string | null
    countryCode: string | null
    createdAt: Date | null
  }

  export type RegulationCountryMaxAggregateOutputType = {
    id: string | null
    regulationId: string | null
    countryCode: string | null
    createdAt: Date | null
  }

  export type RegulationCountryCountAggregateOutputType = {
    id: number
    regulationId: number
    countryCode: number
    createdAt: number
    _all: number
  }


  export type RegulationCountryMinAggregateInputType = {
    id?: true
    regulationId?: true
    countryCode?: true
    createdAt?: true
  }

  export type RegulationCountryMaxAggregateInputType = {
    id?: true
    regulationId?: true
    countryCode?: true
    createdAt?: true
  }

  export type RegulationCountryCountAggregateInputType = {
    id?: true
    regulationId?: true
    countryCode?: true
    createdAt?: true
    _all?: true
  }

  export type RegulationCountryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RegulationCountry to aggregate.
     */
    where?: RegulationCountryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RegulationCountries to fetch.
     */
    orderBy?: RegulationCountryOrderByWithRelationInput | RegulationCountryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RegulationCountryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RegulationCountries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RegulationCountries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RegulationCountries
    **/
    _count?: true | RegulationCountryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RegulationCountryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RegulationCountryMaxAggregateInputType
  }

  export type GetRegulationCountryAggregateType<T extends RegulationCountryAggregateArgs> = {
        [P in keyof T & keyof AggregateRegulationCountry]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRegulationCountry[P]>
      : GetScalarType<T[P], AggregateRegulationCountry[P]>
  }




  export type RegulationCountryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RegulationCountryWhereInput
    orderBy?: RegulationCountryOrderByWithAggregationInput | RegulationCountryOrderByWithAggregationInput[]
    by: RegulationCountryScalarFieldEnum[] | RegulationCountryScalarFieldEnum
    having?: RegulationCountryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RegulationCountryCountAggregateInputType | true
    _min?: RegulationCountryMinAggregateInputType
    _max?: RegulationCountryMaxAggregateInputType
  }

  export type RegulationCountryGroupByOutputType = {
    id: string
    regulationId: string
    countryCode: string
    createdAt: Date
    _count: RegulationCountryCountAggregateOutputType | null
    _min: RegulationCountryMinAggregateOutputType | null
    _max: RegulationCountryMaxAggregateOutputType | null
  }

  type GetRegulationCountryGroupByPayload<T extends RegulationCountryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RegulationCountryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RegulationCountryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RegulationCountryGroupByOutputType[P]>
            : GetScalarType<T[P], RegulationCountryGroupByOutputType[P]>
        }
      >
    >


  export type RegulationCountrySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    regulationId?: boolean
    countryCode?: boolean
    createdAt?: boolean
    regulation?: boolean | RegulationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["regulationCountry"]>

  export type RegulationCountrySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    regulationId?: boolean
    countryCode?: boolean
    createdAt?: boolean
    regulation?: boolean | RegulationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["regulationCountry"]>

  export type RegulationCountrySelectScalar = {
    id?: boolean
    regulationId?: boolean
    countryCode?: boolean
    createdAt?: boolean
  }

  export type RegulationCountryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    regulation?: boolean | RegulationDefaultArgs<ExtArgs>
  }
  export type RegulationCountryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    regulation?: boolean | RegulationDefaultArgs<ExtArgs>
  }

  export type $RegulationCountryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RegulationCountry"
    objects: {
      regulation: Prisma.$RegulationPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      regulationId: string
      countryCode: string
      createdAt: Date
    }, ExtArgs["result"]["regulationCountry"]>
    composites: {}
  }

  type RegulationCountryGetPayload<S extends boolean | null | undefined | RegulationCountryDefaultArgs> = $Result.GetResult<Prisma.$RegulationCountryPayload, S>

  type RegulationCountryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<RegulationCountryFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: RegulationCountryCountAggregateInputType | true
    }

  export interface RegulationCountryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RegulationCountry'], meta: { name: 'RegulationCountry' } }
    /**
     * Find zero or one RegulationCountry that matches the filter.
     * @param {RegulationCountryFindUniqueArgs} args - Arguments to find a RegulationCountry
     * @example
     * // Get one RegulationCountry
     * const regulationCountry = await prisma.regulationCountry.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RegulationCountryFindUniqueArgs>(args: SelectSubset<T, RegulationCountryFindUniqueArgs<ExtArgs>>): Prisma__RegulationCountryClient<$Result.GetResult<Prisma.$RegulationCountryPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one RegulationCountry that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {RegulationCountryFindUniqueOrThrowArgs} args - Arguments to find a RegulationCountry
     * @example
     * // Get one RegulationCountry
     * const regulationCountry = await prisma.regulationCountry.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RegulationCountryFindUniqueOrThrowArgs>(args: SelectSubset<T, RegulationCountryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RegulationCountryClient<$Result.GetResult<Prisma.$RegulationCountryPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first RegulationCountry that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegulationCountryFindFirstArgs} args - Arguments to find a RegulationCountry
     * @example
     * // Get one RegulationCountry
     * const regulationCountry = await prisma.regulationCountry.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RegulationCountryFindFirstArgs>(args?: SelectSubset<T, RegulationCountryFindFirstArgs<ExtArgs>>): Prisma__RegulationCountryClient<$Result.GetResult<Prisma.$RegulationCountryPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first RegulationCountry that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegulationCountryFindFirstOrThrowArgs} args - Arguments to find a RegulationCountry
     * @example
     * // Get one RegulationCountry
     * const regulationCountry = await prisma.regulationCountry.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RegulationCountryFindFirstOrThrowArgs>(args?: SelectSubset<T, RegulationCountryFindFirstOrThrowArgs<ExtArgs>>): Prisma__RegulationCountryClient<$Result.GetResult<Prisma.$RegulationCountryPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more RegulationCountries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegulationCountryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RegulationCountries
     * const regulationCountries = await prisma.regulationCountry.findMany()
     * 
     * // Get first 10 RegulationCountries
     * const regulationCountries = await prisma.regulationCountry.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const regulationCountryWithIdOnly = await prisma.regulationCountry.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RegulationCountryFindManyArgs>(args?: SelectSubset<T, RegulationCountryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RegulationCountryPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a RegulationCountry.
     * @param {RegulationCountryCreateArgs} args - Arguments to create a RegulationCountry.
     * @example
     * // Create one RegulationCountry
     * const RegulationCountry = await prisma.regulationCountry.create({
     *   data: {
     *     // ... data to create a RegulationCountry
     *   }
     * })
     * 
     */
    create<T extends RegulationCountryCreateArgs>(args: SelectSubset<T, RegulationCountryCreateArgs<ExtArgs>>): Prisma__RegulationCountryClient<$Result.GetResult<Prisma.$RegulationCountryPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many RegulationCountries.
     * @param {RegulationCountryCreateManyArgs} args - Arguments to create many RegulationCountries.
     * @example
     * // Create many RegulationCountries
     * const regulationCountry = await prisma.regulationCountry.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RegulationCountryCreateManyArgs>(args?: SelectSubset<T, RegulationCountryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RegulationCountries and returns the data saved in the database.
     * @param {RegulationCountryCreateManyAndReturnArgs} args - Arguments to create many RegulationCountries.
     * @example
     * // Create many RegulationCountries
     * const regulationCountry = await prisma.regulationCountry.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RegulationCountries and only return the `id`
     * const regulationCountryWithIdOnly = await prisma.regulationCountry.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RegulationCountryCreateManyAndReturnArgs>(args?: SelectSubset<T, RegulationCountryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RegulationCountryPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a RegulationCountry.
     * @param {RegulationCountryDeleteArgs} args - Arguments to delete one RegulationCountry.
     * @example
     * // Delete one RegulationCountry
     * const RegulationCountry = await prisma.regulationCountry.delete({
     *   where: {
     *     // ... filter to delete one RegulationCountry
     *   }
     * })
     * 
     */
    delete<T extends RegulationCountryDeleteArgs>(args: SelectSubset<T, RegulationCountryDeleteArgs<ExtArgs>>): Prisma__RegulationCountryClient<$Result.GetResult<Prisma.$RegulationCountryPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one RegulationCountry.
     * @param {RegulationCountryUpdateArgs} args - Arguments to update one RegulationCountry.
     * @example
     * // Update one RegulationCountry
     * const regulationCountry = await prisma.regulationCountry.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RegulationCountryUpdateArgs>(args: SelectSubset<T, RegulationCountryUpdateArgs<ExtArgs>>): Prisma__RegulationCountryClient<$Result.GetResult<Prisma.$RegulationCountryPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more RegulationCountries.
     * @param {RegulationCountryDeleteManyArgs} args - Arguments to filter RegulationCountries to delete.
     * @example
     * // Delete a few RegulationCountries
     * const { count } = await prisma.regulationCountry.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RegulationCountryDeleteManyArgs>(args?: SelectSubset<T, RegulationCountryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RegulationCountries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegulationCountryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RegulationCountries
     * const regulationCountry = await prisma.regulationCountry.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RegulationCountryUpdateManyArgs>(args: SelectSubset<T, RegulationCountryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one RegulationCountry.
     * @param {RegulationCountryUpsertArgs} args - Arguments to update or create a RegulationCountry.
     * @example
     * // Update or create a RegulationCountry
     * const regulationCountry = await prisma.regulationCountry.upsert({
     *   create: {
     *     // ... data to create a RegulationCountry
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RegulationCountry we want to update
     *   }
     * })
     */
    upsert<T extends RegulationCountryUpsertArgs>(args: SelectSubset<T, RegulationCountryUpsertArgs<ExtArgs>>): Prisma__RegulationCountryClient<$Result.GetResult<Prisma.$RegulationCountryPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of RegulationCountries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegulationCountryCountArgs} args - Arguments to filter RegulationCountries to count.
     * @example
     * // Count the number of RegulationCountries
     * const count = await prisma.regulationCountry.count({
     *   where: {
     *     // ... the filter for the RegulationCountries we want to count
     *   }
     * })
    **/
    count<T extends RegulationCountryCountArgs>(
      args?: Subset<T, RegulationCountryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RegulationCountryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RegulationCountry.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegulationCountryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RegulationCountryAggregateArgs>(args: Subset<T, RegulationCountryAggregateArgs>): Prisma.PrismaPromise<GetRegulationCountryAggregateType<T>>

    /**
     * Group by RegulationCountry.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegulationCountryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RegulationCountryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RegulationCountryGroupByArgs['orderBy'] }
        : { orderBy?: RegulationCountryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RegulationCountryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRegulationCountryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RegulationCountry model
   */
  readonly fields: RegulationCountryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RegulationCountry.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RegulationCountryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    regulation<T extends RegulationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RegulationDefaultArgs<ExtArgs>>): Prisma__RegulationClient<$Result.GetResult<Prisma.$RegulationPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RegulationCountry model
   */ 
  interface RegulationCountryFieldRefs {
    readonly id: FieldRef<"RegulationCountry", 'String'>
    readonly regulationId: FieldRef<"RegulationCountry", 'String'>
    readonly countryCode: FieldRef<"RegulationCountry", 'String'>
    readonly createdAt: FieldRef<"RegulationCountry", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RegulationCountry findUnique
   */
  export type RegulationCountryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegulationCountry
     */
    select?: RegulationCountrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegulationCountryInclude<ExtArgs> | null
    /**
     * Filter, which RegulationCountry to fetch.
     */
    where: RegulationCountryWhereUniqueInput
  }

  /**
   * RegulationCountry findUniqueOrThrow
   */
  export type RegulationCountryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegulationCountry
     */
    select?: RegulationCountrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegulationCountryInclude<ExtArgs> | null
    /**
     * Filter, which RegulationCountry to fetch.
     */
    where: RegulationCountryWhereUniqueInput
  }

  /**
   * RegulationCountry findFirst
   */
  export type RegulationCountryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegulationCountry
     */
    select?: RegulationCountrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegulationCountryInclude<ExtArgs> | null
    /**
     * Filter, which RegulationCountry to fetch.
     */
    where?: RegulationCountryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RegulationCountries to fetch.
     */
    orderBy?: RegulationCountryOrderByWithRelationInput | RegulationCountryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RegulationCountries.
     */
    cursor?: RegulationCountryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RegulationCountries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RegulationCountries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RegulationCountries.
     */
    distinct?: RegulationCountryScalarFieldEnum | RegulationCountryScalarFieldEnum[]
  }

  /**
   * RegulationCountry findFirstOrThrow
   */
  export type RegulationCountryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegulationCountry
     */
    select?: RegulationCountrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegulationCountryInclude<ExtArgs> | null
    /**
     * Filter, which RegulationCountry to fetch.
     */
    where?: RegulationCountryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RegulationCountries to fetch.
     */
    orderBy?: RegulationCountryOrderByWithRelationInput | RegulationCountryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RegulationCountries.
     */
    cursor?: RegulationCountryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RegulationCountries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RegulationCountries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RegulationCountries.
     */
    distinct?: RegulationCountryScalarFieldEnum | RegulationCountryScalarFieldEnum[]
  }

  /**
   * RegulationCountry findMany
   */
  export type RegulationCountryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegulationCountry
     */
    select?: RegulationCountrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegulationCountryInclude<ExtArgs> | null
    /**
     * Filter, which RegulationCountries to fetch.
     */
    where?: RegulationCountryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RegulationCountries to fetch.
     */
    orderBy?: RegulationCountryOrderByWithRelationInput | RegulationCountryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RegulationCountries.
     */
    cursor?: RegulationCountryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RegulationCountries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RegulationCountries.
     */
    skip?: number
    distinct?: RegulationCountryScalarFieldEnum | RegulationCountryScalarFieldEnum[]
  }

  /**
   * RegulationCountry create
   */
  export type RegulationCountryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegulationCountry
     */
    select?: RegulationCountrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegulationCountryInclude<ExtArgs> | null
    /**
     * The data needed to create a RegulationCountry.
     */
    data: XOR<RegulationCountryCreateInput, RegulationCountryUncheckedCreateInput>
  }

  /**
   * RegulationCountry createMany
   */
  export type RegulationCountryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RegulationCountries.
     */
    data: RegulationCountryCreateManyInput | RegulationCountryCreateManyInput[]
  }

  /**
   * RegulationCountry createManyAndReturn
   */
  export type RegulationCountryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegulationCountry
     */
    select?: RegulationCountrySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many RegulationCountries.
     */
    data: RegulationCountryCreateManyInput | RegulationCountryCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegulationCountryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RegulationCountry update
   */
  export type RegulationCountryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegulationCountry
     */
    select?: RegulationCountrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegulationCountryInclude<ExtArgs> | null
    /**
     * The data needed to update a RegulationCountry.
     */
    data: XOR<RegulationCountryUpdateInput, RegulationCountryUncheckedUpdateInput>
    /**
     * Choose, which RegulationCountry to update.
     */
    where: RegulationCountryWhereUniqueInput
  }

  /**
   * RegulationCountry updateMany
   */
  export type RegulationCountryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RegulationCountries.
     */
    data: XOR<RegulationCountryUpdateManyMutationInput, RegulationCountryUncheckedUpdateManyInput>
    /**
     * Filter which RegulationCountries to update
     */
    where?: RegulationCountryWhereInput
  }

  /**
   * RegulationCountry upsert
   */
  export type RegulationCountryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegulationCountry
     */
    select?: RegulationCountrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegulationCountryInclude<ExtArgs> | null
    /**
     * The filter to search for the RegulationCountry to update in case it exists.
     */
    where: RegulationCountryWhereUniqueInput
    /**
     * In case the RegulationCountry found by the `where` argument doesn't exist, create a new RegulationCountry with this data.
     */
    create: XOR<RegulationCountryCreateInput, RegulationCountryUncheckedCreateInput>
    /**
     * In case the RegulationCountry was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RegulationCountryUpdateInput, RegulationCountryUncheckedUpdateInput>
  }

  /**
   * RegulationCountry delete
   */
  export type RegulationCountryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegulationCountry
     */
    select?: RegulationCountrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegulationCountryInclude<ExtArgs> | null
    /**
     * Filter which RegulationCountry to delete.
     */
    where: RegulationCountryWhereUniqueInput
  }

  /**
   * RegulationCountry deleteMany
   */
  export type RegulationCountryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RegulationCountries to delete
     */
    where?: RegulationCountryWhereInput
  }

  /**
   * RegulationCountry without action
   */
  export type RegulationCountryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegulationCountry
     */
    select?: RegulationCountrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegulationCountryInclude<ExtArgs> | null
  }


  /**
   * Model Workstream
   */

  export type AggregateWorkstream = {
    _count: WorkstreamCountAggregateOutputType | null
    _min: WorkstreamMinAggregateOutputType | null
    _max: WorkstreamMaxAggregateOutputType | null
  }

  export type WorkstreamMinAggregateOutputType = {
    id: string | null
    code: string | null
    name: string | null
    description: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WorkstreamMaxAggregateOutputType = {
    id: string | null
    code: string | null
    name: string | null
    description: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WorkstreamCountAggregateOutputType = {
    id: number
    code: number
    name: number
    description: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type WorkstreamMinAggregateInputType = {
    id?: true
    code?: true
    name?: true
    description?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WorkstreamMaxAggregateInputType = {
    id?: true
    code?: true
    name?: true
    description?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WorkstreamCountAggregateInputType = {
    id?: true
    code?: true
    name?: true
    description?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type WorkstreamAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Workstream to aggregate.
     */
    where?: WorkstreamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Workstreams to fetch.
     */
    orderBy?: WorkstreamOrderByWithRelationInput | WorkstreamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WorkstreamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Workstreams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Workstreams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Workstreams
    **/
    _count?: true | WorkstreamCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WorkstreamMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WorkstreamMaxAggregateInputType
  }

  export type GetWorkstreamAggregateType<T extends WorkstreamAggregateArgs> = {
        [P in keyof T & keyof AggregateWorkstream]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWorkstream[P]>
      : GetScalarType<T[P], AggregateWorkstream[P]>
  }




  export type WorkstreamGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WorkstreamWhereInput
    orderBy?: WorkstreamOrderByWithAggregationInput | WorkstreamOrderByWithAggregationInput[]
    by: WorkstreamScalarFieldEnum[] | WorkstreamScalarFieldEnum
    having?: WorkstreamScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WorkstreamCountAggregateInputType | true
    _min?: WorkstreamMinAggregateInputType
    _max?: WorkstreamMaxAggregateInputType
  }

  export type WorkstreamGroupByOutputType = {
    id: string
    code: string
    name: string
    description: string | null
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: WorkstreamCountAggregateOutputType | null
    _min: WorkstreamMinAggregateOutputType | null
    _max: WorkstreamMaxAggregateOutputType | null
  }

  type GetWorkstreamGroupByPayload<T extends WorkstreamGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WorkstreamGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WorkstreamGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WorkstreamGroupByOutputType[P]>
            : GetScalarType<T[P], WorkstreamGroupByOutputType[P]>
        }
      >
    >


  export type WorkstreamSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    description?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    requirementMappings?: boolean | Workstream$requirementMappingsArgs<ExtArgs>
    _count?: boolean | WorkstreamCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["workstream"]>

  export type WorkstreamSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    description?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["workstream"]>

  export type WorkstreamSelectScalar = {
    id?: boolean
    code?: boolean
    name?: boolean
    description?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type WorkstreamInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    requirementMappings?: boolean | Workstream$requirementMappingsArgs<ExtArgs>
    _count?: boolean | WorkstreamCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type WorkstreamIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $WorkstreamPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Workstream"
    objects: {
      requirementMappings: Prisma.$RequirementWorkstreamPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      code: string
      name: string
      description: string | null
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["workstream"]>
    composites: {}
  }

  type WorkstreamGetPayload<S extends boolean | null | undefined | WorkstreamDefaultArgs> = $Result.GetResult<Prisma.$WorkstreamPayload, S>

  type WorkstreamCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<WorkstreamFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: WorkstreamCountAggregateInputType | true
    }

  export interface WorkstreamDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Workstream'], meta: { name: 'Workstream' } }
    /**
     * Find zero or one Workstream that matches the filter.
     * @param {WorkstreamFindUniqueArgs} args - Arguments to find a Workstream
     * @example
     * // Get one Workstream
     * const workstream = await prisma.workstream.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WorkstreamFindUniqueArgs>(args: SelectSubset<T, WorkstreamFindUniqueArgs<ExtArgs>>): Prisma__WorkstreamClient<$Result.GetResult<Prisma.$WorkstreamPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Workstream that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {WorkstreamFindUniqueOrThrowArgs} args - Arguments to find a Workstream
     * @example
     * // Get one Workstream
     * const workstream = await prisma.workstream.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WorkstreamFindUniqueOrThrowArgs>(args: SelectSubset<T, WorkstreamFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WorkstreamClient<$Result.GetResult<Prisma.$WorkstreamPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Workstream that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WorkstreamFindFirstArgs} args - Arguments to find a Workstream
     * @example
     * // Get one Workstream
     * const workstream = await prisma.workstream.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WorkstreamFindFirstArgs>(args?: SelectSubset<T, WorkstreamFindFirstArgs<ExtArgs>>): Prisma__WorkstreamClient<$Result.GetResult<Prisma.$WorkstreamPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Workstream that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WorkstreamFindFirstOrThrowArgs} args - Arguments to find a Workstream
     * @example
     * // Get one Workstream
     * const workstream = await prisma.workstream.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WorkstreamFindFirstOrThrowArgs>(args?: SelectSubset<T, WorkstreamFindFirstOrThrowArgs<ExtArgs>>): Prisma__WorkstreamClient<$Result.GetResult<Prisma.$WorkstreamPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Workstreams that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WorkstreamFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Workstreams
     * const workstreams = await prisma.workstream.findMany()
     * 
     * // Get first 10 Workstreams
     * const workstreams = await prisma.workstream.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const workstreamWithIdOnly = await prisma.workstream.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WorkstreamFindManyArgs>(args?: SelectSubset<T, WorkstreamFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WorkstreamPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Workstream.
     * @param {WorkstreamCreateArgs} args - Arguments to create a Workstream.
     * @example
     * // Create one Workstream
     * const Workstream = await prisma.workstream.create({
     *   data: {
     *     // ... data to create a Workstream
     *   }
     * })
     * 
     */
    create<T extends WorkstreamCreateArgs>(args: SelectSubset<T, WorkstreamCreateArgs<ExtArgs>>): Prisma__WorkstreamClient<$Result.GetResult<Prisma.$WorkstreamPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Workstreams.
     * @param {WorkstreamCreateManyArgs} args - Arguments to create many Workstreams.
     * @example
     * // Create many Workstreams
     * const workstream = await prisma.workstream.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WorkstreamCreateManyArgs>(args?: SelectSubset<T, WorkstreamCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Workstreams and returns the data saved in the database.
     * @param {WorkstreamCreateManyAndReturnArgs} args - Arguments to create many Workstreams.
     * @example
     * // Create many Workstreams
     * const workstream = await prisma.workstream.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Workstreams and only return the `id`
     * const workstreamWithIdOnly = await prisma.workstream.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WorkstreamCreateManyAndReturnArgs>(args?: SelectSubset<T, WorkstreamCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WorkstreamPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Workstream.
     * @param {WorkstreamDeleteArgs} args - Arguments to delete one Workstream.
     * @example
     * // Delete one Workstream
     * const Workstream = await prisma.workstream.delete({
     *   where: {
     *     // ... filter to delete one Workstream
     *   }
     * })
     * 
     */
    delete<T extends WorkstreamDeleteArgs>(args: SelectSubset<T, WorkstreamDeleteArgs<ExtArgs>>): Prisma__WorkstreamClient<$Result.GetResult<Prisma.$WorkstreamPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Workstream.
     * @param {WorkstreamUpdateArgs} args - Arguments to update one Workstream.
     * @example
     * // Update one Workstream
     * const workstream = await prisma.workstream.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WorkstreamUpdateArgs>(args: SelectSubset<T, WorkstreamUpdateArgs<ExtArgs>>): Prisma__WorkstreamClient<$Result.GetResult<Prisma.$WorkstreamPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Workstreams.
     * @param {WorkstreamDeleteManyArgs} args - Arguments to filter Workstreams to delete.
     * @example
     * // Delete a few Workstreams
     * const { count } = await prisma.workstream.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WorkstreamDeleteManyArgs>(args?: SelectSubset<T, WorkstreamDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Workstreams.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WorkstreamUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Workstreams
     * const workstream = await prisma.workstream.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WorkstreamUpdateManyArgs>(args: SelectSubset<T, WorkstreamUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Workstream.
     * @param {WorkstreamUpsertArgs} args - Arguments to update or create a Workstream.
     * @example
     * // Update or create a Workstream
     * const workstream = await prisma.workstream.upsert({
     *   create: {
     *     // ... data to create a Workstream
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Workstream we want to update
     *   }
     * })
     */
    upsert<T extends WorkstreamUpsertArgs>(args: SelectSubset<T, WorkstreamUpsertArgs<ExtArgs>>): Prisma__WorkstreamClient<$Result.GetResult<Prisma.$WorkstreamPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Workstreams.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WorkstreamCountArgs} args - Arguments to filter Workstreams to count.
     * @example
     * // Count the number of Workstreams
     * const count = await prisma.workstream.count({
     *   where: {
     *     // ... the filter for the Workstreams we want to count
     *   }
     * })
    **/
    count<T extends WorkstreamCountArgs>(
      args?: Subset<T, WorkstreamCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WorkstreamCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Workstream.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WorkstreamAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WorkstreamAggregateArgs>(args: Subset<T, WorkstreamAggregateArgs>): Prisma.PrismaPromise<GetWorkstreamAggregateType<T>>

    /**
     * Group by Workstream.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WorkstreamGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WorkstreamGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WorkstreamGroupByArgs['orderBy'] }
        : { orderBy?: WorkstreamGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WorkstreamGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWorkstreamGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Workstream model
   */
  readonly fields: WorkstreamFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Workstream.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WorkstreamClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    requirementMappings<T extends Workstream$requirementMappingsArgs<ExtArgs> = {}>(args?: Subset<T, Workstream$requirementMappingsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RequirementWorkstreamPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Workstream model
   */ 
  interface WorkstreamFieldRefs {
    readonly id: FieldRef<"Workstream", 'String'>
    readonly code: FieldRef<"Workstream", 'String'>
    readonly name: FieldRef<"Workstream", 'String'>
    readonly description: FieldRef<"Workstream", 'String'>
    readonly isActive: FieldRef<"Workstream", 'Boolean'>
    readonly createdAt: FieldRef<"Workstream", 'DateTime'>
    readonly updatedAt: FieldRef<"Workstream", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Workstream findUnique
   */
  export type WorkstreamFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Workstream
     */
    select?: WorkstreamSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkstreamInclude<ExtArgs> | null
    /**
     * Filter, which Workstream to fetch.
     */
    where: WorkstreamWhereUniqueInput
  }

  /**
   * Workstream findUniqueOrThrow
   */
  export type WorkstreamFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Workstream
     */
    select?: WorkstreamSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkstreamInclude<ExtArgs> | null
    /**
     * Filter, which Workstream to fetch.
     */
    where: WorkstreamWhereUniqueInput
  }

  /**
   * Workstream findFirst
   */
  export type WorkstreamFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Workstream
     */
    select?: WorkstreamSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkstreamInclude<ExtArgs> | null
    /**
     * Filter, which Workstream to fetch.
     */
    where?: WorkstreamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Workstreams to fetch.
     */
    orderBy?: WorkstreamOrderByWithRelationInput | WorkstreamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Workstreams.
     */
    cursor?: WorkstreamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Workstreams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Workstreams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Workstreams.
     */
    distinct?: WorkstreamScalarFieldEnum | WorkstreamScalarFieldEnum[]
  }

  /**
   * Workstream findFirstOrThrow
   */
  export type WorkstreamFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Workstream
     */
    select?: WorkstreamSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkstreamInclude<ExtArgs> | null
    /**
     * Filter, which Workstream to fetch.
     */
    where?: WorkstreamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Workstreams to fetch.
     */
    orderBy?: WorkstreamOrderByWithRelationInput | WorkstreamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Workstreams.
     */
    cursor?: WorkstreamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Workstreams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Workstreams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Workstreams.
     */
    distinct?: WorkstreamScalarFieldEnum | WorkstreamScalarFieldEnum[]
  }

  /**
   * Workstream findMany
   */
  export type WorkstreamFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Workstream
     */
    select?: WorkstreamSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkstreamInclude<ExtArgs> | null
    /**
     * Filter, which Workstreams to fetch.
     */
    where?: WorkstreamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Workstreams to fetch.
     */
    orderBy?: WorkstreamOrderByWithRelationInput | WorkstreamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Workstreams.
     */
    cursor?: WorkstreamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Workstreams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Workstreams.
     */
    skip?: number
    distinct?: WorkstreamScalarFieldEnum | WorkstreamScalarFieldEnum[]
  }

  /**
   * Workstream create
   */
  export type WorkstreamCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Workstream
     */
    select?: WorkstreamSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkstreamInclude<ExtArgs> | null
    /**
     * The data needed to create a Workstream.
     */
    data: XOR<WorkstreamCreateInput, WorkstreamUncheckedCreateInput>
  }

  /**
   * Workstream createMany
   */
  export type WorkstreamCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Workstreams.
     */
    data: WorkstreamCreateManyInput | WorkstreamCreateManyInput[]
  }

  /**
   * Workstream createManyAndReturn
   */
  export type WorkstreamCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Workstream
     */
    select?: WorkstreamSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Workstreams.
     */
    data: WorkstreamCreateManyInput | WorkstreamCreateManyInput[]
  }

  /**
   * Workstream update
   */
  export type WorkstreamUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Workstream
     */
    select?: WorkstreamSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkstreamInclude<ExtArgs> | null
    /**
     * The data needed to update a Workstream.
     */
    data: XOR<WorkstreamUpdateInput, WorkstreamUncheckedUpdateInput>
    /**
     * Choose, which Workstream to update.
     */
    where: WorkstreamWhereUniqueInput
  }

  /**
   * Workstream updateMany
   */
  export type WorkstreamUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Workstreams.
     */
    data: XOR<WorkstreamUpdateManyMutationInput, WorkstreamUncheckedUpdateManyInput>
    /**
     * Filter which Workstreams to update
     */
    where?: WorkstreamWhereInput
  }

  /**
   * Workstream upsert
   */
  export type WorkstreamUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Workstream
     */
    select?: WorkstreamSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkstreamInclude<ExtArgs> | null
    /**
     * The filter to search for the Workstream to update in case it exists.
     */
    where: WorkstreamWhereUniqueInput
    /**
     * In case the Workstream found by the `where` argument doesn't exist, create a new Workstream with this data.
     */
    create: XOR<WorkstreamCreateInput, WorkstreamUncheckedCreateInput>
    /**
     * In case the Workstream was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WorkstreamUpdateInput, WorkstreamUncheckedUpdateInput>
  }

  /**
   * Workstream delete
   */
  export type WorkstreamDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Workstream
     */
    select?: WorkstreamSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkstreamInclude<ExtArgs> | null
    /**
     * Filter which Workstream to delete.
     */
    where: WorkstreamWhereUniqueInput
  }

  /**
   * Workstream deleteMany
   */
  export type WorkstreamDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Workstreams to delete
     */
    where?: WorkstreamWhereInput
  }

  /**
   * Workstream.requirementMappings
   */
  export type Workstream$requirementMappingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequirementWorkstream
     */
    select?: RequirementWorkstreamSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementWorkstreamInclude<ExtArgs> | null
    where?: RequirementWorkstreamWhereInput
    orderBy?: RequirementWorkstreamOrderByWithRelationInput | RequirementWorkstreamOrderByWithRelationInput[]
    cursor?: RequirementWorkstreamWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RequirementWorkstreamScalarFieldEnum | RequirementWorkstreamScalarFieldEnum[]
  }

  /**
   * Workstream without action
   */
  export type WorkstreamDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Workstream
     */
    select?: WorkstreamSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkstreamInclude<ExtArgs> | null
  }


  /**
   * Model RequirementWorkstream
   */

  export type AggregateRequirementWorkstream = {
    _count: RequirementWorkstreamCountAggregateOutputType | null
    _min: RequirementWorkstreamMinAggregateOutputType | null
    _max: RequirementWorkstreamMaxAggregateOutputType | null
  }

  export type RequirementWorkstreamMinAggregateOutputType = {
    id: string | null
    requirementId: string | null
    workstreamId: string | null
    mappingType: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RequirementWorkstreamMaxAggregateOutputType = {
    id: string | null
    requirementId: string | null
    workstreamId: string | null
    mappingType: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RequirementWorkstreamCountAggregateOutputType = {
    id: number
    requirementId: number
    workstreamId: number
    mappingType: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type RequirementWorkstreamMinAggregateInputType = {
    id?: true
    requirementId?: true
    workstreamId?: true
    mappingType?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RequirementWorkstreamMaxAggregateInputType = {
    id?: true
    requirementId?: true
    workstreamId?: true
    mappingType?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RequirementWorkstreamCountAggregateInputType = {
    id?: true
    requirementId?: true
    workstreamId?: true
    mappingType?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type RequirementWorkstreamAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RequirementWorkstream to aggregate.
     */
    where?: RequirementWorkstreamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RequirementWorkstreams to fetch.
     */
    orderBy?: RequirementWorkstreamOrderByWithRelationInput | RequirementWorkstreamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RequirementWorkstreamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RequirementWorkstreams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RequirementWorkstreams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RequirementWorkstreams
    **/
    _count?: true | RequirementWorkstreamCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RequirementWorkstreamMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RequirementWorkstreamMaxAggregateInputType
  }

  export type GetRequirementWorkstreamAggregateType<T extends RequirementWorkstreamAggregateArgs> = {
        [P in keyof T & keyof AggregateRequirementWorkstream]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRequirementWorkstream[P]>
      : GetScalarType<T[P], AggregateRequirementWorkstream[P]>
  }




  export type RequirementWorkstreamGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RequirementWorkstreamWhereInput
    orderBy?: RequirementWorkstreamOrderByWithAggregationInput | RequirementWorkstreamOrderByWithAggregationInput[]
    by: RequirementWorkstreamScalarFieldEnum[] | RequirementWorkstreamScalarFieldEnum
    having?: RequirementWorkstreamScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RequirementWorkstreamCountAggregateInputType | true
    _min?: RequirementWorkstreamMinAggregateInputType
    _max?: RequirementWorkstreamMaxAggregateInputType
  }

  export type RequirementWorkstreamGroupByOutputType = {
    id: string
    requirementId: string
    workstreamId: string
    mappingType: string
    createdAt: Date
    updatedAt: Date
    _count: RequirementWorkstreamCountAggregateOutputType | null
    _min: RequirementWorkstreamMinAggregateOutputType | null
    _max: RequirementWorkstreamMaxAggregateOutputType | null
  }

  type GetRequirementWorkstreamGroupByPayload<T extends RequirementWorkstreamGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RequirementWorkstreamGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RequirementWorkstreamGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RequirementWorkstreamGroupByOutputType[P]>
            : GetScalarType<T[P], RequirementWorkstreamGroupByOutputType[P]>
        }
      >
    >


  export type RequirementWorkstreamSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    requirementId?: boolean
    workstreamId?: boolean
    mappingType?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    requirement?: boolean | RequirementDefaultArgs<ExtArgs>
    workstream?: boolean | WorkstreamDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["requirementWorkstream"]>

  export type RequirementWorkstreamSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    requirementId?: boolean
    workstreamId?: boolean
    mappingType?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    requirement?: boolean | RequirementDefaultArgs<ExtArgs>
    workstream?: boolean | WorkstreamDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["requirementWorkstream"]>

  export type RequirementWorkstreamSelectScalar = {
    id?: boolean
    requirementId?: boolean
    workstreamId?: boolean
    mappingType?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type RequirementWorkstreamInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    requirement?: boolean | RequirementDefaultArgs<ExtArgs>
    workstream?: boolean | WorkstreamDefaultArgs<ExtArgs>
  }
  export type RequirementWorkstreamIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    requirement?: boolean | RequirementDefaultArgs<ExtArgs>
    workstream?: boolean | WorkstreamDefaultArgs<ExtArgs>
  }

  export type $RequirementWorkstreamPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RequirementWorkstream"
    objects: {
      requirement: Prisma.$RequirementPayload<ExtArgs>
      workstream: Prisma.$WorkstreamPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      requirementId: string
      workstreamId: string
      mappingType: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["requirementWorkstream"]>
    composites: {}
  }

  type RequirementWorkstreamGetPayload<S extends boolean | null | undefined | RequirementWorkstreamDefaultArgs> = $Result.GetResult<Prisma.$RequirementWorkstreamPayload, S>

  type RequirementWorkstreamCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<RequirementWorkstreamFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: RequirementWorkstreamCountAggregateInputType | true
    }

  export interface RequirementWorkstreamDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RequirementWorkstream'], meta: { name: 'RequirementWorkstream' } }
    /**
     * Find zero or one RequirementWorkstream that matches the filter.
     * @param {RequirementWorkstreamFindUniqueArgs} args - Arguments to find a RequirementWorkstream
     * @example
     * // Get one RequirementWorkstream
     * const requirementWorkstream = await prisma.requirementWorkstream.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RequirementWorkstreamFindUniqueArgs>(args: SelectSubset<T, RequirementWorkstreamFindUniqueArgs<ExtArgs>>): Prisma__RequirementWorkstreamClient<$Result.GetResult<Prisma.$RequirementWorkstreamPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one RequirementWorkstream that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {RequirementWorkstreamFindUniqueOrThrowArgs} args - Arguments to find a RequirementWorkstream
     * @example
     * // Get one RequirementWorkstream
     * const requirementWorkstream = await prisma.requirementWorkstream.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RequirementWorkstreamFindUniqueOrThrowArgs>(args: SelectSubset<T, RequirementWorkstreamFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RequirementWorkstreamClient<$Result.GetResult<Prisma.$RequirementWorkstreamPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first RequirementWorkstream that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RequirementWorkstreamFindFirstArgs} args - Arguments to find a RequirementWorkstream
     * @example
     * // Get one RequirementWorkstream
     * const requirementWorkstream = await prisma.requirementWorkstream.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RequirementWorkstreamFindFirstArgs>(args?: SelectSubset<T, RequirementWorkstreamFindFirstArgs<ExtArgs>>): Prisma__RequirementWorkstreamClient<$Result.GetResult<Prisma.$RequirementWorkstreamPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first RequirementWorkstream that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RequirementWorkstreamFindFirstOrThrowArgs} args - Arguments to find a RequirementWorkstream
     * @example
     * // Get one RequirementWorkstream
     * const requirementWorkstream = await prisma.requirementWorkstream.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RequirementWorkstreamFindFirstOrThrowArgs>(args?: SelectSubset<T, RequirementWorkstreamFindFirstOrThrowArgs<ExtArgs>>): Prisma__RequirementWorkstreamClient<$Result.GetResult<Prisma.$RequirementWorkstreamPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more RequirementWorkstreams that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RequirementWorkstreamFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RequirementWorkstreams
     * const requirementWorkstreams = await prisma.requirementWorkstream.findMany()
     * 
     * // Get first 10 RequirementWorkstreams
     * const requirementWorkstreams = await prisma.requirementWorkstream.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const requirementWorkstreamWithIdOnly = await prisma.requirementWorkstream.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RequirementWorkstreamFindManyArgs>(args?: SelectSubset<T, RequirementWorkstreamFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RequirementWorkstreamPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a RequirementWorkstream.
     * @param {RequirementWorkstreamCreateArgs} args - Arguments to create a RequirementWorkstream.
     * @example
     * // Create one RequirementWorkstream
     * const RequirementWorkstream = await prisma.requirementWorkstream.create({
     *   data: {
     *     // ... data to create a RequirementWorkstream
     *   }
     * })
     * 
     */
    create<T extends RequirementWorkstreamCreateArgs>(args: SelectSubset<T, RequirementWorkstreamCreateArgs<ExtArgs>>): Prisma__RequirementWorkstreamClient<$Result.GetResult<Prisma.$RequirementWorkstreamPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many RequirementWorkstreams.
     * @param {RequirementWorkstreamCreateManyArgs} args - Arguments to create many RequirementWorkstreams.
     * @example
     * // Create many RequirementWorkstreams
     * const requirementWorkstream = await prisma.requirementWorkstream.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RequirementWorkstreamCreateManyArgs>(args?: SelectSubset<T, RequirementWorkstreamCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RequirementWorkstreams and returns the data saved in the database.
     * @param {RequirementWorkstreamCreateManyAndReturnArgs} args - Arguments to create many RequirementWorkstreams.
     * @example
     * // Create many RequirementWorkstreams
     * const requirementWorkstream = await prisma.requirementWorkstream.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RequirementWorkstreams and only return the `id`
     * const requirementWorkstreamWithIdOnly = await prisma.requirementWorkstream.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RequirementWorkstreamCreateManyAndReturnArgs>(args?: SelectSubset<T, RequirementWorkstreamCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RequirementWorkstreamPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a RequirementWorkstream.
     * @param {RequirementWorkstreamDeleteArgs} args - Arguments to delete one RequirementWorkstream.
     * @example
     * // Delete one RequirementWorkstream
     * const RequirementWorkstream = await prisma.requirementWorkstream.delete({
     *   where: {
     *     // ... filter to delete one RequirementWorkstream
     *   }
     * })
     * 
     */
    delete<T extends RequirementWorkstreamDeleteArgs>(args: SelectSubset<T, RequirementWorkstreamDeleteArgs<ExtArgs>>): Prisma__RequirementWorkstreamClient<$Result.GetResult<Prisma.$RequirementWorkstreamPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one RequirementWorkstream.
     * @param {RequirementWorkstreamUpdateArgs} args - Arguments to update one RequirementWorkstream.
     * @example
     * // Update one RequirementWorkstream
     * const requirementWorkstream = await prisma.requirementWorkstream.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RequirementWorkstreamUpdateArgs>(args: SelectSubset<T, RequirementWorkstreamUpdateArgs<ExtArgs>>): Prisma__RequirementWorkstreamClient<$Result.GetResult<Prisma.$RequirementWorkstreamPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more RequirementWorkstreams.
     * @param {RequirementWorkstreamDeleteManyArgs} args - Arguments to filter RequirementWorkstreams to delete.
     * @example
     * // Delete a few RequirementWorkstreams
     * const { count } = await prisma.requirementWorkstream.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RequirementWorkstreamDeleteManyArgs>(args?: SelectSubset<T, RequirementWorkstreamDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RequirementWorkstreams.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RequirementWorkstreamUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RequirementWorkstreams
     * const requirementWorkstream = await prisma.requirementWorkstream.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RequirementWorkstreamUpdateManyArgs>(args: SelectSubset<T, RequirementWorkstreamUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one RequirementWorkstream.
     * @param {RequirementWorkstreamUpsertArgs} args - Arguments to update or create a RequirementWorkstream.
     * @example
     * // Update or create a RequirementWorkstream
     * const requirementWorkstream = await prisma.requirementWorkstream.upsert({
     *   create: {
     *     // ... data to create a RequirementWorkstream
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RequirementWorkstream we want to update
     *   }
     * })
     */
    upsert<T extends RequirementWorkstreamUpsertArgs>(args: SelectSubset<T, RequirementWorkstreamUpsertArgs<ExtArgs>>): Prisma__RequirementWorkstreamClient<$Result.GetResult<Prisma.$RequirementWorkstreamPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of RequirementWorkstreams.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RequirementWorkstreamCountArgs} args - Arguments to filter RequirementWorkstreams to count.
     * @example
     * // Count the number of RequirementWorkstreams
     * const count = await prisma.requirementWorkstream.count({
     *   where: {
     *     // ... the filter for the RequirementWorkstreams we want to count
     *   }
     * })
    **/
    count<T extends RequirementWorkstreamCountArgs>(
      args?: Subset<T, RequirementWorkstreamCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RequirementWorkstreamCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RequirementWorkstream.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RequirementWorkstreamAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RequirementWorkstreamAggregateArgs>(args: Subset<T, RequirementWorkstreamAggregateArgs>): Prisma.PrismaPromise<GetRequirementWorkstreamAggregateType<T>>

    /**
     * Group by RequirementWorkstream.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RequirementWorkstreamGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RequirementWorkstreamGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RequirementWorkstreamGroupByArgs['orderBy'] }
        : { orderBy?: RequirementWorkstreamGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RequirementWorkstreamGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRequirementWorkstreamGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RequirementWorkstream model
   */
  readonly fields: RequirementWorkstreamFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RequirementWorkstream.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RequirementWorkstreamClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    requirement<T extends RequirementDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RequirementDefaultArgs<ExtArgs>>): Prisma__RequirementClient<$Result.GetResult<Prisma.$RequirementPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    workstream<T extends WorkstreamDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WorkstreamDefaultArgs<ExtArgs>>): Prisma__WorkstreamClient<$Result.GetResult<Prisma.$WorkstreamPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RequirementWorkstream model
   */ 
  interface RequirementWorkstreamFieldRefs {
    readonly id: FieldRef<"RequirementWorkstream", 'String'>
    readonly requirementId: FieldRef<"RequirementWorkstream", 'String'>
    readonly workstreamId: FieldRef<"RequirementWorkstream", 'String'>
    readonly mappingType: FieldRef<"RequirementWorkstream", 'String'>
    readonly createdAt: FieldRef<"RequirementWorkstream", 'DateTime'>
    readonly updatedAt: FieldRef<"RequirementWorkstream", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RequirementWorkstream findUnique
   */
  export type RequirementWorkstreamFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequirementWorkstream
     */
    select?: RequirementWorkstreamSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementWorkstreamInclude<ExtArgs> | null
    /**
     * Filter, which RequirementWorkstream to fetch.
     */
    where: RequirementWorkstreamWhereUniqueInput
  }

  /**
   * RequirementWorkstream findUniqueOrThrow
   */
  export type RequirementWorkstreamFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequirementWorkstream
     */
    select?: RequirementWorkstreamSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementWorkstreamInclude<ExtArgs> | null
    /**
     * Filter, which RequirementWorkstream to fetch.
     */
    where: RequirementWorkstreamWhereUniqueInput
  }

  /**
   * RequirementWorkstream findFirst
   */
  export type RequirementWorkstreamFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequirementWorkstream
     */
    select?: RequirementWorkstreamSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementWorkstreamInclude<ExtArgs> | null
    /**
     * Filter, which RequirementWorkstream to fetch.
     */
    where?: RequirementWorkstreamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RequirementWorkstreams to fetch.
     */
    orderBy?: RequirementWorkstreamOrderByWithRelationInput | RequirementWorkstreamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RequirementWorkstreams.
     */
    cursor?: RequirementWorkstreamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RequirementWorkstreams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RequirementWorkstreams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RequirementWorkstreams.
     */
    distinct?: RequirementWorkstreamScalarFieldEnum | RequirementWorkstreamScalarFieldEnum[]
  }

  /**
   * RequirementWorkstream findFirstOrThrow
   */
  export type RequirementWorkstreamFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequirementWorkstream
     */
    select?: RequirementWorkstreamSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementWorkstreamInclude<ExtArgs> | null
    /**
     * Filter, which RequirementWorkstream to fetch.
     */
    where?: RequirementWorkstreamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RequirementWorkstreams to fetch.
     */
    orderBy?: RequirementWorkstreamOrderByWithRelationInput | RequirementWorkstreamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RequirementWorkstreams.
     */
    cursor?: RequirementWorkstreamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RequirementWorkstreams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RequirementWorkstreams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RequirementWorkstreams.
     */
    distinct?: RequirementWorkstreamScalarFieldEnum | RequirementWorkstreamScalarFieldEnum[]
  }

  /**
   * RequirementWorkstream findMany
   */
  export type RequirementWorkstreamFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequirementWorkstream
     */
    select?: RequirementWorkstreamSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementWorkstreamInclude<ExtArgs> | null
    /**
     * Filter, which RequirementWorkstreams to fetch.
     */
    where?: RequirementWorkstreamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RequirementWorkstreams to fetch.
     */
    orderBy?: RequirementWorkstreamOrderByWithRelationInput | RequirementWorkstreamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RequirementWorkstreams.
     */
    cursor?: RequirementWorkstreamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RequirementWorkstreams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RequirementWorkstreams.
     */
    skip?: number
    distinct?: RequirementWorkstreamScalarFieldEnum | RequirementWorkstreamScalarFieldEnum[]
  }

  /**
   * RequirementWorkstream create
   */
  export type RequirementWorkstreamCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequirementWorkstream
     */
    select?: RequirementWorkstreamSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementWorkstreamInclude<ExtArgs> | null
    /**
     * The data needed to create a RequirementWorkstream.
     */
    data: XOR<RequirementWorkstreamCreateInput, RequirementWorkstreamUncheckedCreateInput>
  }

  /**
   * RequirementWorkstream createMany
   */
  export type RequirementWorkstreamCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RequirementWorkstreams.
     */
    data: RequirementWorkstreamCreateManyInput | RequirementWorkstreamCreateManyInput[]
  }

  /**
   * RequirementWorkstream createManyAndReturn
   */
  export type RequirementWorkstreamCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequirementWorkstream
     */
    select?: RequirementWorkstreamSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many RequirementWorkstreams.
     */
    data: RequirementWorkstreamCreateManyInput | RequirementWorkstreamCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementWorkstreamIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RequirementWorkstream update
   */
  export type RequirementWorkstreamUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequirementWorkstream
     */
    select?: RequirementWorkstreamSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementWorkstreamInclude<ExtArgs> | null
    /**
     * The data needed to update a RequirementWorkstream.
     */
    data: XOR<RequirementWorkstreamUpdateInput, RequirementWorkstreamUncheckedUpdateInput>
    /**
     * Choose, which RequirementWorkstream to update.
     */
    where: RequirementWorkstreamWhereUniqueInput
  }

  /**
   * RequirementWorkstream updateMany
   */
  export type RequirementWorkstreamUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RequirementWorkstreams.
     */
    data: XOR<RequirementWorkstreamUpdateManyMutationInput, RequirementWorkstreamUncheckedUpdateManyInput>
    /**
     * Filter which RequirementWorkstreams to update
     */
    where?: RequirementWorkstreamWhereInput
  }

  /**
   * RequirementWorkstream upsert
   */
  export type RequirementWorkstreamUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequirementWorkstream
     */
    select?: RequirementWorkstreamSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementWorkstreamInclude<ExtArgs> | null
    /**
     * The filter to search for the RequirementWorkstream to update in case it exists.
     */
    where: RequirementWorkstreamWhereUniqueInput
    /**
     * In case the RequirementWorkstream found by the `where` argument doesn't exist, create a new RequirementWorkstream with this data.
     */
    create: XOR<RequirementWorkstreamCreateInput, RequirementWorkstreamUncheckedCreateInput>
    /**
     * In case the RequirementWorkstream was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RequirementWorkstreamUpdateInput, RequirementWorkstreamUncheckedUpdateInput>
  }

  /**
   * RequirementWorkstream delete
   */
  export type RequirementWorkstreamDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequirementWorkstream
     */
    select?: RequirementWorkstreamSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementWorkstreamInclude<ExtArgs> | null
    /**
     * Filter which RequirementWorkstream to delete.
     */
    where: RequirementWorkstreamWhereUniqueInput
  }

  /**
   * RequirementWorkstream deleteMany
   */
  export type RequirementWorkstreamDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RequirementWorkstreams to delete
     */
    where?: RequirementWorkstreamWhereInput
  }

  /**
   * RequirementWorkstream without action
   */
  export type RequirementWorkstreamDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequirementWorkstream
     */
    select?: RequirementWorkstreamSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequirementWorkstreamInclude<ExtArgs> | null
  }


  /**
   * Model Document
   */

  export type AggregateDocument = {
    _count: DocumentCountAggregateOutputType | null
    _min: DocumentMinAggregateOutputType | null
    _max: DocumentMaxAggregateOutputType | null
  }

  export type DocumentMinAggregateOutputType = {
    id: string | null
    tenantId: string | null
    folderName: string | null
    folderUrl: string | null
    fileName: string | null
    fileId: string | null
    mimeType: string | null
    docType: string | null
    workstream1: string | null
    workstream2: string | null
    version: string | null
    effectiveSince: string | null
    nextReview: string | null
    approvedBy: string | null
    reviewedBy: string | null
    responsibleTeam: string | null
    status: string | null
    alert: string | null
    escalationEmail: string | null
    lastCheckedOn: string | null
    evidenceCategory: string | null
    coverageStatus: string | null
    analysisNotes: string | null
    lastAnalyzedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DocumentMaxAggregateOutputType = {
    id: string | null
    tenantId: string | null
    folderName: string | null
    folderUrl: string | null
    fileName: string | null
    fileId: string | null
    mimeType: string | null
    docType: string | null
    workstream1: string | null
    workstream2: string | null
    version: string | null
    effectiveSince: string | null
    nextReview: string | null
    approvedBy: string | null
    reviewedBy: string | null
    responsibleTeam: string | null
    status: string | null
    alert: string | null
    escalationEmail: string | null
    lastCheckedOn: string | null
    evidenceCategory: string | null
    coverageStatus: string | null
    analysisNotes: string | null
    lastAnalyzedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DocumentCountAggregateOutputType = {
    id: number
    tenantId: number
    folderName: number
    folderUrl: number
    fileName: number
    fileId: number
    mimeType: number
    docType: number
    workstream1: number
    workstream2: number
    version: number
    effectiveSince: number
    nextReview: number
    approvedBy: number
    reviewedBy: number
    responsibleTeam: number
    status: number
    alert: number
    escalationEmail: number
    lastCheckedOn: number
    evidenceCategory: number
    coverageStatus: number
    analysisNotes: number
    lastAnalyzedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type DocumentMinAggregateInputType = {
    id?: true
    tenantId?: true
    folderName?: true
    folderUrl?: true
    fileName?: true
    fileId?: true
    mimeType?: true
    docType?: true
    workstream1?: true
    workstream2?: true
    version?: true
    effectiveSince?: true
    nextReview?: true
    approvedBy?: true
    reviewedBy?: true
    responsibleTeam?: true
    status?: true
    alert?: true
    escalationEmail?: true
    lastCheckedOn?: true
    evidenceCategory?: true
    coverageStatus?: true
    analysisNotes?: true
    lastAnalyzedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DocumentMaxAggregateInputType = {
    id?: true
    tenantId?: true
    folderName?: true
    folderUrl?: true
    fileName?: true
    fileId?: true
    mimeType?: true
    docType?: true
    workstream1?: true
    workstream2?: true
    version?: true
    effectiveSince?: true
    nextReview?: true
    approvedBy?: true
    reviewedBy?: true
    responsibleTeam?: true
    status?: true
    alert?: true
    escalationEmail?: true
    lastCheckedOn?: true
    evidenceCategory?: true
    coverageStatus?: true
    analysisNotes?: true
    lastAnalyzedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DocumentCountAggregateInputType = {
    id?: true
    tenantId?: true
    folderName?: true
    folderUrl?: true
    fileName?: true
    fileId?: true
    mimeType?: true
    docType?: true
    workstream1?: true
    workstream2?: true
    version?: true
    effectiveSince?: true
    nextReview?: true
    approvedBy?: true
    reviewedBy?: true
    responsibleTeam?: true
    status?: true
    alert?: true
    escalationEmail?: true
    lastCheckedOn?: true
    evidenceCategory?: true
    coverageStatus?: true
    analysisNotes?: true
    lastAnalyzedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type DocumentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Document to aggregate.
     */
    where?: DocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Documents to fetch.
     */
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Documents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Documents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Documents
    **/
    _count?: true | DocumentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DocumentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DocumentMaxAggregateInputType
  }

  export type GetDocumentAggregateType<T extends DocumentAggregateArgs> = {
        [P in keyof T & keyof AggregateDocument]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDocument[P]>
      : GetScalarType<T[P], AggregateDocument[P]>
  }




  export type DocumentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DocumentWhereInput
    orderBy?: DocumentOrderByWithAggregationInput | DocumentOrderByWithAggregationInput[]
    by: DocumentScalarFieldEnum[] | DocumentScalarFieldEnum
    having?: DocumentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DocumentCountAggregateInputType | true
    _min?: DocumentMinAggregateInputType
    _max?: DocumentMaxAggregateInputType
  }

  export type DocumentGroupByOutputType = {
    id: string
    tenantId: string
    folderName: string | null
    folderUrl: string | null
    fileName: string
    fileId: string | null
    mimeType: string | null
    docType: string | null
    workstream1: string | null
    workstream2: string | null
    version: string | null
    effectiveSince: string | null
    nextReview: string | null
    approvedBy: string | null
    reviewedBy: string | null
    responsibleTeam: string | null
    status: string | null
    alert: string | null
    escalationEmail: string | null
    lastCheckedOn: string | null
    evidenceCategory: string | null
    coverageStatus: string | null
    analysisNotes: string | null
    lastAnalyzedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: DocumentCountAggregateOutputType | null
    _min: DocumentMinAggregateOutputType | null
    _max: DocumentMaxAggregateOutputType | null
  }

  type GetDocumentGroupByPayload<T extends DocumentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DocumentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DocumentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DocumentGroupByOutputType[P]>
            : GetScalarType<T[P], DocumentGroupByOutputType[P]>
        }
      >
    >


  export type DocumentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    folderName?: boolean
    folderUrl?: boolean
    fileName?: boolean
    fileId?: boolean
    mimeType?: boolean
    docType?: boolean
    workstream1?: boolean
    workstream2?: boolean
    version?: boolean
    effectiveSince?: boolean
    nextReview?: boolean
    approvedBy?: boolean
    reviewedBy?: boolean
    responsibleTeam?: boolean
    status?: boolean
    alert?: boolean
    escalationEmail?: boolean
    lastCheckedOn?: boolean
    evidenceCategory?: boolean
    coverageStatus?: boolean
    analysisNotes?: boolean
    lastAnalyzedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    tenant?: boolean | TenantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["document"]>

  export type DocumentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    folderName?: boolean
    folderUrl?: boolean
    fileName?: boolean
    fileId?: boolean
    mimeType?: boolean
    docType?: boolean
    workstream1?: boolean
    workstream2?: boolean
    version?: boolean
    effectiveSince?: boolean
    nextReview?: boolean
    approvedBy?: boolean
    reviewedBy?: boolean
    responsibleTeam?: boolean
    status?: boolean
    alert?: boolean
    escalationEmail?: boolean
    lastCheckedOn?: boolean
    evidenceCategory?: boolean
    coverageStatus?: boolean
    analysisNotes?: boolean
    lastAnalyzedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    tenant?: boolean | TenantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["document"]>

  export type DocumentSelectScalar = {
    id?: boolean
    tenantId?: boolean
    folderName?: boolean
    folderUrl?: boolean
    fileName?: boolean
    fileId?: boolean
    mimeType?: boolean
    docType?: boolean
    workstream1?: boolean
    workstream2?: boolean
    version?: boolean
    effectiveSince?: boolean
    nextReview?: boolean
    approvedBy?: boolean
    reviewedBy?: boolean
    responsibleTeam?: boolean
    status?: boolean
    alert?: boolean
    escalationEmail?: boolean
    lastCheckedOn?: boolean
    evidenceCategory?: boolean
    coverageStatus?: boolean
    analysisNotes?: boolean
    lastAnalyzedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type DocumentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tenant?: boolean | TenantDefaultArgs<ExtArgs>
  }
  export type DocumentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tenant?: boolean | TenantDefaultArgs<ExtArgs>
  }

  export type $DocumentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Document"
    objects: {
      tenant: Prisma.$TenantPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tenantId: string
      folderName: string | null
      folderUrl: string | null
      fileName: string
      fileId: string | null
      mimeType: string | null
      docType: string | null
      workstream1: string | null
      workstream2: string | null
      version: string | null
      effectiveSince: string | null
      nextReview: string | null
      approvedBy: string | null
      reviewedBy: string | null
      responsibleTeam: string | null
      status: string | null
      alert: string | null
      escalationEmail: string | null
      lastCheckedOn: string | null
      evidenceCategory: string | null
      coverageStatus: string | null
      analysisNotes: string | null
      lastAnalyzedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["document"]>
    composites: {}
  }

  type DocumentGetPayload<S extends boolean | null | undefined | DocumentDefaultArgs> = $Result.GetResult<Prisma.$DocumentPayload, S>

  type DocumentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<DocumentFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: DocumentCountAggregateInputType | true
    }

  export interface DocumentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Document'], meta: { name: 'Document' } }
    /**
     * Find zero or one Document that matches the filter.
     * @param {DocumentFindUniqueArgs} args - Arguments to find a Document
     * @example
     * // Get one Document
     * const document = await prisma.document.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DocumentFindUniqueArgs>(args: SelectSubset<T, DocumentFindUniqueArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Document that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {DocumentFindUniqueOrThrowArgs} args - Arguments to find a Document
     * @example
     * // Get one Document
     * const document = await prisma.document.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DocumentFindUniqueOrThrowArgs>(args: SelectSubset<T, DocumentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Document that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentFindFirstArgs} args - Arguments to find a Document
     * @example
     * // Get one Document
     * const document = await prisma.document.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DocumentFindFirstArgs>(args?: SelectSubset<T, DocumentFindFirstArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Document that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentFindFirstOrThrowArgs} args - Arguments to find a Document
     * @example
     * // Get one Document
     * const document = await prisma.document.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DocumentFindFirstOrThrowArgs>(args?: SelectSubset<T, DocumentFindFirstOrThrowArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Documents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Documents
     * const documents = await prisma.document.findMany()
     * 
     * // Get first 10 Documents
     * const documents = await prisma.document.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const documentWithIdOnly = await prisma.document.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DocumentFindManyArgs>(args?: SelectSubset<T, DocumentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Document.
     * @param {DocumentCreateArgs} args - Arguments to create a Document.
     * @example
     * // Create one Document
     * const Document = await prisma.document.create({
     *   data: {
     *     // ... data to create a Document
     *   }
     * })
     * 
     */
    create<T extends DocumentCreateArgs>(args: SelectSubset<T, DocumentCreateArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Documents.
     * @param {DocumentCreateManyArgs} args - Arguments to create many Documents.
     * @example
     * // Create many Documents
     * const document = await prisma.document.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DocumentCreateManyArgs>(args?: SelectSubset<T, DocumentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Documents and returns the data saved in the database.
     * @param {DocumentCreateManyAndReturnArgs} args - Arguments to create many Documents.
     * @example
     * // Create many Documents
     * const document = await prisma.document.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Documents and only return the `id`
     * const documentWithIdOnly = await prisma.document.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DocumentCreateManyAndReturnArgs>(args?: SelectSubset<T, DocumentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Document.
     * @param {DocumentDeleteArgs} args - Arguments to delete one Document.
     * @example
     * // Delete one Document
     * const Document = await prisma.document.delete({
     *   where: {
     *     // ... filter to delete one Document
     *   }
     * })
     * 
     */
    delete<T extends DocumentDeleteArgs>(args: SelectSubset<T, DocumentDeleteArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Document.
     * @param {DocumentUpdateArgs} args - Arguments to update one Document.
     * @example
     * // Update one Document
     * const document = await prisma.document.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DocumentUpdateArgs>(args: SelectSubset<T, DocumentUpdateArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Documents.
     * @param {DocumentDeleteManyArgs} args - Arguments to filter Documents to delete.
     * @example
     * // Delete a few Documents
     * const { count } = await prisma.document.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DocumentDeleteManyArgs>(args?: SelectSubset<T, DocumentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Documents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Documents
     * const document = await prisma.document.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DocumentUpdateManyArgs>(args: SelectSubset<T, DocumentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Document.
     * @param {DocumentUpsertArgs} args - Arguments to update or create a Document.
     * @example
     * // Update or create a Document
     * const document = await prisma.document.upsert({
     *   create: {
     *     // ... data to create a Document
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Document we want to update
     *   }
     * })
     */
    upsert<T extends DocumentUpsertArgs>(args: SelectSubset<T, DocumentUpsertArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Documents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentCountArgs} args - Arguments to filter Documents to count.
     * @example
     * // Count the number of Documents
     * const count = await prisma.document.count({
     *   where: {
     *     // ... the filter for the Documents we want to count
     *   }
     * })
    **/
    count<T extends DocumentCountArgs>(
      args?: Subset<T, DocumentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DocumentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Document.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DocumentAggregateArgs>(args: Subset<T, DocumentAggregateArgs>): Prisma.PrismaPromise<GetDocumentAggregateType<T>>

    /**
     * Group by Document.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DocumentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DocumentGroupByArgs['orderBy'] }
        : { orderBy?: DocumentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DocumentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDocumentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Document model
   */
  readonly fields: DocumentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Document.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DocumentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    tenant<T extends TenantDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TenantDefaultArgs<ExtArgs>>): Prisma__TenantClient<$Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Document model
   */ 
  interface DocumentFieldRefs {
    readonly id: FieldRef<"Document", 'String'>
    readonly tenantId: FieldRef<"Document", 'String'>
    readonly folderName: FieldRef<"Document", 'String'>
    readonly folderUrl: FieldRef<"Document", 'String'>
    readonly fileName: FieldRef<"Document", 'String'>
    readonly fileId: FieldRef<"Document", 'String'>
    readonly mimeType: FieldRef<"Document", 'String'>
    readonly docType: FieldRef<"Document", 'String'>
    readonly workstream1: FieldRef<"Document", 'String'>
    readonly workstream2: FieldRef<"Document", 'String'>
    readonly version: FieldRef<"Document", 'String'>
    readonly effectiveSince: FieldRef<"Document", 'String'>
    readonly nextReview: FieldRef<"Document", 'String'>
    readonly approvedBy: FieldRef<"Document", 'String'>
    readonly reviewedBy: FieldRef<"Document", 'String'>
    readonly responsibleTeam: FieldRef<"Document", 'String'>
    readonly status: FieldRef<"Document", 'String'>
    readonly alert: FieldRef<"Document", 'String'>
    readonly escalationEmail: FieldRef<"Document", 'String'>
    readonly lastCheckedOn: FieldRef<"Document", 'String'>
    readonly evidenceCategory: FieldRef<"Document", 'String'>
    readonly coverageStatus: FieldRef<"Document", 'String'>
    readonly analysisNotes: FieldRef<"Document", 'String'>
    readonly lastAnalyzedAt: FieldRef<"Document", 'DateTime'>
    readonly createdAt: FieldRef<"Document", 'DateTime'>
    readonly updatedAt: FieldRef<"Document", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Document findUnique
   */
  export type DocumentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Document to fetch.
     */
    where: DocumentWhereUniqueInput
  }

  /**
   * Document findUniqueOrThrow
   */
  export type DocumentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Document to fetch.
     */
    where: DocumentWhereUniqueInput
  }

  /**
   * Document findFirst
   */
  export type DocumentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Document to fetch.
     */
    where?: DocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Documents to fetch.
     */
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Documents.
     */
    cursor?: DocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Documents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Documents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Documents.
     */
    distinct?: DocumentScalarFieldEnum | DocumentScalarFieldEnum[]
  }

  /**
   * Document findFirstOrThrow
   */
  export type DocumentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Document to fetch.
     */
    where?: DocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Documents to fetch.
     */
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Documents.
     */
    cursor?: DocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Documents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Documents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Documents.
     */
    distinct?: DocumentScalarFieldEnum | DocumentScalarFieldEnum[]
  }

  /**
   * Document findMany
   */
  export type DocumentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Documents to fetch.
     */
    where?: DocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Documents to fetch.
     */
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Documents.
     */
    cursor?: DocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Documents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Documents.
     */
    skip?: number
    distinct?: DocumentScalarFieldEnum | DocumentScalarFieldEnum[]
  }

  /**
   * Document create
   */
  export type DocumentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * The data needed to create a Document.
     */
    data: XOR<DocumentCreateInput, DocumentUncheckedCreateInput>
  }

  /**
   * Document createMany
   */
  export type DocumentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Documents.
     */
    data: DocumentCreateManyInput | DocumentCreateManyInput[]
  }

  /**
   * Document createManyAndReturn
   */
  export type DocumentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Documents.
     */
    data: DocumentCreateManyInput | DocumentCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Document update
   */
  export type DocumentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * The data needed to update a Document.
     */
    data: XOR<DocumentUpdateInput, DocumentUncheckedUpdateInput>
    /**
     * Choose, which Document to update.
     */
    where: DocumentWhereUniqueInput
  }

  /**
   * Document updateMany
   */
  export type DocumentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Documents.
     */
    data: XOR<DocumentUpdateManyMutationInput, DocumentUncheckedUpdateManyInput>
    /**
     * Filter which Documents to update
     */
    where?: DocumentWhereInput
  }

  /**
   * Document upsert
   */
  export type DocumentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * The filter to search for the Document to update in case it exists.
     */
    where: DocumentWhereUniqueInput
    /**
     * In case the Document found by the `where` argument doesn't exist, create a new Document with this data.
     */
    create: XOR<DocumentCreateInput, DocumentUncheckedCreateInput>
    /**
     * In case the Document was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DocumentUpdateInput, DocumentUncheckedUpdateInput>
  }

  /**
   * Document delete
   */
  export type DocumentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter which Document to delete.
     */
    where: DocumentWhereUniqueInput
  }

  /**
   * Document deleteMany
   */
  export type DocumentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Documents to delete
     */
    where?: DocumentWhereInput
  }

  /**
   * Document without action
   */
  export type DocumentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const TenantScalarFieldEnum: {
    id: 'id',
    name: 'name',
    tenantType: 'tenantType',
    plan: 'plan',
    status: 'status',
    region: 'region',
    createdAt: 'createdAt'
  };

  export type TenantScalarFieldEnum = (typeof TenantScalarFieldEnum)[keyof typeof TenantScalarFieldEnum]


  export const TenantConnectionScalarFieldEnum: {
    tenantId: 'tenantId',
    dbMode: 'dbMode',
    dbHost: 'dbHost',
    dbName: 'dbName',
    secretReference: 'secretReference',
    createdAt: 'createdAt'
  };

  export type TenantConnectionScalarFieldEnum = (typeof TenantConnectionScalarFieldEnum)[keyof typeof TenantConnectionScalarFieldEnum]


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    passwordHash: 'passwordHash',
    role: 'role',
    tenantId: 'tenantId',
    isInternal: 'isInternal',
    status: 'status',
    cognitoSub: 'cognitoSub',
    createdAt: 'createdAt',
    lastLoginAt: 'lastLoginAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const AuditLogScalarFieldEnum: {
    id: 'id',
    action: 'action',
    tenantId: 'tenantId',
    actorUserId: 'actorUserId',
    metadata: 'metadata',
    createdAt: 'createdAt'
  };

  export type AuditLogScalarFieldEnum = (typeof AuditLogScalarFieldEnum)[keyof typeof AuditLogScalarFieldEnum]


  export const RegulationScalarFieldEnum: {
    id: 'id',
    regCode: 'regCode',
    regName: 'regName',
    regVersion: 'regVersion',
    status: 'status',
    sourceUrl: 'sourceUrl',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type RegulationScalarFieldEnum = (typeof RegulationScalarFieldEnum)[keyof typeof RegulationScalarFieldEnum]


  export const RequirementScalarFieldEnum: {
    id: 'id',
    regulationId: 'regulationId',
    autoNumber: 'autoNumber',
    reqKey: 'reqKey',
    sourceRef: 'sourceRef',
    title: 'title',
    requirementText: 'requirementText',
    status: 'status',
    createdAt: 'createdAt'
  };

  export type RequirementScalarFieldEnum = (typeof RequirementScalarFieldEnum)[keyof typeof RequirementScalarFieldEnum]


  export const RegulationCountryScalarFieldEnum: {
    id: 'id',
    regulationId: 'regulationId',
    countryCode: 'countryCode',
    createdAt: 'createdAt'
  };

  export type RegulationCountryScalarFieldEnum = (typeof RegulationCountryScalarFieldEnum)[keyof typeof RegulationCountryScalarFieldEnum]


  export const WorkstreamScalarFieldEnum: {
    id: 'id',
    code: 'code',
    name: 'name',
    description: 'description',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type WorkstreamScalarFieldEnum = (typeof WorkstreamScalarFieldEnum)[keyof typeof WorkstreamScalarFieldEnum]


  export const RequirementWorkstreamScalarFieldEnum: {
    id: 'id',
    requirementId: 'requirementId',
    workstreamId: 'workstreamId',
    mappingType: 'mappingType',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type RequirementWorkstreamScalarFieldEnum = (typeof RequirementWorkstreamScalarFieldEnum)[keyof typeof RequirementWorkstreamScalarFieldEnum]


  export const DocumentScalarFieldEnum: {
    id: 'id',
    tenantId: 'tenantId',
    folderName: 'folderName',
    folderUrl: 'folderUrl',
    fileName: 'fileName',
    fileId: 'fileId',
    mimeType: 'mimeType',
    docType: 'docType',
    workstream1: 'workstream1',
    workstream2: 'workstream2',
    version: 'version',
    effectiveSince: 'effectiveSince',
    nextReview: 'nextReview',
    approvedBy: 'approvedBy',
    reviewedBy: 'reviewedBy',
    responsibleTeam: 'responsibleTeam',
    status: 'status',
    alert: 'alert',
    escalationEmail: 'escalationEmail',
    lastCheckedOn: 'lastCheckedOn',
    evidenceCategory: 'evidenceCategory',
    coverageStatus: 'coverageStatus',
    analysisNotes: 'analysisNotes',
    lastAnalyzedAt: 'lastAnalyzedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type DocumentScalarFieldEnum = (typeof DocumentScalarFieldEnum)[keyof typeof DocumentScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type TenantWhereInput = {
    AND?: TenantWhereInput | TenantWhereInput[]
    OR?: TenantWhereInput[]
    NOT?: TenantWhereInput | TenantWhereInput[]
    id?: StringFilter<"Tenant"> | string
    name?: StringFilter<"Tenant"> | string
    tenantType?: StringFilter<"Tenant"> | string
    plan?: StringNullableFilter<"Tenant"> | string | null
    status?: StringFilter<"Tenant"> | string
    region?: StringNullableFilter<"Tenant"> | string | null
    createdAt?: DateTimeFilter<"Tenant"> | Date | string
    connection?: XOR<TenantConnectionNullableRelationFilter, TenantConnectionWhereInput> | null
    users?: UserListRelationFilter
    auditLogs?: AuditLogListRelationFilter
    documents?: DocumentListRelationFilter
  }

  export type TenantOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    tenantType?: SortOrder
    plan?: SortOrderInput | SortOrder
    status?: SortOrder
    region?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    connection?: TenantConnectionOrderByWithRelationInput
    users?: UserOrderByRelationAggregateInput
    auditLogs?: AuditLogOrderByRelationAggregateInput
    documents?: DocumentOrderByRelationAggregateInput
  }

  export type TenantWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    name?: string
    AND?: TenantWhereInput | TenantWhereInput[]
    OR?: TenantWhereInput[]
    NOT?: TenantWhereInput | TenantWhereInput[]
    tenantType?: StringFilter<"Tenant"> | string
    plan?: StringNullableFilter<"Tenant"> | string | null
    status?: StringFilter<"Tenant"> | string
    region?: StringNullableFilter<"Tenant"> | string | null
    createdAt?: DateTimeFilter<"Tenant"> | Date | string
    connection?: XOR<TenantConnectionNullableRelationFilter, TenantConnectionWhereInput> | null
    users?: UserListRelationFilter
    auditLogs?: AuditLogListRelationFilter
    documents?: DocumentListRelationFilter
  }, "id" | "name">

  export type TenantOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    tenantType?: SortOrder
    plan?: SortOrderInput | SortOrder
    status?: SortOrder
    region?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: TenantCountOrderByAggregateInput
    _max?: TenantMaxOrderByAggregateInput
    _min?: TenantMinOrderByAggregateInput
  }

  export type TenantScalarWhereWithAggregatesInput = {
    AND?: TenantScalarWhereWithAggregatesInput | TenantScalarWhereWithAggregatesInput[]
    OR?: TenantScalarWhereWithAggregatesInput[]
    NOT?: TenantScalarWhereWithAggregatesInput | TenantScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Tenant"> | string
    name?: StringWithAggregatesFilter<"Tenant"> | string
    tenantType?: StringWithAggregatesFilter<"Tenant"> | string
    plan?: StringNullableWithAggregatesFilter<"Tenant"> | string | null
    status?: StringWithAggregatesFilter<"Tenant"> | string
    region?: StringNullableWithAggregatesFilter<"Tenant"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Tenant"> | Date | string
  }

  export type TenantConnectionWhereInput = {
    AND?: TenantConnectionWhereInput | TenantConnectionWhereInput[]
    OR?: TenantConnectionWhereInput[]
    NOT?: TenantConnectionWhereInput | TenantConnectionWhereInput[]
    tenantId?: StringFilter<"TenantConnection"> | string
    dbMode?: StringFilter<"TenantConnection"> | string
    dbHost?: StringNullableFilter<"TenantConnection"> | string | null
    dbName?: StringNullableFilter<"TenantConnection"> | string | null
    secretReference?: StringNullableFilter<"TenantConnection"> | string | null
    createdAt?: DateTimeFilter<"TenantConnection"> | Date | string
    tenant?: XOR<TenantRelationFilter, TenantWhereInput>
  }

  export type TenantConnectionOrderByWithRelationInput = {
    tenantId?: SortOrder
    dbMode?: SortOrder
    dbHost?: SortOrderInput | SortOrder
    dbName?: SortOrderInput | SortOrder
    secretReference?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    tenant?: TenantOrderByWithRelationInput
  }

  export type TenantConnectionWhereUniqueInput = Prisma.AtLeast<{
    tenantId?: string
    AND?: TenantConnectionWhereInput | TenantConnectionWhereInput[]
    OR?: TenantConnectionWhereInput[]
    NOT?: TenantConnectionWhereInput | TenantConnectionWhereInput[]
    dbMode?: StringFilter<"TenantConnection"> | string
    dbHost?: StringNullableFilter<"TenantConnection"> | string | null
    dbName?: StringNullableFilter<"TenantConnection"> | string | null
    secretReference?: StringNullableFilter<"TenantConnection"> | string | null
    createdAt?: DateTimeFilter<"TenantConnection"> | Date | string
    tenant?: XOR<TenantRelationFilter, TenantWhereInput>
  }, "tenantId">

  export type TenantConnectionOrderByWithAggregationInput = {
    tenantId?: SortOrder
    dbMode?: SortOrder
    dbHost?: SortOrderInput | SortOrder
    dbName?: SortOrderInput | SortOrder
    secretReference?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: TenantConnectionCountOrderByAggregateInput
    _max?: TenantConnectionMaxOrderByAggregateInput
    _min?: TenantConnectionMinOrderByAggregateInput
  }

  export type TenantConnectionScalarWhereWithAggregatesInput = {
    AND?: TenantConnectionScalarWhereWithAggregatesInput | TenantConnectionScalarWhereWithAggregatesInput[]
    OR?: TenantConnectionScalarWhereWithAggregatesInput[]
    NOT?: TenantConnectionScalarWhereWithAggregatesInput | TenantConnectionScalarWhereWithAggregatesInput[]
    tenantId?: StringWithAggregatesFilter<"TenantConnection"> | string
    dbMode?: StringWithAggregatesFilter<"TenantConnection"> | string
    dbHost?: StringNullableWithAggregatesFilter<"TenantConnection"> | string | null
    dbName?: StringNullableWithAggregatesFilter<"TenantConnection"> | string | null
    secretReference?: StringNullableWithAggregatesFilter<"TenantConnection"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"TenantConnection"> | Date | string
  }

  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    passwordHash?: StringNullableFilter<"User"> | string | null
    role?: StringFilter<"User"> | string
    tenantId?: StringNullableFilter<"User"> | string | null
    isInternal?: BoolFilter<"User"> | boolean
    status?: StringFilter<"User"> | string
    cognitoSub?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    lastLoginAt?: DateTimeNullableFilter<"User"> | Date | string | null
    tenant?: XOR<TenantNullableRelationFilter, TenantWhereInput> | null
    auditLogs?: AuditLogListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrderInput | SortOrder
    role?: SortOrder
    tenantId?: SortOrderInput | SortOrder
    isInternal?: SortOrder
    status?: SortOrder
    cognitoSub?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    lastLoginAt?: SortOrderInput | SortOrder
    tenant?: TenantOrderByWithRelationInput
    auditLogs?: AuditLogOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    cognitoSub?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    passwordHash?: StringNullableFilter<"User"> | string | null
    role?: StringFilter<"User"> | string
    tenantId?: StringNullableFilter<"User"> | string | null
    isInternal?: BoolFilter<"User"> | boolean
    status?: StringFilter<"User"> | string
    createdAt?: DateTimeFilter<"User"> | Date | string
    lastLoginAt?: DateTimeNullableFilter<"User"> | Date | string | null
    tenant?: XOR<TenantNullableRelationFilter, TenantWhereInput> | null
    auditLogs?: AuditLogListRelationFilter
  }, "id" | "email" | "cognitoSub">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrderInput | SortOrder
    role?: SortOrder
    tenantId?: SortOrderInput | SortOrder
    isInternal?: SortOrder
    status?: SortOrder
    cognitoSub?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    lastLoginAt?: SortOrderInput | SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    passwordHash?: StringNullableWithAggregatesFilter<"User"> | string | null
    role?: StringWithAggregatesFilter<"User"> | string
    tenantId?: StringNullableWithAggregatesFilter<"User"> | string | null
    isInternal?: BoolWithAggregatesFilter<"User"> | boolean
    status?: StringWithAggregatesFilter<"User"> | string
    cognitoSub?: StringNullableWithAggregatesFilter<"User"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    lastLoginAt?: DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null
  }

  export type AuditLogWhereInput = {
    AND?: AuditLogWhereInput | AuditLogWhereInput[]
    OR?: AuditLogWhereInput[]
    NOT?: AuditLogWhereInput | AuditLogWhereInput[]
    id?: StringFilter<"AuditLog"> | string
    action?: StringFilter<"AuditLog"> | string
    tenantId?: StringNullableFilter<"AuditLog"> | string | null
    actorUserId?: StringNullableFilter<"AuditLog"> | string | null
    metadata?: StringNullableFilter<"AuditLog"> | string | null
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
    tenant?: XOR<TenantNullableRelationFilter, TenantWhereInput> | null
    actor?: XOR<UserNullableRelationFilter, UserWhereInput> | null
  }

  export type AuditLogOrderByWithRelationInput = {
    id?: SortOrder
    action?: SortOrder
    tenantId?: SortOrderInput | SortOrder
    actorUserId?: SortOrderInput | SortOrder
    metadata?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    tenant?: TenantOrderByWithRelationInput
    actor?: UserOrderByWithRelationInput
  }

  export type AuditLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AuditLogWhereInput | AuditLogWhereInput[]
    OR?: AuditLogWhereInput[]
    NOT?: AuditLogWhereInput | AuditLogWhereInput[]
    action?: StringFilter<"AuditLog"> | string
    tenantId?: StringNullableFilter<"AuditLog"> | string | null
    actorUserId?: StringNullableFilter<"AuditLog"> | string | null
    metadata?: StringNullableFilter<"AuditLog"> | string | null
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
    tenant?: XOR<TenantNullableRelationFilter, TenantWhereInput> | null
    actor?: XOR<UserNullableRelationFilter, UserWhereInput> | null
  }, "id">

  export type AuditLogOrderByWithAggregationInput = {
    id?: SortOrder
    action?: SortOrder
    tenantId?: SortOrderInput | SortOrder
    actorUserId?: SortOrderInput | SortOrder
    metadata?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: AuditLogCountOrderByAggregateInput
    _max?: AuditLogMaxOrderByAggregateInput
    _min?: AuditLogMinOrderByAggregateInput
  }

  export type AuditLogScalarWhereWithAggregatesInput = {
    AND?: AuditLogScalarWhereWithAggregatesInput | AuditLogScalarWhereWithAggregatesInput[]
    OR?: AuditLogScalarWhereWithAggregatesInput[]
    NOT?: AuditLogScalarWhereWithAggregatesInput | AuditLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AuditLog"> | string
    action?: StringWithAggregatesFilter<"AuditLog"> | string
    tenantId?: StringNullableWithAggregatesFilter<"AuditLog"> | string | null
    actorUserId?: StringNullableWithAggregatesFilter<"AuditLog"> | string | null
    metadata?: StringNullableWithAggregatesFilter<"AuditLog"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"AuditLog"> | Date | string
  }

  export type RegulationWhereInput = {
    AND?: RegulationWhereInput | RegulationWhereInput[]
    OR?: RegulationWhereInput[]
    NOT?: RegulationWhereInput | RegulationWhereInput[]
    id?: StringFilter<"Regulation"> | string
    regCode?: StringFilter<"Regulation"> | string
    regName?: StringFilter<"Regulation"> | string
    regVersion?: StringFilter<"Regulation"> | string
    status?: StringFilter<"Regulation"> | string
    sourceUrl?: StringNullableFilter<"Regulation"> | string | null
    createdAt?: DateTimeFilter<"Regulation"> | Date | string
    updatedAt?: DateTimeFilter<"Regulation"> | Date | string
    requirements?: RequirementListRelationFilter
    countries?: RegulationCountryListRelationFilter
  }

  export type RegulationOrderByWithRelationInput = {
    id?: SortOrder
    regCode?: SortOrder
    regName?: SortOrder
    regVersion?: SortOrder
    status?: SortOrder
    sourceUrl?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    requirements?: RequirementOrderByRelationAggregateInput
    countries?: RegulationCountryOrderByRelationAggregateInput
  }

  export type RegulationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    regCode_regVersion?: RegulationRegCodeRegVersionCompoundUniqueInput
    AND?: RegulationWhereInput | RegulationWhereInput[]
    OR?: RegulationWhereInput[]
    NOT?: RegulationWhereInput | RegulationWhereInput[]
    regCode?: StringFilter<"Regulation"> | string
    regName?: StringFilter<"Regulation"> | string
    regVersion?: StringFilter<"Regulation"> | string
    status?: StringFilter<"Regulation"> | string
    sourceUrl?: StringNullableFilter<"Regulation"> | string | null
    createdAt?: DateTimeFilter<"Regulation"> | Date | string
    updatedAt?: DateTimeFilter<"Regulation"> | Date | string
    requirements?: RequirementListRelationFilter
    countries?: RegulationCountryListRelationFilter
  }, "id" | "regCode_regVersion">

  export type RegulationOrderByWithAggregationInput = {
    id?: SortOrder
    regCode?: SortOrder
    regName?: SortOrder
    regVersion?: SortOrder
    status?: SortOrder
    sourceUrl?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: RegulationCountOrderByAggregateInput
    _max?: RegulationMaxOrderByAggregateInput
    _min?: RegulationMinOrderByAggregateInput
  }

  export type RegulationScalarWhereWithAggregatesInput = {
    AND?: RegulationScalarWhereWithAggregatesInput | RegulationScalarWhereWithAggregatesInput[]
    OR?: RegulationScalarWhereWithAggregatesInput[]
    NOT?: RegulationScalarWhereWithAggregatesInput | RegulationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Regulation"> | string
    regCode?: StringWithAggregatesFilter<"Regulation"> | string
    regName?: StringWithAggregatesFilter<"Regulation"> | string
    regVersion?: StringWithAggregatesFilter<"Regulation"> | string
    status?: StringWithAggregatesFilter<"Regulation"> | string
    sourceUrl?: StringNullableWithAggregatesFilter<"Regulation"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Regulation"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Regulation"> | Date | string
  }

  export type RequirementWhereInput = {
    AND?: RequirementWhereInput | RequirementWhereInput[]
    OR?: RequirementWhereInput[]
    NOT?: RequirementWhereInput | RequirementWhereInput[]
    id?: StringFilter<"Requirement"> | string
    regulationId?: StringFilter<"Requirement"> | string
    autoNumber?: IntFilter<"Requirement"> | number
    reqKey?: StringFilter<"Requirement"> | string
    sourceRef?: StringNullableFilter<"Requirement"> | string | null
    title?: StringNullableFilter<"Requirement"> | string | null
    requirementText?: StringFilter<"Requirement"> | string
    status?: StringFilter<"Requirement"> | string
    createdAt?: DateTimeFilter<"Requirement"> | Date | string
    regulation?: XOR<RegulationRelationFilter, RegulationWhereInput>
    workstreams?: RequirementWorkstreamListRelationFilter
  }

  export type RequirementOrderByWithRelationInput = {
    id?: SortOrder
    regulationId?: SortOrder
    autoNumber?: SortOrder
    reqKey?: SortOrder
    sourceRef?: SortOrderInput | SortOrder
    title?: SortOrderInput | SortOrder
    requirementText?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    regulation?: RegulationOrderByWithRelationInput
    workstreams?: RequirementWorkstreamOrderByRelationAggregateInput
  }

  export type RequirementWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    reqKey?: string
    regulationId_autoNumber?: RequirementRegulationIdAutoNumberCompoundUniqueInput
    AND?: RequirementWhereInput | RequirementWhereInput[]
    OR?: RequirementWhereInput[]
    NOT?: RequirementWhereInput | RequirementWhereInput[]
    regulationId?: StringFilter<"Requirement"> | string
    autoNumber?: IntFilter<"Requirement"> | number
    sourceRef?: StringNullableFilter<"Requirement"> | string | null
    title?: StringNullableFilter<"Requirement"> | string | null
    requirementText?: StringFilter<"Requirement"> | string
    status?: StringFilter<"Requirement"> | string
    createdAt?: DateTimeFilter<"Requirement"> | Date | string
    regulation?: XOR<RegulationRelationFilter, RegulationWhereInput>
    workstreams?: RequirementWorkstreamListRelationFilter
  }, "id" | "reqKey" | "regulationId_autoNumber">

  export type RequirementOrderByWithAggregationInput = {
    id?: SortOrder
    regulationId?: SortOrder
    autoNumber?: SortOrder
    reqKey?: SortOrder
    sourceRef?: SortOrderInput | SortOrder
    title?: SortOrderInput | SortOrder
    requirementText?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    _count?: RequirementCountOrderByAggregateInput
    _avg?: RequirementAvgOrderByAggregateInput
    _max?: RequirementMaxOrderByAggregateInput
    _min?: RequirementMinOrderByAggregateInput
    _sum?: RequirementSumOrderByAggregateInput
  }

  export type RequirementScalarWhereWithAggregatesInput = {
    AND?: RequirementScalarWhereWithAggregatesInput | RequirementScalarWhereWithAggregatesInput[]
    OR?: RequirementScalarWhereWithAggregatesInput[]
    NOT?: RequirementScalarWhereWithAggregatesInput | RequirementScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Requirement"> | string
    regulationId?: StringWithAggregatesFilter<"Requirement"> | string
    autoNumber?: IntWithAggregatesFilter<"Requirement"> | number
    reqKey?: StringWithAggregatesFilter<"Requirement"> | string
    sourceRef?: StringNullableWithAggregatesFilter<"Requirement"> | string | null
    title?: StringNullableWithAggregatesFilter<"Requirement"> | string | null
    requirementText?: StringWithAggregatesFilter<"Requirement"> | string
    status?: StringWithAggregatesFilter<"Requirement"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Requirement"> | Date | string
  }

  export type RegulationCountryWhereInput = {
    AND?: RegulationCountryWhereInput | RegulationCountryWhereInput[]
    OR?: RegulationCountryWhereInput[]
    NOT?: RegulationCountryWhereInput | RegulationCountryWhereInput[]
    id?: StringFilter<"RegulationCountry"> | string
    regulationId?: StringFilter<"RegulationCountry"> | string
    countryCode?: StringFilter<"RegulationCountry"> | string
    createdAt?: DateTimeFilter<"RegulationCountry"> | Date | string
    regulation?: XOR<RegulationRelationFilter, RegulationWhereInput>
  }

  export type RegulationCountryOrderByWithRelationInput = {
    id?: SortOrder
    regulationId?: SortOrder
    countryCode?: SortOrder
    createdAt?: SortOrder
    regulation?: RegulationOrderByWithRelationInput
  }

  export type RegulationCountryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    regulationId_countryCode?: RegulationCountryRegulationIdCountryCodeCompoundUniqueInput
    AND?: RegulationCountryWhereInput | RegulationCountryWhereInput[]
    OR?: RegulationCountryWhereInput[]
    NOT?: RegulationCountryWhereInput | RegulationCountryWhereInput[]
    regulationId?: StringFilter<"RegulationCountry"> | string
    countryCode?: StringFilter<"RegulationCountry"> | string
    createdAt?: DateTimeFilter<"RegulationCountry"> | Date | string
    regulation?: XOR<RegulationRelationFilter, RegulationWhereInput>
  }, "id" | "regulationId_countryCode">

  export type RegulationCountryOrderByWithAggregationInput = {
    id?: SortOrder
    regulationId?: SortOrder
    countryCode?: SortOrder
    createdAt?: SortOrder
    _count?: RegulationCountryCountOrderByAggregateInput
    _max?: RegulationCountryMaxOrderByAggregateInput
    _min?: RegulationCountryMinOrderByAggregateInput
  }

  export type RegulationCountryScalarWhereWithAggregatesInput = {
    AND?: RegulationCountryScalarWhereWithAggregatesInput | RegulationCountryScalarWhereWithAggregatesInput[]
    OR?: RegulationCountryScalarWhereWithAggregatesInput[]
    NOT?: RegulationCountryScalarWhereWithAggregatesInput | RegulationCountryScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"RegulationCountry"> | string
    regulationId?: StringWithAggregatesFilter<"RegulationCountry"> | string
    countryCode?: StringWithAggregatesFilter<"RegulationCountry"> | string
    createdAt?: DateTimeWithAggregatesFilter<"RegulationCountry"> | Date | string
  }

  export type WorkstreamWhereInput = {
    AND?: WorkstreamWhereInput | WorkstreamWhereInput[]
    OR?: WorkstreamWhereInput[]
    NOT?: WorkstreamWhereInput | WorkstreamWhereInput[]
    id?: StringFilter<"Workstream"> | string
    code?: StringFilter<"Workstream"> | string
    name?: StringFilter<"Workstream"> | string
    description?: StringNullableFilter<"Workstream"> | string | null
    isActive?: BoolFilter<"Workstream"> | boolean
    createdAt?: DateTimeFilter<"Workstream"> | Date | string
    updatedAt?: DateTimeFilter<"Workstream"> | Date | string
    requirementMappings?: RequirementWorkstreamListRelationFilter
  }

  export type WorkstreamOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    requirementMappings?: RequirementWorkstreamOrderByRelationAggregateInput
  }

  export type WorkstreamWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    code?: string
    AND?: WorkstreamWhereInput | WorkstreamWhereInput[]
    OR?: WorkstreamWhereInput[]
    NOT?: WorkstreamWhereInput | WorkstreamWhereInput[]
    name?: StringFilter<"Workstream"> | string
    description?: StringNullableFilter<"Workstream"> | string | null
    isActive?: BoolFilter<"Workstream"> | boolean
    createdAt?: DateTimeFilter<"Workstream"> | Date | string
    updatedAt?: DateTimeFilter<"Workstream"> | Date | string
    requirementMappings?: RequirementWorkstreamListRelationFilter
  }, "id" | "code">

  export type WorkstreamOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: WorkstreamCountOrderByAggregateInput
    _max?: WorkstreamMaxOrderByAggregateInput
    _min?: WorkstreamMinOrderByAggregateInput
  }

  export type WorkstreamScalarWhereWithAggregatesInput = {
    AND?: WorkstreamScalarWhereWithAggregatesInput | WorkstreamScalarWhereWithAggregatesInput[]
    OR?: WorkstreamScalarWhereWithAggregatesInput[]
    NOT?: WorkstreamScalarWhereWithAggregatesInput | WorkstreamScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Workstream"> | string
    code?: StringWithAggregatesFilter<"Workstream"> | string
    name?: StringWithAggregatesFilter<"Workstream"> | string
    description?: StringNullableWithAggregatesFilter<"Workstream"> | string | null
    isActive?: BoolWithAggregatesFilter<"Workstream"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Workstream"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Workstream"> | Date | string
  }

  export type RequirementWorkstreamWhereInput = {
    AND?: RequirementWorkstreamWhereInput | RequirementWorkstreamWhereInput[]
    OR?: RequirementWorkstreamWhereInput[]
    NOT?: RequirementWorkstreamWhereInput | RequirementWorkstreamWhereInput[]
    id?: StringFilter<"RequirementWorkstream"> | string
    requirementId?: StringFilter<"RequirementWorkstream"> | string
    workstreamId?: StringFilter<"RequirementWorkstream"> | string
    mappingType?: StringFilter<"RequirementWorkstream"> | string
    createdAt?: DateTimeFilter<"RequirementWorkstream"> | Date | string
    updatedAt?: DateTimeFilter<"RequirementWorkstream"> | Date | string
    requirement?: XOR<RequirementRelationFilter, RequirementWhereInput>
    workstream?: XOR<WorkstreamRelationFilter, WorkstreamWhereInput>
  }

  export type RequirementWorkstreamOrderByWithRelationInput = {
    id?: SortOrder
    requirementId?: SortOrder
    workstreamId?: SortOrder
    mappingType?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    requirement?: RequirementOrderByWithRelationInput
    workstream?: WorkstreamOrderByWithRelationInput
  }

  export type RequirementWorkstreamWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    requirementId_workstreamId?: RequirementWorkstreamRequirementIdWorkstreamIdCompoundUniqueInput
    AND?: RequirementWorkstreamWhereInput | RequirementWorkstreamWhereInput[]
    OR?: RequirementWorkstreamWhereInput[]
    NOT?: RequirementWorkstreamWhereInput | RequirementWorkstreamWhereInput[]
    requirementId?: StringFilter<"RequirementWorkstream"> | string
    workstreamId?: StringFilter<"RequirementWorkstream"> | string
    mappingType?: StringFilter<"RequirementWorkstream"> | string
    createdAt?: DateTimeFilter<"RequirementWorkstream"> | Date | string
    updatedAt?: DateTimeFilter<"RequirementWorkstream"> | Date | string
    requirement?: XOR<RequirementRelationFilter, RequirementWhereInput>
    workstream?: XOR<WorkstreamRelationFilter, WorkstreamWhereInput>
  }, "id" | "requirementId_workstreamId">

  export type RequirementWorkstreamOrderByWithAggregationInput = {
    id?: SortOrder
    requirementId?: SortOrder
    workstreamId?: SortOrder
    mappingType?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: RequirementWorkstreamCountOrderByAggregateInput
    _max?: RequirementWorkstreamMaxOrderByAggregateInput
    _min?: RequirementWorkstreamMinOrderByAggregateInput
  }

  export type RequirementWorkstreamScalarWhereWithAggregatesInput = {
    AND?: RequirementWorkstreamScalarWhereWithAggregatesInput | RequirementWorkstreamScalarWhereWithAggregatesInput[]
    OR?: RequirementWorkstreamScalarWhereWithAggregatesInput[]
    NOT?: RequirementWorkstreamScalarWhereWithAggregatesInput | RequirementWorkstreamScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"RequirementWorkstream"> | string
    requirementId?: StringWithAggregatesFilter<"RequirementWorkstream"> | string
    workstreamId?: StringWithAggregatesFilter<"RequirementWorkstream"> | string
    mappingType?: StringWithAggregatesFilter<"RequirementWorkstream"> | string
    createdAt?: DateTimeWithAggregatesFilter<"RequirementWorkstream"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"RequirementWorkstream"> | Date | string
  }

  export type DocumentWhereInput = {
    AND?: DocumentWhereInput | DocumentWhereInput[]
    OR?: DocumentWhereInput[]
    NOT?: DocumentWhereInput | DocumentWhereInput[]
    id?: StringFilter<"Document"> | string
    tenantId?: StringFilter<"Document"> | string
    folderName?: StringNullableFilter<"Document"> | string | null
    folderUrl?: StringNullableFilter<"Document"> | string | null
    fileName?: StringFilter<"Document"> | string
    fileId?: StringNullableFilter<"Document"> | string | null
    mimeType?: StringNullableFilter<"Document"> | string | null
    docType?: StringNullableFilter<"Document"> | string | null
    workstream1?: StringNullableFilter<"Document"> | string | null
    workstream2?: StringNullableFilter<"Document"> | string | null
    version?: StringNullableFilter<"Document"> | string | null
    effectiveSince?: StringNullableFilter<"Document"> | string | null
    nextReview?: StringNullableFilter<"Document"> | string | null
    approvedBy?: StringNullableFilter<"Document"> | string | null
    reviewedBy?: StringNullableFilter<"Document"> | string | null
    responsibleTeam?: StringNullableFilter<"Document"> | string | null
    status?: StringNullableFilter<"Document"> | string | null
    alert?: StringNullableFilter<"Document"> | string | null
    escalationEmail?: StringNullableFilter<"Document"> | string | null
    lastCheckedOn?: StringNullableFilter<"Document"> | string | null
    evidenceCategory?: StringNullableFilter<"Document"> | string | null
    coverageStatus?: StringNullableFilter<"Document"> | string | null
    analysisNotes?: StringNullableFilter<"Document"> | string | null
    lastAnalyzedAt?: DateTimeNullableFilter<"Document"> | Date | string | null
    createdAt?: DateTimeFilter<"Document"> | Date | string
    updatedAt?: DateTimeFilter<"Document"> | Date | string
    tenant?: XOR<TenantRelationFilter, TenantWhereInput>
  }

  export type DocumentOrderByWithRelationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    folderName?: SortOrderInput | SortOrder
    folderUrl?: SortOrderInput | SortOrder
    fileName?: SortOrder
    fileId?: SortOrderInput | SortOrder
    mimeType?: SortOrderInput | SortOrder
    docType?: SortOrderInput | SortOrder
    workstream1?: SortOrderInput | SortOrder
    workstream2?: SortOrderInput | SortOrder
    version?: SortOrderInput | SortOrder
    effectiveSince?: SortOrderInput | SortOrder
    nextReview?: SortOrderInput | SortOrder
    approvedBy?: SortOrderInput | SortOrder
    reviewedBy?: SortOrderInput | SortOrder
    responsibleTeam?: SortOrderInput | SortOrder
    status?: SortOrderInput | SortOrder
    alert?: SortOrderInput | SortOrder
    escalationEmail?: SortOrderInput | SortOrder
    lastCheckedOn?: SortOrderInput | SortOrder
    evidenceCategory?: SortOrderInput | SortOrder
    coverageStatus?: SortOrderInput | SortOrder
    analysisNotes?: SortOrderInput | SortOrder
    lastAnalyzedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    tenant?: TenantOrderByWithRelationInput
  }

  export type DocumentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DocumentWhereInput | DocumentWhereInput[]
    OR?: DocumentWhereInput[]
    NOT?: DocumentWhereInput | DocumentWhereInput[]
    tenantId?: StringFilter<"Document"> | string
    folderName?: StringNullableFilter<"Document"> | string | null
    folderUrl?: StringNullableFilter<"Document"> | string | null
    fileName?: StringFilter<"Document"> | string
    fileId?: StringNullableFilter<"Document"> | string | null
    mimeType?: StringNullableFilter<"Document"> | string | null
    docType?: StringNullableFilter<"Document"> | string | null
    workstream1?: StringNullableFilter<"Document"> | string | null
    workstream2?: StringNullableFilter<"Document"> | string | null
    version?: StringNullableFilter<"Document"> | string | null
    effectiveSince?: StringNullableFilter<"Document"> | string | null
    nextReview?: StringNullableFilter<"Document"> | string | null
    approvedBy?: StringNullableFilter<"Document"> | string | null
    reviewedBy?: StringNullableFilter<"Document"> | string | null
    responsibleTeam?: StringNullableFilter<"Document"> | string | null
    status?: StringNullableFilter<"Document"> | string | null
    alert?: StringNullableFilter<"Document"> | string | null
    escalationEmail?: StringNullableFilter<"Document"> | string | null
    lastCheckedOn?: StringNullableFilter<"Document"> | string | null
    evidenceCategory?: StringNullableFilter<"Document"> | string | null
    coverageStatus?: StringNullableFilter<"Document"> | string | null
    analysisNotes?: StringNullableFilter<"Document"> | string | null
    lastAnalyzedAt?: DateTimeNullableFilter<"Document"> | Date | string | null
    createdAt?: DateTimeFilter<"Document"> | Date | string
    updatedAt?: DateTimeFilter<"Document"> | Date | string
    tenant?: XOR<TenantRelationFilter, TenantWhereInput>
  }, "id">

  export type DocumentOrderByWithAggregationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    folderName?: SortOrderInput | SortOrder
    folderUrl?: SortOrderInput | SortOrder
    fileName?: SortOrder
    fileId?: SortOrderInput | SortOrder
    mimeType?: SortOrderInput | SortOrder
    docType?: SortOrderInput | SortOrder
    workstream1?: SortOrderInput | SortOrder
    workstream2?: SortOrderInput | SortOrder
    version?: SortOrderInput | SortOrder
    effectiveSince?: SortOrderInput | SortOrder
    nextReview?: SortOrderInput | SortOrder
    approvedBy?: SortOrderInput | SortOrder
    reviewedBy?: SortOrderInput | SortOrder
    responsibleTeam?: SortOrderInput | SortOrder
    status?: SortOrderInput | SortOrder
    alert?: SortOrderInput | SortOrder
    escalationEmail?: SortOrderInput | SortOrder
    lastCheckedOn?: SortOrderInput | SortOrder
    evidenceCategory?: SortOrderInput | SortOrder
    coverageStatus?: SortOrderInput | SortOrder
    analysisNotes?: SortOrderInput | SortOrder
    lastAnalyzedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: DocumentCountOrderByAggregateInput
    _max?: DocumentMaxOrderByAggregateInput
    _min?: DocumentMinOrderByAggregateInput
  }

  export type DocumentScalarWhereWithAggregatesInput = {
    AND?: DocumentScalarWhereWithAggregatesInput | DocumentScalarWhereWithAggregatesInput[]
    OR?: DocumentScalarWhereWithAggregatesInput[]
    NOT?: DocumentScalarWhereWithAggregatesInput | DocumentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Document"> | string
    tenantId?: StringWithAggregatesFilter<"Document"> | string
    folderName?: StringNullableWithAggregatesFilter<"Document"> | string | null
    folderUrl?: StringNullableWithAggregatesFilter<"Document"> | string | null
    fileName?: StringWithAggregatesFilter<"Document"> | string
    fileId?: StringNullableWithAggregatesFilter<"Document"> | string | null
    mimeType?: StringNullableWithAggregatesFilter<"Document"> | string | null
    docType?: StringNullableWithAggregatesFilter<"Document"> | string | null
    workstream1?: StringNullableWithAggregatesFilter<"Document"> | string | null
    workstream2?: StringNullableWithAggregatesFilter<"Document"> | string | null
    version?: StringNullableWithAggregatesFilter<"Document"> | string | null
    effectiveSince?: StringNullableWithAggregatesFilter<"Document"> | string | null
    nextReview?: StringNullableWithAggregatesFilter<"Document"> | string | null
    approvedBy?: StringNullableWithAggregatesFilter<"Document"> | string | null
    reviewedBy?: StringNullableWithAggregatesFilter<"Document"> | string | null
    responsibleTeam?: StringNullableWithAggregatesFilter<"Document"> | string | null
    status?: StringNullableWithAggregatesFilter<"Document"> | string | null
    alert?: StringNullableWithAggregatesFilter<"Document"> | string | null
    escalationEmail?: StringNullableWithAggregatesFilter<"Document"> | string | null
    lastCheckedOn?: StringNullableWithAggregatesFilter<"Document"> | string | null
    evidenceCategory?: StringNullableWithAggregatesFilter<"Document"> | string | null
    coverageStatus?: StringNullableWithAggregatesFilter<"Document"> | string | null
    analysisNotes?: StringNullableWithAggregatesFilter<"Document"> | string | null
    lastAnalyzedAt?: DateTimeNullableWithAggregatesFilter<"Document"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Document"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Document"> | Date | string
  }

  export type TenantCreateInput = {
    id?: string
    name: string
    tenantType: string
    plan?: string | null
    status?: string
    region?: string | null
    createdAt?: Date | string
    connection?: TenantConnectionCreateNestedOneWithoutTenantInput
    users?: UserCreateNestedManyWithoutTenantInput
    auditLogs?: AuditLogCreateNestedManyWithoutTenantInput
    documents?: DocumentCreateNestedManyWithoutTenantInput
  }

  export type TenantUncheckedCreateInput = {
    id?: string
    name: string
    tenantType: string
    plan?: string | null
    status?: string
    region?: string | null
    createdAt?: Date | string
    connection?: TenantConnectionUncheckedCreateNestedOneWithoutTenantInput
    users?: UserUncheckedCreateNestedManyWithoutTenantInput
    auditLogs?: AuditLogUncheckedCreateNestedManyWithoutTenantInput
    documents?: DocumentUncheckedCreateNestedManyWithoutTenantInput
  }

  export type TenantUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    tenantType?: StringFieldUpdateOperationsInput | string
    plan?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    region?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    connection?: TenantConnectionUpdateOneWithoutTenantNestedInput
    users?: UserUpdateManyWithoutTenantNestedInput
    auditLogs?: AuditLogUpdateManyWithoutTenantNestedInput
    documents?: DocumentUpdateManyWithoutTenantNestedInput
  }

  export type TenantUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    tenantType?: StringFieldUpdateOperationsInput | string
    plan?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    region?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    connection?: TenantConnectionUncheckedUpdateOneWithoutTenantNestedInput
    users?: UserUncheckedUpdateManyWithoutTenantNestedInput
    auditLogs?: AuditLogUncheckedUpdateManyWithoutTenantNestedInput
    documents?: DocumentUncheckedUpdateManyWithoutTenantNestedInput
  }

  export type TenantCreateManyInput = {
    id?: string
    name: string
    tenantType: string
    plan?: string | null
    status?: string
    region?: string | null
    createdAt?: Date | string
  }

  export type TenantUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    tenantType?: StringFieldUpdateOperationsInput | string
    plan?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    region?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TenantUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    tenantType?: StringFieldUpdateOperationsInput | string
    plan?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    region?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TenantConnectionCreateInput = {
    dbMode: string
    dbHost?: string | null
    dbName?: string | null
    secretReference?: string | null
    createdAt?: Date | string
    tenant: TenantCreateNestedOneWithoutConnectionInput
  }

  export type TenantConnectionUncheckedCreateInput = {
    tenantId: string
    dbMode: string
    dbHost?: string | null
    dbName?: string | null
    secretReference?: string | null
    createdAt?: Date | string
  }

  export type TenantConnectionUpdateInput = {
    dbMode?: StringFieldUpdateOperationsInput | string
    dbHost?: NullableStringFieldUpdateOperationsInput | string | null
    dbName?: NullableStringFieldUpdateOperationsInput | string | null
    secretReference?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tenant?: TenantUpdateOneRequiredWithoutConnectionNestedInput
  }

  export type TenantConnectionUncheckedUpdateInput = {
    tenantId?: StringFieldUpdateOperationsInput | string
    dbMode?: StringFieldUpdateOperationsInput | string
    dbHost?: NullableStringFieldUpdateOperationsInput | string | null
    dbName?: NullableStringFieldUpdateOperationsInput | string | null
    secretReference?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TenantConnectionCreateManyInput = {
    tenantId: string
    dbMode: string
    dbHost?: string | null
    dbName?: string | null
    secretReference?: string | null
    createdAt?: Date | string
  }

  export type TenantConnectionUpdateManyMutationInput = {
    dbMode?: StringFieldUpdateOperationsInput | string
    dbHost?: NullableStringFieldUpdateOperationsInput | string | null
    dbName?: NullableStringFieldUpdateOperationsInput | string | null
    secretReference?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TenantConnectionUncheckedUpdateManyInput = {
    tenantId?: StringFieldUpdateOperationsInput | string
    dbMode?: StringFieldUpdateOperationsInput | string
    dbHost?: NullableStringFieldUpdateOperationsInput | string | null
    dbName?: NullableStringFieldUpdateOperationsInput | string | null
    secretReference?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateInput = {
    id?: string
    email: string
    passwordHash?: string | null
    role: string
    isInternal?: boolean
    status?: string
    cognitoSub?: string | null
    createdAt?: Date | string
    lastLoginAt?: Date | string | null
    tenant?: TenantCreateNestedOneWithoutUsersInput
    auditLogs?: AuditLogCreateNestedManyWithoutActorInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    email: string
    passwordHash?: string | null
    role: string
    tenantId?: string | null
    isInternal?: boolean
    status?: string
    cognitoSub?: string | null
    createdAt?: Date | string
    lastLoginAt?: Date | string | null
    auditLogs?: AuditLogUncheckedCreateNestedManyWithoutActorInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cognitoSub?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tenant?: TenantUpdateOneWithoutUsersNestedInput
    auditLogs?: AuditLogUpdateManyWithoutActorNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cognitoSub?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    auditLogs?: AuditLogUncheckedUpdateManyWithoutActorNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    email: string
    passwordHash?: string | null
    role: string
    tenantId?: string | null
    isInternal?: boolean
    status?: string
    cognitoSub?: string | null
    createdAt?: Date | string
    lastLoginAt?: Date | string | null
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cognitoSub?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cognitoSub?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type AuditLogCreateInput = {
    id?: string
    action: string
    metadata?: string | null
    createdAt?: Date | string
    tenant?: TenantCreateNestedOneWithoutAuditLogsInput
    actor?: UserCreateNestedOneWithoutAuditLogsInput
  }

  export type AuditLogUncheckedCreateInput = {
    id?: string
    action: string
    tenantId?: string | null
    actorUserId?: string | null
    metadata?: string | null
    createdAt?: Date | string
  }

  export type AuditLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    metadata?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tenant?: TenantUpdateOneWithoutAuditLogsNestedInput
    actor?: UserUpdateOneWithoutAuditLogsNestedInput
  }

  export type AuditLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    actorUserId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogCreateManyInput = {
    id?: string
    action: string
    tenantId?: string | null
    actorUserId?: string | null
    metadata?: string | null
    createdAt?: Date | string
  }

  export type AuditLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    metadata?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    actorUserId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RegulationCreateInput = {
    id?: string
    regCode: string
    regName: string
    regVersion: string
    status?: string
    sourceUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    requirements?: RequirementCreateNestedManyWithoutRegulationInput
    countries?: RegulationCountryCreateNestedManyWithoutRegulationInput
  }

  export type RegulationUncheckedCreateInput = {
    id?: string
    regCode: string
    regName: string
    regVersion: string
    status?: string
    sourceUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    requirements?: RequirementUncheckedCreateNestedManyWithoutRegulationInput
    countries?: RegulationCountryUncheckedCreateNestedManyWithoutRegulationInput
  }

  export type RegulationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    regCode?: StringFieldUpdateOperationsInput | string
    regName?: StringFieldUpdateOperationsInput | string
    regVersion?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    sourceUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    requirements?: RequirementUpdateManyWithoutRegulationNestedInput
    countries?: RegulationCountryUpdateManyWithoutRegulationNestedInput
  }

  export type RegulationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    regCode?: StringFieldUpdateOperationsInput | string
    regName?: StringFieldUpdateOperationsInput | string
    regVersion?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    sourceUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    requirements?: RequirementUncheckedUpdateManyWithoutRegulationNestedInput
    countries?: RegulationCountryUncheckedUpdateManyWithoutRegulationNestedInput
  }

  export type RegulationCreateManyInput = {
    id?: string
    regCode: string
    regName: string
    regVersion: string
    status?: string
    sourceUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RegulationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    regCode?: StringFieldUpdateOperationsInput | string
    regName?: StringFieldUpdateOperationsInput | string
    regVersion?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    sourceUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RegulationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    regCode?: StringFieldUpdateOperationsInput | string
    regName?: StringFieldUpdateOperationsInput | string
    regVersion?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    sourceUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RequirementCreateInput = {
    id?: string
    autoNumber: number
    reqKey: string
    sourceRef?: string | null
    title?: string | null
    requirementText: string
    status?: string
    createdAt?: Date | string
    regulation: RegulationCreateNestedOneWithoutRequirementsInput
    workstreams?: RequirementWorkstreamCreateNestedManyWithoutRequirementInput
  }

  export type RequirementUncheckedCreateInput = {
    id?: string
    regulationId: string
    autoNumber: number
    reqKey: string
    sourceRef?: string | null
    title?: string | null
    requirementText: string
    status?: string
    createdAt?: Date | string
    workstreams?: RequirementWorkstreamUncheckedCreateNestedManyWithoutRequirementInput
  }

  export type RequirementUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    autoNumber?: IntFieldUpdateOperationsInput | number
    reqKey?: StringFieldUpdateOperationsInput | string
    sourceRef?: NullableStringFieldUpdateOperationsInput | string | null
    title?: NullableStringFieldUpdateOperationsInput | string | null
    requirementText?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    regulation?: RegulationUpdateOneRequiredWithoutRequirementsNestedInput
    workstreams?: RequirementWorkstreamUpdateManyWithoutRequirementNestedInput
  }

  export type RequirementUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    regulationId?: StringFieldUpdateOperationsInput | string
    autoNumber?: IntFieldUpdateOperationsInput | number
    reqKey?: StringFieldUpdateOperationsInput | string
    sourceRef?: NullableStringFieldUpdateOperationsInput | string | null
    title?: NullableStringFieldUpdateOperationsInput | string | null
    requirementText?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workstreams?: RequirementWorkstreamUncheckedUpdateManyWithoutRequirementNestedInput
  }

  export type RequirementCreateManyInput = {
    id?: string
    regulationId: string
    autoNumber: number
    reqKey: string
    sourceRef?: string | null
    title?: string | null
    requirementText: string
    status?: string
    createdAt?: Date | string
  }

  export type RequirementUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    autoNumber?: IntFieldUpdateOperationsInput | number
    reqKey?: StringFieldUpdateOperationsInput | string
    sourceRef?: NullableStringFieldUpdateOperationsInput | string | null
    title?: NullableStringFieldUpdateOperationsInput | string | null
    requirementText?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RequirementUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    regulationId?: StringFieldUpdateOperationsInput | string
    autoNumber?: IntFieldUpdateOperationsInput | number
    reqKey?: StringFieldUpdateOperationsInput | string
    sourceRef?: NullableStringFieldUpdateOperationsInput | string | null
    title?: NullableStringFieldUpdateOperationsInput | string | null
    requirementText?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RegulationCountryCreateInput = {
    id?: string
    countryCode: string
    createdAt?: Date | string
    regulation: RegulationCreateNestedOneWithoutCountriesInput
  }

  export type RegulationCountryUncheckedCreateInput = {
    id?: string
    regulationId: string
    countryCode: string
    createdAt?: Date | string
  }

  export type RegulationCountryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    countryCode?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    regulation?: RegulationUpdateOneRequiredWithoutCountriesNestedInput
  }

  export type RegulationCountryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    regulationId?: StringFieldUpdateOperationsInput | string
    countryCode?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RegulationCountryCreateManyInput = {
    id?: string
    regulationId: string
    countryCode: string
    createdAt?: Date | string
  }

  export type RegulationCountryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    countryCode?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RegulationCountryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    regulationId?: StringFieldUpdateOperationsInput | string
    countryCode?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WorkstreamCreateInput = {
    id?: string
    code: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    requirementMappings?: RequirementWorkstreamCreateNestedManyWithoutWorkstreamInput
  }

  export type WorkstreamUncheckedCreateInput = {
    id?: string
    code: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    requirementMappings?: RequirementWorkstreamUncheckedCreateNestedManyWithoutWorkstreamInput
  }

  export type WorkstreamUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    requirementMappings?: RequirementWorkstreamUpdateManyWithoutWorkstreamNestedInput
  }

  export type WorkstreamUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    requirementMappings?: RequirementWorkstreamUncheckedUpdateManyWithoutWorkstreamNestedInput
  }

  export type WorkstreamCreateManyInput = {
    id?: string
    code: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WorkstreamUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WorkstreamUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RequirementWorkstreamCreateInput = {
    id?: string
    mappingType: string
    createdAt?: Date | string
    updatedAt?: Date | string
    requirement: RequirementCreateNestedOneWithoutWorkstreamsInput
    workstream: WorkstreamCreateNestedOneWithoutRequirementMappingsInput
  }

  export type RequirementWorkstreamUncheckedCreateInput = {
    id?: string
    requirementId: string
    workstreamId: string
    mappingType: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RequirementWorkstreamUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    mappingType?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    requirement?: RequirementUpdateOneRequiredWithoutWorkstreamsNestedInput
    workstream?: WorkstreamUpdateOneRequiredWithoutRequirementMappingsNestedInput
  }

  export type RequirementWorkstreamUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    requirementId?: StringFieldUpdateOperationsInput | string
    workstreamId?: StringFieldUpdateOperationsInput | string
    mappingType?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RequirementWorkstreamCreateManyInput = {
    id?: string
    requirementId: string
    workstreamId: string
    mappingType: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RequirementWorkstreamUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    mappingType?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RequirementWorkstreamUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    requirementId?: StringFieldUpdateOperationsInput | string
    workstreamId?: StringFieldUpdateOperationsInput | string
    mappingType?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentCreateInput = {
    id?: string
    folderName?: string | null
    folderUrl?: string | null
    fileName: string
    fileId?: string | null
    mimeType?: string | null
    docType?: string | null
    workstream1?: string | null
    workstream2?: string | null
    version?: string | null
    effectiveSince?: string | null
    nextReview?: string | null
    approvedBy?: string | null
    reviewedBy?: string | null
    responsibleTeam?: string | null
    status?: string | null
    alert?: string | null
    escalationEmail?: string | null
    lastCheckedOn?: string | null
    evidenceCategory?: string | null
    coverageStatus?: string | null
    analysisNotes?: string | null
    lastAnalyzedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    tenant: TenantCreateNestedOneWithoutDocumentsInput
  }

  export type DocumentUncheckedCreateInput = {
    id?: string
    tenantId: string
    folderName?: string | null
    folderUrl?: string | null
    fileName: string
    fileId?: string | null
    mimeType?: string | null
    docType?: string | null
    workstream1?: string | null
    workstream2?: string | null
    version?: string | null
    effectiveSince?: string | null
    nextReview?: string | null
    approvedBy?: string | null
    reviewedBy?: string | null
    responsibleTeam?: string | null
    status?: string | null
    alert?: string | null
    escalationEmail?: string | null
    lastCheckedOn?: string | null
    evidenceCategory?: string | null
    coverageStatus?: string | null
    analysisNotes?: string | null
    lastAnalyzedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DocumentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    folderName?: NullableStringFieldUpdateOperationsInput | string | null
    folderUrl?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: StringFieldUpdateOperationsInput | string
    fileId?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    docType?: NullableStringFieldUpdateOperationsInput | string | null
    workstream1?: NullableStringFieldUpdateOperationsInput | string | null
    workstream2?: NullableStringFieldUpdateOperationsInput | string | null
    version?: NullableStringFieldUpdateOperationsInput | string | null
    effectiveSince?: NullableStringFieldUpdateOperationsInput | string | null
    nextReview?: NullableStringFieldUpdateOperationsInput | string | null
    approvedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    responsibleTeam?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
    alert?: NullableStringFieldUpdateOperationsInput | string | null
    escalationEmail?: NullableStringFieldUpdateOperationsInput | string | null
    lastCheckedOn?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceCategory?: NullableStringFieldUpdateOperationsInput | string | null
    coverageStatus?: NullableStringFieldUpdateOperationsInput | string | null
    analysisNotes?: NullableStringFieldUpdateOperationsInput | string | null
    lastAnalyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tenant?: TenantUpdateOneRequiredWithoutDocumentsNestedInput
  }

  export type DocumentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    folderName?: NullableStringFieldUpdateOperationsInput | string | null
    folderUrl?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: StringFieldUpdateOperationsInput | string
    fileId?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    docType?: NullableStringFieldUpdateOperationsInput | string | null
    workstream1?: NullableStringFieldUpdateOperationsInput | string | null
    workstream2?: NullableStringFieldUpdateOperationsInput | string | null
    version?: NullableStringFieldUpdateOperationsInput | string | null
    effectiveSince?: NullableStringFieldUpdateOperationsInput | string | null
    nextReview?: NullableStringFieldUpdateOperationsInput | string | null
    approvedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    responsibleTeam?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
    alert?: NullableStringFieldUpdateOperationsInput | string | null
    escalationEmail?: NullableStringFieldUpdateOperationsInput | string | null
    lastCheckedOn?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceCategory?: NullableStringFieldUpdateOperationsInput | string | null
    coverageStatus?: NullableStringFieldUpdateOperationsInput | string | null
    analysisNotes?: NullableStringFieldUpdateOperationsInput | string | null
    lastAnalyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentCreateManyInput = {
    id?: string
    tenantId: string
    folderName?: string | null
    folderUrl?: string | null
    fileName: string
    fileId?: string | null
    mimeType?: string | null
    docType?: string | null
    workstream1?: string | null
    workstream2?: string | null
    version?: string | null
    effectiveSince?: string | null
    nextReview?: string | null
    approvedBy?: string | null
    reviewedBy?: string | null
    responsibleTeam?: string | null
    status?: string | null
    alert?: string | null
    escalationEmail?: string | null
    lastCheckedOn?: string | null
    evidenceCategory?: string | null
    coverageStatus?: string | null
    analysisNotes?: string | null
    lastAnalyzedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DocumentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    folderName?: NullableStringFieldUpdateOperationsInput | string | null
    folderUrl?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: StringFieldUpdateOperationsInput | string
    fileId?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    docType?: NullableStringFieldUpdateOperationsInput | string | null
    workstream1?: NullableStringFieldUpdateOperationsInput | string | null
    workstream2?: NullableStringFieldUpdateOperationsInput | string | null
    version?: NullableStringFieldUpdateOperationsInput | string | null
    effectiveSince?: NullableStringFieldUpdateOperationsInput | string | null
    nextReview?: NullableStringFieldUpdateOperationsInput | string | null
    approvedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    responsibleTeam?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
    alert?: NullableStringFieldUpdateOperationsInput | string | null
    escalationEmail?: NullableStringFieldUpdateOperationsInput | string | null
    lastCheckedOn?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceCategory?: NullableStringFieldUpdateOperationsInput | string | null
    coverageStatus?: NullableStringFieldUpdateOperationsInput | string | null
    analysisNotes?: NullableStringFieldUpdateOperationsInput | string | null
    lastAnalyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    folderName?: NullableStringFieldUpdateOperationsInput | string | null
    folderUrl?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: StringFieldUpdateOperationsInput | string
    fileId?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    docType?: NullableStringFieldUpdateOperationsInput | string | null
    workstream1?: NullableStringFieldUpdateOperationsInput | string | null
    workstream2?: NullableStringFieldUpdateOperationsInput | string | null
    version?: NullableStringFieldUpdateOperationsInput | string | null
    effectiveSince?: NullableStringFieldUpdateOperationsInput | string | null
    nextReview?: NullableStringFieldUpdateOperationsInput | string | null
    approvedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    responsibleTeam?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
    alert?: NullableStringFieldUpdateOperationsInput | string | null
    escalationEmail?: NullableStringFieldUpdateOperationsInput | string | null
    lastCheckedOn?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceCategory?: NullableStringFieldUpdateOperationsInput | string | null
    coverageStatus?: NullableStringFieldUpdateOperationsInput | string | null
    analysisNotes?: NullableStringFieldUpdateOperationsInput | string | null
    lastAnalyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type TenantConnectionNullableRelationFilter = {
    is?: TenantConnectionWhereInput | null
    isNot?: TenantConnectionWhereInput | null
  }

  export type UserListRelationFilter = {
    every?: UserWhereInput
    some?: UserWhereInput
    none?: UserWhereInput
  }

  export type AuditLogListRelationFilter = {
    every?: AuditLogWhereInput
    some?: AuditLogWhereInput
    none?: AuditLogWhereInput
  }

  export type DocumentListRelationFilter = {
    every?: DocumentWhereInput
    some?: DocumentWhereInput
    none?: DocumentWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type UserOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AuditLogOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DocumentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TenantCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    tenantType?: SortOrder
    plan?: SortOrder
    status?: SortOrder
    region?: SortOrder
    createdAt?: SortOrder
  }

  export type TenantMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    tenantType?: SortOrder
    plan?: SortOrder
    status?: SortOrder
    region?: SortOrder
    createdAt?: SortOrder
  }

  export type TenantMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    tenantType?: SortOrder
    plan?: SortOrder
    status?: SortOrder
    region?: SortOrder
    createdAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type TenantRelationFilter = {
    is?: TenantWhereInput
    isNot?: TenantWhereInput
  }

  export type TenantConnectionCountOrderByAggregateInput = {
    tenantId?: SortOrder
    dbMode?: SortOrder
    dbHost?: SortOrder
    dbName?: SortOrder
    secretReference?: SortOrder
    createdAt?: SortOrder
  }

  export type TenantConnectionMaxOrderByAggregateInput = {
    tenantId?: SortOrder
    dbMode?: SortOrder
    dbHost?: SortOrder
    dbName?: SortOrder
    secretReference?: SortOrder
    createdAt?: SortOrder
  }

  export type TenantConnectionMinOrderByAggregateInput = {
    tenantId?: SortOrder
    dbMode?: SortOrder
    dbHost?: SortOrder
    dbName?: SortOrder
    secretReference?: SortOrder
    createdAt?: SortOrder
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type TenantNullableRelationFilter = {
    is?: TenantWhereInput | null
    isNot?: TenantWhereInput | null
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    tenantId?: SortOrder
    isInternal?: SortOrder
    status?: SortOrder
    cognitoSub?: SortOrder
    createdAt?: SortOrder
    lastLoginAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    tenantId?: SortOrder
    isInternal?: SortOrder
    status?: SortOrder
    cognitoSub?: SortOrder
    createdAt?: SortOrder
    lastLoginAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    tenantId?: SortOrder
    isInternal?: SortOrder
    status?: SortOrder
    cognitoSub?: SortOrder
    createdAt?: SortOrder
    lastLoginAt?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type UserNullableRelationFilter = {
    is?: UserWhereInput | null
    isNot?: UserWhereInput | null
  }

  export type AuditLogCountOrderByAggregateInput = {
    id?: SortOrder
    action?: SortOrder
    tenantId?: SortOrder
    actorUserId?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogMaxOrderByAggregateInput = {
    id?: SortOrder
    action?: SortOrder
    tenantId?: SortOrder
    actorUserId?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogMinOrderByAggregateInput = {
    id?: SortOrder
    action?: SortOrder
    tenantId?: SortOrder
    actorUserId?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
  }

  export type RequirementListRelationFilter = {
    every?: RequirementWhereInput
    some?: RequirementWhereInput
    none?: RequirementWhereInput
  }

  export type RegulationCountryListRelationFilter = {
    every?: RegulationCountryWhereInput
    some?: RegulationCountryWhereInput
    none?: RegulationCountryWhereInput
  }

  export type RequirementOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RegulationCountryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RegulationRegCodeRegVersionCompoundUniqueInput = {
    regCode: string
    regVersion: string
  }

  export type RegulationCountOrderByAggregateInput = {
    id?: SortOrder
    regCode?: SortOrder
    regName?: SortOrder
    regVersion?: SortOrder
    status?: SortOrder
    sourceUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RegulationMaxOrderByAggregateInput = {
    id?: SortOrder
    regCode?: SortOrder
    regName?: SortOrder
    regVersion?: SortOrder
    status?: SortOrder
    sourceUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RegulationMinOrderByAggregateInput = {
    id?: SortOrder
    regCode?: SortOrder
    regName?: SortOrder
    regVersion?: SortOrder
    status?: SortOrder
    sourceUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type RegulationRelationFilter = {
    is?: RegulationWhereInput
    isNot?: RegulationWhereInput
  }

  export type RequirementWorkstreamListRelationFilter = {
    every?: RequirementWorkstreamWhereInput
    some?: RequirementWorkstreamWhereInput
    none?: RequirementWorkstreamWhereInput
  }

  export type RequirementWorkstreamOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RequirementRegulationIdAutoNumberCompoundUniqueInput = {
    regulationId: string
    autoNumber: number
  }

  export type RequirementCountOrderByAggregateInput = {
    id?: SortOrder
    regulationId?: SortOrder
    autoNumber?: SortOrder
    reqKey?: SortOrder
    sourceRef?: SortOrder
    title?: SortOrder
    requirementText?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type RequirementAvgOrderByAggregateInput = {
    autoNumber?: SortOrder
  }

  export type RequirementMaxOrderByAggregateInput = {
    id?: SortOrder
    regulationId?: SortOrder
    autoNumber?: SortOrder
    reqKey?: SortOrder
    sourceRef?: SortOrder
    title?: SortOrder
    requirementText?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type RequirementMinOrderByAggregateInput = {
    id?: SortOrder
    regulationId?: SortOrder
    autoNumber?: SortOrder
    reqKey?: SortOrder
    sourceRef?: SortOrder
    title?: SortOrder
    requirementText?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type RequirementSumOrderByAggregateInput = {
    autoNumber?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type RegulationCountryRegulationIdCountryCodeCompoundUniqueInput = {
    regulationId: string
    countryCode: string
  }

  export type RegulationCountryCountOrderByAggregateInput = {
    id?: SortOrder
    regulationId?: SortOrder
    countryCode?: SortOrder
    createdAt?: SortOrder
  }

  export type RegulationCountryMaxOrderByAggregateInput = {
    id?: SortOrder
    regulationId?: SortOrder
    countryCode?: SortOrder
    createdAt?: SortOrder
  }

  export type RegulationCountryMinOrderByAggregateInput = {
    id?: SortOrder
    regulationId?: SortOrder
    countryCode?: SortOrder
    createdAt?: SortOrder
  }

  export type WorkstreamCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WorkstreamMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WorkstreamMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RequirementRelationFilter = {
    is?: RequirementWhereInput
    isNot?: RequirementWhereInput
  }

  export type WorkstreamRelationFilter = {
    is?: WorkstreamWhereInput
    isNot?: WorkstreamWhereInput
  }

  export type RequirementWorkstreamRequirementIdWorkstreamIdCompoundUniqueInput = {
    requirementId: string
    workstreamId: string
  }

  export type RequirementWorkstreamCountOrderByAggregateInput = {
    id?: SortOrder
    requirementId?: SortOrder
    workstreamId?: SortOrder
    mappingType?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RequirementWorkstreamMaxOrderByAggregateInput = {
    id?: SortOrder
    requirementId?: SortOrder
    workstreamId?: SortOrder
    mappingType?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RequirementWorkstreamMinOrderByAggregateInput = {
    id?: SortOrder
    requirementId?: SortOrder
    workstreamId?: SortOrder
    mappingType?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DocumentCountOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    folderName?: SortOrder
    folderUrl?: SortOrder
    fileName?: SortOrder
    fileId?: SortOrder
    mimeType?: SortOrder
    docType?: SortOrder
    workstream1?: SortOrder
    workstream2?: SortOrder
    version?: SortOrder
    effectiveSince?: SortOrder
    nextReview?: SortOrder
    approvedBy?: SortOrder
    reviewedBy?: SortOrder
    responsibleTeam?: SortOrder
    status?: SortOrder
    alert?: SortOrder
    escalationEmail?: SortOrder
    lastCheckedOn?: SortOrder
    evidenceCategory?: SortOrder
    coverageStatus?: SortOrder
    analysisNotes?: SortOrder
    lastAnalyzedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DocumentMaxOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    folderName?: SortOrder
    folderUrl?: SortOrder
    fileName?: SortOrder
    fileId?: SortOrder
    mimeType?: SortOrder
    docType?: SortOrder
    workstream1?: SortOrder
    workstream2?: SortOrder
    version?: SortOrder
    effectiveSince?: SortOrder
    nextReview?: SortOrder
    approvedBy?: SortOrder
    reviewedBy?: SortOrder
    responsibleTeam?: SortOrder
    status?: SortOrder
    alert?: SortOrder
    escalationEmail?: SortOrder
    lastCheckedOn?: SortOrder
    evidenceCategory?: SortOrder
    coverageStatus?: SortOrder
    analysisNotes?: SortOrder
    lastAnalyzedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DocumentMinOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    folderName?: SortOrder
    folderUrl?: SortOrder
    fileName?: SortOrder
    fileId?: SortOrder
    mimeType?: SortOrder
    docType?: SortOrder
    workstream1?: SortOrder
    workstream2?: SortOrder
    version?: SortOrder
    effectiveSince?: SortOrder
    nextReview?: SortOrder
    approvedBy?: SortOrder
    reviewedBy?: SortOrder
    responsibleTeam?: SortOrder
    status?: SortOrder
    alert?: SortOrder
    escalationEmail?: SortOrder
    lastCheckedOn?: SortOrder
    evidenceCategory?: SortOrder
    coverageStatus?: SortOrder
    analysisNotes?: SortOrder
    lastAnalyzedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TenantConnectionCreateNestedOneWithoutTenantInput = {
    create?: XOR<TenantConnectionCreateWithoutTenantInput, TenantConnectionUncheckedCreateWithoutTenantInput>
    connectOrCreate?: TenantConnectionCreateOrConnectWithoutTenantInput
    connect?: TenantConnectionWhereUniqueInput
  }

  export type UserCreateNestedManyWithoutTenantInput = {
    create?: XOR<UserCreateWithoutTenantInput, UserUncheckedCreateWithoutTenantInput> | UserCreateWithoutTenantInput[] | UserUncheckedCreateWithoutTenantInput[]
    connectOrCreate?: UserCreateOrConnectWithoutTenantInput | UserCreateOrConnectWithoutTenantInput[]
    createMany?: UserCreateManyTenantInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type AuditLogCreateNestedManyWithoutTenantInput = {
    create?: XOR<AuditLogCreateWithoutTenantInput, AuditLogUncheckedCreateWithoutTenantInput> | AuditLogCreateWithoutTenantInput[] | AuditLogUncheckedCreateWithoutTenantInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutTenantInput | AuditLogCreateOrConnectWithoutTenantInput[]
    createMany?: AuditLogCreateManyTenantInputEnvelope
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
  }

  export type DocumentCreateNestedManyWithoutTenantInput = {
    create?: XOR<DocumentCreateWithoutTenantInput, DocumentUncheckedCreateWithoutTenantInput> | DocumentCreateWithoutTenantInput[] | DocumentUncheckedCreateWithoutTenantInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutTenantInput | DocumentCreateOrConnectWithoutTenantInput[]
    createMany?: DocumentCreateManyTenantInputEnvelope
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
  }

  export type TenantConnectionUncheckedCreateNestedOneWithoutTenantInput = {
    create?: XOR<TenantConnectionCreateWithoutTenantInput, TenantConnectionUncheckedCreateWithoutTenantInput>
    connectOrCreate?: TenantConnectionCreateOrConnectWithoutTenantInput
    connect?: TenantConnectionWhereUniqueInput
  }

  export type UserUncheckedCreateNestedManyWithoutTenantInput = {
    create?: XOR<UserCreateWithoutTenantInput, UserUncheckedCreateWithoutTenantInput> | UserCreateWithoutTenantInput[] | UserUncheckedCreateWithoutTenantInput[]
    connectOrCreate?: UserCreateOrConnectWithoutTenantInput | UserCreateOrConnectWithoutTenantInput[]
    createMany?: UserCreateManyTenantInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type AuditLogUncheckedCreateNestedManyWithoutTenantInput = {
    create?: XOR<AuditLogCreateWithoutTenantInput, AuditLogUncheckedCreateWithoutTenantInput> | AuditLogCreateWithoutTenantInput[] | AuditLogUncheckedCreateWithoutTenantInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutTenantInput | AuditLogCreateOrConnectWithoutTenantInput[]
    createMany?: AuditLogCreateManyTenantInputEnvelope
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
  }

  export type DocumentUncheckedCreateNestedManyWithoutTenantInput = {
    create?: XOR<DocumentCreateWithoutTenantInput, DocumentUncheckedCreateWithoutTenantInput> | DocumentCreateWithoutTenantInput[] | DocumentUncheckedCreateWithoutTenantInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutTenantInput | DocumentCreateOrConnectWithoutTenantInput[]
    createMany?: DocumentCreateManyTenantInputEnvelope
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type TenantConnectionUpdateOneWithoutTenantNestedInput = {
    create?: XOR<TenantConnectionCreateWithoutTenantInput, TenantConnectionUncheckedCreateWithoutTenantInput>
    connectOrCreate?: TenantConnectionCreateOrConnectWithoutTenantInput
    upsert?: TenantConnectionUpsertWithoutTenantInput
    disconnect?: TenantConnectionWhereInput | boolean
    delete?: TenantConnectionWhereInput | boolean
    connect?: TenantConnectionWhereUniqueInput
    update?: XOR<XOR<TenantConnectionUpdateToOneWithWhereWithoutTenantInput, TenantConnectionUpdateWithoutTenantInput>, TenantConnectionUncheckedUpdateWithoutTenantInput>
  }

  export type UserUpdateManyWithoutTenantNestedInput = {
    create?: XOR<UserCreateWithoutTenantInput, UserUncheckedCreateWithoutTenantInput> | UserCreateWithoutTenantInput[] | UserUncheckedCreateWithoutTenantInput[]
    connectOrCreate?: UserCreateOrConnectWithoutTenantInput | UserCreateOrConnectWithoutTenantInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutTenantInput | UserUpsertWithWhereUniqueWithoutTenantInput[]
    createMany?: UserCreateManyTenantInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutTenantInput | UserUpdateWithWhereUniqueWithoutTenantInput[]
    updateMany?: UserUpdateManyWithWhereWithoutTenantInput | UserUpdateManyWithWhereWithoutTenantInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type AuditLogUpdateManyWithoutTenantNestedInput = {
    create?: XOR<AuditLogCreateWithoutTenantInput, AuditLogUncheckedCreateWithoutTenantInput> | AuditLogCreateWithoutTenantInput[] | AuditLogUncheckedCreateWithoutTenantInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutTenantInput | AuditLogCreateOrConnectWithoutTenantInput[]
    upsert?: AuditLogUpsertWithWhereUniqueWithoutTenantInput | AuditLogUpsertWithWhereUniqueWithoutTenantInput[]
    createMany?: AuditLogCreateManyTenantInputEnvelope
    set?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    disconnect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    delete?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    update?: AuditLogUpdateWithWhereUniqueWithoutTenantInput | AuditLogUpdateWithWhereUniqueWithoutTenantInput[]
    updateMany?: AuditLogUpdateManyWithWhereWithoutTenantInput | AuditLogUpdateManyWithWhereWithoutTenantInput[]
    deleteMany?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
  }

  export type DocumentUpdateManyWithoutTenantNestedInput = {
    create?: XOR<DocumentCreateWithoutTenantInput, DocumentUncheckedCreateWithoutTenantInput> | DocumentCreateWithoutTenantInput[] | DocumentUncheckedCreateWithoutTenantInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutTenantInput | DocumentCreateOrConnectWithoutTenantInput[]
    upsert?: DocumentUpsertWithWhereUniqueWithoutTenantInput | DocumentUpsertWithWhereUniqueWithoutTenantInput[]
    createMany?: DocumentCreateManyTenantInputEnvelope
    set?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    disconnect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    delete?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    update?: DocumentUpdateWithWhereUniqueWithoutTenantInput | DocumentUpdateWithWhereUniqueWithoutTenantInput[]
    updateMany?: DocumentUpdateManyWithWhereWithoutTenantInput | DocumentUpdateManyWithWhereWithoutTenantInput[]
    deleteMany?: DocumentScalarWhereInput | DocumentScalarWhereInput[]
  }

  export type TenantConnectionUncheckedUpdateOneWithoutTenantNestedInput = {
    create?: XOR<TenantConnectionCreateWithoutTenantInput, TenantConnectionUncheckedCreateWithoutTenantInput>
    connectOrCreate?: TenantConnectionCreateOrConnectWithoutTenantInput
    upsert?: TenantConnectionUpsertWithoutTenantInput
    disconnect?: TenantConnectionWhereInput | boolean
    delete?: TenantConnectionWhereInput | boolean
    connect?: TenantConnectionWhereUniqueInput
    update?: XOR<XOR<TenantConnectionUpdateToOneWithWhereWithoutTenantInput, TenantConnectionUpdateWithoutTenantInput>, TenantConnectionUncheckedUpdateWithoutTenantInput>
  }

  export type UserUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: XOR<UserCreateWithoutTenantInput, UserUncheckedCreateWithoutTenantInput> | UserCreateWithoutTenantInput[] | UserUncheckedCreateWithoutTenantInput[]
    connectOrCreate?: UserCreateOrConnectWithoutTenantInput | UserCreateOrConnectWithoutTenantInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutTenantInput | UserUpsertWithWhereUniqueWithoutTenantInput[]
    createMany?: UserCreateManyTenantInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutTenantInput | UserUpdateWithWhereUniqueWithoutTenantInput[]
    updateMany?: UserUpdateManyWithWhereWithoutTenantInput | UserUpdateManyWithWhereWithoutTenantInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type AuditLogUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: XOR<AuditLogCreateWithoutTenantInput, AuditLogUncheckedCreateWithoutTenantInput> | AuditLogCreateWithoutTenantInput[] | AuditLogUncheckedCreateWithoutTenantInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutTenantInput | AuditLogCreateOrConnectWithoutTenantInput[]
    upsert?: AuditLogUpsertWithWhereUniqueWithoutTenantInput | AuditLogUpsertWithWhereUniqueWithoutTenantInput[]
    createMany?: AuditLogCreateManyTenantInputEnvelope
    set?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    disconnect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    delete?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    update?: AuditLogUpdateWithWhereUniqueWithoutTenantInput | AuditLogUpdateWithWhereUniqueWithoutTenantInput[]
    updateMany?: AuditLogUpdateManyWithWhereWithoutTenantInput | AuditLogUpdateManyWithWhereWithoutTenantInput[]
    deleteMany?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
  }

  export type DocumentUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: XOR<DocumentCreateWithoutTenantInput, DocumentUncheckedCreateWithoutTenantInput> | DocumentCreateWithoutTenantInput[] | DocumentUncheckedCreateWithoutTenantInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutTenantInput | DocumentCreateOrConnectWithoutTenantInput[]
    upsert?: DocumentUpsertWithWhereUniqueWithoutTenantInput | DocumentUpsertWithWhereUniqueWithoutTenantInput[]
    createMany?: DocumentCreateManyTenantInputEnvelope
    set?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    disconnect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    delete?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    update?: DocumentUpdateWithWhereUniqueWithoutTenantInput | DocumentUpdateWithWhereUniqueWithoutTenantInput[]
    updateMany?: DocumentUpdateManyWithWhereWithoutTenantInput | DocumentUpdateManyWithWhereWithoutTenantInput[]
    deleteMany?: DocumentScalarWhereInput | DocumentScalarWhereInput[]
  }

  export type TenantCreateNestedOneWithoutConnectionInput = {
    create?: XOR<TenantCreateWithoutConnectionInput, TenantUncheckedCreateWithoutConnectionInput>
    connectOrCreate?: TenantCreateOrConnectWithoutConnectionInput
    connect?: TenantWhereUniqueInput
  }

  export type TenantUpdateOneRequiredWithoutConnectionNestedInput = {
    create?: XOR<TenantCreateWithoutConnectionInput, TenantUncheckedCreateWithoutConnectionInput>
    connectOrCreate?: TenantCreateOrConnectWithoutConnectionInput
    upsert?: TenantUpsertWithoutConnectionInput
    connect?: TenantWhereUniqueInput
    update?: XOR<XOR<TenantUpdateToOneWithWhereWithoutConnectionInput, TenantUpdateWithoutConnectionInput>, TenantUncheckedUpdateWithoutConnectionInput>
  }

  export type TenantCreateNestedOneWithoutUsersInput = {
    create?: XOR<TenantCreateWithoutUsersInput, TenantUncheckedCreateWithoutUsersInput>
    connectOrCreate?: TenantCreateOrConnectWithoutUsersInput
    connect?: TenantWhereUniqueInput
  }

  export type AuditLogCreateNestedManyWithoutActorInput = {
    create?: XOR<AuditLogCreateWithoutActorInput, AuditLogUncheckedCreateWithoutActorInput> | AuditLogCreateWithoutActorInput[] | AuditLogUncheckedCreateWithoutActorInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutActorInput | AuditLogCreateOrConnectWithoutActorInput[]
    createMany?: AuditLogCreateManyActorInputEnvelope
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
  }

  export type AuditLogUncheckedCreateNestedManyWithoutActorInput = {
    create?: XOR<AuditLogCreateWithoutActorInput, AuditLogUncheckedCreateWithoutActorInput> | AuditLogCreateWithoutActorInput[] | AuditLogUncheckedCreateWithoutActorInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutActorInput | AuditLogCreateOrConnectWithoutActorInput[]
    createMany?: AuditLogCreateManyActorInputEnvelope
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type TenantUpdateOneWithoutUsersNestedInput = {
    create?: XOR<TenantCreateWithoutUsersInput, TenantUncheckedCreateWithoutUsersInput>
    connectOrCreate?: TenantCreateOrConnectWithoutUsersInput
    upsert?: TenantUpsertWithoutUsersInput
    disconnect?: TenantWhereInput | boolean
    delete?: TenantWhereInput | boolean
    connect?: TenantWhereUniqueInput
    update?: XOR<XOR<TenantUpdateToOneWithWhereWithoutUsersInput, TenantUpdateWithoutUsersInput>, TenantUncheckedUpdateWithoutUsersInput>
  }

  export type AuditLogUpdateManyWithoutActorNestedInput = {
    create?: XOR<AuditLogCreateWithoutActorInput, AuditLogUncheckedCreateWithoutActorInput> | AuditLogCreateWithoutActorInput[] | AuditLogUncheckedCreateWithoutActorInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutActorInput | AuditLogCreateOrConnectWithoutActorInput[]
    upsert?: AuditLogUpsertWithWhereUniqueWithoutActorInput | AuditLogUpsertWithWhereUniqueWithoutActorInput[]
    createMany?: AuditLogCreateManyActorInputEnvelope
    set?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    disconnect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    delete?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    update?: AuditLogUpdateWithWhereUniqueWithoutActorInput | AuditLogUpdateWithWhereUniqueWithoutActorInput[]
    updateMany?: AuditLogUpdateManyWithWhereWithoutActorInput | AuditLogUpdateManyWithWhereWithoutActorInput[]
    deleteMany?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
  }

  export type AuditLogUncheckedUpdateManyWithoutActorNestedInput = {
    create?: XOR<AuditLogCreateWithoutActorInput, AuditLogUncheckedCreateWithoutActorInput> | AuditLogCreateWithoutActorInput[] | AuditLogUncheckedCreateWithoutActorInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutActorInput | AuditLogCreateOrConnectWithoutActorInput[]
    upsert?: AuditLogUpsertWithWhereUniqueWithoutActorInput | AuditLogUpsertWithWhereUniqueWithoutActorInput[]
    createMany?: AuditLogCreateManyActorInputEnvelope
    set?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    disconnect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    delete?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    update?: AuditLogUpdateWithWhereUniqueWithoutActorInput | AuditLogUpdateWithWhereUniqueWithoutActorInput[]
    updateMany?: AuditLogUpdateManyWithWhereWithoutActorInput | AuditLogUpdateManyWithWhereWithoutActorInput[]
    deleteMany?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
  }

  export type TenantCreateNestedOneWithoutAuditLogsInput = {
    create?: XOR<TenantCreateWithoutAuditLogsInput, TenantUncheckedCreateWithoutAuditLogsInput>
    connectOrCreate?: TenantCreateOrConnectWithoutAuditLogsInput
    connect?: TenantWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutAuditLogsInput = {
    create?: XOR<UserCreateWithoutAuditLogsInput, UserUncheckedCreateWithoutAuditLogsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAuditLogsInput
    connect?: UserWhereUniqueInput
  }

  export type TenantUpdateOneWithoutAuditLogsNestedInput = {
    create?: XOR<TenantCreateWithoutAuditLogsInput, TenantUncheckedCreateWithoutAuditLogsInput>
    connectOrCreate?: TenantCreateOrConnectWithoutAuditLogsInput
    upsert?: TenantUpsertWithoutAuditLogsInput
    disconnect?: TenantWhereInput | boolean
    delete?: TenantWhereInput | boolean
    connect?: TenantWhereUniqueInput
    update?: XOR<XOR<TenantUpdateToOneWithWhereWithoutAuditLogsInput, TenantUpdateWithoutAuditLogsInput>, TenantUncheckedUpdateWithoutAuditLogsInput>
  }

  export type UserUpdateOneWithoutAuditLogsNestedInput = {
    create?: XOR<UserCreateWithoutAuditLogsInput, UserUncheckedCreateWithoutAuditLogsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAuditLogsInput
    upsert?: UserUpsertWithoutAuditLogsInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutAuditLogsInput, UserUpdateWithoutAuditLogsInput>, UserUncheckedUpdateWithoutAuditLogsInput>
  }

  export type RequirementCreateNestedManyWithoutRegulationInput = {
    create?: XOR<RequirementCreateWithoutRegulationInput, RequirementUncheckedCreateWithoutRegulationInput> | RequirementCreateWithoutRegulationInput[] | RequirementUncheckedCreateWithoutRegulationInput[]
    connectOrCreate?: RequirementCreateOrConnectWithoutRegulationInput | RequirementCreateOrConnectWithoutRegulationInput[]
    createMany?: RequirementCreateManyRegulationInputEnvelope
    connect?: RequirementWhereUniqueInput | RequirementWhereUniqueInput[]
  }

  export type RegulationCountryCreateNestedManyWithoutRegulationInput = {
    create?: XOR<RegulationCountryCreateWithoutRegulationInput, RegulationCountryUncheckedCreateWithoutRegulationInput> | RegulationCountryCreateWithoutRegulationInput[] | RegulationCountryUncheckedCreateWithoutRegulationInput[]
    connectOrCreate?: RegulationCountryCreateOrConnectWithoutRegulationInput | RegulationCountryCreateOrConnectWithoutRegulationInput[]
    createMany?: RegulationCountryCreateManyRegulationInputEnvelope
    connect?: RegulationCountryWhereUniqueInput | RegulationCountryWhereUniqueInput[]
  }

  export type RequirementUncheckedCreateNestedManyWithoutRegulationInput = {
    create?: XOR<RequirementCreateWithoutRegulationInput, RequirementUncheckedCreateWithoutRegulationInput> | RequirementCreateWithoutRegulationInput[] | RequirementUncheckedCreateWithoutRegulationInput[]
    connectOrCreate?: RequirementCreateOrConnectWithoutRegulationInput | RequirementCreateOrConnectWithoutRegulationInput[]
    createMany?: RequirementCreateManyRegulationInputEnvelope
    connect?: RequirementWhereUniqueInput | RequirementWhereUniqueInput[]
  }

  export type RegulationCountryUncheckedCreateNestedManyWithoutRegulationInput = {
    create?: XOR<RegulationCountryCreateWithoutRegulationInput, RegulationCountryUncheckedCreateWithoutRegulationInput> | RegulationCountryCreateWithoutRegulationInput[] | RegulationCountryUncheckedCreateWithoutRegulationInput[]
    connectOrCreate?: RegulationCountryCreateOrConnectWithoutRegulationInput | RegulationCountryCreateOrConnectWithoutRegulationInput[]
    createMany?: RegulationCountryCreateManyRegulationInputEnvelope
    connect?: RegulationCountryWhereUniqueInput | RegulationCountryWhereUniqueInput[]
  }

  export type RequirementUpdateManyWithoutRegulationNestedInput = {
    create?: XOR<RequirementCreateWithoutRegulationInput, RequirementUncheckedCreateWithoutRegulationInput> | RequirementCreateWithoutRegulationInput[] | RequirementUncheckedCreateWithoutRegulationInput[]
    connectOrCreate?: RequirementCreateOrConnectWithoutRegulationInput | RequirementCreateOrConnectWithoutRegulationInput[]
    upsert?: RequirementUpsertWithWhereUniqueWithoutRegulationInput | RequirementUpsertWithWhereUniqueWithoutRegulationInput[]
    createMany?: RequirementCreateManyRegulationInputEnvelope
    set?: RequirementWhereUniqueInput | RequirementWhereUniqueInput[]
    disconnect?: RequirementWhereUniqueInput | RequirementWhereUniqueInput[]
    delete?: RequirementWhereUniqueInput | RequirementWhereUniqueInput[]
    connect?: RequirementWhereUniqueInput | RequirementWhereUniqueInput[]
    update?: RequirementUpdateWithWhereUniqueWithoutRegulationInput | RequirementUpdateWithWhereUniqueWithoutRegulationInput[]
    updateMany?: RequirementUpdateManyWithWhereWithoutRegulationInput | RequirementUpdateManyWithWhereWithoutRegulationInput[]
    deleteMany?: RequirementScalarWhereInput | RequirementScalarWhereInput[]
  }

  export type RegulationCountryUpdateManyWithoutRegulationNestedInput = {
    create?: XOR<RegulationCountryCreateWithoutRegulationInput, RegulationCountryUncheckedCreateWithoutRegulationInput> | RegulationCountryCreateWithoutRegulationInput[] | RegulationCountryUncheckedCreateWithoutRegulationInput[]
    connectOrCreate?: RegulationCountryCreateOrConnectWithoutRegulationInput | RegulationCountryCreateOrConnectWithoutRegulationInput[]
    upsert?: RegulationCountryUpsertWithWhereUniqueWithoutRegulationInput | RegulationCountryUpsertWithWhereUniqueWithoutRegulationInput[]
    createMany?: RegulationCountryCreateManyRegulationInputEnvelope
    set?: RegulationCountryWhereUniqueInput | RegulationCountryWhereUniqueInput[]
    disconnect?: RegulationCountryWhereUniqueInput | RegulationCountryWhereUniqueInput[]
    delete?: RegulationCountryWhereUniqueInput | RegulationCountryWhereUniqueInput[]
    connect?: RegulationCountryWhereUniqueInput | RegulationCountryWhereUniqueInput[]
    update?: RegulationCountryUpdateWithWhereUniqueWithoutRegulationInput | RegulationCountryUpdateWithWhereUniqueWithoutRegulationInput[]
    updateMany?: RegulationCountryUpdateManyWithWhereWithoutRegulationInput | RegulationCountryUpdateManyWithWhereWithoutRegulationInput[]
    deleteMany?: RegulationCountryScalarWhereInput | RegulationCountryScalarWhereInput[]
  }

  export type RequirementUncheckedUpdateManyWithoutRegulationNestedInput = {
    create?: XOR<RequirementCreateWithoutRegulationInput, RequirementUncheckedCreateWithoutRegulationInput> | RequirementCreateWithoutRegulationInput[] | RequirementUncheckedCreateWithoutRegulationInput[]
    connectOrCreate?: RequirementCreateOrConnectWithoutRegulationInput | RequirementCreateOrConnectWithoutRegulationInput[]
    upsert?: RequirementUpsertWithWhereUniqueWithoutRegulationInput | RequirementUpsertWithWhereUniqueWithoutRegulationInput[]
    createMany?: RequirementCreateManyRegulationInputEnvelope
    set?: RequirementWhereUniqueInput | RequirementWhereUniqueInput[]
    disconnect?: RequirementWhereUniqueInput | RequirementWhereUniqueInput[]
    delete?: RequirementWhereUniqueInput | RequirementWhereUniqueInput[]
    connect?: RequirementWhereUniqueInput | RequirementWhereUniqueInput[]
    update?: RequirementUpdateWithWhereUniqueWithoutRegulationInput | RequirementUpdateWithWhereUniqueWithoutRegulationInput[]
    updateMany?: RequirementUpdateManyWithWhereWithoutRegulationInput | RequirementUpdateManyWithWhereWithoutRegulationInput[]
    deleteMany?: RequirementScalarWhereInput | RequirementScalarWhereInput[]
  }

  export type RegulationCountryUncheckedUpdateManyWithoutRegulationNestedInput = {
    create?: XOR<RegulationCountryCreateWithoutRegulationInput, RegulationCountryUncheckedCreateWithoutRegulationInput> | RegulationCountryCreateWithoutRegulationInput[] | RegulationCountryUncheckedCreateWithoutRegulationInput[]
    connectOrCreate?: RegulationCountryCreateOrConnectWithoutRegulationInput | RegulationCountryCreateOrConnectWithoutRegulationInput[]
    upsert?: RegulationCountryUpsertWithWhereUniqueWithoutRegulationInput | RegulationCountryUpsertWithWhereUniqueWithoutRegulationInput[]
    createMany?: RegulationCountryCreateManyRegulationInputEnvelope
    set?: RegulationCountryWhereUniqueInput | RegulationCountryWhereUniqueInput[]
    disconnect?: RegulationCountryWhereUniqueInput | RegulationCountryWhereUniqueInput[]
    delete?: RegulationCountryWhereUniqueInput | RegulationCountryWhereUniqueInput[]
    connect?: RegulationCountryWhereUniqueInput | RegulationCountryWhereUniqueInput[]
    update?: RegulationCountryUpdateWithWhereUniqueWithoutRegulationInput | RegulationCountryUpdateWithWhereUniqueWithoutRegulationInput[]
    updateMany?: RegulationCountryUpdateManyWithWhereWithoutRegulationInput | RegulationCountryUpdateManyWithWhereWithoutRegulationInput[]
    deleteMany?: RegulationCountryScalarWhereInput | RegulationCountryScalarWhereInput[]
  }

  export type RegulationCreateNestedOneWithoutRequirementsInput = {
    create?: XOR<RegulationCreateWithoutRequirementsInput, RegulationUncheckedCreateWithoutRequirementsInput>
    connectOrCreate?: RegulationCreateOrConnectWithoutRequirementsInput
    connect?: RegulationWhereUniqueInput
  }

  export type RequirementWorkstreamCreateNestedManyWithoutRequirementInput = {
    create?: XOR<RequirementWorkstreamCreateWithoutRequirementInput, RequirementWorkstreamUncheckedCreateWithoutRequirementInput> | RequirementWorkstreamCreateWithoutRequirementInput[] | RequirementWorkstreamUncheckedCreateWithoutRequirementInput[]
    connectOrCreate?: RequirementWorkstreamCreateOrConnectWithoutRequirementInput | RequirementWorkstreamCreateOrConnectWithoutRequirementInput[]
    createMany?: RequirementWorkstreamCreateManyRequirementInputEnvelope
    connect?: RequirementWorkstreamWhereUniqueInput | RequirementWorkstreamWhereUniqueInput[]
  }

  export type RequirementWorkstreamUncheckedCreateNestedManyWithoutRequirementInput = {
    create?: XOR<RequirementWorkstreamCreateWithoutRequirementInput, RequirementWorkstreamUncheckedCreateWithoutRequirementInput> | RequirementWorkstreamCreateWithoutRequirementInput[] | RequirementWorkstreamUncheckedCreateWithoutRequirementInput[]
    connectOrCreate?: RequirementWorkstreamCreateOrConnectWithoutRequirementInput | RequirementWorkstreamCreateOrConnectWithoutRequirementInput[]
    createMany?: RequirementWorkstreamCreateManyRequirementInputEnvelope
    connect?: RequirementWorkstreamWhereUniqueInput | RequirementWorkstreamWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type RegulationUpdateOneRequiredWithoutRequirementsNestedInput = {
    create?: XOR<RegulationCreateWithoutRequirementsInput, RegulationUncheckedCreateWithoutRequirementsInput>
    connectOrCreate?: RegulationCreateOrConnectWithoutRequirementsInput
    upsert?: RegulationUpsertWithoutRequirementsInput
    connect?: RegulationWhereUniqueInput
    update?: XOR<XOR<RegulationUpdateToOneWithWhereWithoutRequirementsInput, RegulationUpdateWithoutRequirementsInput>, RegulationUncheckedUpdateWithoutRequirementsInput>
  }

  export type RequirementWorkstreamUpdateManyWithoutRequirementNestedInput = {
    create?: XOR<RequirementWorkstreamCreateWithoutRequirementInput, RequirementWorkstreamUncheckedCreateWithoutRequirementInput> | RequirementWorkstreamCreateWithoutRequirementInput[] | RequirementWorkstreamUncheckedCreateWithoutRequirementInput[]
    connectOrCreate?: RequirementWorkstreamCreateOrConnectWithoutRequirementInput | RequirementWorkstreamCreateOrConnectWithoutRequirementInput[]
    upsert?: RequirementWorkstreamUpsertWithWhereUniqueWithoutRequirementInput | RequirementWorkstreamUpsertWithWhereUniqueWithoutRequirementInput[]
    createMany?: RequirementWorkstreamCreateManyRequirementInputEnvelope
    set?: RequirementWorkstreamWhereUniqueInput | RequirementWorkstreamWhereUniqueInput[]
    disconnect?: RequirementWorkstreamWhereUniqueInput | RequirementWorkstreamWhereUniqueInput[]
    delete?: RequirementWorkstreamWhereUniqueInput | RequirementWorkstreamWhereUniqueInput[]
    connect?: RequirementWorkstreamWhereUniqueInput | RequirementWorkstreamWhereUniqueInput[]
    update?: RequirementWorkstreamUpdateWithWhereUniqueWithoutRequirementInput | RequirementWorkstreamUpdateWithWhereUniqueWithoutRequirementInput[]
    updateMany?: RequirementWorkstreamUpdateManyWithWhereWithoutRequirementInput | RequirementWorkstreamUpdateManyWithWhereWithoutRequirementInput[]
    deleteMany?: RequirementWorkstreamScalarWhereInput | RequirementWorkstreamScalarWhereInput[]
  }

  export type RequirementWorkstreamUncheckedUpdateManyWithoutRequirementNestedInput = {
    create?: XOR<RequirementWorkstreamCreateWithoutRequirementInput, RequirementWorkstreamUncheckedCreateWithoutRequirementInput> | RequirementWorkstreamCreateWithoutRequirementInput[] | RequirementWorkstreamUncheckedCreateWithoutRequirementInput[]
    connectOrCreate?: RequirementWorkstreamCreateOrConnectWithoutRequirementInput | RequirementWorkstreamCreateOrConnectWithoutRequirementInput[]
    upsert?: RequirementWorkstreamUpsertWithWhereUniqueWithoutRequirementInput | RequirementWorkstreamUpsertWithWhereUniqueWithoutRequirementInput[]
    createMany?: RequirementWorkstreamCreateManyRequirementInputEnvelope
    set?: RequirementWorkstreamWhereUniqueInput | RequirementWorkstreamWhereUniqueInput[]
    disconnect?: RequirementWorkstreamWhereUniqueInput | RequirementWorkstreamWhereUniqueInput[]
    delete?: RequirementWorkstreamWhereUniqueInput | RequirementWorkstreamWhereUniqueInput[]
    connect?: RequirementWorkstreamWhereUniqueInput | RequirementWorkstreamWhereUniqueInput[]
    update?: RequirementWorkstreamUpdateWithWhereUniqueWithoutRequirementInput | RequirementWorkstreamUpdateWithWhereUniqueWithoutRequirementInput[]
    updateMany?: RequirementWorkstreamUpdateManyWithWhereWithoutRequirementInput | RequirementWorkstreamUpdateManyWithWhereWithoutRequirementInput[]
    deleteMany?: RequirementWorkstreamScalarWhereInput | RequirementWorkstreamScalarWhereInput[]
  }

  export type RegulationCreateNestedOneWithoutCountriesInput = {
    create?: XOR<RegulationCreateWithoutCountriesInput, RegulationUncheckedCreateWithoutCountriesInput>
    connectOrCreate?: RegulationCreateOrConnectWithoutCountriesInput
    connect?: RegulationWhereUniqueInput
  }

  export type RegulationUpdateOneRequiredWithoutCountriesNestedInput = {
    create?: XOR<RegulationCreateWithoutCountriesInput, RegulationUncheckedCreateWithoutCountriesInput>
    connectOrCreate?: RegulationCreateOrConnectWithoutCountriesInput
    upsert?: RegulationUpsertWithoutCountriesInput
    connect?: RegulationWhereUniqueInput
    update?: XOR<XOR<RegulationUpdateToOneWithWhereWithoutCountriesInput, RegulationUpdateWithoutCountriesInput>, RegulationUncheckedUpdateWithoutCountriesInput>
  }

  export type RequirementWorkstreamCreateNestedManyWithoutWorkstreamInput = {
    create?: XOR<RequirementWorkstreamCreateWithoutWorkstreamInput, RequirementWorkstreamUncheckedCreateWithoutWorkstreamInput> | RequirementWorkstreamCreateWithoutWorkstreamInput[] | RequirementWorkstreamUncheckedCreateWithoutWorkstreamInput[]
    connectOrCreate?: RequirementWorkstreamCreateOrConnectWithoutWorkstreamInput | RequirementWorkstreamCreateOrConnectWithoutWorkstreamInput[]
    createMany?: RequirementWorkstreamCreateManyWorkstreamInputEnvelope
    connect?: RequirementWorkstreamWhereUniqueInput | RequirementWorkstreamWhereUniqueInput[]
  }

  export type RequirementWorkstreamUncheckedCreateNestedManyWithoutWorkstreamInput = {
    create?: XOR<RequirementWorkstreamCreateWithoutWorkstreamInput, RequirementWorkstreamUncheckedCreateWithoutWorkstreamInput> | RequirementWorkstreamCreateWithoutWorkstreamInput[] | RequirementWorkstreamUncheckedCreateWithoutWorkstreamInput[]
    connectOrCreate?: RequirementWorkstreamCreateOrConnectWithoutWorkstreamInput | RequirementWorkstreamCreateOrConnectWithoutWorkstreamInput[]
    createMany?: RequirementWorkstreamCreateManyWorkstreamInputEnvelope
    connect?: RequirementWorkstreamWhereUniqueInput | RequirementWorkstreamWhereUniqueInput[]
  }

  export type RequirementWorkstreamUpdateManyWithoutWorkstreamNestedInput = {
    create?: XOR<RequirementWorkstreamCreateWithoutWorkstreamInput, RequirementWorkstreamUncheckedCreateWithoutWorkstreamInput> | RequirementWorkstreamCreateWithoutWorkstreamInput[] | RequirementWorkstreamUncheckedCreateWithoutWorkstreamInput[]
    connectOrCreate?: RequirementWorkstreamCreateOrConnectWithoutWorkstreamInput | RequirementWorkstreamCreateOrConnectWithoutWorkstreamInput[]
    upsert?: RequirementWorkstreamUpsertWithWhereUniqueWithoutWorkstreamInput | RequirementWorkstreamUpsertWithWhereUniqueWithoutWorkstreamInput[]
    createMany?: RequirementWorkstreamCreateManyWorkstreamInputEnvelope
    set?: RequirementWorkstreamWhereUniqueInput | RequirementWorkstreamWhereUniqueInput[]
    disconnect?: RequirementWorkstreamWhereUniqueInput | RequirementWorkstreamWhereUniqueInput[]
    delete?: RequirementWorkstreamWhereUniqueInput | RequirementWorkstreamWhereUniqueInput[]
    connect?: RequirementWorkstreamWhereUniqueInput | RequirementWorkstreamWhereUniqueInput[]
    update?: RequirementWorkstreamUpdateWithWhereUniqueWithoutWorkstreamInput | RequirementWorkstreamUpdateWithWhereUniqueWithoutWorkstreamInput[]
    updateMany?: RequirementWorkstreamUpdateManyWithWhereWithoutWorkstreamInput | RequirementWorkstreamUpdateManyWithWhereWithoutWorkstreamInput[]
    deleteMany?: RequirementWorkstreamScalarWhereInput | RequirementWorkstreamScalarWhereInput[]
  }

  export type RequirementWorkstreamUncheckedUpdateManyWithoutWorkstreamNestedInput = {
    create?: XOR<RequirementWorkstreamCreateWithoutWorkstreamInput, RequirementWorkstreamUncheckedCreateWithoutWorkstreamInput> | RequirementWorkstreamCreateWithoutWorkstreamInput[] | RequirementWorkstreamUncheckedCreateWithoutWorkstreamInput[]
    connectOrCreate?: RequirementWorkstreamCreateOrConnectWithoutWorkstreamInput | RequirementWorkstreamCreateOrConnectWithoutWorkstreamInput[]
    upsert?: RequirementWorkstreamUpsertWithWhereUniqueWithoutWorkstreamInput | RequirementWorkstreamUpsertWithWhereUniqueWithoutWorkstreamInput[]
    createMany?: RequirementWorkstreamCreateManyWorkstreamInputEnvelope
    set?: RequirementWorkstreamWhereUniqueInput | RequirementWorkstreamWhereUniqueInput[]
    disconnect?: RequirementWorkstreamWhereUniqueInput | RequirementWorkstreamWhereUniqueInput[]
    delete?: RequirementWorkstreamWhereUniqueInput | RequirementWorkstreamWhereUniqueInput[]
    connect?: RequirementWorkstreamWhereUniqueInput | RequirementWorkstreamWhereUniqueInput[]
    update?: RequirementWorkstreamUpdateWithWhereUniqueWithoutWorkstreamInput | RequirementWorkstreamUpdateWithWhereUniqueWithoutWorkstreamInput[]
    updateMany?: RequirementWorkstreamUpdateManyWithWhereWithoutWorkstreamInput | RequirementWorkstreamUpdateManyWithWhereWithoutWorkstreamInput[]
    deleteMany?: RequirementWorkstreamScalarWhereInput | RequirementWorkstreamScalarWhereInput[]
  }

  export type RequirementCreateNestedOneWithoutWorkstreamsInput = {
    create?: XOR<RequirementCreateWithoutWorkstreamsInput, RequirementUncheckedCreateWithoutWorkstreamsInput>
    connectOrCreate?: RequirementCreateOrConnectWithoutWorkstreamsInput
    connect?: RequirementWhereUniqueInput
  }

  export type WorkstreamCreateNestedOneWithoutRequirementMappingsInput = {
    create?: XOR<WorkstreamCreateWithoutRequirementMappingsInput, WorkstreamUncheckedCreateWithoutRequirementMappingsInput>
    connectOrCreate?: WorkstreamCreateOrConnectWithoutRequirementMappingsInput
    connect?: WorkstreamWhereUniqueInput
  }

  export type RequirementUpdateOneRequiredWithoutWorkstreamsNestedInput = {
    create?: XOR<RequirementCreateWithoutWorkstreamsInput, RequirementUncheckedCreateWithoutWorkstreamsInput>
    connectOrCreate?: RequirementCreateOrConnectWithoutWorkstreamsInput
    upsert?: RequirementUpsertWithoutWorkstreamsInput
    connect?: RequirementWhereUniqueInput
    update?: XOR<XOR<RequirementUpdateToOneWithWhereWithoutWorkstreamsInput, RequirementUpdateWithoutWorkstreamsInput>, RequirementUncheckedUpdateWithoutWorkstreamsInput>
  }

  export type WorkstreamUpdateOneRequiredWithoutRequirementMappingsNestedInput = {
    create?: XOR<WorkstreamCreateWithoutRequirementMappingsInput, WorkstreamUncheckedCreateWithoutRequirementMappingsInput>
    connectOrCreate?: WorkstreamCreateOrConnectWithoutRequirementMappingsInput
    upsert?: WorkstreamUpsertWithoutRequirementMappingsInput
    connect?: WorkstreamWhereUniqueInput
    update?: XOR<XOR<WorkstreamUpdateToOneWithWhereWithoutRequirementMappingsInput, WorkstreamUpdateWithoutRequirementMappingsInput>, WorkstreamUncheckedUpdateWithoutRequirementMappingsInput>
  }

  export type TenantCreateNestedOneWithoutDocumentsInput = {
    create?: XOR<TenantCreateWithoutDocumentsInput, TenantUncheckedCreateWithoutDocumentsInput>
    connectOrCreate?: TenantCreateOrConnectWithoutDocumentsInput
    connect?: TenantWhereUniqueInput
  }

  export type TenantUpdateOneRequiredWithoutDocumentsNestedInput = {
    create?: XOR<TenantCreateWithoutDocumentsInput, TenantUncheckedCreateWithoutDocumentsInput>
    connectOrCreate?: TenantCreateOrConnectWithoutDocumentsInput
    upsert?: TenantUpsertWithoutDocumentsInput
    connect?: TenantWhereUniqueInput
    update?: XOR<XOR<TenantUpdateToOneWithWhereWithoutDocumentsInput, TenantUpdateWithoutDocumentsInput>, TenantUncheckedUpdateWithoutDocumentsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type TenantConnectionCreateWithoutTenantInput = {
    dbMode: string
    dbHost?: string | null
    dbName?: string | null
    secretReference?: string | null
    createdAt?: Date | string
  }

  export type TenantConnectionUncheckedCreateWithoutTenantInput = {
    dbMode: string
    dbHost?: string | null
    dbName?: string | null
    secretReference?: string | null
    createdAt?: Date | string
  }

  export type TenantConnectionCreateOrConnectWithoutTenantInput = {
    where: TenantConnectionWhereUniqueInput
    create: XOR<TenantConnectionCreateWithoutTenantInput, TenantConnectionUncheckedCreateWithoutTenantInput>
  }

  export type UserCreateWithoutTenantInput = {
    id?: string
    email: string
    passwordHash?: string | null
    role: string
    isInternal?: boolean
    status?: string
    cognitoSub?: string | null
    createdAt?: Date | string
    lastLoginAt?: Date | string | null
    auditLogs?: AuditLogCreateNestedManyWithoutActorInput
  }

  export type UserUncheckedCreateWithoutTenantInput = {
    id?: string
    email: string
    passwordHash?: string | null
    role: string
    isInternal?: boolean
    status?: string
    cognitoSub?: string | null
    createdAt?: Date | string
    lastLoginAt?: Date | string | null
    auditLogs?: AuditLogUncheckedCreateNestedManyWithoutActorInput
  }

  export type UserCreateOrConnectWithoutTenantInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutTenantInput, UserUncheckedCreateWithoutTenantInput>
  }

  export type UserCreateManyTenantInputEnvelope = {
    data: UserCreateManyTenantInput | UserCreateManyTenantInput[]
  }

  export type AuditLogCreateWithoutTenantInput = {
    id?: string
    action: string
    metadata?: string | null
    createdAt?: Date | string
    actor?: UserCreateNestedOneWithoutAuditLogsInput
  }

  export type AuditLogUncheckedCreateWithoutTenantInput = {
    id?: string
    action: string
    actorUserId?: string | null
    metadata?: string | null
    createdAt?: Date | string
  }

  export type AuditLogCreateOrConnectWithoutTenantInput = {
    where: AuditLogWhereUniqueInput
    create: XOR<AuditLogCreateWithoutTenantInput, AuditLogUncheckedCreateWithoutTenantInput>
  }

  export type AuditLogCreateManyTenantInputEnvelope = {
    data: AuditLogCreateManyTenantInput | AuditLogCreateManyTenantInput[]
  }

  export type DocumentCreateWithoutTenantInput = {
    id?: string
    folderName?: string | null
    folderUrl?: string | null
    fileName: string
    fileId?: string | null
    mimeType?: string | null
    docType?: string | null
    workstream1?: string | null
    workstream2?: string | null
    version?: string | null
    effectiveSince?: string | null
    nextReview?: string | null
    approvedBy?: string | null
    reviewedBy?: string | null
    responsibleTeam?: string | null
    status?: string | null
    alert?: string | null
    escalationEmail?: string | null
    lastCheckedOn?: string | null
    evidenceCategory?: string | null
    coverageStatus?: string | null
    analysisNotes?: string | null
    lastAnalyzedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DocumentUncheckedCreateWithoutTenantInput = {
    id?: string
    folderName?: string | null
    folderUrl?: string | null
    fileName: string
    fileId?: string | null
    mimeType?: string | null
    docType?: string | null
    workstream1?: string | null
    workstream2?: string | null
    version?: string | null
    effectiveSince?: string | null
    nextReview?: string | null
    approvedBy?: string | null
    reviewedBy?: string | null
    responsibleTeam?: string | null
    status?: string | null
    alert?: string | null
    escalationEmail?: string | null
    lastCheckedOn?: string | null
    evidenceCategory?: string | null
    coverageStatus?: string | null
    analysisNotes?: string | null
    lastAnalyzedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DocumentCreateOrConnectWithoutTenantInput = {
    where: DocumentWhereUniqueInput
    create: XOR<DocumentCreateWithoutTenantInput, DocumentUncheckedCreateWithoutTenantInput>
  }

  export type DocumentCreateManyTenantInputEnvelope = {
    data: DocumentCreateManyTenantInput | DocumentCreateManyTenantInput[]
  }

  export type TenantConnectionUpsertWithoutTenantInput = {
    update: XOR<TenantConnectionUpdateWithoutTenantInput, TenantConnectionUncheckedUpdateWithoutTenantInput>
    create: XOR<TenantConnectionCreateWithoutTenantInput, TenantConnectionUncheckedCreateWithoutTenantInput>
    where?: TenantConnectionWhereInput
  }

  export type TenantConnectionUpdateToOneWithWhereWithoutTenantInput = {
    where?: TenantConnectionWhereInput
    data: XOR<TenantConnectionUpdateWithoutTenantInput, TenantConnectionUncheckedUpdateWithoutTenantInput>
  }

  export type TenantConnectionUpdateWithoutTenantInput = {
    dbMode?: StringFieldUpdateOperationsInput | string
    dbHost?: NullableStringFieldUpdateOperationsInput | string | null
    dbName?: NullableStringFieldUpdateOperationsInput | string | null
    secretReference?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TenantConnectionUncheckedUpdateWithoutTenantInput = {
    dbMode?: StringFieldUpdateOperationsInput | string
    dbHost?: NullableStringFieldUpdateOperationsInput | string | null
    dbName?: NullableStringFieldUpdateOperationsInput | string | null
    secretReference?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUpsertWithWhereUniqueWithoutTenantInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutTenantInput, UserUncheckedUpdateWithoutTenantInput>
    create: XOR<UserCreateWithoutTenantInput, UserUncheckedCreateWithoutTenantInput>
  }

  export type UserUpdateWithWhereUniqueWithoutTenantInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutTenantInput, UserUncheckedUpdateWithoutTenantInput>
  }

  export type UserUpdateManyWithWhereWithoutTenantInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutTenantInput>
  }

  export type UserScalarWhereInput = {
    AND?: UserScalarWhereInput | UserScalarWhereInput[]
    OR?: UserScalarWhereInput[]
    NOT?: UserScalarWhereInput | UserScalarWhereInput[]
    id?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    passwordHash?: StringNullableFilter<"User"> | string | null
    role?: StringFilter<"User"> | string
    tenantId?: StringNullableFilter<"User"> | string | null
    isInternal?: BoolFilter<"User"> | boolean
    status?: StringFilter<"User"> | string
    cognitoSub?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    lastLoginAt?: DateTimeNullableFilter<"User"> | Date | string | null
  }

  export type AuditLogUpsertWithWhereUniqueWithoutTenantInput = {
    where: AuditLogWhereUniqueInput
    update: XOR<AuditLogUpdateWithoutTenantInput, AuditLogUncheckedUpdateWithoutTenantInput>
    create: XOR<AuditLogCreateWithoutTenantInput, AuditLogUncheckedCreateWithoutTenantInput>
  }

  export type AuditLogUpdateWithWhereUniqueWithoutTenantInput = {
    where: AuditLogWhereUniqueInput
    data: XOR<AuditLogUpdateWithoutTenantInput, AuditLogUncheckedUpdateWithoutTenantInput>
  }

  export type AuditLogUpdateManyWithWhereWithoutTenantInput = {
    where: AuditLogScalarWhereInput
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyWithoutTenantInput>
  }

  export type AuditLogScalarWhereInput = {
    AND?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
    OR?: AuditLogScalarWhereInput[]
    NOT?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
    id?: StringFilter<"AuditLog"> | string
    action?: StringFilter<"AuditLog"> | string
    tenantId?: StringNullableFilter<"AuditLog"> | string | null
    actorUserId?: StringNullableFilter<"AuditLog"> | string | null
    metadata?: StringNullableFilter<"AuditLog"> | string | null
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
  }

  export type DocumentUpsertWithWhereUniqueWithoutTenantInput = {
    where: DocumentWhereUniqueInput
    update: XOR<DocumentUpdateWithoutTenantInput, DocumentUncheckedUpdateWithoutTenantInput>
    create: XOR<DocumentCreateWithoutTenantInput, DocumentUncheckedCreateWithoutTenantInput>
  }

  export type DocumentUpdateWithWhereUniqueWithoutTenantInput = {
    where: DocumentWhereUniqueInput
    data: XOR<DocumentUpdateWithoutTenantInput, DocumentUncheckedUpdateWithoutTenantInput>
  }

  export type DocumentUpdateManyWithWhereWithoutTenantInput = {
    where: DocumentScalarWhereInput
    data: XOR<DocumentUpdateManyMutationInput, DocumentUncheckedUpdateManyWithoutTenantInput>
  }

  export type DocumentScalarWhereInput = {
    AND?: DocumentScalarWhereInput | DocumentScalarWhereInput[]
    OR?: DocumentScalarWhereInput[]
    NOT?: DocumentScalarWhereInput | DocumentScalarWhereInput[]
    id?: StringFilter<"Document"> | string
    tenantId?: StringFilter<"Document"> | string
    folderName?: StringNullableFilter<"Document"> | string | null
    folderUrl?: StringNullableFilter<"Document"> | string | null
    fileName?: StringFilter<"Document"> | string
    fileId?: StringNullableFilter<"Document"> | string | null
    mimeType?: StringNullableFilter<"Document"> | string | null
    docType?: StringNullableFilter<"Document"> | string | null
    workstream1?: StringNullableFilter<"Document"> | string | null
    workstream2?: StringNullableFilter<"Document"> | string | null
    version?: StringNullableFilter<"Document"> | string | null
    effectiveSince?: StringNullableFilter<"Document"> | string | null
    nextReview?: StringNullableFilter<"Document"> | string | null
    approvedBy?: StringNullableFilter<"Document"> | string | null
    reviewedBy?: StringNullableFilter<"Document"> | string | null
    responsibleTeam?: StringNullableFilter<"Document"> | string | null
    status?: StringNullableFilter<"Document"> | string | null
    alert?: StringNullableFilter<"Document"> | string | null
    escalationEmail?: StringNullableFilter<"Document"> | string | null
    lastCheckedOn?: StringNullableFilter<"Document"> | string | null
    evidenceCategory?: StringNullableFilter<"Document"> | string | null
    coverageStatus?: StringNullableFilter<"Document"> | string | null
    analysisNotes?: StringNullableFilter<"Document"> | string | null
    lastAnalyzedAt?: DateTimeNullableFilter<"Document"> | Date | string | null
    createdAt?: DateTimeFilter<"Document"> | Date | string
    updatedAt?: DateTimeFilter<"Document"> | Date | string
  }

  export type TenantCreateWithoutConnectionInput = {
    id?: string
    name: string
    tenantType: string
    plan?: string | null
    status?: string
    region?: string | null
    createdAt?: Date | string
    users?: UserCreateNestedManyWithoutTenantInput
    auditLogs?: AuditLogCreateNestedManyWithoutTenantInput
    documents?: DocumentCreateNestedManyWithoutTenantInput
  }

  export type TenantUncheckedCreateWithoutConnectionInput = {
    id?: string
    name: string
    tenantType: string
    plan?: string | null
    status?: string
    region?: string | null
    createdAt?: Date | string
    users?: UserUncheckedCreateNestedManyWithoutTenantInput
    auditLogs?: AuditLogUncheckedCreateNestedManyWithoutTenantInput
    documents?: DocumentUncheckedCreateNestedManyWithoutTenantInput
  }

  export type TenantCreateOrConnectWithoutConnectionInput = {
    where: TenantWhereUniqueInput
    create: XOR<TenantCreateWithoutConnectionInput, TenantUncheckedCreateWithoutConnectionInput>
  }

  export type TenantUpsertWithoutConnectionInput = {
    update: XOR<TenantUpdateWithoutConnectionInput, TenantUncheckedUpdateWithoutConnectionInput>
    create: XOR<TenantCreateWithoutConnectionInput, TenantUncheckedCreateWithoutConnectionInput>
    where?: TenantWhereInput
  }

  export type TenantUpdateToOneWithWhereWithoutConnectionInput = {
    where?: TenantWhereInput
    data: XOR<TenantUpdateWithoutConnectionInput, TenantUncheckedUpdateWithoutConnectionInput>
  }

  export type TenantUpdateWithoutConnectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    tenantType?: StringFieldUpdateOperationsInput | string
    plan?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    region?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: UserUpdateManyWithoutTenantNestedInput
    auditLogs?: AuditLogUpdateManyWithoutTenantNestedInput
    documents?: DocumentUpdateManyWithoutTenantNestedInput
  }

  export type TenantUncheckedUpdateWithoutConnectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    tenantType?: StringFieldUpdateOperationsInput | string
    plan?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    region?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: UserUncheckedUpdateManyWithoutTenantNestedInput
    auditLogs?: AuditLogUncheckedUpdateManyWithoutTenantNestedInput
    documents?: DocumentUncheckedUpdateManyWithoutTenantNestedInput
  }

  export type TenantCreateWithoutUsersInput = {
    id?: string
    name: string
    tenantType: string
    plan?: string | null
    status?: string
    region?: string | null
    createdAt?: Date | string
    connection?: TenantConnectionCreateNestedOneWithoutTenantInput
    auditLogs?: AuditLogCreateNestedManyWithoutTenantInput
    documents?: DocumentCreateNestedManyWithoutTenantInput
  }

  export type TenantUncheckedCreateWithoutUsersInput = {
    id?: string
    name: string
    tenantType: string
    plan?: string | null
    status?: string
    region?: string | null
    createdAt?: Date | string
    connection?: TenantConnectionUncheckedCreateNestedOneWithoutTenantInput
    auditLogs?: AuditLogUncheckedCreateNestedManyWithoutTenantInput
    documents?: DocumentUncheckedCreateNestedManyWithoutTenantInput
  }

  export type TenantCreateOrConnectWithoutUsersInput = {
    where: TenantWhereUniqueInput
    create: XOR<TenantCreateWithoutUsersInput, TenantUncheckedCreateWithoutUsersInput>
  }

  export type AuditLogCreateWithoutActorInput = {
    id?: string
    action: string
    metadata?: string | null
    createdAt?: Date | string
    tenant?: TenantCreateNestedOneWithoutAuditLogsInput
  }

  export type AuditLogUncheckedCreateWithoutActorInput = {
    id?: string
    action: string
    tenantId?: string | null
    metadata?: string | null
    createdAt?: Date | string
  }

  export type AuditLogCreateOrConnectWithoutActorInput = {
    where: AuditLogWhereUniqueInput
    create: XOR<AuditLogCreateWithoutActorInput, AuditLogUncheckedCreateWithoutActorInput>
  }

  export type AuditLogCreateManyActorInputEnvelope = {
    data: AuditLogCreateManyActorInput | AuditLogCreateManyActorInput[]
  }

  export type TenantUpsertWithoutUsersInput = {
    update: XOR<TenantUpdateWithoutUsersInput, TenantUncheckedUpdateWithoutUsersInput>
    create: XOR<TenantCreateWithoutUsersInput, TenantUncheckedCreateWithoutUsersInput>
    where?: TenantWhereInput
  }

  export type TenantUpdateToOneWithWhereWithoutUsersInput = {
    where?: TenantWhereInput
    data: XOR<TenantUpdateWithoutUsersInput, TenantUncheckedUpdateWithoutUsersInput>
  }

  export type TenantUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    tenantType?: StringFieldUpdateOperationsInput | string
    plan?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    region?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    connection?: TenantConnectionUpdateOneWithoutTenantNestedInput
    auditLogs?: AuditLogUpdateManyWithoutTenantNestedInput
    documents?: DocumentUpdateManyWithoutTenantNestedInput
  }

  export type TenantUncheckedUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    tenantType?: StringFieldUpdateOperationsInput | string
    plan?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    region?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    connection?: TenantConnectionUncheckedUpdateOneWithoutTenantNestedInput
    auditLogs?: AuditLogUncheckedUpdateManyWithoutTenantNestedInput
    documents?: DocumentUncheckedUpdateManyWithoutTenantNestedInput
  }

  export type AuditLogUpsertWithWhereUniqueWithoutActorInput = {
    where: AuditLogWhereUniqueInput
    update: XOR<AuditLogUpdateWithoutActorInput, AuditLogUncheckedUpdateWithoutActorInput>
    create: XOR<AuditLogCreateWithoutActorInput, AuditLogUncheckedCreateWithoutActorInput>
  }

  export type AuditLogUpdateWithWhereUniqueWithoutActorInput = {
    where: AuditLogWhereUniqueInput
    data: XOR<AuditLogUpdateWithoutActorInput, AuditLogUncheckedUpdateWithoutActorInput>
  }

  export type AuditLogUpdateManyWithWhereWithoutActorInput = {
    where: AuditLogScalarWhereInput
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyWithoutActorInput>
  }

  export type TenantCreateWithoutAuditLogsInput = {
    id?: string
    name: string
    tenantType: string
    plan?: string | null
    status?: string
    region?: string | null
    createdAt?: Date | string
    connection?: TenantConnectionCreateNestedOneWithoutTenantInput
    users?: UserCreateNestedManyWithoutTenantInput
    documents?: DocumentCreateNestedManyWithoutTenantInput
  }

  export type TenantUncheckedCreateWithoutAuditLogsInput = {
    id?: string
    name: string
    tenantType: string
    plan?: string | null
    status?: string
    region?: string | null
    createdAt?: Date | string
    connection?: TenantConnectionUncheckedCreateNestedOneWithoutTenantInput
    users?: UserUncheckedCreateNestedManyWithoutTenantInput
    documents?: DocumentUncheckedCreateNestedManyWithoutTenantInput
  }

  export type TenantCreateOrConnectWithoutAuditLogsInput = {
    where: TenantWhereUniqueInput
    create: XOR<TenantCreateWithoutAuditLogsInput, TenantUncheckedCreateWithoutAuditLogsInput>
  }

  export type UserCreateWithoutAuditLogsInput = {
    id?: string
    email: string
    passwordHash?: string | null
    role: string
    isInternal?: boolean
    status?: string
    cognitoSub?: string | null
    createdAt?: Date | string
    lastLoginAt?: Date | string | null
    tenant?: TenantCreateNestedOneWithoutUsersInput
  }

  export type UserUncheckedCreateWithoutAuditLogsInput = {
    id?: string
    email: string
    passwordHash?: string | null
    role: string
    tenantId?: string | null
    isInternal?: boolean
    status?: string
    cognitoSub?: string | null
    createdAt?: Date | string
    lastLoginAt?: Date | string | null
  }

  export type UserCreateOrConnectWithoutAuditLogsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutAuditLogsInput, UserUncheckedCreateWithoutAuditLogsInput>
  }

  export type TenantUpsertWithoutAuditLogsInput = {
    update: XOR<TenantUpdateWithoutAuditLogsInput, TenantUncheckedUpdateWithoutAuditLogsInput>
    create: XOR<TenantCreateWithoutAuditLogsInput, TenantUncheckedCreateWithoutAuditLogsInput>
    where?: TenantWhereInput
  }

  export type TenantUpdateToOneWithWhereWithoutAuditLogsInput = {
    where?: TenantWhereInput
    data: XOR<TenantUpdateWithoutAuditLogsInput, TenantUncheckedUpdateWithoutAuditLogsInput>
  }

  export type TenantUpdateWithoutAuditLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    tenantType?: StringFieldUpdateOperationsInput | string
    plan?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    region?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    connection?: TenantConnectionUpdateOneWithoutTenantNestedInput
    users?: UserUpdateManyWithoutTenantNestedInput
    documents?: DocumentUpdateManyWithoutTenantNestedInput
  }

  export type TenantUncheckedUpdateWithoutAuditLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    tenantType?: StringFieldUpdateOperationsInput | string
    plan?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    region?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    connection?: TenantConnectionUncheckedUpdateOneWithoutTenantNestedInput
    users?: UserUncheckedUpdateManyWithoutTenantNestedInput
    documents?: DocumentUncheckedUpdateManyWithoutTenantNestedInput
  }

  export type UserUpsertWithoutAuditLogsInput = {
    update: XOR<UserUpdateWithoutAuditLogsInput, UserUncheckedUpdateWithoutAuditLogsInput>
    create: XOR<UserCreateWithoutAuditLogsInput, UserUncheckedCreateWithoutAuditLogsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutAuditLogsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutAuditLogsInput, UserUncheckedUpdateWithoutAuditLogsInput>
  }

  export type UserUpdateWithoutAuditLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cognitoSub?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tenant?: TenantUpdateOneWithoutUsersNestedInput
  }

  export type UserUncheckedUpdateWithoutAuditLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cognitoSub?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type RequirementCreateWithoutRegulationInput = {
    id?: string
    autoNumber: number
    reqKey: string
    sourceRef?: string | null
    title?: string | null
    requirementText: string
    status?: string
    createdAt?: Date | string
    workstreams?: RequirementWorkstreamCreateNestedManyWithoutRequirementInput
  }

  export type RequirementUncheckedCreateWithoutRegulationInput = {
    id?: string
    autoNumber: number
    reqKey: string
    sourceRef?: string | null
    title?: string | null
    requirementText: string
    status?: string
    createdAt?: Date | string
    workstreams?: RequirementWorkstreamUncheckedCreateNestedManyWithoutRequirementInput
  }

  export type RequirementCreateOrConnectWithoutRegulationInput = {
    where: RequirementWhereUniqueInput
    create: XOR<RequirementCreateWithoutRegulationInput, RequirementUncheckedCreateWithoutRegulationInput>
  }

  export type RequirementCreateManyRegulationInputEnvelope = {
    data: RequirementCreateManyRegulationInput | RequirementCreateManyRegulationInput[]
  }

  export type RegulationCountryCreateWithoutRegulationInput = {
    id?: string
    countryCode: string
    createdAt?: Date | string
  }

  export type RegulationCountryUncheckedCreateWithoutRegulationInput = {
    id?: string
    countryCode: string
    createdAt?: Date | string
  }

  export type RegulationCountryCreateOrConnectWithoutRegulationInput = {
    where: RegulationCountryWhereUniqueInput
    create: XOR<RegulationCountryCreateWithoutRegulationInput, RegulationCountryUncheckedCreateWithoutRegulationInput>
  }

  export type RegulationCountryCreateManyRegulationInputEnvelope = {
    data: RegulationCountryCreateManyRegulationInput | RegulationCountryCreateManyRegulationInput[]
  }

  export type RequirementUpsertWithWhereUniqueWithoutRegulationInput = {
    where: RequirementWhereUniqueInput
    update: XOR<RequirementUpdateWithoutRegulationInput, RequirementUncheckedUpdateWithoutRegulationInput>
    create: XOR<RequirementCreateWithoutRegulationInput, RequirementUncheckedCreateWithoutRegulationInput>
  }

  export type RequirementUpdateWithWhereUniqueWithoutRegulationInput = {
    where: RequirementWhereUniqueInput
    data: XOR<RequirementUpdateWithoutRegulationInput, RequirementUncheckedUpdateWithoutRegulationInput>
  }

  export type RequirementUpdateManyWithWhereWithoutRegulationInput = {
    where: RequirementScalarWhereInput
    data: XOR<RequirementUpdateManyMutationInput, RequirementUncheckedUpdateManyWithoutRegulationInput>
  }

  export type RequirementScalarWhereInput = {
    AND?: RequirementScalarWhereInput | RequirementScalarWhereInput[]
    OR?: RequirementScalarWhereInput[]
    NOT?: RequirementScalarWhereInput | RequirementScalarWhereInput[]
    id?: StringFilter<"Requirement"> | string
    regulationId?: StringFilter<"Requirement"> | string
    autoNumber?: IntFilter<"Requirement"> | number
    reqKey?: StringFilter<"Requirement"> | string
    sourceRef?: StringNullableFilter<"Requirement"> | string | null
    title?: StringNullableFilter<"Requirement"> | string | null
    requirementText?: StringFilter<"Requirement"> | string
    status?: StringFilter<"Requirement"> | string
    createdAt?: DateTimeFilter<"Requirement"> | Date | string
  }

  export type RegulationCountryUpsertWithWhereUniqueWithoutRegulationInput = {
    where: RegulationCountryWhereUniqueInput
    update: XOR<RegulationCountryUpdateWithoutRegulationInput, RegulationCountryUncheckedUpdateWithoutRegulationInput>
    create: XOR<RegulationCountryCreateWithoutRegulationInput, RegulationCountryUncheckedCreateWithoutRegulationInput>
  }

  export type RegulationCountryUpdateWithWhereUniqueWithoutRegulationInput = {
    where: RegulationCountryWhereUniqueInput
    data: XOR<RegulationCountryUpdateWithoutRegulationInput, RegulationCountryUncheckedUpdateWithoutRegulationInput>
  }

  export type RegulationCountryUpdateManyWithWhereWithoutRegulationInput = {
    where: RegulationCountryScalarWhereInput
    data: XOR<RegulationCountryUpdateManyMutationInput, RegulationCountryUncheckedUpdateManyWithoutRegulationInput>
  }

  export type RegulationCountryScalarWhereInput = {
    AND?: RegulationCountryScalarWhereInput | RegulationCountryScalarWhereInput[]
    OR?: RegulationCountryScalarWhereInput[]
    NOT?: RegulationCountryScalarWhereInput | RegulationCountryScalarWhereInput[]
    id?: StringFilter<"RegulationCountry"> | string
    regulationId?: StringFilter<"RegulationCountry"> | string
    countryCode?: StringFilter<"RegulationCountry"> | string
    createdAt?: DateTimeFilter<"RegulationCountry"> | Date | string
  }

  export type RegulationCreateWithoutRequirementsInput = {
    id?: string
    regCode: string
    regName: string
    regVersion: string
    status?: string
    sourceUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    countries?: RegulationCountryCreateNestedManyWithoutRegulationInput
  }

  export type RegulationUncheckedCreateWithoutRequirementsInput = {
    id?: string
    regCode: string
    regName: string
    regVersion: string
    status?: string
    sourceUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    countries?: RegulationCountryUncheckedCreateNestedManyWithoutRegulationInput
  }

  export type RegulationCreateOrConnectWithoutRequirementsInput = {
    where: RegulationWhereUniqueInput
    create: XOR<RegulationCreateWithoutRequirementsInput, RegulationUncheckedCreateWithoutRequirementsInput>
  }

  export type RequirementWorkstreamCreateWithoutRequirementInput = {
    id?: string
    mappingType: string
    createdAt?: Date | string
    updatedAt?: Date | string
    workstream: WorkstreamCreateNestedOneWithoutRequirementMappingsInput
  }

  export type RequirementWorkstreamUncheckedCreateWithoutRequirementInput = {
    id?: string
    workstreamId: string
    mappingType: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RequirementWorkstreamCreateOrConnectWithoutRequirementInput = {
    where: RequirementWorkstreamWhereUniqueInput
    create: XOR<RequirementWorkstreamCreateWithoutRequirementInput, RequirementWorkstreamUncheckedCreateWithoutRequirementInput>
  }

  export type RequirementWorkstreamCreateManyRequirementInputEnvelope = {
    data: RequirementWorkstreamCreateManyRequirementInput | RequirementWorkstreamCreateManyRequirementInput[]
  }

  export type RegulationUpsertWithoutRequirementsInput = {
    update: XOR<RegulationUpdateWithoutRequirementsInput, RegulationUncheckedUpdateWithoutRequirementsInput>
    create: XOR<RegulationCreateWithoutRequirementsInput, RegulationUncheckedCreateWithoutRequirementsInput>
    where?: RegulationWhereInput
  }

  export type RegulationUpdateToOneWithWhereWithoutRequirementsInput = {
    where?: RegulationWhereInput
    data: XOR<RegulationUpdateWithoutRequirementsInput, RegulationUncheckedUpdateWithoutRequirementsInput>
  }

  export type RegulationUpdateWithoutRequirementsInput = {
    id?: StringFieldUpdateOperationsInput | string
    regCode?: StringFieldUpdateOperationsInput | string
    regName?: StringFieldUpdateOperationsInput | string
    regVersion?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    sourceUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    countries?: RegulationCountryUpdateManyWithoutRegulationNestedInput
  }

  export type RegulationUncheckedUpdateWithoutRequirementsInput = {
    id?: StringFieldUpdateOperationsInput | string
    regCode?: StringFieldUpdateOperationsInput | string
    regName?: StringFieldUpdateOperationsInput | string
    regVersion?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    sourceUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    countries?: RegulationCountryUncheckedUpdateManyWithoutRegulationNestedInput
  }

  export type RequirementWorkstreamUpsertWithWhereUniqueWithoutRequirementInput = {
    where: RequirementWorkstreamWhereUniqueInput
    update: XOR<RequirementWorkstreamUpdateWithoutRequirementInput, RequirementWorkstreamUncheckedUpdateWithoutRequirementInput>
    create: XOR<RequirementWorkstreamCreateWithoutRequirementInput, RequirementWorkstreamUncheckedCreateWithoutRequirementInput>
  }

  export type RequirementWorkstreamUpdateWithWhereUniqueWithoutRequirementInput = {
    where: RequirementWorkstreamWhereUniqueInput
    data: XOR<RequirementWorkstreamUpdateWithoutRequirementInput, RequirementWorkstreamUncheckedUpdateWithoutRequirementInput>
  }

  export type RequirementWorkstreamUpdateManyWithWhereWithoutRequirementInput = {
    where: RequirementWorkstreamScalarWhereInput
    data: XOR<RequirementWorkstreamUpdateManyMutationInput, RequirementWorkstreamUncheckedUpdateManyWithoutRequirementInput>
  }

  export type RequirementWorkstreamScalarWhereInput = {
    AND?: RequirementWorkstreamScalarWhereInput | RequirementWorkstreamScalarWhereInput[]
    OR?: RequirementWorkstreamScalarWhereInput[]
    NOT?: RequirementWorkstreamScalarWhereInput | RequirementWorkstreamScalarWhereInput[]
    id?: StringFilter<"RequirementWorkstream"> | string
    requirementId?: StringFilter<"RequirementWorkstream"> | string
    workstreamId?: StringFilter<"RequirementWorkstream"> | string
    mappingType?: StringFilter<"RequirementWorkstream"> | string
    createdAt?: DateTimeFilter<"RequirementWorkstream"> | Date | string
    updatedAt?: DateTimeFilter<"RequirementWorkstream"> | Date | string
  }

  export type RegulationCreateWithoutCountriesInput = {
    id?: string
    regCode: string
    regName: string
    regVersion: string
    status?: string
    sourceUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    requirements?: RequirementCreateNestedManyWithoutRegulationInput
  }

  export type RegulationUncheckedCreateWithoutCountriesInput = {
    id?: string
    regCode: string
    regName: string
    regVersion: string
    status?: string
    sourceUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    requirements?: RequirementUncheckedCreateNestedManyWithoutRegulationInput
  }

  export type RegulationCreateOrConnectWithoutCountriesInput = {
    where: RegulationWhereUniqueInput
    create: XOR<RegulationCreateWithoutCountriesInput, RegulationUncheckedCreateWithoutCountriesInput>
  }

  export type RegulationUpsertWithoutCountriesInput = {
    update: XOR<RegulationUpdateWithoutCountriesInput, RegulationUncheckedUpdateWithoutCountriesInput>
    create: XOR<RegulationCreateWithoutCountriesInput, RegulationUncheckedCreateWithoutCountriesInput>
    where?: RegulationWhereInput
  }

  export type RegulationUpdateToOneWithWhereWithoutCountriesInput = {
    where?: RegulationWhereInput
    data: XOR<RegulationUpdateWithoutCountriesInput, RegulationUncheckedUpdateWithoutCountriesInput>
  }

  export type RegulationUpdateWithoutCountriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    regCode?: StringFieldUpdateOperationsInput | string
    regName?: StringFieldUpdateOperationsInput | string
    regVersion?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    sourceUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    requirements?: RequirementUpdateManyWithoutRegulationNestedInput
  }

  export type RegulationUncheckedUpdateWithoutCountriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    regCode?: StringFieldUpdateOperationsInput | string
    regName?: StringFieldUpdateOperationsInput | string
    regVersion?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    sourceUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    requirements?: RequirementUncheckedUpdateManyWithoutRegulationNestedInput
  }

  export type RequirementWorkstreamCreateWithoutWorkstreamInput = {
    id?: string
    mappingType: string
    createdAt?: Date | string
    updatedAt?: Date | string
    requirement: RequirementCreateNestedOneWithoutWorkstreamsInput
  }

  export type RequirementWorkstreamUncheckedCreateWithoutWorkstreamInput = {
    id?: string
    requirementId: string
    mappingType: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RequirementWorkstreamCreateOrConnectWithoutWorkstreamInput = {
    where: RequirementWorkstreamWhereUniqueInput
    create: XOR<RequirementWorkstreamCreateWithoutWorkstreamInput, RequirementWorkstreamUncheckedCreateWithoutWorkstreamInput>
  }

  export type RequirementWorkstreamCreateManyWorkstreamInputEnvelope = {
    data: RequirementWorkstreamCreateManyWorkstreamInput | RequirementWorkstreamCreateManyWorkstreamInput[]
  }

  export type RequirementWorkstreamUpsertWithWhereUniqueWithoutWorkstreamInput = {
    where: RequirementWorkstreamWhereUniqueInput
    update: XOR<RequirementWorkstreamUpdateWithoutWorkstreamInput, RequirementWorkstreamUncheckedUpdateWithoutWorkstreamInput>
    create: XOR<RequirementWorkstreamCreateWithoutWorkstreamInput, RequirementWorkstreamUncheckedCreateWithoutWorkstreamInput>
  }

  export type RequirementWorkstreamUpdateWithWhereUniqueWithoutWorkstreamInput = {
    where: RequirementWorkstreamWhereUniqueInput
    data: XOR<RequirementWorkstreamUpdateWithoutWorkstreamInput, RequirementWorkstreamUncheckedUpdateWithoutWorkstreamInput>
  }

  export type RequirementWorkstreamUpdateManyWithWhereWithoutWorkstreamInput = {
    where: RequirementWorkstreamScalarWhereInput
    data: XOR<RequirementWorkstreamUpdateManyMutationInput, RequirementWorkstreamUncheckedUpdateManyWithoutWorkstreamInput>
  }

  export type RequirementCreateWithoutWorkstreamsInput = {
    id?: string
    autoNumber: number
    reqKey: string
    sourceRef?: string | null
    title?: string | null
    requirementText: string
    status?: string
    createdAt?: Date | string
    regulation: RegulationCreateNestedOneWithoutRequirementsInput
  }

  export type RequirementUncheckedCreateWithoutWorkstreamsInput = {
    id?: string
    regulationId: string
    autoNumber: number
    reqKey: string
    sourceRef?: string | null
    title?: string | null
    requirementText: string
    status?: string
    createdAt?: Date | string
  }

  export type RequirementCreateOrConnectWithoutWorkstreamsInput = {
    where: RequirementWhereUniqueInput
    create: XOR<RequirementCreateWithoutWorkstreamsInput, RequirementUncheckedCreateWithoutWorkstreamsInput>
  }

  export type WorkstreamCreateWithoutRequirementMappingsInput = {
    id?: string
    code: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WorkstreamUncheckedCreateWithoutRequirementMappingsInput = {
    id?: string
    code: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WorkstreamCreateOrConnectWithoutRequirementMappingsInput = {
    where: WorkstreamWhereUniqueInput
    create: XOR<WorkstreamCreateWithoutRequirementMappingsInput, WorkstreamUncheckedCreateWithoutRequirementMappingsInput>
  }

  export type RequirementUpsertWithoutWorkstreamsInput = {
    update: XOR<RequirementUpdateWithoutWorkstreamsInput, RequirementUncheckedUpdateWithoutWorkstreamsInput>
    create: XOR<RequirementCreateWithoutWorkstreamsInput, RequirementUncheckedCreateWithoutWorkstreamsInput>
    where?: RequirementWhereInput
  }

  export type RequirementUpdateToOneWithWhereWithoutWorkstreamsInput = {
    where?: RequirementWhereInput
    data: XOR<RequirementUpdateWithoutWorkstreamsInput, RequirementUncheckedUpdateWithoutWorkstreamsInput>
  }

  export type RequirementUpdateWithoutWorkstreamsInput = {
    id?: StringFieldUpdateOperationsInput | string
    autoNumber?: IntFieldUpdateOperationsInput | number
    reqKey?: StringFieldUpdateOperationsInput | string
    sourceRef?: NullableStringFieldUpdateOperationsInput | string | null
    title?: NullableStringFieldUpdateOperationsInput | string | null
    requirementText?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    regulation?: RegulationUpdateOneRequiredWithoutRequirementsNestedInput
  }

  export type RequirementUncheckedUpdateWithoutWorkstreamsInput = {
    id?: StringFieldUpdateOperationsInput | string
    regulationId?: StringFieldUpdateOperationsInput | string
    autoNumber?: IntFieldUpdateOperationsInput | number
    reqKey?: StringFieldUpdateOperationsInput | string
    sourceRef?: NullableStringFieldUpdateOperationsInput | string | null
    title?: NullableStringFieldUpdateOperationsInput | string | null
    requirementText?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WorkstreamUpsertWithoutRequirementMappingsInput = {
    update: XOR<WorkstreamUpdateWithoutRequirementMappingsInput, WorkstreamUncheckedUpdateWithoutRequirementMappingsInput>
    create: XOR<WorkstreamCreateWithoutRequirementMappingsInput, WorkstreamUncheckedCreateWithoutRequirementMappingsInput>
    where?: WorkstreamWhereInput
  }

  export type WorkstreamUpdateToOneWithWhereWithoutRequirementMappingsInput = {
    where?: WorkstreamWhereInput
    data: XOR<WorkstreamUpdateWithoutRequirementMappingsInput, WorkstreamUncheckedUpdateWithoutRequirementMappingsInput>
  }

  export type WorkstreamUpdateWithoutRequirementMappingsInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WorkstreamUncheckedUpdateWithoutRequirementMappingsInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TenantCreateWithoutDocumentsInput = {
    id?: string
    name: string
    tenantType: string
    plan?: string | null
    status?: string
    region?: string | null
    createdAt?: Date | string
    connection?: TenantConnectionCreateNestedOneWithoutTenantInput
    users?: UserCreateNestedManyWithoutTenantInput
    auditLogs?: AuditLogCreateNestedManyWithoutTenantInput
  }

  export type TenantUncheckedCreateWithoutDocumentsInput = {
    id?: string
    name: string
    tenantType: string
    plan?: string | null
    status?: string
    region?: string | null
    createdAt?: Date | string
    connection?: TenantConnectionUncheckedCreateNestedOneWithoutTenantInput
    users?: UserUncheckedCreateNestedManyWithoutTenantInput
    auditLogs?: AuditLogUncheckedCreateNestedManyWithoutTenantInput
  }

  export type TenantCreateOrConnectWithoutDocumentsInput = {
    where: TenantWhereUniqueInput
    create: XOR<TenantCreateWithoutDocumentsInput, TenantUncheckedCreateWithoutDocumentsInput>
  }

  export type TenantUpsertWithoutDocumentsInput = {
    update: XOR<TenantUpdateWithoutDocumentsInput, TenantUncheckedUpdateWithoutDocumentsInput>
    create: XOR<TenantCreateWithoutDocumentsInput, TenantUncheckedCreateWithoutDocumentsInput>
    where?: TenantWhereInput
  }

  export type TenantUpdateToOneWithWhereWithoutDocumentsInput = {
    where?: TenantWhereInput
    data: XOR<TenantUpdateWithoutDocumentsInput, TenantUncheckedUpdateWithoutDocumentsInput>
  }

  export type TenantUpdateWithoutDocumentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    tenantType?: StringFieldUpdateOperationsInput | string
    plan?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    region?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    connection?: TenantConnectionUpdateOneWithoutTenantNestedInput
    users?: UserUpdateManyWithoutTenantNestedInput
    auditLogs?: AuditLogUpdateManyWithoutTenantNestedInput
  }

  export type TenantUncheckedUpdateWithoutDocumentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    tenantType?: StringFieldUpdateOperationsInput | string
    plan?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    region?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    connection?: TenantConnectionUncheckedUpdateOneWithoutTenantNestedInput
    users?: UserUncheckedUpdateManyWithoutTenantNestedInput
    auditLogs?: AuditLogUncheckedUpdateManyWithoutTenantNestedInput
  }

  export type UserCreateManyTenantInput = {
    id?: string
    email: string
    passwordHash?: string | null
    role: string
    isInternal?: boolean
    status?: string
    cognitoSub?: string | null
    createdAt?: Date | string
    lastLoginAt?: Date | string | null
  }

  export type AuditLogCreateManyTenantInput = {
    id?: string
    action: string
    actorUserId?: string | null
    metadata?: string | null
    createdAt?: Date | string
  }

  export type DocumentCreateManyTenantInput = {
    id?: string
    folderName?: string | null
    folderUrl?: string | null
    fileName: string
    fileId?: string | null
    mimeType?: string | null
    docType?: string | null
    workstream1?: string | null
    workstream2?: string | null
    version?: string | null
    effectiveSince?: string | null
    nextReview?: string | null
    approvedBy?: string | null
    reviewedBy?: string | null
    responsibleTeam?: string | null
    status?: string | null
    alert?: string | null
    escalationEmail?: string | null
    lastCheckedOn?: string | null
    evidenceCategory?: string | null
    coverageStatus?: string | null
    analysisNotes?: string | null
    lastAnalyzedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateWithoutTenantInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cognitoSub?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    auditLogs?: AuditLogUpdateManyWithoutActorNestedInput
  }

  export type UserUncheckedUpdateWithoutTenantInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cognitoSub?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    auditLogs?: AuditLogUncheckedUpdateManyWithoutActorNestedInput
  }

  export type UserUncheckedUpdateManyWithoutTenantInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cognitoSub?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type AuditLogUpdateWithoutTenantInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    metadata?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    actor?: UserUpdateOneWithoutAuditLogsNestedInput
  }

  export type AuditLogUncheckedUpdateWithoutTenantInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    actorUserId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateManyWithoutTenantInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    actorUserId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentUpdateWithoutTenantInput = {
    id?: StringFieldUpdateOperationsInput | string
    folderName?: NullableStringFieldUpdateOperationsInput | string | null
    folderUrl?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: StringFieldUpdateOperationsInput | string
    fileId?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    docType?: NullableStringFieldUpdateOperationsInput | string | null
    workstream1?: NullableStringFieldUpdateOperationsInput | string | null
    workstream2?: NullableStringFieldUpdateOperationsInput | string | null
    version?: NullableStringFieldUpdateOperationsInput | string | null
    effectiveSince?: NullableStringFieldUpdateOperationsInput | string | null
    nextReview?: NullableStringFieldUpdateOperationsInput | string | null
    approvedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    responsibleTeam?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
    alert?: NullableStringFieldUpdateOperationsInput | string | null
    escalationEmail?: NullableStringFieldUpdateOperationsInput | string | null
    lastCheckedOn?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceCategory?: NullableStringFieldUpdateOperationsInput | string | null
    coverageStatus?: NullableStringFieldUpdateOperationsInput | string | null
    analysisNotes?: NullableStringFieldUpdateOperationsInput | string | null
    lastAnalyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentUncheckedUpdateWithoutTenantInput = {
    id?: StringFieldUpdateOperationsInput | string
    folderName?: NullableStringFieldUpdateOperationsInput | string | null
    folderUrl?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: StringFieldUpdateOperationsInput | string
    fileId?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    docType?: NullableStringFieldUpdateOperationsInput | string | null
    workstream1?: NullableStringFieldUpdateOperationsInput | string | null
    workstream2?: NullableStringFieldUpdateOperationsInput | string | null
    version?: NullableStringFieldUpdateOperationsInput | string | null
    effectiveSince?: NullableStringFieldUpdateOperationsInput | string | null
    nextReview?: NullableStringFieldUpdateOperationsInput | string | null
    approvedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    responsibleTeam?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
    alert?: NullableStringFieldUpdateOperationsInput | string | null
    escalationEmail?: NullableStringFieldUpdateOperationsInput | string | null
    lastCheckedOn?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceCategory?: NullableStringFieldUpdateOperationsInput | string | null
    coverageStatus?: NullableStringFieldUpdateOperationsInput | string | null
    analysisNotes?: NullableStringFieldUpdateOperationsInput | string | null
    lastAnalyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentUncheckedUpdateManyWithoutTenantInput = {
    id?: StringFieldUpdateOperationsInput | string
    folderName?: NullableStringFieldUpdateOperationsInput | string | null
    folderUrl?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: StringFieldUpdateOperationsInput | string
    fileId?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    docType?: NullableStringFieldUpdateOperationsInput | string | null
    workstream1?: NullableStringFieldUpdateOperationsInput | string | null
    workstream2?: NullableStringFieldUpdateOperationsInput | string | null
    version?: NullableStringFieldUpdateOperationsInput | string | null
    effectiveSince?: NullableStringFieldUpdateOperationsInput | string | null
    nextReview?: NullableStringFieldUpdateOperationsInput | string | null
    approvedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    responsibleTeam?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
    alert?: NullableStringFieldUpdateOperationsInput | string | null
    escalationEmail?: NullableStringFieldUpdateOperationsInput | string | null
    lastCheckedOn?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceCategory?: NullableStringFieldUpdateOperationsInput | string | null
    coverageStatus?: NullableStringFieldUpdateOperationsInput | string | null
    analysisNotes?: NullableStringFieldUpdateOperationsInput | string | null
    lastAnalyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogCreateManyActorInput = {
    id?: string
    action: string
    tenantId?: string | null
    metadata?: string | null
    createdAt?: Date | string
  }

  export type AuditLogUpdateWithoutActorInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    metadata?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tenant?: TenantUpdateOneWithoutAuditLogsNestedInput
  }

  export type AuditLogUncheckedUpdateWithoutActorInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateManyWithoutActorInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RequirementCreateManyRegulationInput = {
    id?: string
    autoNumber: number
    reqKey: string
    sourceRef?: string | null
    title?: string | null
    requirementText: string
    status?: string
    createdAt?: Date | string
  }

  export type RegulationCountryCreateManyRegulationInput = {
    id?: string
    countryCode: string
    createdAt?: Date | string
  }

  export type RequirementUpdateWithoutRegulationInput = {
    id?: StringFieldUpdateOperationsInput | string
    autoNumber?: IntFieldUpdateOperationsInput | number
    reqKey?: StringFieldUpdateOperationsInput | string
    sourceRef?: NullableStringFieldUpdateOperationsInput | string | null
    title?: NullableStringFieldUpdateOperationsInput | string | null
    requirementText?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workstreams?: RequirementWorkstreamUpdateManyWithoutRequirementNestedInput
  }

  export type RequirementUncheckedUpdateWithoutRegulationInput = {
    id?: StringFieldUpdateOperationsInput | string
    autoNumber?: IntFieldUpdateOperationsInput | number
    reqKey?: StringFieldUpdateOperationsInput | string
    sourceRef?: NullableStringFieldUpdateOperationsInput | string | null
    title?: NullableStringFieldUpdateOperationsInput | string | null
    requirementText?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workstreams?: RequirementWorkstreamUncheckedUpdateManyWithoutRequirementNestedInput
  }

  export type RequirementUncheckedUpdateManyWithoutRegulationInput = {
    id?: StringFieldUpdateOperationsInput | string
    autoNumber?: IntFieldUpdateOperationsInput | number
    reqKey?: StringFieldUpdateOperationsInput | string
    sourceRef?: NullableStringFieldUpdateOperationsInput | string | null
    title?: NullableStringFieldUpdateOperationsInput | string | null
    requirementText?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RegulationCountryUpdateWithoutRegulationInput = {
    id?: StringFieldUpdateOperationsInput | string
    countryCode?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RegulationCountryUncheckedUpdateWithoutRegulationInput = {
    id?: StringFieldUpdateOperationsInput | string
    countryCode?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RegulationCountryUncheckedUpdateManyWithoutRegulationInput = {
    id?: StringFieldUpdateOperationsInput | string
    countryCode?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RequirementWorkstreamCreateManyRequirementInput = {
    id?: string
    workstreamId: string
    mappingType: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RequirementWorkstreamUpdateWithoutRequirementInput = {
    id?: StringFieldUpdateOperationsInput | string
    mappingType?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workstream?: WorkstreamUpdateOneRequiredWithoutRequirementMappingsNestedInput
  }

  export type RequirementWorkstreamUncheckedUpdateWithoutRequirementInput = {
    id?: StringFieldUpdateOperationsInput | string
    workstreamId?: StringFieldUpdateOperationsInput | string
    mappingType?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RequirementWorkstreamUncheckedUpdateManyWithoutRequirementInput = {
    id?: StringFieldUpdateOperationsInput | string
    workstreamId?: StringFieldUpdateOperationsInput | string
    mappingType?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RequirementWorkstreamCreateManyWorkstreamInput = {
    id?: string
    requirementId: string
    mappingType: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RequirementWorkstreamUpdateWithoutWorkstreamInput = {
    id?: StringFieldUpdateOperationsInput | string
    mappingType?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    requirement?: RequirementUpdateOneRequiredWithoutWorkstreamsNestedInput
  }

  export type RequirementWorkstreamUncheckedUpdateWithoutWorkstreamInput = {
    id?: StringFieldUpdateOperationsInput | string
    requirementId?: StringFieldUpdateOperationsInput | string
    mappingType?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RequirementWorkstreamUncheckedUpdateManyWithoutWorkstreamInput = {
    id?: StringFieldUpdateOperationsInput | string
    requirementId?: StringFieldUpdateOperationsInput | string
    mappingType?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use TenantCountOutputTypeDefaultArgs instead
     */
    export type TenantCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = TenantCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use UserCountOutputTypeDefaultArgs instead
     */
    export type UserCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UserCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use RegulationCountOutputTypeDefaultArgs instead
     */
    export type RegulationCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = RegulationCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use RequirementCountOutputTypeDefaultArgs instead
     */
    export type RequirementCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = RequirementCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use WorkstreamCountOutputTypeDefaultArgs instead
     */
    export type WorkstreamCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = WorkstreamCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use TenantDefaultArgs instead
     */
    export type TenantArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = TenantDefaultArgs<ExtArgs>
    /**
     * @deprecated Use TenantConnectionDefaultArgs instead
     */
    export type TenantConnectionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = TenantConnectionDefaultArgs<ExtArgs>
    /**
     * @deprecated Use UserDefaultArgs instead
     */
    export type UserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UserDefaultArgs<ExtArgs>
    /**
     * @deprecated Use AuditLogDefaultArgs instead
     */
    export type AuditLogArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = AuditLogDefaultArgs<ExtArgs>
    /**
     * @deprecated Use RegulationDefaultArgs instead
     */
    export type RegulationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = RegulationDefaultArgs<ExtArgs>
    /**
     * @deprecated Use RequirementDefaultArgs instead
     */
    export type RequirementArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = RequirementDefaultArgs<ExtArgs>
    /**
     * @deprecated Use RegulationCountryDefaultArgs instead
     */
    export type RegulationCountryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = RegulationCountryDefaultArgs<ExtArgs>
    /**
     * @deprecated Use WorkstreamDefaultArgs instead
     */
    export type WorkstreamArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = WorkstreamDefaultArgs<ExtArgs>
    /**
     * @deprecated Use RequirementWorkstreamDefaultArgs instead
     */
    export type RequirementWorkstreamArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = RequirementWorkstreamDefaultArgs<ExtArgs>
    /**
     * @deprecated Use DocumentDefaultArgs instead
     */
    export type DocumentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = DocumentDefaultArgs<ExtArgs>

  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}