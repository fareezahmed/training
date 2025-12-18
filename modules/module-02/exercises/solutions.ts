/**
 * Module 2: Basic Types and Type Annotations - Solutions
 * 
 * These are the solutions to the exercises in module-02-exercises.ts
 * Try to solve the exercises yourself first, then check your answers here.
 */

// ============================================================================
// EXERCISE 1: Primitive Types - SOLUTIONS
// ============================================================================

// Exercise 1.1
let city: string = "New York";
let population: number = 8336817;
let isCapital: boolean = false;

// Exercise 1.2
let nullableString: string | null = null;
nullableString = "Hello World";

// Exercise 1.3
function logMessage(message: string): void {
    console.log(message);
}

// ============================================================================
// EXERCISE 2: Type Annotations and Inference - SOLUTIONS
// ============================================================================

// Exercise 2.1
let productName: string = "Laptop";
let productPrice: number = 999.99;
let inStock: boolean = true;

// Exercise 2.2
// These can use inference:
let userId = 12345;  // TypeScript infers number
let userName = "john_doe";  // TypeScript infers string

// This one should stay explicit (no initial value):
let userData: string | number;
userData = "test";
userData = 42;

// ============================================================================
// EXERCISE 3: Arrays - SOLUTIONS
// ============================================================================

// Exercise 3.1
let favoriteColors: string[] = ["blue", "green", "red"];

// Exercise 3.2
let numbers: Array<number> = [1, 2, 3, 4, 5];

// Exercise 3.3
let readonlyList: readonly string[] = ["item1", "item2", "item3"];
// readonlyList.push("item4");  // Error: Cannot push to readonly array

// Exercise 3.4
function sumNumbers(numbers: number[]): number {
    return numbers.reduce((sum, num) => sum + num, 0);
}

// Alternative solution:
// function sumNumbers(numbers: number[]): number {
//     let total = 0;
//     for (const num of numbers) {
//         total += num;
//     }
//     return total;
// }

// ============================================================================
// EXERCISE 4: Tuples - SOLUTIONS
// ============================================================================

// Exercise 4.1
let point: [number, number] = [10, 20];

// Exercise 4.2
let userInfo: [string, number, boolean] = ["Alice", 30, true];

// Exercise 4.3
let optionalTuple: [string, number, boolean?] = ["Bob", 25];
// Or with the optional value:
let optionalTupleFull: [string, number, boolean?] = ["Charlie", 35, false];

// Exercise 4.4
let readonlyPoint: readonly [number, number] = [5, 10];
// readonlyPoint[0] = 15;  // Error: Cannot modify readonly tuple

// ============================================================================
// EXERCISE 5: Any, Unknown, and Type Assertions - SOLUTIONS
// ============================================================================

// Exercise 5.1
function processDataSafe(data: unknown): string {
    if (typeof data === "object" && data !== null && "value" in data) {
        const value = (data as { value: unknown }).value;
        if (typeof value === "string") {
            return value.toUpperCase();
        }
    }
    throw new Error("Invalid data: expected object with string 'value' property");
}

// Exercise 5.2
let unknownValue: unknown = "Hello TypeScript";
let strLength: number = (unknownValue as string).length;

// Exercise 5.3
function processUserInput(input: unknown): string {
    if (typeof input === "string") {
        return input.toUpperCase();
    }
    throw new Error("Input must be a string");
}

// ============================================================================
// EXERCISE 6: Practical Applications - SOLUTIONS
// ============================================================================

// Exercise 6.1
type CartItem = [string, number, number];  // [productName, quantity, unitPrice]
let shoppingCart: CartItem[] = [
    ["Apple", 5, 0.50],
    ["Banana", 3, 0.30],
    ["Orange", 2, 0.75]
];

// Exercise 6.2
function calculateCartTotal(cart: CartItem[]): number {
    return cart.reduce((total, item) => {
        const [, quantity, unitPrice] = item;
        return total + (quantity * unitPrice);
    }, 0);
}

// Alternative solution:
// function calculateCartTotal(cart: CartItem[]): number {
//     let total = 0;
//     for (const item of cart) {
//         const [, quantity, unitPrice] = item;
//         total += quantity * unitPrice;
//     }
//     return total;
// }

