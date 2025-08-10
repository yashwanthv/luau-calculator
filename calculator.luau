-- Simple Calculator for Luau
-- Usage: luau calculator.luau <operation> <num1> <num2>
-- Example: luau calculator.luau add 5 3

-- Get command line arguments (Luau compatible)
local args = {...}
local operation = args[1] or "help"
local num1 = tonumber(args[2])
local num2 = tonumber(args[3])

local function showHelp()
    print("=== Luau Calculator ===")
    print("Usage: luau calculator.luau <operation> <num1> <num2>")
    print()
    print("Operations:")
    print("  add      - Addition")
    print("  sub      - Subtraction")
    print("  mul      - Multiplication")
    print("  div      - Division")
    print("  pow      - Power")
    print("  mod      - Modulo")
    print("  help     - Show this help")
    print()
    print("Examples:")
    print("  luau calculator.luau add 5 3")
    print("  luau calculator.luau mul 4 7")
    print("  luau calculator.luau div 10 2")
    print()
end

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

-- Main execution
if operation == "help" then
    showHelp()
elseif not num1 or not num2 then
    print("Error: Please provide two valid numbers!")
    print("Use 'luau calculator.luau help' for usage information.")
else
    local result, error = calculate(operation, num1, num2)
    
    if error then
        print(error)
    else
        print(string.format("%.2f %s %.2f = %.2f", num1, operation, num2, result))
    end
end 