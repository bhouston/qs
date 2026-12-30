# VerifyScript contracts

This branch adds [VerifyScript](https://verifyscript.org) contracts to the string scanning, encoding and limit calculations of qs. Check them with the release that the study used:

```sh
npx verifyscript@0.0.22 check --isolated lib/formats.js lib/parse.js lib/stringify.js lib/utils.js
```

Expected result: 29 verified functions and no diagnostics.

## What the checks cover

- **Keys.** Prefixes for nested keys, balanced brackets, wrapping brackets, dots, escapes, and the shortcut for keys without syntax.
- **Encoding.** Unreserved characters, the characters that each format leaves unencoded, UTF-8 bytes, surrogate pairs, and `+` and `%20`.
- **Limits.** The limits for parameters, comma groups and array indices, and the next index of an array that is stored as an object.
- **Types.** Primitive values and values that cannot be part of a cycle.

The contracts do not cover merging, compacting, the options objects, or `parse` and `stringify` as a whole.

## What the contracts require

Three `@requires` tags name limits that callers of qs can exceed:

- `getSplitLimit` needs a limit from 0 to below 4294967295.
- `fitsInArray` needs an `arrayLimit` of at most 4294967295.
- `indexAfter` needs an index of at most 9007199254740991.

## Rewrites

The files stay CommonJS and ES5. VerifyScript reads contracts on function declarations, so checked functions are declarations and the lint rule `func-style` is off in these files. Some calculations moved to functions of their own, and two lookup tables became conditions or replacements.