// Exercise 6.3
interface Config {
    apiUrl: string;
    readonly timeout: number;
    readonly retries: number;
}

// Example usage:
const config: Config = {
    apiUrl: "https://api.example.com",
    timeout: 5000,
    retries: 3
};
// config.timeout = 10000;  // Error: Cannot assign to 'timeout' because it is a read-only property

// Exercise 6.4
function validateConfig(data: unknown): Config {
    if (typeof data === "object" && data !== null) {
        const obj = data as Record<string, unknown>;
        
        if (
            typeof obj.apiUrl === "string" &&
            typeof obj.timeout === "number" &&
            typeof obj.retries === "number"
        ) {
            return {
                apiUrl: obj.apiUrl,
                timeout: obj.timeout,
                retries: obj.retries
            };
        }
    }
    throw new Error("Invalid config: must have apiUrl (string), timeout (number), and retries (number)");
}

// ============================================================================
// EXERCISE 7: Challenge Problems - SOLUTIONS
// ============================================================================

// Challenge 7.1
function filterNumbers(values: unknown[]): number[] {
    return values.filter((value): value is number => typeof value === "number");
}

// Alternative solution without type predicate:
// function filterNumbers(values: unknown[]): number[] {
//     const numbers: number[] = [];
//     for (const value of values) {
//         if (typeof value === "number") {
//             numbers.push(value);
//         }
//     }
//     return numbers;
// }

// Challenge 7.2
type Coordinates2D = [number, number];
type Coordinates3D = [number, number, number];
type Coordinates = Coordinates2D | Coordinates3D;

// Example usage:
let point2D: Coordinates2D = [10, 20];
let point3D: Coordinates3D = [10, 20, 30];
let anyPoint: Coordinates = point2D;  // Can be 2D or 3D

// Challenge 7.3
function safeJsonParse(jsonString: string): unknown {
    try {
        return JSON.parse(jsonString);
    } catch (error) {
        throw new Error(`Failed to parse JSON: ${error instanceof Error ? error.message : String(error)}`);
    }
}

// Example usage:
try {
    const parsed = safeJsonParse('{"name": "Alice", "age": 30}');
    console.log("Parsed successfully:", parsed);
} catch (error) {
    console.error("Parse error:", error);
}

// ============================================================================
// TEST THE SOLUTIONS
// ============================================================================

console.log("=== Testing Solutions ===\n");

// Test Exercise 1
console.log("Exercise 1.1:");
console.log(city, population, isCapital);

console.log("\nExercise 1.2:");
console.log(nullableString);

console.log("\nExercise 1.3:");
logMessage("Hello from solution!");

// Test Exercise 3
console.log("\nExercise 3.4:");
console.log("Sum:", sumNumbers([1, 2, 3, 4, 5])); // Should output: 15

// Test Exercise 4
console.log("\nExercise 4.1:");
console.log("Point:", point);

// Test Exercise 5
console.log("\nExercise 5.2:");
console.log("String length:", strLength); // Should output: 17

console.log("\nExercise 5.3:");
try {
    console.log(processUserInput("hello")); // Should output: "HELLO"
    // processUserInput(123);  // Should throw error
} catch (error) {
    console.error("Error:", error);
}

// Test Exercise 6
console.log("\nExercise 6.2:");
const testCart: CartItem[] = [
    ["Apple", 5, 0.50],
    ["Banana", 3, 0.30]
];
console.log("Cart total:", calculateCartTotal(testCart)); // Should output: 3.4

console.log("\nExercise 6.4:");
try {
    const validConfig = validateConfig({
        apiUrl: "https://api.example.com",
        timeout: 5000,
        retries: 3
    });
    console.log("Valid config:", validConfig);
} catch (error) {
    console.error("Error:", error);
}

// Test Challenge 7
console.log("\nChallenge 7.1:");
const mixedArray: unknown[] = [1, "hello", 2, true, 3, null, 4];
const numbersOnly = filterNumbers(mixedArray);
console.log("Filtered numbers:", numbersOnly); // Should output: [1, 2, 3, 4]

console.log("\nChallenge 7.3:");
try {
    const parsed = safeJsonParse('{"name": "Alice", "age": 30}');
    console.log("Parsed JSON:", parsed);
} catch (error) {
    console.error("Parse error:", error);
}

console.log("\n=== All Solutions Tested ===");

