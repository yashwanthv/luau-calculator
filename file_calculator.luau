-- File-based Calculator for Luau
-- This calculator reads calculations from a file
-- Run with: luau file_calculator.luau

print("=== Luau File-based Calculator ===")
print("Reading calculations from calc_config.txt")
print()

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

-- Try to read from file
local success, file = pcall(io.open, "calc_config.txt", "r")

if success then
    print("Successfully opened calc_config.txt")
    print("Performing calculations from file:")
    print("----------------------------------")
    
    local lineNumber = 1
    for line in file:lines() do
        local op, a, b = line:match("(%w+)%s+(%d+)%s+(%d+)")
        
        if op and a and b then
            a = tonumber(a)
            b = tonumber(b)
            
            local result, error = calculate(op, a, b)
            
            if error then
                print(string.format("%d. %s %s %s: %s", lineNumber, op, a, b, error))
            else
                print(string.format("%d. %s", lineNumber, formatResult(op, a, b, result)))
            end
        else
            print(string.format("%d. Invalid line format: %s", lineNumber, line))
        end
        
        lineNumber = lineNumber + 1
    end
    
    file:close()
else
    print("Could not open calc_config.txt")
    print("Creating sample calculations instead:")
    print("-----------------------------------")
    
    -- Fallback calculations if file can't be read
    local fallbackCalcs = {
        {op = "add", a = 10, b = 5},
        {op = "mul", a = 4, b = 7},
        {op = "div", a = 20, b = 4},
        {op = "pow", a = 2, b = 8}
    }
    
    for i, calc in ipairs(fallbackCalcs) do
        local result, error = calculate(calc.op, calc.a, calc.b)
        
        if error then
            print(string.format("%d. %s %s %s: %s", i, calc.op, calc.a, calc.b, error))
        else
            print(string.format("%d. %s", i, formatResult(calc.op, calc.a, calc.b, result)))
        end
    end
end

print()
print("=== Calculator Complete! ===")
print("To add more calculations, edit calc_config.txt with lines like:")
print("  add 15 3")
print("  mul 6 9")
print("  div 100 5") 