/**
 * Module 2: Basic Types and Type Annotations - Exercises
 * 
 * Complete the exercises below. Uncomment and fix any code that has errors.
 * Check your solutions against module-02-solutions.ts when you're done.
 */

// ============================================================================
// EXERCISE 1: Primitive Types
// ============================================================================

/**
 * Exercise 1.1: Create variables with the following types and values:
 * - A string variable named 'city' with value "New York"
 * - A number variable named 'population' with value 8336817
 * - A boolean variable named 'isCapital' with value false
 */

// TODO: Write your code here
let city: string = "New York";
let population: number = 8336817;
let isCapital: boolean = false;

/**
 * Exercise 1.2: Create a variable that can be either a string or null
 * Initialize it as null, then assign it a string value
 */

// TODO: Write your code here
let nullableString: string | null = null;
nullableString = "Hello World";

/**
 * Exercise 1.3: Create a function that returns void
 * The function should log a message to the console
 */

// TODO: Write your code here
function logMessage(message: string): void {
    console.log(message);
}

// ============================================================================
// EXERCISE 2: Type Annotations and Inference
// ============================================================================

/**
 * Exercise 2.1: Use explicit type annotations for these variables:
 */

// TODO: Add explicit types
let productName: string = "Laptop";
let productPrice: number = 999.99;
let inStock: boolean = true;

/**
 * Exercise 2.2: Use type inference (remove explicit types) where appropriate
 * Keep explicit types only where necessary
 */

// TODO: Refactor these to use inference where possible
let userId = 12345;
let userName = "john_doe";
let userData: string | number = "test";  // This one should stay explicit
userData = 42;

// ============================================================================
// EXERCISE 3: Arrays
// ============================================================================

/**
 * Exercise 3.1: Create an array of strings containing your favorite colors
 * Use the type[] syntax
 */

// TODO: Write your code here
// let favoriteColors: 

/**
 * Exercise 3.2: Create an array of numbers using the Array<type> syntax
 * Add the numbers 1 through 5
 */

// TODO: Write your code here
// let numbers: 

/**
 * Exercise 3.3: Create a readonly array of strings
 * Try to add an item to it (it should cause an error - that's expected!)
 */

// TODO: Write your code here
// let readonlyList: 

/**
 * Exercise 3.4: Write a function that takes an array of numbers and returns the sum
 * Use proper type annotations
 */

// TODO: Write your code here
// function sumNumbers(numbers: ):  {
//     // Your implementation
// }

// ============================================================================
// EXERCISE 4: Tuples
// ============================================================================

/**
 * Exercise 4.1: Create a tuple representing a point in 2D space [x, y]
 * Initialize it with values [10, 20]
 */

// TODO: Write your code here
// let point: 

/**
 * Exercise 4.2: Create a tuple for user info: [name, age, isActive]
 * Initialize it with appropriate values
 */

// TODO: Write your code here
// let userInfo: 

/**
 * Exercise 4.3: Create a tuple with an optional third element
 * The tuple should be [string, number, boolean?]
 */

// TODO: Write your code here
// let optionalTuple: 

/**
 * Exercise 4.4: Create a readonly tuple
 * Try to modify it (it should cause an error - that's expected!)
 */

// TODO: Write your code here
// let readonlyPoint: 

// ============================================================================
// EXERCISE 5: Any, Unknown, and Type Assertions
// ============================================================================

/**
 * Exercise 5.1: Convert the 'any' type to 'unknown' and add proper type checking
 * Fix the function to safely handle the unknown type
 */

function processData(data: any): string {
    return data.value.toUpperCase();  // Unsafe!
}

// TODO: Refactor to use 'unknown' with proper type checking
// function processDataSafe(data: unknown): string {
//     // Your implementation with type checking
// }

/**
 * Exercise 5.2: Use type assertion to convert an unknown value to a string
 * Then get its length
 */

// TODO: Write your code here
// let unknownValue: unknown = "Hello TypeScript";
// let strLength: number = 

/**
 * Exercise 5.3: Write a function that safely processes unknown user input
 * Check if it's a string, and if so, return it in uppercase
 * Otherwise, throw an error
 */

// TODO: Write your code here
// function processUserInput(input: unknown): string {
//     // Your implementation
// }

// ============================================================================
// EXERCISE 6: Practical Applications
// ============================================================================

/**
 * Exercise 6.1: Create a type-safe shopping cart item
 * Each item should be a tuple: [productName, quantity, unitPrice]
 * Create an array of cart items
 */

// TODO: Write your code here
// type CartItem = 
// let shoppingCart: 

/**
 * Exercise 6.2: Write a function to calculate the total price of the cart
 * The function should take an array of CartItem tuples and return a number
 */

// TODO: Write your code here
// function calculateCartTotal(cart: ):  {
//     // Your implementation
// }

/**
 * Exercise 6.3: Create a configuration object type
 * It should have: apiUrl (string), timeout (number), retries (number)
 * Make timeout and retries readonly in the type definition
 */

// TODO: Write your code here
// interface Config {
//     // Your interface definition
// }

/**
 * Exercise 6.4: Write a function that validates unknown configuration data
 * Check if it has the required properties with correct types
 * Return a properly typed Config object or throw an error
 */

// TODO: Write your code here
// function validateConfig(data: unknown): Config {
//     // Your implementation with type checking
// }

// ============================================================================
// EXERCISE 7: Challenge Problems
// ============================================================================

/**
 * Challenge 7.1: Create a type-safe function that processes an array of mixed types
 * The function should:
 * - Accept an array of unknown values
 * - Filter out only the numbers
 * - Return an array of numbers
 * - Use proper type guards
 */

// TODO: Write your code here
// function filterNumbers(values: unknown[]): number[] {
//     // Your implementation
// }

/**
 * Challenge 7.2: Create a generic tuple type that can represent coordinates
 * in 2D [x, y] or 3D [x, y, z] space
 * Use a union type for the tuple
 */

// TODO: Write your code here
// type Coordinates2D = 
// type Coordinates3D = 
// type Coordinates = 

/**
 * Challenge 7.3: Write a function that safely parses JSON and returns a typed result
 * The function should:
 * - Accept a string
 * - Parse it as JSON
 * - Return unknown (not any!)
 * - Handle parsing errors
 */

// TODO: Write your code here
// function safeJsonParse(jsonString: string): unknown {
//     // Your implementation
// }

// ============================================================================
// TEST YOUR CODE
// ============================================================================

// Uncomment these to test your solutions:

// console.log("Exercise 1.1:");
// console.log(city, population, isCapital);

// console.log("\nExercise 1.2:");
// console.log(nullableString);

// console.log("\nExercise 1.3:");
// logMessage("Hello from exercise!");

// console.log("\nExercise 3.4:");
// console.log(sumNumbers([1, 2, 3, 4, 5])); // Should output: 15

// console.log("\nExercise 4.1:");
// console.log(point);

// console.log("\nExercise 5.2:");
// console.log(strLength); // Should output: 17

// console.log("\nExercise 6.2:");
// const testCart: CartItem[] = [
//     ["Apple", 5, 0.50],
//     ["Banana", 3, 0.30]
// ];
// console.log(calculateCartTotal(testCart)); // Should output: 3.4

console.log("\n=== Exercises Complete ===");
console.log("Check your solutions against module-02-solutions.ts");

