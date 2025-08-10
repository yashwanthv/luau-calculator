const { exec } = require('child_process');
const fs = require('fs').promises;
const path = require('path');
const config = require('../config');

class LuauService {
    constructor() {
        this.executingScripts = new Map();
        this.scriptCache = new Map();
        this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
    }

    /**
     * Validate that Luau is properly installed
     */
    async validateLuauInstallation() {
        try {
            const result = await this.executeCommand(`${config.LUAU_COMMAND} --help`);
            if (!result.success) {
                throw new Error(`Luau command failed: ${result.error}`);
            }
            console.log(`✅ Luau installation validated: ${result.output.split('\n')[0]}`);
            return true;
        } catch (error) {
            throw new Error(`Luau not found or not working: ${error.message}`);
        }
    }

    /**
     * Get all available Luau scripts in the project directory
     */
    async getAvailableScripts() {
        try {
            const files = await fs.readdir(__dirname, { withFileTypes: true });
            const scripts = [];

            for (const file of files) {
                if (file.isFile() && this.isValidScriptFile(file.name)) {
                    const scriptPath = path.join(__dirname, file.name);
                    const stats = await fs.stat(scriptPath);
                    
                    scripts.push({
                        name: file.name,
                        path: file.name,
                        size: stats.size,
                        lastModified: stats.mtime,
                        isExecutable: this.isExecutable(stats.mode)
                    });
                }
            }

            // Sort by last modified date (newest first)
            scripts.sort((a, b) => b.lastModified - a.lastModified);
            
            return scripts;
        } catch (error) {
            throw new Error(`Failed to read scripts directory: ${error.message}`);
        }
    }

    /**
     * Get the content of a specific script
     */
    async getScriptContent(scriptName) {
        try {
            // Validate script name
            if (!this.isValidScriptFile(scriptName)) {
                throw new Error('Invalid script file extension');
            }

            const scriptPath = path.join(__dirname, scriptName);
            
            // Check if file exists
            try {
                await fs.access(scriptPath);
            } catch {
                throw new Error('Script not found');
            }

            // Check file size
            const stats = await fs.stat(scriptPath);
            if (stats.size > config.MAX_SCRIPT_SIZE) {
                throw new Error('Script file too large');
            }

            // Read file content
            const content = await fs.readFile(scriptPath, 'utf8');
            
            return {
                content,
                size: stats.size,
                lastModified: stats.mtime,
                path: scriptPath
            };
        } catch (error) {
            throw new Error(`Failed to read script: ${error.message}`);
        }
    }

    /**
     * Execute a Luau script
     */
    async executeScript(scriptName, options = {}) {
        const executionId = this.generateExecutionId();
        const timeout = options.timeout || config.LUAU_TIMEOUT;
        
        try {
            // Check if script is already executing
            if (this.executingScripts.has(scriptName)) {
                throw new Error('Script is already executing');
            }

            // Validate script exists
            const scriptPath = path.join(__dirname, scriptName);
            try {
                await fs.access(scriptPath);
            } catch {
                throw new Error('Script not found');
            }

            // Mark script as executing
            this.executingScripts.set(scriptName, executionId);

            const startTime = Date.now();
            
            // Execute the script
            const result = await this.executeCommand(`${config.LUAU_COMMAND} ${scriptPath}`, { timeout });
            
            const executionTime = Date.now() - startTime;

            // Validate output size
            if (result.output && result.output.length > config.LUAU_MAX_OUTPUT_SIZE) {
                result.output = result.output.substring(0, config.LUAU_MAX_OUTPUT_SIZE) + '\n... [output truncated]';
            }

            return {
                success: true,
                output: result.output || '',
                error: result.error || '',
                executionTime,
                executionId
            };

        } catch (error) {
            return {
                success: false,
                output: '',
                error: error.message,
                executionTime: Date.now() - startTime,
                executionId
            };
        } finally {
            // Remove from executing scripts
            this.executingScripts.delete(scriptName);
        }
    }

    /**
     * Execute a Luau script with parameters
     */
    async executeScriptWithParams(scriptName, params = [], options = {}) {
        const executionId = this.generateExecutionId();
        const timeout = options.timeout || config.LUAU_TIMEOUT;
        
        try {
            // Validate script exists
            const scriptPath = path.join(__dirname, scriptName);
            try {
                await fs.access(scriptPath);
            } catch {
                throw new Error('Script not found');
            }

            // Mark script as executing
            this.executingScripts.set(scriptName, executionId);

            const startTime = Date.now();
            
            // Build command with parameters
            const paramString = params.map(p => `"${p}"`).join(' ');
            const command = `${config.LUAU_COMMAND} ${scriptPath} ${paramString}`;
            
            // Execute the script with parameters
            const result = await this.executeCommand(command, { timeout });
            
            const executionTime = Date.now() - startTime;

            // Validate output size
            if (result.output && result.output.length > config.LUAU_MAX_OUTPUT_SIZE) {
                result.output = result.output.substring(0, config.LUAU_MAX_OUTPUT_SIZE) + '\n... [output truncated]';
            }

            return {
                success: true,
                output: result.output || '',
                error: result.error || '',
                executionTime,
                executionId,
                params
            };

        } catch (error) {
            return {
                success: false,
                output: '',
                error: error.message,
                executionTime: Date.now() - startTime,
                executionId,
                params
            };
        } finally {
            // Remove from executing scripts
            this.executingScripts.delete(scriptName);
        }
    }

