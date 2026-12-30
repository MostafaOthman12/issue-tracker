/**
 * Maps Date fields (including nullable and nested relations) to ISO strings,
 * matching what `Response.json()` / `res.json()` produces over HTTP.
 */
export type Serialized<T> = T extends Date
  ? string
  : T extends Array<infer U>
    ? Array<Serialized<U>>
    : T extends object
      ? { [K in keyof T]: Serialized<T[K]> }
      : T;

export interface IssueSummaryCounts {
  open: number;
  inProgress: number;
  closed: number;
}
