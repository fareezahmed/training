# Module 2: Basic Types and Type Annotations

## Learning Objectives

By the end of this module, you will be able to:
- Understand TypeScript's basic types
- Learn how to annotate variables with types
- Understand type inference and when to use it
- Work with arrays, tuples, and type assertions

---

## 1. Primitive Types

TypeScript provides several primitive types that correspond to JavaScript's basic data types.

### String Type

The `string` type represents text data.

```typescript
let name: string = "John";
let greeting: string = `Hello, ${name}!`;
let message: string = 'Welcome to TypeScript';
```

**Key Points:**
- Use single quotes (`'`), double quotes (`"`), or backticks (`` ` ``) for strings
- Template literals (backticks) allow string interpolation
- All string operations from JavaScript work the same way

### Number Type

The `number` type represents both integers and floating-point numbers.

```typescript
let age: number = 25;
let price: number = 19.99;
let temperature: number = -5;
let hexValue: number = 0xf00d;  // Hexadecimal
let binaryValue: number = 0b1010;  // Binary
let octalValue: number = 0o744;  // Octal
```

**Key Points:**
- TypeScript doesn't have separate `int` or `float` types
- All numbers are floating-point in JavaScript/TypeScript
- Supports hexadecimal, binary, and octal notation

### Boolean Type

The `boolean` type represents true/false values.

```typescript
let isActive: boolean = true;
let isComplete: boolean = false;
let hasPermission: boolean = !isActive;
```

**Key Points:**
- Only `true` and `false` are valid values
- Not the same as truthy/falsy values (those are still `boolean`)

### Null and Undefined

Both `null` and `undefined` have their own types in TypeScript.

```typescript
let value1: null = null;
let value2: undefined = undefined;

// More commonly used with union types
let name: string | null = null;
let age: number | undefined = undefined;
```

**Key Points:**
- `null` means "no value"
- `undefined` means "value not assigned"
- In strict mode, you can't assign `null` or `undefined` to other types without union types

### Void Type

The `void` type represents the absence of a value, typically used for functions that don't return anything.

```typescript
function logMessage(message: string): void {
    console.log(message);
    // No return statement
}
```

**Key Points:**
- Only `undefined` can be assigned to `void`
- Mainly used for function return types

### Never Type

The `never` type represents values that never occur. Used for functions that never return or always throw.

```typescript
function throwError(message: string): never {
    throw new Error(message);
}

function infiniteLoop(): never {
    while (true) {
        // This function never returns
    }
}
```

**Key Points:**
- `never` is a subtype of every type
- No value can be assigned to `never` except `never` itself
- Useful for exhaustive checks and error handling

---

## 2. Type Annotations

Type annotations explicitly tell TypeScript what type a variable should be.

### Explicit Type Annotations

You can explicitly specify the type of a variable using a colon (`:`) followed by the type.

```typescript
let username: string = "john_doe";
let userAge: number = 30;
let isLoggedIn: boolean = true;
```

### Type Inference

TypeScript can automatically infer types from the value you assign.

```typescript
// TypeScript infers these types automatically
let username = "john_doe";        // inferred as string
let userAge = 30;                 // inferred as number
let isLoggedIn = true;            // inferred as boolean
```

**When to Use Explicit vs Inferred Types:**

**Use Explicit Types When:**
- The variable is declared without initialization
- You want to be very clear about the type
- Working with complex types
- The inferred type might be too broad (e.g., `any`)

```typescript
let username: string;  // Must be explicit - no initial value
username = "john_doe";

let data: string | number;  // Union type - explicit is clearer
```

**Use Inferred Types When:**
- The type is obvious from the value
- You want cleaner, more readable code
- The initial value clearly indicates the type

```typescript
// Inference is clear and clean
let count = 0;           // Obviously a number
let name = "Alice";      // Obviously a string
let active = true;       // Obviously a boolean
```

---

## 3. Arrays and Tuples

### Array Types

TypeScript provides two ways to type arrays:

**Syntax 1: Type followed by brackets**
```typescript
let numbers: number[] = [1, 2, 3, 4, 5];
let names: string[] = ["Alice", "Bob", "Charlie"];
```

**Syntax 2: Generic Array type**
```typescript
let numbers: Array<number> = [1, 2, 3, 4, 5];
let names: Array<string> = ["Alice", "Bob", "Charlie"];
```

**Both syntaxes are equivalent. Choose based on preference.**

### Array Operations

```typescript
let fruits: string[] = ["apple", "banana"];

// Adding elements
fruits.push("orange");
fruits[3] = "grape";

// Accessing elements
let firstFruit: string = fruits[0];

// Array methods work the same as JavaScript
let upperCaseFruits: string[] = fruits.map(fruit => fruit.toUpperCase());
```

### Readonly Arrays

Prevent modification of arrays after creation.

```typescript
let readonlyNumbers: readonly number[] = [1, 2, 3];
// readonlyNumbers.push(4);  // Error: Property 'push' does not exist

// Or using ReadonlyArray
let readonlyNames: ReadonlyArray<string> = ["Alice", "Bob"];
// readonlyNames[0] = "Charlie";  // Error: Index signature in type 'ReadonlyArray<string>' only permits reading
```

### Tuple Types

Tuples allow you to express an array with a fixed number of elements where each element has a known type.

```typescript
// Basic tuple
let person: [string, number] = ["Alice", 30];

// Accessing tuple elements
let name: string = person[0];  // "Alice"
let age: number = person[1];    // 30

// Tuple with different types
let coordinates: [number, number] = [10.5, 20.3];
let userInfo: [string, number, boolean] = ["Bob", 25, true];
```

**Tuple with Optional Elements:**
```typescript
let optionalTuple: [string, number?] = ["Alice"];  // Second element is optional
let fullTuple: [string, number?] = ["Bob", 30];
```

**Tuple with Rest Elements:**
```typescript
let tupleWithRest: [string, ...number[]] = ["Alice", 1, 2, 3, 4];
```

**Readonly Tuples:**
```typescript
let readonlyTuple: readonly [string, number] = ["Alice", 30];
// readonlyTuple[0] = "Bob";  // Error: Cannot assign to '0' because it is a read-only property
```

---

## 4. Any, Unknown, and Type Assertions

### The `any` Type

The `any` type disables type checking. **Avoid using `any` when possible.**

```typescript
let value: any = "Hello";
value = 42;           // OK
value = true;         // OK
value.foo.bar.baz();  // No error (but might crash at runtime!)
```

**Why to Avoid `any`:**
- Defeats the purpose of TypeScript
- No type safety
- No autocomplete/IntelliSense
- Can lead to runtime errors

**When `any` Might Be Acceptable:**
- Migrating JavaScript to TypeScript (temporary)
- Working with truly dynamic content
- Third-party libraries without types (use `unknown` instead if possible)

### The `unknown` Type

The `unknown` type is a type-safe alternative to `any`. You must check the type before using it.

```typescript
let userInput: unknown = getUserInput();

// This would cause an error:
// let userName: string = userInput;  // Error: Type 'unknown' is not assignable to type 'string'

// Type checking required:
if (typeof userInput === "string") {
    let userName: string = userInput;  // OK - TypeScript knows it's a string now
    console.log(userName.toUpperCase());
}
```

**Key Differences: `any` vs `unknown`:**

| Feature | `any` | `unknown` |
|---------|-------|----------|
| Type checking | Disabled | Required |
| Assignment | Can assign to anything | Must check type first |
| Method calls | Allowed (unsafe) | Not allowed until type checked |
| Type safety | None | Full (with checks) |

**Best Practice:** Use `unknown` instead of `any` when you don't know the type.

### Type Assertions

Type assertions tell TypeScript to treat a value as a specific type. Use with caution!

**Syntax 1: `as` keyword (recommended)**
```typescript
let value: unknown = "Hello World";
let strLength: number = (value as string).length;
```

**Syntax 2: Angle bracket syntax (not in `.tsx` files)**
```typescript
let value: unknown = "Hello World";
let strLength: number = (<string>value).length;
```

**When to Use Type Assertions:**
- You know more about the type than TypeScript
- Working with DOM elements
- Converting between compatible types
- **Only when you're certain about the type!**

**Example with DOM:**
```typescript
let inputElement = document.getElementById("username") as HTMLInputElement;
inputElement.value = "john_doe";  // TypeScript knows it's an input element
```

**Double Assertions:**
```typescript
let value: unknown = "Hello";
let num: number = value as unknown as number;  // Not recommended, but possible
```

---

## Common Patterns and Best Practices

### 1. Initialize Variables Properly

```typescript
// Good: Initialize with a value
let count: number = 0;
let name: string = "";

// Good: Use explicit type when not initializing
let username: string;
username = "john_doe";

// Avoid: Implicit any
let data;  // Type is 'any' - avoid this!
```

### 2. Use Type Inference When Clear

```typescript
// Good: Let TypeScript infer
let age = 25;           // number
let name = "Alice";     // string
let active = true;      // boolean

// Good: Explicit when needed
let data: string | number;
```

### 3. Prefer `unknown` over `any`

```typescript
// Bad
function processData(data: any) {
    return data.value;  // Unsafe!
}

// Good
function processData(data: unknown) {
    if (typeof data === "object" && data !== null && "value" in data) {
        return (data as { value: string }).value;  // Type-safe
    }
    throw new Error("Invalid data");
}
```

### 4. Use Readonly for Immutable Data

```typescript
// Good: Prevent accidental mutations
const config: readonly string[] = ["setting1", "setting2"];
```

### 5. Use Tuples for Fixed Structures

```typescript
// Good: Use tuple for fixed structure
let point: [number, number] = [10, 20];

// Consider: Use object for named properties
interface Point {
    x: number;
    y: number;
}
let point2: Point = { x: 10, y: 20 };  // More readable
```

---

## Summary

### Key Takeaways

1. **Primitive Types:** `string`, `number`, `boolean`, `null`, `undefined`, `void`, `never`
2. **Type Annotations:** Use `:` to specify types explicitly
3. **Type Inference:** TypeScript can infer types automatically
4. **Arrays:** Use `type[]` or `Array<type>` syntax
5. **Tuples:** Fixed-length arrays with specific types for each position
6. **Avoid `any`:** Use `unknown` instead for better type safety
7. **Type Assertions:** Use `as` keyword when you know the type better than TypeScript

### Next Steps

- Complete the exercises in `exercises/module-02-exercises.ts`
- Review the examples in `examples/module-02-examples.ts`
- Practice creating variables with different types
- Experiment with type inference vs explicit annotations

---

## Quick Reference

```typescript
// Primitive types
let str: string = "text";
let num: number = 42;
let bool: boolean = true;
let nul: null = null;
let undef: undefined = undefined;

// Arrays
let arr1: number[] = [1, 2, 3];
let arr2: Array<string> = ["a", "b"];
let readonlyArr: readonly number[] = [1, 2, 3];

// Tuples
let tuple: [string, number] = ["Alice", 30];
let readonlyTuple: readonly [string, number] = ["Bob", 25];

// Special types
let anything: any = "anything goes";
let unknownValue: unknown = "need to check";
let nothing: never;  // Never returns

// Type assertions
let value = unknownValue as string;
```

---

**Ready for exercises?** Open `exercises/module-02-exercises.ts` and start practicing!

