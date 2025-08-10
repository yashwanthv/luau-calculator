-- Working Calculator for Luau
-- This version works around Luau's command line argument limitations
-- Run with: luau working_calculator.luau

print("=== Luau Working Calculator ===")
print("This calculator demonstrates Luau features with predefined calculations")
print()

-- Define some calculations to demonstrate
local calculations = {
    {op = "add", a = 10, b = 5, desc = "Addition"},
    {op = "sub", a = 15, b = 7, desc = "Subtraction"},
    {op = "mul", a = 4, b = 6, desc = "Multiplication"},
    {op = "div", a = 20, b = 4, desc = "Division"},
    {op = "pow", a = 2, b = 8, desc = "Power"},
    {op = "mod", a = 17, b = 5, desc = "Modulo"}
}

local function calculate(op, a, b)
    if op == "add" then
        return a + b
    elseif op == "sub" then
        return a - b
    elseif op == "mul" then
        return a * b
    elseif op == "div" then
        if b == 0 then
            return nil, "Error: Division by zero!"
        end
        return a / b
    elseif op == "pow" then
        return a ^ b
    elseif op == "mod" then
        if b == 0 then
            return nil, "Error: Modulo by zero!"
        end
        return a % b
    else
        return nil, "Unknown operation: " .. op
    end
end

local function formatResult(op, a, b, result)
    local opSymbols = {
        add = "+",
        sub = "-",
        mul = "*",
        div = "/",
        pow = "^",
        mod = "%"
    }
    
    local symbol = opSymbols[op] or op
    return string.format("%.2f %s %.2f = %.2f", a, symbol, b, result)
end

-- Perform all calculations
print("Performing calculations:")
print("------------------------")
for i, calc in ipairs(calculations) do
    local result, error = calculate(calc.op, calc.a, calc.b)
    
    if error then
        print(string.format("%d. %s: %s", i, calc.desc, error))
    else
        print(string.format("%d. %s: %s", i, calc.desc, formatResult(calc.op, calc.a, calc.b, result)))
    end
end

print()
print("=== Additional Luau Features Demo ===")

-- Demonstrate more Luau features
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

print("Factorial of 6: " .. factorial(6))
print("Fibonacci(10): " .. fibonacci(10))

-- Table operations
local mathConstants = {
    pi = 3.14159,
    e = 2.71828,
    phi = 1.61803
}

print("\nMathematical Constants:")
for name, value in pairs(mathConstants) do
    print(string.format("  %s = %.5f", name, value))
end

-- String operations
local message = "Luau is awesome!"
print("\nString Operations:")
print("  Original: " .. message)
print("  Length: " .. #message)
print("  Upper: " .. string.upper(message))
print("  Lower: " .. string.lower(message))

print("\n=== Calculator Complete! ===")
print("This demonstrates that Luau is working correctly!")
print("You can modify the calculations array to try different numbers and operations.") 