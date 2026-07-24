import type { Falsy, MustOverlapWith, Nullish, Truthy } from "../type-utils/types.js";
import { type Ctx, emit } from "./structured-logger.js";

/**
 * Checks for falsy values and logs a `warning` when they are.
 * 
 * Sample usage:
 * ```ts
 * if (isFalsy(someValue, "my-key-here")) {
 *     // someValue is falsy, warning gets logged `qc:is:falsy:my-key-here`
 *     return; // do my early return
 * }
 * ```
 */
export function isFalsy<T>(value: Truthy<T>, key: string, ctx?: Ctx): false;
export function isFalsy(value: Falsy, key: string, ctx?: Ctx): true;
export function isFalsy<T>(value: T, key: string, ctx?: Ctx): value is Falsy & T;
export function isFalsy<T>(value: T, key: string, ctx?: Ctx): value is Falsy & T {
  const result = !value;
  if (result) emit("warning", "is:falsy", key, ctx);
  return result;
}

/**
 * Checks for truthy values and logs a `warning` when they are — the
 * inverse of {@link isFalsy}.
 *
 * Sample usage:
 * ```ts
 * if (isTruthy(someValue, "my-key-here")) {
 *     // someValue is truthy, warning gets logged `qc:is:truthy:my-key-here`
 *     return someValue; // do my early return
 * }
 * // fallback behavior here
 * ```
 */
export function isTruthy<T>(value: MustOverlapWith<T, Falsy>, key: string, ctx?: Ctx): value is Truthy<T> {
  const result = Boolean(value);
  if (result) emit("warning", "is:truthy", key, ctx);
  return result;
}

/**
 * Checks for `null | undefined` values and logs a `warning` when they are.
 * Unlike {@link isFalsy}, `0`, `false`, and `""` are not considered a match.
 *
 * Sample usage:
 * ```ts
 * if (isNotDefined(someValue, "my-key-here")) {
 *     // someValue is null or undefined, warning gets logged `qc:is:not-defined:my-key-here`
 *     return; // do my early return
 * }
 * // keep on truckin'
 * ```
 */
export function isNullish<U>(value: MustOverlapWith<U, Nullish>, key: string, ctx?: Ctx): value is Nullish & U {
  const result = value === undefined || value === null;
  if (result) emit("warning", "is:nullish", key, ctx);
  return result;
}


/**
 * Checks that a value is neither `null` nor `undefined` and logs a
 * `warning` when that's the case — the inverse of {@link isNotDefined}.
 *
 * Sample usage:
 * ```ts
 * if (isDefined(someValue, "my-key-here")) {
 *     // someValue is neither null nor undefined, warning gets logged `qc:warning:is:defined:my-key-here`
 *     return; // do my early return
 * }
 * ```
 */
export function isDefined<T>(value: T, key: string, ctx?: Ctx): boolean {
  const result = value !== undefined && value !== null;
  if (result) emit("warning", "is:defined", key, ctx);
  return result;
}

/**
 * Applies `predicate` to `value` and logs a `warning` when it matches.
 *
 * Sample usage:
 * ```ts
 * if (isPredicateTrue((v): v is string => typeof v === "string", someValue, "my-key-here")) {
 *     // predicate matched, warning gets logged `qc:warning:is:match:my-key-here`
 *     return; // do my early return
 * }
 * ```
 */
export function isPredicateTrue<T, U extends T>(predicate: (value: T) => value is U, value: T, key: string, ctx?: Ctx): value is U {
  const result = predicate(value);
  if (result) emit("warning", "is:match", key, ctx);
  return result;
}
