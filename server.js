const express = require('express');
const path = require('path');
const { LuauService } = require('./services/luauService');
const { errorHandler } = require('./middleware/errorHandler');
const { logger } = require('./utils/logger');
const config = require('./config');

class LuauServer {
    constructor() {
        this.app = express();
        this.luauService = new LuauService();
        this.port = process.env.PORT || config.PORT;
        
        this.setupMiddleware();
        this.setupRoutes();
        this.setupErrorHandling();
    }

    setupMiddleware() {
        // Body parsing middleware
        this.app.use(express.json({ limit: '10mb' }));
        this.app.use(express.urlencoded({ extended: true, limit: '10mb' }));
        
        // Static file serving
        this.app.use(express.static(path.join(__dirname)));
        
        // Request logging
        this.app.use(logger.requestLogger);
        
        // Security headers
        this.app.use((req, res, next) => {
            res.setHeader('X-Content-Type-Options', 'nosniff');
            res.setHeader('X-Frame-Options', 'DENY');
            res.setHeader('X-XSS-Protection', '1; mode=block');
            next();
        });
    }

    setupRoutes() {
        // Health check endpoint
        this.app.get('/health', (req, res) => {
            res.json({ 
                status: 'OK', 
                timestamp: new Date().toISOString(),
                uptime: process.uptime()
            });
        });

        // Main page route
        this.app.get('/', (req, res) => {
            res.sendFile(path.join(__dirname, 'web_calculator.html'));
        });

        // API routes
        this.app.use('/api', this.setupApiRoutes());
    }

    setupApiRoutes() {
        const router = express.Router();
        
        // Script management routes
        router.get('/scripts', this.handleGetScripts.bind(this));
        router.get('/script/:name', this.handleGetScript.bind(this));
        router.post('/execute-luau', this.handleExecuteScript.bind(this));
        
        // Script execution with parameters
        router.post('/execute-luau-with-params', this.handleExecuteScriptWithParams.bind(this));
        
        // Script validation
        router.post('/validate-script', this.handleValidateScript.bind(this));
        
        return router;
    }

    async handleGetScripts(req, res, next) {
        try {
            const scripts = await this.luauService.getAvailableScripts();
            res.json({ 
                success: true, 
                scripts,
                count: scripts.length,
                timestamp: new Date().toISOString()
            });
        } catch (error) {
            next(error);
        }
    }

    async handleGetScript(req, res, next) {
        try {
            const { name } = req.params;
            const script = await this.luauService.getScriptContent(name);
            res.json({ 
                success: true, 
                script: {
                    name,
                    content: script.content,
                    size: script.size,
                    lastModified: script.lastModified
                }
            });
        } catch (error) {
            next(error);
        }
    }

    async handleExecuteScript(req, res, next) {
        try {
            const { scriptName, timeout = 30000 } = req.body;
            
            if (!scriptName) {
                return res.status(400).json({ 
                    error: 'Script name is required',
                    code: 'MISSING_SCRIPT_NAME'
                });
            }

            const result = await this.luauService.executeScript(scriptName, { timeout });
            res.json({
                success: true,
                script: scriptName,
                output: result.output,
                executionTime: result.executionTime,
                timestamp: new Date().toISOString()
            });
        } catch (error) {
            next(error);
        }
    }

    async handleExecuteScriptWithParams(req, res, next) {
        try {
            const { scriptName, params = [], timeout = 30000 } = req.body;
            
            if (!scriptName) {
                return res.status(400).json({ 
                    error: 'Script name is required',
                    code: 'MISSING_SCRIPT_NAME'
                });
            }

            const result = await this.luauService.executeScriptWithParams(scriptName, params, { timeout });
            res.json({
                success: true,
                script: scriptName,
                params,
                output: result.output,
                executionTime: result.executionTime,
                timestamp: new Date().toISOString()
            });
        } catch (error) {
            next(error);
        }
    }

    async handleValidateScript(req, res, next) {
        try {
            const { scriptName } = req.body;
            
            if (!scriptName) {
                return res.status(400).json({ 
                    error: 'Script name is required',
                    code: 'MISSING_SCRIPT_NAME'
                });
            }

            const validation = await this.luauService.validateScript(scriptName);
            res.json({
                success: true,
                script: scriptName,
                isValid: validation.isValid,
                errors: validation.errors,
                warnings: validation.warnings
            });
        } catch (error) {
            next(error);
        }
    }

    setupErrorHandling() {
        // 404 handler
        this.app.use((req, res) => {
            res.status(404).json({
                error: 'Endpoint not found',
                path: req.path,
                method: req.method,
                timestamp: new Date().toISOString()
            });
        });

        // Global error handler
        this.app.use(errorHandler);
    }

    async start() {
        try {
            // Validate Luau installation
            await this.luauService.validateLuauInstallation();
            
            // Start the server
            this.server = this.app.listen(this.port, () => {
                console.log('🚀 Luau Web Server started successfully!');
                console.log(`📍 Server running on: http://localhost:${this.port}`);
                console.log(`📁 Serving files from: ${__dirname}`);
                console.log(`🧮 Calculator UI: http://localhost:${this.port}/web_calculator.html`);
                console.log(`⚡ Advanced UI: http://localhost:${this.port}/advanced_calculator.html`);
                console.log(`📚 API Base: http://localhost:${this.port}/api`);
                console.log(`🔍 Health Check: http://localhost:${this.port}/health`);
                console.log(`⏰ Started at: ${new Date().toISOString()}`);
            });

            // Graceful shutdown handling
            this.setupGracefulShutdown();
            
        } catch (error) {
            console.error('❌ Failed to start server:', error.message);
            process.exit(1);
        }
    }

    setupGracefulShutdown() {
        const shutdown = (signal) => {
            console.log(`\n🛑 Received ${signal}. Starting graceful shutdown...`);
            
            if (this.server) {
                this.server.close(() => {
                    console.log('✅ Server closed successfully');
                    process.exit(0);
                });

                // Force shutdown after 10 seconds
                setTimeout(() => {
                    console.error('❌ Forced shutdown after timeout');
                    process.exit(1);
                }, 10000);
            }
        };

        process.on('SIGTERM', () => shutdown('SIGTERM'));
        process.on('SIGINT', () => shutdown('SIGINT'));
        process.on('uncaughtException', (error) => {
            console.error('❌ Uncaught Exception:', error);
            shutdown('uncaughtException');
        });
        process.on('unhandledRejection', (reason, promise) => {
            console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
            shutdown('unhandledRejection');
        });
    }

    stop() {
        if (this.server) {
            this.server.close();
        }
    }
}

// Start the server if this file is run directly
if (require.main === module) {
    const server = new LuauServer();
    server.start();
}

module.exports = { LuauServer }; 