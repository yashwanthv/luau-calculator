-- Enhanced Simple Calculator App in Luau
-- This version demonstrates Luau's module system and configuration management

-- Import the configuration module
local Config = require("config")

local function displayMenu()
    print("=== " .. Config.APP_NAME .. " ===")
    print("1. Addition")
    print("2. Subtraction") 
    print("3. Multiplication")
    print("4. Division")
    print("5. Show App Info")
    print("6. Exit")
    print("========================")
end

local function getNumber(prompt)
    print(prompt .. ": ")
    local input = read()
    local num = tonumber(input)
    
    -- Use configuration validation
    if num and Config.isValidNumber(num) then
        return num
    else
        print(string.format("Invalid number! Please enter a number between %d and %d", 
            Config.MIN_NUMBER, Config.MAX_NUMBER))
        return nil
    end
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
        print(string.format("%s + %s = %s", 
            Config.formatNumber(a), 
            Config.formatNumber(b), 
            Config.formatNumber(result)))
    elseif operation == 2 then
        result = subtract(a, b)
        print(string.format("%s - %s = %s", 
            Config.formatNumber(a), 
            Config.formatNumber(b), 
            Config.formatNumber(result)))
    elseif operation == 3 then
        result = multiply(a, b)
        print(string.format("%s * %s = %s", 
            Config.formatNumber(a), 
            Config.formatNumber(b), 
            Config.formatNumber(result)))
    elseif operation == 4 then
        result, error = divide(a, b)
        if error then
            print(error)
        else
            print(string.format("%s / %s = %s", 
                Config.formatNumber(a), 
                Config.formatNumber(b), 
                Config.formatNumber(result)))
        end
    end
end

-- Main program loop
local running = true

if Config.SHOW_WELCOME_MESSAGE then
    print("Welcome to the " .. Config.APP_NAME .. "!")
    print("This app is written in Luau language.")
    print("Version: " .. Config.VERSION)
    print()
end

while running do
    displayMenu()
    local choice = getNumber("Enter your choice (1-6)")
    
    if choice == 6 then
        running = false
        print("Thank you for using the calculator!")
    elseif choice == 5 then
        print(Config.getAppInfo())
        if Config.SHOW_DEBUG_INFO then
            print("Debug: Decimal places set to " .. Config.DECIMAL_PLACES)
            print("Debug: Number range: " .. Config.MIN_NUMBER .. " to " .. Config.MAX_NUMBER)
        end
    elseif choice >= 1 and choice <= 4 then
        local num1 = getNumber("Enter first number")
        local num2 = getNumber("Enter second number")
        
        if num1 and num2 then
            performCalculation(choice, num1, num2)
        end
    else
        print("Invalid choice! Please enter a number between 1 and 6.")
    end
    
    print() -- Empty line for better readability
end 