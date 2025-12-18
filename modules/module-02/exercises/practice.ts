/**
 * Module 2: Basic Types and Type Annotations - Practice Problems
 * 
 * Additional practice problems to reinforce your understanding.
 * These are open-ended problems - there are multiple correct solutions.
 */

// ============================================================================
// PRACTICE 1: Type Safety
// ============================================================================

/**
 * Problem 1.1: Fix the type errors in the following code
 * Make all variables properly typed
 */

// Fix these:
// let value1 = "Hello";
// value1 = 42;  // Should cause an error

// let value2;
// value2 = "test";
// value2 = 123;  // Should cause an error

// let value3: any = "test";
// value3.foo.bar.baz();  // Should cause an error

/**
 * Problem 1.2: Convert this function to use proper types
 * Replace 'any' with appropriate types
 */

function processUser(user: any): string {
    return user.name.toUpperCase();
}

// TODO: Refactor to use proper types

// ============================================================================
// PRACTICE 2: Arrays and Type Safety
// ============================================================================

/**
 * Problem 2.1: Create a function that filters an array of mixed types
 * Return only the strings from the array
 * Use proper type guards
 */

// TODO: Implement filterStrings function
// function filterStrings(items: unknown[]): string[] {
//     // Your implementation
// }

/**
 * Problem 2.2: Create a function that safely gets an array element
 * Return undefined if index is out of bounds
 * Use proper return type (union type)
 */

// TODO: Implement safeGet function
// function safeGet<T>(array: T[], index: number): T | undefined {
//     // Your implementation
// }

// ============================================================================
// PRACTICE 3: Tuples in Practice
// ============================================================================

/**
 * Problem 3.1: Create a function that swaps tuple elements
 * [string, number] should become [number, string]
 */

// TODO: Implement swapTuple function
// function swapTuple(tuple: [string, number]): [number, string] {
//     // Your implementation
// }

/**
 * Problem 3.2: Create a function that converts a tuple to an object
 * [string, number, boolean] -> { name: string, age: number, active: boolean }
 */

// TODO: Implement tupleToObject function
// function tupleToObject(tuple: [string, number, boolean]): { name: string; age: number; active: boolean } {
//     // Your implementation
// }

// ============================================================================
// PRACTICE 4: Unknown Type Handling
// ============================================================================

/**
 * Problem 4.1: Create a type guard function
 * Check if an unknown value is a number
 */

// TODO: Implement isNumber type guard
// function isNumber(value: unknown): value is number {
//     // Your implementation
// }

/**
 * Problem 4.2: Create a function that safely converts unknown to string
 * Handle different input types (number, boolean, string, object)
 */

// TODO: Implement safeToString function
// function safeToString(value: unknown): string {
//     // Your implementation
//     // number -> string representation
//     // boolean -> "true" or "false"
//     // string -> return as is
//     // object -> JSON.stringify
//     // other -> "unknown"
// }

// ============================================================================
// PRACTICE 5: Real-World Scenarios
// ============================================================================

/**
 * Problem 5.1: API Response Handler
 * Create a function that processes an unknown API response
 * The response might be: { success: true, data: T } or { success: false, error: string }
 * Use proper type checking and return appropriate types
 */

// TODO: Define types and implement function
// type ApiSuccessResponse<T> = 
// type ApiErrorResponse = 
// type ApiResponse<T> = 

// function handleApiResponse<T>(response: unknown): T | never {
//     // Your implementation
// }

/**
 * Problem 5.2: Configuration Validator
 * Create a function that validates a configuration object
 * Required fields: host (string), port (number), ssl (boolean)
 * Optional fields: timeout (number)
 * Return a properly typed config object or throw an error
 */

// TODO: Define interface and implement function
// interface ServerConfig {
//     // Your interface definition
// }

// function validateServerConfig(data: unknown): ServerConfig {
//     // Your implementation
// }

/**
 * Problem 5.3: Data Transformer
 * Create a function that transforms an array of unknown data
 * into an array of typed objects
 * Each object should have: id (number), name (string), active (boolean)
 * Skip invalid entries and log warnings
 */

// TODO: Define type and implement function
// type DataItem = 

// function transformData(data: unknown[]): DataItem[] {
//     // Your implementation
// }

// ============================================================================
// PRACTICE 6: Advanced Type Manipulation
// ============================================================================

/**
 * Problem 6.1: Create a type that represents a non-empty array
 * Hint: Use a tuple with at least one element and rest elements
 */

// TODO: Define NonEmptyArray type
// type NonEmptyArray<T> = 

/**
 * Problem 6.2: Create a function that ensures an array is not empty
 * Throw an error if the array is empty
 * Use a type predicate to narrow the type
 */

// TODO: Implement ensureNonEmpty function
// function ensureNonEmpty<T>(array: T[]): asserts array is NonEmptyArray<T> {
//     // Your implementation
// }

/**
 * Problem 6.3: Create a type-safe function that gets the first element
 * of a non-empty array without needing a check
 */

// TODO: Implement getFirst function
// function getFirst<T>(array: NonEmptyArray<T>): T {
//     // Your implementation
// }

// ============================================================================
// TEST YOUR SOLUTIONS
// ============================================================================

console.log("=== Practice Problems ===");
console.log("Complete the functions above and test them here");

// Example test structure:
// try {
//     const result = yourFunction(testData);
//     console.log("Success:", result);
// } catch (error) {
//     console.error("Error:", error);
// }

console.log("\n=== Practice Complete ===");

