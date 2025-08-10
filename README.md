# Simple Luau Applications

This project contains several simple applications written in the Luau programming language. Luau is a scripting language derived from Lua, commonly used in Roblox development.

## ⚠️ Important Note About Command Line Arguments

**The `luau calculator.luau add 10 5` command doesn't work** because Luau interprets command line arguments as file paths instead of arguments. This is a known limitation of Luau's argument handling.

## What's Included

### 1. `demo.luau` - Language Feature Demo ✅ **WORKING**
A comprehensive demonstration of Luau language features including:
- Variables and data types
- String manipulation
- Mathematical operations
- Control structures (if, for, while)
- Functions and recursion
- Tables (arrays and dictionaries)
- Error handling
- String formatting
- Math library functions

**Run with:**
```bash
luau demo.luau
```

### 2. `simple_calc.luau` - Working Calculator ✅ **WORKING**
A calculator that performs predefined calculations and demonstrates Luau features without requiring command line arguments.

**Run with:**
```bash
luau simple_calc.luau
```

**What it does:**
- Performs addition: 10 + 5 = 15
- Performs multiplication: 4 × 6 = 24
- Performs division: 20 ÷ 4 = 5
- And more calculations...
- Demonstrates additional Luau features like factorial, fibonacci, string operations

### 3. `working_calculator.luau` - Alternative Calculator ✅ **WORKING**
Another working calculator with predefined calculations.

**Run with:**
```bash
luau working_calculator.luau
```

### 4. `test.luau` - Basic Test Script ✅ **WORKING**
A simple test script to verify Luau functionality.

**Run with:**
```bash
luau test.luau
```

### 5. `config.luau` - Configuration Module
A configuration module demonstrating Luau's module system and configuration management.

### 6. `calculator.luau` - Command Line Calculator ❌ **NOT WORKING**
This file demonstrates the command line argument approach, but it doesn't work due to Luau's argument handling limitations.

### 7. `main.luau` & `main_enhanced.luau` - Interactive Calculator Examples ❌ **NOT WORKING**
These files demonstrate more complex applications but require interactive input which doesn't work in Luau.

## Quick Start

1. **Test basic functionality:**
   ```bash
   luau test.luau
   ```

2. **See Luau features in action:**
   ```bash
   luau demo.luau
   ```

3. **Try the working calculator:**
   ```bash
   luau simple_calc.luau
   ```

## Why Command Line Arguments Don't Work

When you run `luau calculator.luau add 10 5`, Luau tries to:
1. Open a file called "add" (which doesn't exist)
2. Open a file called "10" (which doesn't exist)  
3. Open a file called "5" (which doesn't exist)

This results in the error: `Error opening ./add`, `Error opening ./10`, `Error opening ./5`

## Working Solutions

### Solution 1: Use the Working Calculators
```bash
luau simple_calc.luau      # Shows predefined calculations
luau working_calculator.luau # Alternative working calculator
```

### Solution 2: Modify the Code
To try different calculations, edit the `calculations` table in `simple_calc.luau`:

```lua
local calculations = {
    {op = "add", a = 25, b = 15, desc = "Addition"},  -- Change these numbers
    {op = "mul", a = 8, b = 9, desc = "Multiplication"}, -- And these
    -- Add more calculations here
}
```

### Solution 3: Use Roblox Studio
Copy any `.luau` file into Roblox Studio and run it there, where you can modify variables interactively.

## Prerequisites

You need a Luau interpreter. You have several options:

### Option 1: Use the Luau Interpreter (Recommended)
If you have Luau installed via Homebrew:
```bash
brew install luau
```

### Option 2: Use Roblox Studio
1. Open Roblox Studio
2. Create a new script
3. Copy the contents of any `.luau` file into the script
4. Run the script in the output window

### Option 3: Use a Standard Lua Interpreter
Since Luau is based on Lua, you can also run these with a standard Lua interpreter:
```bash
lua demo.luau
```

## Luau Language Features Demonstrated

- **Functions**: Local function definitions and calls
- **Control Structures**: If-elseif-else statements, for/while loops
- **Input/Output**: Console output with `print()`
- **String Manipulation**: String concatenation and formatting
- **Error Handling**: Basic error checking and handling
- **Type Conversion**: Using `tonumber()` for input validation
- **Tables**: Arrays and dictionaries
- **Math Operations**: All basic arithmetic and math library functions
- **Modules**: Configuration management and module system

## File Structure

```
luau-simple-app/
├── demo.luau              # Language feature demonstration ✅ WORKING
├── simple_calc.luau       # Working calculator ✅ WORKING
├── working_calculator.luau # Alternative calculator ✅ WORKING
├── test.luau              # Basic test script ✅ WORKING
├── config.luau            # Configuration module
├── calculator.luau        # Command line calculator ❌ NOT WORKING
├── main.luau              # Basic calculator ❌ NOT WORKING
├── main_enhanced.luau     # Enhanced calculator ❌ NOT WORKING
├── calc_config.txt        # Configuration file for file-based calculator
├── file_calculator.luau   # File-based calculator ❌ NOT WORKING
└── README.md              # This file
```

## Learning Luau

If you're new to Luau, start with these working files:
1. **`test.luau`** - Basic functionality test
2. **`demo.luau`** - Comprehensive language features
3. **`simple_calc.luau`** - Working calculator with examples

The code is heavily commented to explain each concept.

## Troubleshooting

- **"Error opening ./filename"**: This happens when Luau tries to interpret command line arguments as file paths. Use the working files instead.
- **Interactive input issues**: Some Luau environments don't support interactive input. Use the working calculators instead.
- **Module loading**: The `config.luau` module works best in environments that support Luau's module system.
- **File I/O issues**: The `io` library may not be available in all Luau environments.

## Next Steps

Once you're comfortable with the basics:
1. Modify the calculations in `simple_calc.luau` to try different numbers
2. Create your own Luau scripts
3. Explore Roblox development with Luau
4. Learn about Luau's advanced features like type checking

## Summary

- ✅ **Working files**: `demo.luau`, `simple_calc.luau`, `working_calculator.luau`, `test.luau`
- ❌ **Non-working files**: `calculator.luau`, `main.luau`, `main_enhanced.luau`, `file_calculator.luau`

Use the working files to learn and experiment with Luau! 