    /**
     * Validate a Luau script for syntax and basic errors
     */
    async validateScript(scriptName) {
        try {
            const script = await this.getScriptContent(scriptName);
            const validation = {
                isValid: true,
                errors: [],
                warnings: [],
                scriptName
            };

            // Basic syntax validation
            const lines = script.content.split('\n');
            
            for (let i = 0; i < lines.length; i++) {
                const line = lines[i].trim();
                const lineNumber = i + 1;

                // Check for common syntax issues
                if (line.includes('function') && !line.includes('(')) {
                    validation.warnings.push(`Line ${lineNumber}: Function declaration might be incomplete`);
                }

                if (line.includes('if') && !line.includes('then') && !line.includes('end')) {
                    validation.warnings.push(`Line ${lineNumber}: Incomplete if statement`);
                }

                if (line.includes('for') && !line.includes('do') && !line.includes('end')) {
                    validation.warnings.push(`Line ${lineNumber}: Incomplete for loop`);
                }

                if (line.includes('while') && !line.includes('do') && !line.includes('end')) {
                    validation.warnings.push(`Line ${lineNumber}: Incomplete while loop`);
                }
            }

            // Check for balanced brackets and parentheses
            const brackets = this.checkBalancedDelimiters(script.content);
            if (!brackets.balanced) {
                validation.errors.push(`Unbalanced delimiters: ${brackets.details}`);
                validation.isValid = false;
            }

            return validation;

        } catch (error) {
            return {
                isValid: false,
                errors: [error.message],
                warnings: [],
                scriptName
            };
        }
    }

    /**
     * Check if a file is a valid script file
     */
    isValidScriptFile(filename) {
        return config.ALLOWED_SCRIPT_EXTENSIONS.some(ext => 
            filename.toLowerCase().endsWith(ext)
        );
    }

    /**
     * Check if a file is executable
     */
    isExecutable(mode) {
        return (mode & 0o111) !== 0;
    }

    /**
     * Execute a shell command with timeout
     */
    executeCommand(command, options = {}) {
        return new Promise((resolve, reject) => {
            const timeout = options.timeout || config.LUAU_TIMEOUT;
            
            const childProcess = exec(command, { 
                timeout,
                maxBuffer: config.LUAU_MAX_OUTPUT_SIZE
            }, (error, stdout, stderr) => {
                if (error) {
                    resolve({
                        success: false,
                        output: stdout || '',
                        error: stderr || error.message
                    });
                } else {
                    resolve({
                        success: true,
                        output: stdout || '',
                        error: stderr || ''
                    });
                }
            });

            // Handle timeout
            if (timeout) {
                setTimeout(() => {
                    childProcess.kill('SIGTERM');
                    resolve({
                        success: false,
                        output: '',
                        error: 'Command execution timed out'
                    });
                }, timeout);
            }
        });
    }

    /**
     * Check for balanced delimiters in code
     */
    checkBalancedDelimiters(content) {
        const stack = [];
        const delimiters = {
            '(': ')',
            '[': ']',
            '{': '}',
            '"': '"',
            "'": "'"
        };

        const openDelimiters = Object.keys(delimiters);
        const closeDelimiters = Object.values(delimiters);

        for (let i = 0; i < content.length; i++) {
            const char = content[i];
            
            if (openDelimiters.includes(char)) {
                stack.push(char);
            } else if (closeDelimiters.includes(char)) {
                const lastOpen = stack.pop();
                if (!lastOpen || delimiters[lastOpen] !== char) {
                    return {
                        balanced: false,
                        details: `Mismatched delimiter at position ${i}: expected ${delimiters[lastOpen] || 'opening delimiter'}, got ${char}`
                    };
                }
            }
        }

        if (stack.length > 0) {
            return {
                balanced: false,
                details: `Unclosed delimiters: ${stack.join(', ')}`
            };
        }

        return { balanced: true };
    }

    /**
     * Generate a unique execution ID
     */
    generateExecutionId() {
        return `exec_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    /**
     * Get execution status
     */
    getExecutionStatus() {
        return {
            executing: Array.from(this.executingScripts.keys()),
            count: this.executingScripts.size,
            maxConcurrent: config.MAX_CONCURRENT_SCRIPTS
        };
    }

    /**
     * Clear script cache
     */
    clearCache() {
        this.scriptCache.clear();
        return { success: true, message: 'Script cache cleared' };
    }

    /**
     * Get service health status
     */
    getHealthStatus() {
        return {
            status: 'healthy',
            luauAvailable: true,
            executingScripts: this.executingScripts.size,
            cacheSize: this.scriptCache.size,
            timestamp: new Date().toISOString()
        };
    }
}

module.exports = { LuauService }; 