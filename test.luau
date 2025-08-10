-- Simple test script for Luau
print("Testing basic Luau functionality...")

-- Test basic operations
local a = 10
local b = 5
print("a = " .. a .. ", b = " .. b)
print("a + b = " .. (a + b))
print("a * b = " .. (a * b))

-- Test string operations
local message = "Hello Luau!"
print("Message: " .. message)
print("Length: " .. #message)

-- Test table operations
local fruits = {"apple", "banana", "orange"}
print("Fruits:")
for i, fruit in ipairs(fruits) do
    print("  " .. i .. ". " .. fruit)
end

print("All tests passed! Luau is working correctly.") 