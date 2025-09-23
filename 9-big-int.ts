// Perfect 👌 You’ve given me the transcript of **“TypeScript Hindi Tutorial #8 - Mastering BigInt for Large Numbers”**.
// Let’s go step by step in **easy words** and cover **every single point**.

// ---

// ## 🎯 What the video is about

// This video teaches the **BigInt data type** in TypeScript:

// * Why we need it
// * When to use it
// * Its limitations
// * Mixing issues with normal numbers
// * Important interview questions

// ---

// ## 📝 Full Explanation of Transcript

// ### 1. Why BigInt exists

// * In **JavaScript/TypeScript**, the normal `number` type has a **safe limit**.
// * This means: up to a certain range, numbers work correctly.
// * After that range, the calculations may become **inaccurate**.

// 👉 That’s why BigInt exists — to handle **very large integers safely**.

// ---

// ### 2. The Safe Limit of `number`

// * To check the maximum safe integer:

//   ```ts
//   console.log(Number.MAX_SAFE_INTEGER);
//   ```
// * Output is a very large number: **2^53 – 1**.
// * This means `number` type can handle values correctly **only up to (2^53 – 1)**.

// 💡 Important Interview Point:

// * If asked *“What’s the maximum safe integer in JavaScript/TypeScript?”*
//   Answer: **2^53 – 1**.

// ---

// ### 3. What happens after the limit?

// * If you use numbers bigger than `Number.MAX_SAFE_INTEGER`, results may be **wrong or inconsistent**.
// * Sometimes it might work, sometimes not → unpredictable.

// ---

// ### 4. Introducing BigInt

// * To solve this, we use **BigInt**.
// * BigInt can store numbers larger than the safe limit without errors.
// * Syntax: just add an **`n`** at the end of a number.

//   ```ts
//   let bigValue: bigint = 9007199254740991n; // BigInt
//   ```
// * Now, the type is `bigint`, not `number`.

// ---

// ### 5. Demo in Code (as per video)

// 1. Create a variable with `Number.MAX_SAFE_INTEGER`.
// 2. Try adding 1, 2, etc. → sometimes result is wrong.
// 3. Convert it into BigInt by adding `n`.

//    ```ts
//    let bigNumber = 9007199254740991n; 
//    let bigNumber2 = 9007199254740991; 
//    let a = 1;
//    let b = 2;
//    let x = 1n;
//    let y = 2n;

//    console.log(bigNumber2 + a); // Works, but may be in accurate,so use "n" in last
//    console.log(bigNumber2 + b); // Works, but may be in accurate,so use "n" in last
//    console.log(bigNumber + y); // Works,correct approach
//    console.log(bigNumber + y); // Works,correct approach
//    ```
// 4. Now, results are **accurate**.

// ---

// ### 6. Mixing Issue (Important!)

// * You **cannot mix BigInt with normal numbers**.
//   Example ❌ (will give error):

//   ```ts
//   let big = 10n;
//   let num = 5;
//   console.log(big + num); // Error
//   ```
// * ✅ Correct way: make both values BigInt:

//   ```ts
//   console.log(big + 5n);
//   ```

// 👉 Interview Question: *“Why can’t you mix BigInt with normal numbers?”*
// Answer: Because `number` and `bigint` are **different types** in JavaScript/TypeScript.

// ---

// ### 7. How to Create BigInt

// * Two ways:

//   1. Add `n` at the end:

//      ```ts
//      let val = 123n;
//      ```
//   2. Use the `BigInt()` constructor:

//      ```ts
//      let val = BigInt(123);
//      ```

// ---

// ### 8. Arithmetic Operations with BigInt

// * You can do addition, subtraction, multiplication, division → but only with BigInts.
// * Example:

//   ```ts
//   let a = 20n;
//   let b = 5n;
//   console.log(a + b); // 25n
//   console.log(a * b); // 100n
//   ```

// ---

// ### 9. Important Notes / Interview Points

// * **Maximum Safe Integer** → `2^53 – 1`.
// * To store larger numbers, use **BigInt**.
// * **Mixing Issue**: cannot combine `bigint` with `number`.
// * To make a number BigInt → **add `n` at the end**.
// * Use BigInt when working with **cryptography, scientific data, financial calculations, or very large datasets**.

// ---

// ## ✅ Summary (Easy Cheat Sheet)

// | Feature         | `number`                | `bigint`                            |
// | --------------- | ----------------------- | ----------------------------------- |
// | Max safe value  | `2^53 – 1`              | No fixed limit                      |
// | Accuracy        | Breaks after safe limit | Always accurate                     |
// | Syntax          | `let x = 123;`          | `let x = 123n;`                     |
// | Mixing allowed? | n/a                     | ❌ Cannot mix with number            |
// | Use case        | General calculations    | Huge numbers, cryptography, finance |
// | Create          | normal literal          | add `n` or use `BigInt()`           |

// ---

// 🔥 So the whole idea:

// * Use **`number`** for normal cases.
// * Use **`bigint`** when values exceed `Number.MAX_SAFE_INTEGER` or when accuracy for huge integers is required.

// ---

// Do you want me to also prepare **a small TypeScript code file** with all examples (safe limit, wrong output, BigInt fix, mixing issue) so you can practice directly?
