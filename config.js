module.exports = {
    // Server configuration
    PORT: process.env.PORT || 3000,
    HOST: process.env.HOST || 'localhost',
    
    // Luau configuration
    LUAU_COMMAND: process.env.LUAU_COMMAND || 'luau',
    LUAU_TIMEOUT: parseInt(process.env.LUAU_TIMEOUT) || 30000,
    LUAU_MAX_OUTPUT_SIZE: parseInt(process.env.LUAU_MAX_OUTPUT_SIZE) || 1024 * 1024, // 1MB
    
    // Security configuration
    MAX_REQUEST_SIZE: process.env.MAX_REQUEST_SIZE || '10mb',
    RATE_LIMIT_WINDOW: parseInt(process.env.RATE_LIMIT_WINDOW) || 15 * 60 * 1000, // 15 minutes
    RATE_LIMIT_MAX_REQUESTS: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
    
    // Logging configuration
    LOG_LEVEL: process.env.LOG_LEVEL || 'info',
    LOG_FORMAT: process.env.LOG_FORMAT || 'combined',
    
    // Development configuration
    NODE_ENV: process.env.NODE_ENV || 'development',
    DEBUG: process.env.DEBUG === 'true',
    
    // File system configuration
    MAX_SCRIPT_SIZE: parseInt(process.env.MAX_SCRIPT_SIZE) || 1024 * 1024, // 1MB
    ALLOWED_SCRIPT_EXTENSIONS: ['.luau', '.lua'],
    
    // API configuration
    API_VERSION: 'v1',
    API_PREFIX: '/api',
    
    // CORS configuration
    CORS_ORIGIN: process.env.CORS_ORIGIN || '*',
    CORS_METHODS: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    CORS_ALLOWED_HEADERS: ['Content-Type', 'Authorization', 'X-Requested-With'],
    
    // Health check configuration
    HEALTH_CHECK_INTERVAL: parseInt(process.env.HEALTH_CHECK_INTERVAL) || 30000, // 30 seconds
    
    // Script execution configuration
    MAX_CONCURRENT_SCRIPTS: parseInt(process.env.MAX_CONCURRENT_SCRIPTS) || 5,
    SCRIPT_EXECUTION_TIMEOUT: parseInt(process.env.SCRIPT_EXECUTION_TIMEOUT) || 30000, // 30 seconds
    
    // Error handling configuration
    SHOW_ERROR_DETAILS: process.env.NODE_ENV === 'development',
    MAX_ERROR_LOG_SIZE: parseInt(process.env.MAX_ERROR_LOG_SIZE) || 1000,
    
    // Performance configuration
    COMPRESSION_ENABLED: process.env.COMPRESSION_ENABLED !== 'false',
    CACHE_CONTROL_MAX_AGE: parseInt(process.env.CACHE_CONTROL_MAX_AGE) || 3600, // 1 hour
    
    // Monitoring configuration
    ENABLE_METRICS: process.env.ENABLE_METRICS === 'true',
    METRICS_PORT: parseInt(process.env.METRICS_PORT) || 9090,
    
    // Database configuration (for future use)
    DATABASE_URL: process.env.DATABASE_URL,
    DATABASE_POOL_SIZE: parseInt(process.env.DATABASE_POOL_SIZE) || 10,
    
    // Redis configuration (for future use)
    REDIS_URL: process.env.REDIS_URL,
    REDIS_TTL: parseInt(process.env.REDIS_TTL) || 3600, // 1 hour
    
    // Email configuration (for future use)
    SMTP_HOST: process.env.SMTP_HOST,
    SMTP_PORT: parseInt(process.env.SMTP_PORT) || 587,
    SMTP_USER: process.env.SMTP_USER,
    SMTP_PASS: process.env.SMTP_PASS,
    
    // External services configuration
    EXTERNAL_API_TIMEOUT: parseInt(process.env.EXTERNAL_API_TIMEOUT) || 10000, // 10 seconds
    EXTERNAL_API_RETRY_ATTEMPTS: parseInt(process.env.EXTERNAL_API_RETRY_ATTEMPTS) || 3,
    
    // Feature flags
    FEATURES: {
        SCRIPT_VALIDATION: process.env.ENABLE_SCRIPT_VALIDATION !== 'false',
        SCRIPT_CACHING: process.env.ENABLE_SCRIPT_CACHING !== 'false',
        REAL_TIME_EXECUTION: process.env.ENABLE_REAL_TIME_EXECUTION !== 'false',
        SCRIPT_ANALYTICS: process.env.ENABLE_SCRIPT_ANALYTICS === 'true',
        MULTI_TENANCY: process.env.ENABLE_MULTI_TENANCY === 'true'
    }
}; 