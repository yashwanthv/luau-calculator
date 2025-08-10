# 🌐 Luau Web-Based UI

This project demonstrates how to build a beautiful web interface that integrates with Luau scripts. You get the best of both worlds: a modern web UI and the power of Luau programming!

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Web Server
```bash
npm start
```

### 3. Open Your Browser
- **Basic Calculator**: http://localhost:3000/web_calculator.html
- **Advanced Calculator**: http://localhost:3000/advanced_calculator.html
- **API Endpoints**: http://localhost:3000/api/scripts

## 📁 Project Structure

```
luau-simple-app/
├── web_calculator.html          # Basic web calculator
├── advanced_calculator.html     # Advanced calculator with Luau execution
├── server.js                    # Node.js server with Express
├── package.json                 # Node.js dependencies
├── WEB_README.md               # This file
└── *.luau                      # Your Luau scripts
```

## 🎨 Web UI Components

### 1. **Basic Calculator** (`web_calculator.html`)
- **Features**: Standard calculator operations, beautiful design
- **Technology**: Pure HTML/CSS/JavaScript
- **Luau Integration**: Simulates Luau-like logic in JavaScript

### 2. **Advanced Calculator** (`advanced_calculator.html`)
- **Features**: Calculator + Luau script execution
- **Technology**: HTML/CSS/JavaScript + Node.js backend
- **Luau Integration**: Actually executes your `.luau` files!

### 3. **Node.js Server** (`server.js`)
- **Purpose**: Serves web files and executes Luau scripts
- **API Endpoints**: 
  - `GET /api/scripts` - List available Luau scripts
  - `POST /api/execute-luau` - Execute a Luau script
  - `GET /api/script/:name` - Get script content

## 🔧 How It Works

### Frontend (HTML/CSS/JavaScript)
```javascript
// Calculator logic with Luau-inspired patterns
class Calculator {
    constructor() {
        this.currentInput = '0';
        this.previousInput = '';
        this.operation = null;
    }
    
    // Simulate Luau's string concatenation
    appendNumber(number) {
        this.currentInput = this.currentInput === '0' ? 
            number : this.currentInput + number;
    }
}
```

### Backend (Node.js + Luau)
```javascript
// Execute Luau scripts via child_process
app.post('/api/execute-luau', (req, res) => {
    const { scriptName } = req.body;
    exec(`luau ${scriptName}`, (error, stdout, stderr) => {
        // Handle execution results
    });
});
```

## 🌟 Key Features

### ✨ **Modern Design**
- Responsive grid layout
- Beautiful gradients and shadows
- Smooth animations and transitions
- Mobile-friendly interface

### ⚡ **Luau Integration**
- Execute real Luau scripts from the web
- Real-time output display
- Script selection dropdown
- Error handling and status messages

### 🧮 **Calculator Functions**
- Basic arithmetic operations
- History tracking
- Advanced mathematical functions
- Division by zero protection

### 📱 **Responsive Design**
- Works on desktop, tablet, and mobile
- Adaptive grid layouts
- Touch-friendly buttons
- Optimized for all screen sizes

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
```
This uses nodemon for automatic server restart on file changes.

### Production Mode
```bash
npm start
```

### Custom Port
```bash
PORT=8080 npm start
```

## 🔌 API Usage

### List Available Scripts
```bash
curl http://localhost:3000/api/scripts
```

### Execute a Script
```bash
curl -X POST http://localhost:3000/api/execute-luau \
  -H "Content-Type: application/json" \
  -d '{"scriptName": "demo.luau"}'
```

### Get Script Content
```bash
curl http://localhost:3000/api/script/demo.luau
```

## 🎯 Customization

### Adding New Luau Scripts
1. Create a new `.luau` file in the project directory
2. The web interface will automatically detect it
3. Select it from the dropdown and execute

### Modifying the UI
- **Colors**: Edit CSS variables in the HTML files
- **Layout**: Modify the CSS grid and flexbox properties
- **Functionality**: Add new JavaScript functions and event handlers

### Styling Changes
```css
/* Custom color scheme */
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --accent-color: #28a745;
}

/* Custom button styles */
.btn {
    background: var(--primary-color);
    border-radius: 15px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
}
```

## 🐛 Troubleshooting

### Common Issues

#### 1. **Server Won't Start**
```bash
# Check if port is in use
lsof -i :3000

# Kill process using the port
kill -9 <PID>
```

#### 2. **Luau Scripts Not Found**
```bash
# Verify Luau is installed
luau --version

# Check script permissions
ls -la *.luau
```

#### 3. **CORS Issues**
The server is configured to serve static files, so CORS shouldn't be an issue for local development.

#### 4. **Script Execution Fails**
```bash
# Test script manually
luau demo.luau

# Check server logs
npm start
```

## 🔮 Future Enhancements

### Planned Features
- [ ] Real-time script editing in the browser
- [ ] Script output streaming
- [ ] Multiple script execution
- [ ] Script debugging tools
- [ ] User authentication
- [ ] Script sharing and collaboration

### Possible Integrations
- **WebSocket**: Real-time communication
- **File Upload**: Upload new Luau scripts
- **Database**: Save calculation history
- **Cloud Deployment**: Deploy to Heroku/Vercel

## 📚 Learning Resources

### Luau Language
- [Luau Documentation](https://luau-lang.org/)
- [Roblox Developer Hub](https://developer.roblox.com/)

### Web Technologies
- [MDN Web Docs](https://developer.mozilla.org/)
- [Express.js Documentation](https://expressjs.com/)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)

### Design Patterns
- [Modern JavaScript Patterns](https://javascript.info/)
- [CSS Architecture](https://cssguidelin.es/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎉 Conclusion

You now have a fully functional web-based UI that integrates with Luau! This demonstrates how to:

- Build modern web interfaces
- Integrate scripting languages with web technologies
- Create responsive, beautiful applications
- Bridge the gap between scripting and web development

The combination of Luau's simplicity and web technologies' power gives you endless possibilities for building interactive applications! 