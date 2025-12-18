# Module 2: Quick Reference Card

A quick cheat sheet for Module 2 concepts.

## Primitive Types

```typescript
let str: string = "text";
let num: number = 42;
let bool: boolean = true;
let nul: null = null;
let undef: undefined = undefined;

function log(): void { console.log("no return"); }
function neverReturns(): never { throw new Error(); }
```

## Type Annotations

```typescript
// Explicit
let name: string = "Alice";

// Inferred
let age = 25;  // TypeScript knows it's a number

// Union
let value: string | number;
```

## Arrays

```typescript
// Syntax 1
let arr1: number[] = [1, 2, 3];

// Syntax 2
let arr2: Array<string> = ["a", "b"];

// Readonly
let readonly: readonly number[] = [1, 2, 3];
```

## Tuples

```typescript
// Basic
let point: [number, number] = [10, 20];

// Optional element
let info: [string, number?] = ["Alice"];

// Rest elements
let data: [string, ...number[]] = ["test", 1, 2, 3];

// Readonly
let readonly: readonly [string, number] = ["Bob", 25];
```

## Special Types

```typescript
// Avoid any!
let bad: any = "anything";

// Use unknown instead
let safe: unknown = "need to check";
if (typeof safe === "string") {
    let str: string = safe;  // Now safe to use
}

// Type assertion
let value = unknownValue as string;
```

## Common Patterns

```typescript
// Type guard
function isString(value: unknown): value is string {
    return typeof value === "string";
}

// Safe parsing
function safeParse(data: unknown): string {
    if (typeof data === "string") {
        return data;
    }
    throw new Error("Not a string");
}
```

## Best Practices

✅ **Do:**
- Use type inference when types are obvious
- Use `unknown` instead of `any`
- Use explicit types for uninitialized variables
- Use readonly for immutable data

❌ **Don't:**
- Use `any` unless absolutely necessary
- Ignore type errors
- Use type assertions without checking
- Modify readonly arrays/tuples

---

**Full documentation:** See `Module-02-Basic-Types.md`

