# Chapter 01 Assessment: Answers and Corrections

> Folder: `exercises/chapter-01-introduction/`
> Result: multiple choice 6/6. Some short and coding answers needed corrections (listed below).

---

## A. Short questions

### A1. Static vs dynamic typing

**My first answer:** Static typing means types are checked before running, dynamic means types are checked while running.

**Corrected answer:**
Static typing means types are checked **before** the program runs (while writing or compiling). Dynamic typing means types are checked **while the program is running**.

Example:

```typescript
let age: number = 25;
age = "twenty-five";   // TypeScript shows an error immediately in the editor
```

In JavaScript the same code runs without complaint. A problem shows up later, when some code uses `age` as a number.

### A2. Why are types erased?

**My first answer:** Node.js or the browser doesn't compile with types, so types are erased while compiling.

**Corrected answer:**
Browsers and Node run **JavaScript**, and JavaScript has no syntax for types. Types exist only to help the compiler check our code while we develop. After checking, `tsc` removes them and writes plain JavaScript.

### A3. Why never edit generated `.js` files?

**Answer (correct):** The next compile overwrites them, so the changes are lost. The `.ts` file is the real source of truth.

### A4. `tsc hello.ts` vs `tsc`

**My first answer:** Described `tsc hello.ts` only.

**Corrected answer:**
- `tsc hello.ts` compiles **only that file** and **ignores** `tsconfig.json`, using default options.
- `tsc` (no file name) looks for `tsconfig.json` **in the current folder** and compiles the whole project as configured (which files, output folder, strict checks).
- If there is no `tsconfig.json` in the folder, `tsc` just prints its help screen.

### A5. "Cannot redeclare block-scoped variable"

**Answer (correct):** `hello.js` and `hello.ts` were in the same folder and both declared the same names. Neither file has `import` or `export`, so they are scripts that share **one global space**.

---

## B. Multiple choice

| Q | Answer | Why |
|---|---|---|
| 1 | B | `tsc` checks types and converts `.ts` to `.js` |
| 2 | B | Types are checked before the program runs |
| 3 | B | Type annotations are removed from the output |
| 4 | B | By default `tsc` still writes the JS even when there are errors |
| 5 | B | TypeScript is a superset of JavaScript |
| 6 | B | `"5" * 3` gives `15` because JavaScript converts the text to a number |

---

## C1. Find and fix the errors

**Original code (2 errors):**

```typescript
function greet(userName: string, times: number): string {
  return userName.repeat(times);
}

let count: number = "3";            // error 1: text assigned to a number
console.log(greet(5, count));       // error 2: number given where text is needed
```

**Fixed code** (`fix-the-errors.ts`):

```typescript
function greet(userName: string, times: number): string {
  return userName.repeat(times);   // repeat() writes the text several times
}

let count: number = 3;
console.log(greet("KiNG", count));   // KiNGKiNGKiNG
```

**Lesson:** run `tsc` and read **all** the errors. Don't hunt for them by eye.

---

## C2. Predict the output

| Line | JavaScript output | Why | TypeScript says |
|---|---|---|---|
| `"5" + 2` | `"52"` | `+` with text joins text | No error |
| `"5" - 2` | `3` | `-` converts `"5"` to the number 5 | Error: left side of an arithmetic operation must be a number |
| `"abc" * 2` | `NaN` | `"abc"` cannot become a number | Same error as above |
| `true + 1` | `2` | `true` becomes 1 | Error: operator `+` cannot be applied to `boolean` and `number` |

`predict-the-output.ts` (compiles cleanly because each expected error is marked):

```typescript
console.log("5" + 2);       // "52" (allowed: + can join text)

// @ts-expect-error: '-' only works on numbers
console.log("5" - 2);       // 3

// @ts-expect-error: '*' only works on numbers
console.log("abc" * 2);     // NaN

// @ts-expect-error: boolean + number is not allowed
console.log(true + 1);      // 2
```

> A `.js` file is **not** type-checked by default, so the TypeScript errors only show in a `.ts` file.

---

## D. Bonus experiment: renaming `studentName` to `name`

**Error I got:** `Argument of type 'void' is not assignable to parameter of type 'string'`

**Explanation:**
The built-in browser type definitions that TypeScript loads declare a **global** variable called `name` (browsers have `window.name`), and its type is `void` ("no value"). My file is a script, so it shares the global space. When I used `name` without declaring my own, TypeScript used the **global** one, and `void` is not a `string`.

If I declare my own `const name: string = "..."` in the same script file, I get a different error: "Cannot redeclare block-scoped variable 'name'".

**Fix:** use more specific names like `studentName`, or (later, in the Modules chapter) make the file a module so it gets its own scope.

---

## E. Mistakes and lessons

1. **`String` vs `string`:** capital `String` is a wrapper object type. Use lowercase `string`, `number`, `boolean`.
2. **Naming bug:** I passed weeks into a parameter named `days`. Both were `number`, so TypeScript could not catch it. Good names protect meaning; types protect kinds of values.
3. **The `+` operator** does two jobs: adding numbers and joining text. That is why `"5" + 2` is `"52"`.
4. **Let the compiler list the errors.** Run `tsc` instead of searching by eye.
5. **Global names** like `name` can clash with the browser's built-in ones.