// null means complete absence,even not empty value in this.
// like when we watch on empty bottle that has no water,but water has one thing in it,like air,so it is not null.null means not even empty value in this.

var item=""
console.log(item);
console.log( typeof item);   //string

// null and undefined varialbe used when a variable may contains possibly morethen one type of data.like when user not login then data would be null and when login then data would be string.
var data:string|null=null;
var userNamee:null|string=null;
var login=true;
if(login){
    userNamee="Ali khan";
}
console.log(userNamee);

































// ### 🌐 What the video coverss:

// The instructor explains **`null`** and **`undefined`** data types in TypeScript with examples, their uses, and how they differ. These concepts are also common interview questions.

// ---

// ### 📝 Key points explained in the transcript:

// 1. **Predefined Types**

//    * `null` and `undefined` are **primitive, predefined data types** in TypeScript.
//    * You don’t need to create them manually; they already exist.

// ---

// 2. **`null` Data Type**

//    * Represents **complete absence of a value**.
//    * Analogy: Think of a bottle. If it has no water, it still has air inside. But if it’s a complete vacuum (not even air), that’s like `null`.
//    * Example:

//      ```ts
//      let data: null = null; // only null can be assigned
//      ```
//    * If you try to assign another value (e.g., a number), TypeScript will give an error.
//    * Commonly used in scenarios like user login:

//      ```ts
//      let userName: string | null = null; 
//      // null until user logs in, then gets a string value
//      ```

// ---

// 3. **`undefined` Data Type**

//    * A variable is `undefined` when it’s **declared but not assigned any value yet**.
//    * Example:

//      ```ts
//      let value: undefined = undefined;
//      ```
//    * It means: "Not defined right now, maybe later a value will be assigned."
//    * Can also be used in objects, arrays, or properties.

// ---

// 4. **Type Inference & Assignment**

//    * If you declare with `null`, the type inferred is `null`.
//    * If you declare with `undefined`, the type inferred is `undefined`.
//    * But usually, we combine them with other types using **union types**:

//      ```ts
//      let data: string | null = null; 
//      data = "Hello"; // valid

//      let userName: string | undefined;
//      userName = "Anil"; // valid
//      ```

// ---

// 5. **Checking Types (`typeof`)**

//    * `typeof null` → `"object"` (this is a known JavaScript quirk).
//    * `typeof undefined` → `"undefined"`.
//    * So, even if you declare a variable as `null`, `typeof` shows `"object"`.

// ---

// 6. **Comparison between `null` and `undefined`**

//    * **Double equals (`==`)**:

//      ```ts
//      null == undefined; // true
//      ```
//    * **Triple equals (`===`)**:

//      ```ts
//      null === undefined; // false
//      ```
//    * Why? Because their **values** are loosely equal, but their **types** are different.

// ---

// ### ✅ Takeaways:

// * **`null`** → complete absence of value.
// * **`undefined`** → variable declared but no value assigned.
// * Both are used when a variable can hold **multiple types of values**.
// * `typeof null` = `"object"` (quirk), `typeof undefined` = `"undefined"`.
// * `null == undefined` is `true`, but `null === undefined` is `false`.

// ---

// Do you want me to make you a **quick comparison table (null vs undefined in TypeScript)** so you can use it as a cheat sheet for interviews?
