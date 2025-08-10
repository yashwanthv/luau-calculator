-- Configuration file for the Simple Calculator App
-- This demonstrates Luau's module system and configuration management

local Config = {}

-- App settings
Config.APP_NAME = "Simple Calculator"
Config.VERSION = "1.0.0"
Config.AUTHOR = "Your Name"

-- Calculator settings
Config.DECIMAL_PLACES = 2
Config.MAX_NUMBER = 999999
Config.MIN_NUMBER = -999999

-- Display settings
Config.SHOW_WELCOME_MESSAGE = true
Config.SHOW_DEBUG_INFO = false

-- Function to validate number range
function Config.isValidNumber(num)
    if type(num) ~= "number" then
        return false
    end
    
    if num < Config.MIN_NUMBER or num > Config.MAX_NUMBER then
        return false
    end
    
    return true
end

-- Function to format numbers according to decimal places setting
function Config.formatNumber(num)
    return string.format("%." .. Config.DECIMAL_PLACES .. "f", num)
end

-- Function to get app info
function Config.getAppInfo()
    return string.format("%s v%s by %s", 
        Config.APP_NAME, 
        Config.VERSION, 
        Config.AUTHOR)
end

return Config 