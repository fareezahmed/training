/**
 * Module 2: Basic Types and Type Annotations - Examples
 * 
 * This file contains comprehensive examples for all topics covered in Module 2.
 * Study these examples to understand how to use TypeScript's basic types.
 */

// ============================================================================
// 1. PRIMITIVE TYPES
// ============================================================================

// String Type
let firstName: string = "John";
let lastName: string = "Doe";
let fullName: string = `${firstName} ${lastName}`;
let greeting: string = 'Hello, ' + firstName + '!';

console.log("=== String Examples ===");
console.log(fullName);  // "John Doe"
console.log(greeting);  // "Hello, John!"

// Number Type
let age: number = 25;
let price: number = 19.99;
let temperature: number = -5;
let hexColor: number = 0xff0000;  // Red in hexadecimal
let binaryValue: number = 0b1010;  // 10 in binary

console.log("\n=== Number Examples ===");
console.log(`Age: ${age}, Price: $${price}`);
console.log(`Temperature: ${temperature}°C`);
console.log(`Hex Color: ${hexColor.toString(16)}`);

// Boolean Type
let isActive: boolean = true;
let isComplete: boolean = false;
let hasPermission: boolean = !isComplete;

console.log("\n=== Boolean Examples ===");
console.log(`Is Active: ${isActive}`);
console.log(`Is Complete: ${isComplete}`);
console.log(`Has Permission: ${hasPermission}`);

// Null and Undefined
let nullValue: null = null;
let undefinedValue: undefined = undefined;

// More commonly used with union types
let userName: string | null = null;  // Can be string or null
let userAge: number | undefined = undefined;  // Can be number or undefined

// Later assignments
userName = "Alice";
userAge = 30;

console.log("\n=== Null/Undefined Examples ===");
console.log(`User Name: ${userName}`);
console.log(`User Age: ${userAge}`);

// Void Type (typically for functions)
function logMessage(message: string): void {
    console.log(message);
    // No return statement needed
}

function printSum(a: number, b: number): void {
    const result = a + b;
    console.log(`Sum: ${result}`);
}

console.log("\n=== Void Examples ===");
logMessage("This function returns void");
printSum(5, 3);

// Never Type
function throwError(message: string): never {
    throw new Error(message);
}

function infiniteLoop(): never {
    while (true) {
        // This function never returns
        // In a real scenario, you'd have some condition to break
    }
}

// This function never returns normally
function processUntilError(): never {
    throwError("Something went wrong");
}

console.log("\n=== Never Examples ===");
// Uncomment to see never in action (will throw error):
// throwError("This is a never type example");

// ============================================================================
// 2. TYPE ANNOTATIONS
// ============================================================================

console.log("\n=== Type Annotation Examples ===");

// Explicit Type Annotations
let explicitString: string = "I'm explicitly typed";
let explicitNumber: number = 42;
let explicitBoolean: boolean = true;

// Type Inference (TypeScript figures out the type)
let inferredString = "TypeScript knows I'm a string";
let inferredNumber = 100;
let inferredBoolean = false;

// When explicit annotation is needed
let data: string;  // Must be explicit - no initial value
data = "Assigned later";

let unionValue: string | number;  // Union type - explicit is clearer
unionValue = "Hello";
unionValue = 42;

console.log(`Explicit: ${explicitString}, Inferred: ${inferredString}`);
console.log(`Data: ${data}, Value: ${unionValue}`);

// ============================================================================
// 3. ARRAYS AND TUPLES
// ============================================================================

console.log("\n=== Array Examples ===");

// Array Syntax 1: type[]
let numbers: number[] = [1, 2, 3, 4, 5];
let fruits: string[] = ["apple", "banana", "orange"];

// Array Syntax 2: Array<type>
let scores: Array<number> = [95, 87, 92, 88];
let colors: Array<string> = ["red", "green", "blue"];

// Array operations
fruits.push("grape");
let firstFruit: string = fruits[0];
let fruitCount: number = fruits.length;

console.log(`Numbers: ${numbers}`);
console.log(`Fruits: ${fruits}`);
console.log(`First fruit: ${firstFruit}`);
console.log(`Total fruits: ${fruitCount}`);

// Array methods
let doubledNumbers: number[] = numbers.map(n => n * 2);
let evenNumbers: number[] = numbers.filter(n => n % 2 === 0);
let sum: number = numbers.reduce((acc, n) => acc + n, 0);

console.log(`Doubled: ${doubledNumbers}`);
console.log(`Even: ${evenNumbers}`);
console.log(`Sum: ${sum}`);

// Readonly Arrays
let readonlyNumbers: readonly number[] = [1, 2, 3];
// readonlyNumbers.push(4);  // Error: Cannot push to readonly array
// readonlyNumbers[0] = 10;  // Error: Cannot modify readonly array

let readonlyNames: ReadonlyArray<string> = ["Alice", "Bob"];
console.log(`Readonly array: ${readonlyNames}`);

console.log("\n=== Tuple Examples ===");

