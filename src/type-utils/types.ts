export type Falsy = false | 0 | '' | null | undefined;
export type Nullish = null | undefined;
export type Something = object | string | number | boolean | symbol | bigint | null | undefined;

export type Truthy<T> = Exclude<T, Falsy>;
export type Defined<T> = Exclude<T, Nullish>;

export type MustOverlapWith<T, U> = Extract<T, U> extends never 
    ? U // types are disjoint
    : T;

export type HasNullish<T> = Extract<T, Nullish> extends never ? Nullish : T;
export type HasFalsy<T> = Extract<T, Falsy> extends never ? Falsy : T;
export type HasTruthy<T> = T extends Truthy<T> ? T : never;
export type HasDefined<T> = T extends Defined<T> ? T : never;



type Excludey = (number | string) extends string ? never : (number | string);

type test = Exclude<number | string, string>;