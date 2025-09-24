// Nice — here’s a clear, step-by-step explanation of that **“TypeScript Hindi Tutorial #9 — Symbol Data Type”** transcript, in easy words and covering every point the speaker made.

// # What `Symbol` is (simple)

// * `Symbol` is a **primitive data type** introduced in ECMAScript 2015 (ES6).
// * Every time you call `Symbol()` it produces a **new, unique** value. Even if you call `Symbol('abc')` twice with the same description, the two symbols are **not equal**.
// * `Symbol` values are **constant / immutable** — you can’t change a symbol’s internal identity.

// # Why `Symbol` exists / when to use it

// * Use `Symbol` when you need **guaranteed-unique keys** (for object properties, IDs, internal keys in libraries, etc.).
// * There is **no safe replacement** with `string`, `number`, `boolean` — those can collide. `Symbol` gives uniqueness that you *cannot* duplicate with other types.
// * Typical places: adding hidden/unique properties to objects, creating dynamic IDs in loops, library internals to avoid name collisions, generating secret property keys, etc.
// * `Symbol` use is limited — not needed everywhere — but where required, there’s no alternative.

// # Key behaviour the video demonstrated (with code you can run)

// 1. **Create a `symbol`**

// ```ts
// const sym1 = Symbol();
// const sym2 = Symbol();
// ```

// * `sym1 === sym2` → **false** (always different).

// 2. **Symbols look similar when printed but are unique**

// ```ts
// console.log(sym1, sym2);
// // Output may *look* similar, but each symbol has a hidden unique identity
// ```

// * Printing can show similar text, but the underlying values are different and not visible.

// 3. **Symbols with descriptions still unique**

// ```ts
// const s3 = Symbol('ABC');
// const s4 = Symbol('ABC');
// console.log(s3 === s4); // false
// ```

// * The `'ABC'` is only a description for debugging — it does **not** make the symbols equal.

// 4. **ECMAScript target matters (TypeScript config)**

// * `Symbol` is available from **ES2015 / ES6** onward.
// * If your `tsconfig.json` target/library is set to an older version (like ES5), TypeScript/compilation will give errors (saying `Symbol` is not available as a runtime value).
// * Fix: set `target`/`lib` to `ES2015` (or later) in `tsconfig.json` so you can use `Symbol`.

// 5. **Using a `Symbol` as an object property (computed property)**

// * If you want a property whose key is a symbol, use a computed key:

// ```ts
// const ID = Symbol('ID');

// // Option A: normal string key (not a symbol)
// const objA = { id: 100, name: 'Anil Sidhu' };
// console.log(objA.id); // 100

// // Option B: symbol key (unique property)
// const objB = { [ID]: 100, name: 'Anil Sidhu' };
// console.log(objB[ID]);    // 100  <- access via the symbol variable
// console.log(objB.ID);     // undefined <- NOT the same (ID here is a string)
// console.log(objB['ID']);  // undefined
// ```

// * **Important:** If you use a symbol as the key, **you must use the same symbol variable to read it** (`objB[ID]`). Accessing `objB.ID` or `objB['ID']` will not work because the property key is a symbol, not the string `"ID"`.

// 6. **Dynamic IDs using symbols**

// * You can generate dynamic unique keys (IDs) with `Symbol()` and attach them to objects so every object/iteration gets its own non-colliding key. This is useful in loops or when you need cryptic/internal keys that are safe from accidental overwrite.

// 7. **You cannot substitute different symbols even if names look the same**

// ```ts
// const DID = Symbol();
// const MID = Symbol();
// const obj = { [DID]: 42 };

// console.log(obj[DID]); // 42
// console.log(obj[MID]); // undefined  -- MID is a different symbol even if you intended same name
// ```

// * Even if both symbols were described with the same string, they’re different. You must use the exact same symbol reference.

// # Practical commands shown in the video

// * Create `symbol.ts` and compile (watch mode recommended while experimenting):

// ```bash
// tsc --watch
// # or compile a single time:
// tsc symbol.ts
// # run the generated JS
// node symbol.js
// ```

// * If TypeScript complains about `Symbol` availability, adjust `tsconfig.json` target/lib to `ES2015` (or later).

// # Interviewable points (what to remember)

// * `Symbol` produces **unique primitive** values.
// * `Symbol` introduced in **ES6 / ES2015** — configure TypeScript target accordingly.
// * `Symbol` values **cannot be equal** to other symbols (even if descriptions match).
// * Use-case: unique object keys, dynamic IDs, avoiding property-name collisions.
// * When a property key is a symbol, **access it with the same symbol** (`obj[symbol]`), not `obj.keyName`.

// # Small extra tips (safe, useful)

// * Symbol descriptions help debugging but do not affect identity.
// * Symbol-keyed properties are not accessed by normal string property accessors — that makes them useful as “private-ish” keys.
// * If you want a globally shared symbol (not covered in the video), `Symbol.for('name')` returns the same symbol for that name — but the video focused on `Symbol()` uniqueness, so treat `Symbol.for` as an advanced / separate note.

// ---

// If you want, I can:

// * produce a ready **`symbol.ts`** sample with all examples the video showed (compile/run-ready), or
// * show the exact `tsconfig.json` change to enable `Symbol` (add `"target": "ES2015"` / `"lib": ["ES2015"]`).

// Which would you like me to create for you?

// Q:-what is private-ish?
// Ans:-Good question 👍

// By **“private-ish”**, I mean:

// * Properties with `Symbol` keys are **not truly private** (they still exist on the object).
// * But they don’t show up in normal loops like `for...in` or `Object.keys(obj)`.
// * You can only access them if you already have the exact `Symbol` variable.

// 👉 So they behave like “hidden” keys — not visible by default, but not fully private either (because with special methods like `Object.getOwnPropertySymbols(obj)` you *can* still see them).

// That’s why we say **“private-ish”** = *hidden from casual use, but not completely private.*

// Want me to quickly show you an example where a symbol property stays hidden from normal loops?
