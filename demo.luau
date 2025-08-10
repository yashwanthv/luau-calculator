-- Luau Language Demo Script
-- This script demonstrates various Luau language features

print("=== Luau Language Demo ===")
print()

-- 1. Basic Variables and Types
print("1. Variables and Types:")
local name = "Luau"
local version = 1.0
local isAwesome = true
local pi = 3.14159

print("   Language: " .. name)
print("   Version: " .. version)
print("   Is Awesome: " .. tostring(isAwesome))
print("   Pi: " .. pi)
print()

-- 2. String Operations
print("2. String Operations:")
local greeting = "Hello"
local language = "Luau"
local message = greeting .. " " .. language .. "!"

print("   Original: " .. greeting .. " " .. language)
print("   Concatenated: " .. message)
print("   Length: " .. #message)
print("   Upper: " .. string.upper(message))
print("   Lower: " .. string.lower(message))
print()

-- 3. Math Operations
print("3. Math Operations:")
local a = 10
local b = 3

print("   a = " .. a .. ", b = " .. b)
print("   Addition: " .. a .. " + " .. b .. " = " .. (a + b))
print("   Subtraction: " .. a .. " - " .. b .. " = " .. (a - b))
print("   Multiplication: " .. a .. " * " .. b .. " = " .. (a * b))
print("   Division: " .. a .. " / " .. b .. " = " .. (a / b))
print("   Modulo: " .. a .. " % " .. b .. " = " .. (a % b))
print("   Power: " .. a .. " ^ " .. b .. " = " .. (a ^ b))
print()

-- 4. Control Structures
print("4. Control Structures:")
local score = 85

if score >= 90 then
    print("   Grade: A")
elseif score >= 80 then
    print("   Grade: B")
elseif score >= 70 then
    print("   Grade: C")
elseif score >= 60 then
    print("   Grade: D")
else
    print("   Grade: F")
end

-- For loop
print("   Counting from 1 to 5:")
for i = 1, 5 do
    print("     " .. i)
end

-- While loop
print("   Counting down from 3:")
local count = 3
while count > 0 do
    print("     " .. count)
    count = count - 1
end
print()

-- 5. Functions
print("5. Functions:")
local function factorial(n)
    if n <= 1 then
        return 1
    else
        return n * factorial(n - 1)
    end
end

local function fibonacci(n)
    if n <= 1 then
        return n
    else
        return fibonacci(n - 1) + fibonacci(n - 2)
    end
end

print("   Factorial of 5: " .. factorial(5))
print("   Fibonacci(8): " .. fibonacci(8))
print()

-- 6. Tables (Arrays and Dictionaries)
print("6. Tables:")
local fruits = {"apple", "banana", "orange", "grape"}
local person = {
    name = "John",
    age = 25,
    city = "New York"
}

print("   Fruits array:")
for i, fruit in ipairs(fruits) do
    print("     " .. i .. ". " .. fruit)
end

print("   Person info:")
print("     Name: " .. person.name)
print("     Age: " .. person.age)
print("     City: " .. person.city)
print()

-- 7. Error Handling
print("7. Error Handling:")
local function safeDivide(a, b)
    if b == 0 then
        return nil, "Division by zero error"
    end
    return a / b
end

local result, error = safeDivide(10, 2)
if result then
    print("   10 / 2 = " .. result)
else
    print("   Error: " .. error)
end

result, error = safeDivide(10, 0)
if result then
    print("   10 / 0 = " .. result)
else
    print("   Error: " .. error)
end
print()

-- 8. String Formatting
print("8. String Formatting:")
local name = "Alice"
local age = 30
local height = 165.5

local formatted = string.format("Name: %s, Age: %d, Height: %.1f cm", name, age, height)
print("   " .. formatted)
print()

-- 9. Math Functions
print("9. Math Functions:")
local number = -15.7
print("   Number: " .. number)
print("   Absolute: " .. math.abs(number))
print("   Floor: " .. math.floor(number))
print("   Ceiling: " .. math.ceil(number))
print("   Square Root of 16: " .. math.sqrt(16))
print("   Random (1-10): " .. math.random(1, 10))
print()

-- 10. Conclusion
print("=== Demo Complete! ===")
print("This demonstrates many key features of the Luau language:")
print("- Variables and data types")
print("- String manipulation")
print("- Mathematical operations")
print("- Control structures (if, for, while)")
print("- Functions and recursion")
print("- Tables (arrays and dictionaries)")
print("- Error handling")
print("- String formatting")
print("- Math library functions")
print()
print("Luau is a powerful scripting language derived from Lua!")
print("It's commonly used in Roblox development and other applications.") 