// Basic Tuples
let person: [string, number] = ["Alice", 30];
let coordinates: [number, number] = [10.5, 20.3];
let userInfo: [string, number, boolean] = ["Bob", 25, true];

console.log(`Person: ${person[0]} is ${person[1]} years old`);
console.log(`Coordinates: (${coordinates[0]}, ${coordinates[1]})`);
console.log(`User Info: ${userInfo}`);

// Tuple with optional element
let optionalTuple: [string, number?] = ["Alice"];  // Age is optional
let fullTuple: [string, number?] = ["Bob", 30];

console.log(`Optional tuple: ${optionalTuple}`);
console.log(`Full tuple: ${fullTuple}`);

// Tuple with rest elements
let tupleWithRest: [string, ...number[]] = ["Alice", 1, 2, 3, 4];
console.log(`Tuple with rest: ${tupleWithRest}`);

// Readonly Tuple
let readonlyTuple: readonly [string, number] = ["Charlie", 35];
// readonlyTuple[0] = "David";  // Error: Cannot modify readonly tuple
console.log(`Readonly tuple: ${readonlyTuple}`);

// ============================================================================
// 4. ANY, UNKNOWN, AND TYPE ASSERTIONS
// ============================================================================

console.log("\n=== Any Type Examples (Avoid in practice!) ===");

// Any type - disables type checking (NOT RECOMMENDED)
let anyValue: any = "Hello";
anyValue = 42;           // OK
anyValue = true;         // OK
anyValue = { foo: "bar" }; // OK
// anyValue.foo.bar.baz();  // No compile error, but might crash at runtime!

console.log(`Any value: ${anyValue}`);

console.log("\n=== Unknown Type Examples (Recommended) ===");

// Unknown type - type-safe alternative to any
let unknownValue: unknown = getUserInput();

// This would cause an error:
// let userName: string = unknownValue;  // Error!

// Type checking required before use
if (typeof unknownValue === "string") {
    let userName: string = unknownValue;  // OK - TypeScript knows it's a string
    console.log(`User name (uppercase): ${userName.toUpperCase()}`);
}

if (typeof unknownValue === "number") {
    let userAge: number = unknownValue;  // OK - TypeScript knows it's a number
    console.log(`User age: ${userAge}`);
}

// Helper function to simulate getting user input
function getUserInput(): unknown {
    // In real scenario, this might come from API, user input, etc.
    return "Alice";
}

console.log("\n=== Type Assertion Examples ===");

// Type assertion with 'as' keyword
let assertionValue: unknown = "Hello World";
let strLength: number = (assertionValue as string).length;
console.log(`String length: ${strLength}`);

// Type assertion with angle brackets (not in .tsx files)
let numValue: unknown = "123";
let parsedNumber: number = (<string>numValue).length;
console.log(`Parsed number: ${parsedNumber}`);

// Type assertion with DOM elements
function getInputElement(): HTMLInputElement | null {
    // Simulating DOM element
    return null;  // In real code, this would be document.getElementById("input")
}

let inputElement = getInputElement() as HTMLInputElement;
// inputElement.value = "test";  // TypeScript knows it's an input element

// Double assertion (use with extreme caution!)
let doubleAssert: unknown = "Hello";
let asNumber: number = doubleAssert as unknown as number;
console.log(`Double assertion: ${asNumber}`);  // Not recommended! (This is unsafe)

// ============================================================================
// PRACTICAL EXAMPLES
// ============================================================================

console.log("\n=== Practical Examples ===");

// Example 1: User Profile
interface UserProfile {
    name: string;
    age: number;
    isActive: boolean;
}

function createUserProfile(name: string, age: number, isActive: boolean): UserProfile {
    return { name, age, isActive };
}

let profile: UserProfile = createUserProfile("John", 30, true);
console.log(`Profile: ${JSON.stringify(profile)}`);

// Example 2: Shopping Cart
type CartItem = [string, number, number];  // [productName, quantity, price]

let cart: CartItem[] = [
    ["Apple", 5, 0.50],
    ["Banana", 3, 0.30],
    ["Orange", 2, 0.75]
];

function calculateTotal(cart: CartItem[]): number {
    return cart.reduce((total, item) => {
        const [, quantity, price] = item;
        return total + (quantity * price);
    }, 0);
}

console.log(`Cart total: $${calculateTotal(cart).toFixed(2)}`);

// Example 3: Type-safe configuration
const config: readonly string[] = [
    "API_URL",
    "API_KEY",
    "TIMEOUT"
];

console.log(`Config items: ${config.join(", ")}`);

// Example 4: Processing unknown data
function processUserData(data: unknown): string {
    if (typeof data === "object" && data !== null) {
        if ("name" in data && typeof (data as { name: unknown }).name === "string") {
            return `Hello, ${(data as { name: string }).name}!`;
        }
    }
    throw new Error("Invalid user data");
}

try {
    let result = processUserData({ name: "Alice" });
    console.log(result);
} catch (error) {
    console.error("Error processing data:", error);
}

console.log("\n=== Examples Complete ===");

