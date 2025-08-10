-- Simple Calculator App in Luau
-- This is a basic calculator that demonstrates Luau language features

local function displayMenu()
    print("=== Simple Calculator ===")
    print("1. Addition")
    print("2. Subtraction") 
    print("3. Multiplication")
    print("4. Division")
    print("5. Exit")
    print("========================")
end

local function getNumber(prompt)
    print(prompt .. ": ")
    local input = read()
    return tonumber(input)
end

local function add(a, b)
    return a + b
end

local function subtract(a, b)
    return a - b
end

local function multiply(a, b)
    return a * b
end

local function divide(a, b)
    if b == 0 then
        return nil, "Error: Division by zero!"
    end
    return a / b
end

local function performCalculation(operation, a, b)
    local result, error
    
    if operation == 1 then
        result = add(a, b)
        print(string.format("%.2f + %.2f = %.2f", a, b, result))
    elseif operation == 2 then
        result = subtract(a, b)
        print(string.format("%.2f - %.2f = %.2f", a, b, result))
    elseif operation == 3 then
        result = multiply(a, b)
        print(string.format("%.2f * %.2f = %.2f", a, b, result))
    elseif operation == 4 then
        result, error = divide(a, b)
        if error then
            print(error)
        else
            print(string.format("%.2f / %.2f = %.2f", a, b, result))
        end
    end
end

-- Main program loop
local running = true

print("Welcome to the Simple Calculator!")
print("This app is written in Luau language.")

while running do
    displayMenu()
    local choice = getNumber("Enter your choice (1-5)")
    
    if choice == 5 then
        running = false
        print("Thank you for using the calculator!")
    elseif choice >= 1 and choice <= 4 then
        local num1 = getNumber("Enter first number")
        local num2 = getNumber("Enter second number")
        
        if num1 and num2 then
            performCalculation(choice, num1, num2)
        else
            print("Invalid input! Please enter valid numbers.")
        end
    else
        print("Invalid choice! Please enter a number between 1 and 5.")
    end
    
    print() -- Empty line for better readability
end 