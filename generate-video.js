import { createCanvas, registerFont } from 'canvas';
import ffmpeg from 'fluent-ffmpeg';
import ffmpegInstaller from '@ffmpeg-installer/ffmpeg';
import fs from 'fs';
import path from 'path';

ffmpeg.setFfmpegPath(ffmpegInstaller.path);

const WIDTH = 1920;
const HEIGHT = 1080;
const FPS = 30;
const SLIDE_DURATION = 8; // seconds per slide

// Create output directories
const outputDir = './video-output';
const framesDir = path.join(outputDir, 'frames');
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir);
if (!fs.existsSync(framesDir)) fs.mkdirSync(framesDir);

// Helper function to wrap text
function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let yPos = y;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    const testWidth = metrics.width;
    
    if (testWidth > maxWidth && n > 0) {
      ctx.fillText(line, x, yPos);
      line = words[n] + ' ';
      yPos += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, yPos);
  return yPos + lineHeight;
}

// Helper function to draw code block
function drawCodeBlock(ctx, code, x, y, width, fontSize = 24) {
  ctx.fillStyle = '#1e1e1e';
  ctx.fillRect(x, y, width, code.length * (fontSize + 10) + 40);
  
  ctx.font = `${fontSize}px monospace`;
  ctx.fillStyle = '#d4d4d4';
  
  let yPos = y + 40;
  code.forEach(line => {
    ctx.fillText(line, x + 20, yPos);
    yPos += fontSize + 10;
  });
}

// Helper function to draw a box with text
function drawBox(ctx, text, x, y, width, height, bgColor, textColor = '#ffffff') {
  ctx.fillStyle = bgColor;
  ctx.fillRect(x, y, width, height);
  
  ctx.strokeStyle = '#333333';
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, width, height);
  
  ctx.fillStyle = textColor;
  ctx.font = 'bold 28px Arial';
  ctx.textAlign = 'center';
  ctx.fillText(text, x + width / 2, y + height / 2 + 10);
  ctx.textAlign = 'left';
}

// Helper function to draw arrow
function drawArrow(ctx, fromX, fromY, toX, toY, label = '') {
  ctx.strokeStyle = '#4CAF50';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(fromX, fromY);
  ctx.lineTo(toX, toY);
  ctx.stroke();
  
  // Arrow head
  const angle = Math.atan2(toY - fromY, toX - fromX);
  ctx.beginPath();
  ctx.moveTo(toX, toY);
  ctx.lineTo(toX - 15 * Math.cos(angle - Math.PI / 6), toY - 15 * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(toX - 15 * Math.cos(angle + Math.PI / 6), toY - 15 * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fillStyle = '#4CAF50';
  ctx.fill();
  
  if (label) {
    ctx.fillStyle = '#4CAF50';
    ctx.font = 'bold 24px Arial';
    ctx.fillText(label, (fromX + toX) / 2 - 50, (fromY + toY) / 2 - 10);
  }
}

// Slide 1: Title Slide
function createTitleSlide() {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');
  
  // Background gradient
  const gradient = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
  gradient.addColorStop(0, '#667eea');
  gradient.addColorStop(1, '#764ba2');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  
  // Title
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 80px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('PostgreSQL & Express', WIDTH / 2, HEIGHT / 2 - 100);
  
  ctx.font = 'bold 60px Arial';
  ctx.fillText('Session 2: Parts 3 & 4', WIDTH / 2, HEIGHT / 2);
  
  ctx.font = '40px Arial';
  ctx.fillStyle = '#f0f0f0';
  ctx.fillText('One-to-Many Relationships & Sessions', WIDTH / 2, HEIGHT / 2 + 100);
  
  return canvas;
}

// Slide 2: Part 3 Introduction
function createPart3IntroSlide() {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = '#f5f5f5';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  
  // Header
  ctx.fillStyle = '#667eea';
  ctx.fillRect(0, 0, WIDTH, 150);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 60px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Part 3: One-to-Many Relationships', WIDTH / 2, 95);
  
  // Content
  ctx.textAlign = 'left';
  ctx.fillStyle = '#333333';
  ctx.font = 'bold 48px Arial';
  ctx.fillText('What are One-to-Many Relationships?', 100, 300);
  
  ctx.font = '36px Arial';
  let yPos = 380;
  const points = [
    '• A relationship where one record in a table can be',
    '  associated with multiple records in another table',
    '',
    '• Example: One user can visit many countries',
    '',
    '• Implemented using Foreign Keys',
    '',
    '• Essential for organizing related data efficiently'
  ];
  
  points.forEach(point => {
    ctx.fillText(point, 120, yPos);
    yPos += 60;
  });
  
  return canvas;
}

// Slide 3: Database Schema Diagram
function createSchemaSlide() {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = '#f5f5f5';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  
  // Header
  ctx.fillStyle = '#667eea';
  ctx.fillRect(0, 0, WIDTH, 150);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 60px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Database Schema', WIDTH / 2, 95);
  
  ctx.textAlign = 'left';
  
  // Users table
  const usersX = 200;
  const usersY = 300;
  const tableWidth = 400;
  const rowHeight = 60;
  
  ctx.fillStyle = '#4CAF50';
  ctx.fillRect(usersX, usersY, tableWidth, 80);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 36px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('users', usersX + tableWidth / 2, usersY + 50);
  
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(usersX, usersY + 80, tableWidth, rowHeight * 3);
  ctx.strokeStyle = '#333333';
  ctx.lineWidth = 2;
  ctx.strokeRect(usersX, usersY + 80, tableWidth, rowHeight * 3);
  
  ctx.fillStyle = '#333333';
  ctx.font = '28px monospace';
  ctx.fillText('id (PRIMARY KEY)', usersX + 20, usersY + 120);
  ctx.fillText('name', usersX + 20, usersY + 180);
  ctx.fillText('color', usersX + 20, usersY + 240);
  
  // Visited Countries table
  const vcX = 1100;
  const vcY = 300;
  
  ctx.fillStyle = '#2196F3';
  ctx.fillRect(vcX, vcY, tableWidth, 80);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 36px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('visited_countries', vcX + tableWidth / 2, vcY + 50);
  
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(vcX, vcY + 80, tableWidth, rowHeight * 3);
  ctx.strokeStyle = '#333333';
  ctx.lineWidth = 2;
  ctx.strokeRect(vcX, vcY + 80, tableWidth, rowHeight * 3);
  
  ctx.fillStyle = '#333333';
  ctx.font = '28px monospace';
  ctx.fillText('id (PRIMARY KEY)', vcX + 20, vcY + 120);
  ctx.fillText('country_code', vcX + 20, vcY + 180);
  ctx.fillText('user_id (FOREIGN KEY)', vcX + 20, vcY + 240);
  
  // Arrow showing relationship
  drawArrow(ctx, usersX + tableWidth, usersY + 140, vcX, vcY + 240, '1:N');
  
  // Explanation
  ctx.fillStyle = '#333333';
  ctx.font = '32px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('One user can have many visited countries', WIDTH / 2, 700);
  ctx.fillText('Foreign Key (user_id) links tables together', WIDTH / 2, 760);
  
  return canvas;
}

// Slide 4: Creating Users Table
function createUsersTableSlide() {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = '#f5f5f5';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  
  // Header
  ctx.fillStyle = '#667eea';
  ctx.fillRect(0, 0, WIDTH, 150);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 60px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Creating the Users Table', WIDTH / 2, 95);
  
  ctx.textAlign = 'left';
  
  // SQL Code
  const sqlCode = [
    'CREATE TABLE users (',
    '  id SERIAL PRIMARY KEY,',
    '  name VARCHAR(100) NOT NULL,',
    '  color VARCHAR(20) NOT NULL',
    ');',
    '',
    'INSERT INTO users (name, color)',
    'VALUES',
    '  (\'Alice\', \'#3498db\'),',
    '  (\'Bob\', \'#e74c3c\'),',
    '  (\'Charlie\', \'#2ecc71\');'
  ];
  
  drawCodeBlock(ctx, sqlCode, 150, 250, WIDTH - 300, 28);
  
  // Explanation
  ctx.fillStyle = '#333333';
  ctx.font = '32px Arial';
  ctx.fillText('• SERIAL PRIMARY KEY: Auto-incrementing unique identifier', 150, 750);
  ctx.fillText('• Each user has a name and favorite color', 150, 810);
  ctx.fillText('• This is the "One" side of the relationship', 150, 870);
  
  return canvas;
}

// Slide 5: Creating Visited Countries Table
function createVisitedCountriesSlide() {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = '#f5f5f5';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  
  // Header
  ctx.fillStyle = '#667eea';
  ctx.fillRect(0, 0, WIDTH, 150);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 60px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Creating the Visited Countries Table', WIDTH / 2, 95);
  
  ctx.textAlign = 'left';
  
  // SQL Code
  const sqlCode = [
    'CREATE TABLE visited_countries (',
    '  id SERIAL PRIMARY KEY,',
    '  country_code CHAR(2) NOT NULL,',
    '  user_id INTEGER REFERENCES users(id)',
    ');',
    '',
    'INSERT INTO visited_countries',
    '  (country_code, user_id)',
    'VALUES',
    '  (\'US\', 1),  -- Alice visited USA',
    '  (\'FR\', 1),  -- Alice visited France',
    '  (\'JP\', 2);  -- Bob visited Japan'
  ];
  
  drawCodeBlock(ctx, sqlCode, 150, 250, WIDTH - 300, 28);
  
  // Explanation
  ctx.fillStyle = '#333333';
  ctx.font = '32px Arial';
  ctx.fillText('• user_id is a FOREIGN KEY referencing users(id)', 150, 750);
  ctx.fillText('• Multiple countries can belong to the same user', 150, 810);
  ctx.fillText('• This is the "Many" side of the relationship', 150, 870);
  
  return canvas;
}

// Slide 6: Foreign Key Benefits
function createForeignKeyBenefitsSlide() {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = '#f5f5f5';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  
  // Header
  ctx.fillStyle = '#667eea';
  ctx.fillRect(0, 0, WIDTH, 150);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 60px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Foreign Key Benefits', WIDTH / 2, 95);
  
  ctx.textAlign = 'left';
  
  // Benefits boxes
  const benefits = [
    {
      title: 'Data Integrity',
      desc: 'Ensures referenced records exist',
      color: '#4CAF50'
    },
    {
      title: 'Referential Integrity',
      desc: 'Prevents orphaned records',
      color: '#2196F3'
    },
    {
      title: 'Cascading Actions',
      desc: 'Auto-delete related records',
      color: '#FF9800'
    },
    {
      title: 'Query Efficiency',
      desc: 'Easy to JOIN related data',
      color: '#9C27B0'
    }
  ];
  
  let xPos = 150;
  let yPos = 250;
  
  benefits.forEach((benefit, index) => {
    if (index === 2) {
      xPos = 150;
      yPos = 650;
    }
    
    ctx.fillStyle = benefit.color;
    ctx.fillRect(xPos, yPos, 750, 280);
    
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 42px Arial';
    ctx.fillText(benefit.title, xPos + 40, yPos + 80);
    
    ctx.font = '32px Arial';
    ctx.fillText(benefit.desc, xPos + 40, yPos + 160);
    
    xPos += 850;
  });
  
  return canvas;
}

// Slide 7: Querying Related Data
function createQuerySlide() {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = '#f5f5f5';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  
  // Header
  ctx.fillStyle = '#667eea';
  ctx.fillRect(0, 0, WIDTH, 150);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 60px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Querying Related Data with JOIN', WIDTH / 2, 95);
  
  ctx.textAlign = 'left';
  
  // SQL Code
  const sqlCode = [
    'SELECT',
    '  users.name,',
    '  users.color,',
    '  countries.country_name',
    'FROM users',
    'JOIN visited_countries',
    '  ON users.id = visited_countries.user_id',
    'JOIN countries',
    '  ON visited_countries.country_code',
    '     = countries.country_code',
    'WHERE users.id = 1;'
  ];
  
  drawCodeBlock(ctx, sqlCode, 150, 250, WIDTH - 300, 28);
  
  // Explanation
  ctx.fillStyle = '#333333';
  ctx.font = '32px Arial';
  ctx.fillText('• JOIN combines data from multiple tables', 150, 750);
  ctx.fillText('• Links tables using foreign key relationships', 150, 810);
  ctx.fillText('• Returns all countries visited by a specific user', 150, 870);
  
  return canvas;
}

// Slide 8: Part 4 Introduction
function createPart4IntroSlide() {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = '#f5f5f5';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  
  // Header
  ctx.fillStyle = '#764ba2';
  ctx.fillRect(0, 0, WIDTH, 150);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 60px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Part 4: Express Sessions', WIDTH / 2, 95);
  
  // Content
  ctx.textAlign = 'left';
  ctx.fillStyle = '#333333';
  ctx.font = 'bold 48px Arial';
  ctx.fillText('What are Sessions?', 100, 300);
  
  ctx.font = '36px Arial';
  let yPos = 380;
  const points = [
    '• A way to store user data across multiple requests',
    '',
    '• HTTP is stateless - sessions add state management',
    '',
    '• Each user gets a unique session ID stored in a cookie',
    '',
    '• Session data is stored server-side (memory/database)',
    '',
    '• Essential for login systems, shopping carts, preferences'
  ];
  
  points.forEach(point => {
    ctx.fillText(point, 120, yPos);
    yPos += 60;
  });
  
  return canvas;
}

// Slide 9: Session Flow Diagram
function createSessionFlowSlide() {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = '#f5f5f5';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  
  // Header
  ctx.fillStyle = '#764ba2';
  ctx.fillRect(0, 0, WIDTH, 150);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 60px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('How Sessions Work', WIDTH / 2, 95);
  
  // Flow diagram
  const boxWidth = 300;
  const boxHeight = 120;
  
  // Step 1: Browser
  drawBox(ctx, 'Browser', 200, 250, boxWidth, boxHeight, '#3498db');
  
  // Step 2: Server
  drawBox(ctx, 'Server', 800, 250, boxWidth, boxHeight, '#2ecc71');
  
  // Step 3: Session Store
  drawBox(ctx, 'Session Store', 1400, 250, boxWidth, boxHeight, '#e74c3c');
  
  // Arrows
  drawArrow(ctx, 500, 310, 800, 310, 'Request');
  drawArrow(ctx, 1100, 310, 1400, 310, 'Save');
  
  // Step 4: Response flow
  drawBox(ctx, 'Browser', 200, 600, boxWidth, boxHeight, '#3498db');
  drawBox(ctx, 'Server', 800, 600, boxWidth, boxHeight, '#2ecc71');
  
  drawArrow(ctx, 800, 660, 500, 660, 'Response + Cookie');
  
  // Explanation
  ctx.fillStyle = '#333333';
  ctx.font = '28px Arial';
  ctx.textAlign = 'left';
  ctx.fillText('1. Browser sends request to server', 150, 850);
  ctx.fillText('2. Server creates/retrieves session and stores data', 150, 900);
  ctx.fillText('3. Server sends session ID back as cookie', 150, 950);
  ctx.fillText('4. Browser includes cookie in subsequent requests', 150, 1000);
  
  return canvas;
}

// Slide 10: Installing Express Session
function createInstallSessionSlide() {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = '#f5f5f5';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  
  // Header
  ctx.fillStyle = '#764ba2';
  ctx.fillRect(0, 0, WIDTH, 150);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 60px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Setting Up Express Session', WIDTH / 2, 95);
  
  ctx.textAlign = 'left';
  
  // Installation command
  ctx.fillStyle = '#333333';
  ctx.font = 'bold 40px Arial';
  ctx.fillText('Step 1: Install the package', 150, 250);
  
  const installCode = [
    'npm install express-session'
  ];
  
  drawCodeBlock(ctx, installCode, 150, 300, WIDTH - 300, 32);
  
  // Import code
  ctx.fillStyle = '#333333';
  ctx.font = 'bold 40px Arial';
  ctx.fillText('Step 2: Import and configure', 150, 480);
  
  const configCode = [
    'import session from "express-session";',
    '',
    'app.use(session({',
    '  secret: "your-secret-key",',
    '  resave: false,',
    '  saveUninitialized: true,',
    '  cookie: { maxAge: 86400000 } // 24 hours',
    '}));'
  ];
  
  drawCodeBlock(ctx, configCode, 150, 530, WIDTH - 300, 28);
  
  return canvas;
}

// Slide 11: Session Configuration Options
function createSessionConfigSlide() {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = '#f5f5f5';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  
  // Header
  ctx.fillStyle = '#764ba2';
  ctx.fillRect(0, 0, WIDTH, 150);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 60px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Session Configuration Options', WIDTH / 2, 95);
  
  ctx.textAlign = 'left';
  
  // Options
  const options = [
    {
      name: 'secret',
      desc: 'Used to sign the session ID cookie (keep it secret!)'
    },
    {
      name: 'resave',
      desc: 'Forces session to be saved even if unmodified'
    },
    {
      name: 'saveUninitialized',
      desc: 'Forces uninitialized session to be saved'
    },
    {
      name: 'cookie.maxAge',
      desc: 'Session expiration time in milliseconds'
    },
    {
      name: 'cookie.secure',
      desc: 'Only send cookie over HTTPS (production)'
    }
  ];
  
  let yPos = 250;
  options.forEach(option => {
    ctx.fillStyle = '#764ba2';
    ctx.font = 'bold 36px monospace';
    ctx.fillText(option.name, 150, yPos);
    
    ctx.fillStyle = '#333333';
    ctx.font = '32px Arial';
    ctx.fillText(option.desc, 150, yPos + 50);
    
    yPos += 140;
  });
  
  return canvas;
}

// Slide 12: Using Sessions in Routes
function createUsingSessionsSlide() {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = '#f5f5f5';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  
  // Header
  ctx.fillStyle = '#764ba2';
  ctx.fillRect(0, 0, WIDTH, 150);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 60px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Using Sessions in Routes', WIDTH / 2, 95);
  
  ctx.textAlign = 'left';
  
  // Code example
  const code = [
    'app.get("/", async (req, res) => {',
    '  // Get current user from session',
    '  const userId = req.session.userId || 1;',
    '  ',
    '  // Store in session for next request',
    '  req.session.userId = userId;',
    '  ',
    '  const user = await getUserById(userId);',
    '  const countries = await getVisitedCountries(userId);',
    '  ',
    '  res.render("index", { user, countries });',
    '});'
  ];
  
  drawCodeBlock(ctx, code, 150, 250, WIDTH - 300, 28);
  
  // Explanation
  ctx.fillStyle = '#333333';
  ctx.font = '32px Arial';
  ctx.fillText('• Access session data via req.session', 150, 750);
  ctx.fillText('• Session persists across requests for the same user', 150, 810);
  ctx.fillText('• Perfect for tracking current user state', 150, 870);
  
  return canvas;
}

// Slide 13: Switching Users with Sessions
function createSwitchingUsersSlide() {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = '#f5f5f5';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  
  // Header
  ctx.fillStyle = '#764ba2';
  ctx.fillRect(0, 0, WIDTH, 150);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 60px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Switching Users with Sessions', WIDTH / 2, 95);
  
  ctx.textAlign = 'left';
  
  // Code example
  const code = [
    'app.post("/user", async (req, res) => {',
    '  const selectedUserId = req.body.user;',
    '  ',
    '  if (req.body.add === "new") {',
    '    // Show form to create new user',
    '    res.render("new.ejs");',
    '  } else {',
    '    // Update session with selected user',
    '    req.session.userId = parseInt(selectedUserId);',
    '    res.redirect("/");',
    '  }',
    '});'
  ];
  
  drawCodeBlock(ctx, code, 150, 250, WIDTH - 300, 28);
  
  // Explanation
  ctx.fillStyle = '#333333';
  ctx.font = '32px Arial';
  ctx.fillText('• User selection updates the session', 150, 750);
  ctx.fillText('• Session persists the selected user across pages', 150, 810);
  ctx.fillText('• Each browser has its own independent session', 150, 870);
  
  return canvas;
}

// Slide 14: Session Best Practices
function createBestPracticesSlide() {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = '#f5f5f5';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  
  // Header
  ctx.fillStyle = '#764ba2';
  ctx.fillRect(0, 0, WIDTH, 150);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 60px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Session Best Practices', WIDTH / 2, 95);
  
  ctx.textAlign = 'left';
  
  // Best practices
  ctx.fillStyle = '#333333';
  ctx.font = '36px Arial';
  let yPos = 280;
  
  const practices = [
    '✓ Use strong, random secret keys',
    '',
    '✓ Set appropriate cookie expiration times',
    '',
    '✓ Use secure: true in production (HTTPS)',
    '',
    '✓ Store minimal data in sessions',
    '',
    '✓ Use session stores (Redis, MongoDB) for production',
    '',
    '✓ Implement session cleanup/garbage collection',
    '',
    '✓ Never store sensitive data (passwords) in sessions'
  ];
  
  practices.forEach(practice => {
    if (practice.startsWith('✓')) {
      ctx.fillStyle = '#2ecc71';
      ctx.font = 'bold 40px Arial';
    } else {
      ctx.fillStyle = '#333333';
      ctx.font = '36px Arial';
    }
    ctx.fillText(practice, 150, yPos);
    yPos += 60;
  });
  
  return canvas;
}

// Slide 15: Complete Example
function createCompleteExampleSlide() {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = '#f5f5f5';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  
  // Header
  ctx.fillStyle = '#764ba2';
  ctx.fillRect(0, 0, WIDTH, 150);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 60px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Complete Example: Travel Tracker', WIDTH / 2, 95);
  
  ctx.textAlign = 'left';
  
  // Explanation
  ctx.fillStyle = '#333333';
  ctx.font = '36px Arial';
  ctx.fillText('Combining One-to-Many Relationships + Sessions:', 150, 230);
  
  const code = [
    '// Each user has many visited countries (1:N)',
    '// Session tracks which user is currently active',
    '',
    'app.get("/", async (req, res) => {',
    '  const userId = req.session.userId || 1;',
    '  const user = await getUserById(userId);',
    '  ',
    '  // Get countries for THIS user only',
    '  const countries = await db.query(',
    '    "SELECT * FROM visited_countries',
    '     WHERE user_id = $1", [userId]',
    '  );',
    '  ',
    '  res.render("index", { user, countries });',
    '});'
  ];
  
  drawCodeBlock(ctx, code, 150, 280, WIDTH - 300, 26);
  
  return canvas;
}

// Slide 16: Summary
function createSummarySlide() {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');
  
  // Background gradient
  const gradient = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
  gradient.addColorStop(0, '#667eea');
  gradient.addColorStop(1, '#764ba2');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  
  // Title
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 70px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Summary', WIDTH / 2, 150);
  
  ctx.textAlign = 'left';
  ctx.font = 'bold 42px Arial';
  
  // Part 3 summary
  ctx.fillText('Part 3: One-to-Many Relationships', 150, 280);
  ctx.font = '36px Arial';
  ctx.fillText('• Foreign keys link tables together', 170, 350);
  ctx.fillText('• One record relates to many records', 170, 410);
  ctx.fillText('• Essential for organizing related data', 170, 470);
  
  // Part 4 summary
  ctx.font = 'bold 42px Arial';
  ctx.fillText('Part 4: Express Sessions', 150, 600);
  ctx.font = '36px Arial';
  ctx.fillText('• Maintain state across HTTP requests', 170, 670);
  ctx.fillText('• Store user-specific data server-side', 170, 730);
  ctx.fillText('• Perfect for user authentication & preferences', 170, 790);
  
  ctx.font = 'bold 48px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Together: Powerful multi-user applications! 🚀', WIDTH / 2, 950);
  
  return canvas;
}

// Generate all slides
async function generateSlides() {
  console.log('Generating slides...');
  
  const slides = [
    { name: 'title', generator: createTitleSlide },
    { name: 'part3-intro', generator: createPart3IntroSlide },
    { name: 'schema', generator: createSchemaSlide },
    { name: 'users-table', generator: createUsersTableSlide },
    { name: 'visited-countries', generator: createVisitedCountriesSlide },
    { name: 'foreign-key-benefits', generator: createForeignKeyBenefitsSlide },
    { name: 'query', generator: createQuerySlide },
    { name: 'part4-intro', generator: createPart4IntroSlide },
    { name: 'session-flow', generator: createSessionFlowSlide },
    { name: 'install-session', generator: createInstallSessionSlide },
    { name: 'session-config', generator: createSessionConfigSlide },
    { name: 'using-sessions', generator: createUsingSessionsSlide },
    { name: 'switching-users', generator: createSwitchingUsersSlide },
    { name: 'best-practices', generator: createBestPracticesSlide },
    { name: 'complete-example', generator: createCompleteExampleSlide },
    { name: 'summary', generator: createSummarySlide }
  ];
  
  for (let i = 0; i < slides.length; i++) {
    const slide = slides[i];
    console.log(`Generating slide ${i + 1}/${slides.length}: ${slide.name}`);
    
    const canvas = slide.generator();
    const buffer = canvas.toBuffer('image/png');
    
    // Save each slide multiple times for duration
    const framesPerSlide = SLIDE_DURATION * FPS;
    for (let frame = 0; frame < framesPerSlide; frame++) {
      const frameNumber = i * framesPerSlide + frame;
      const framePath = path.join(framesDir, `frame-${frameNumber.toString().padStart(6, '0')}.png`);
      fs.writeFileSync(framePath, buffer);
    }
  }
  
  console.log('All slides generated!');
}

// Compile video from frames
async function compileVideo() {
  console.log('Compiling video...');
  
  return new Promise((resolve, reject) => {
    ffmpeg()
      .input(path.join(framesDir, 'frame-%06d.png'))
      .inputFPS(FPS)
      .videoCodec('libx264')
      .outputOptions([
        '-pix_fmt yuv420p',
        '-preset medium',
        '-crf 23'
      ])
      .output(path.join(outputDir, 'explanation-video.mp4'))
      .on('start', (cmd) => {
        console.log('FFmpeg command:', cmd);
      })
      .on('progress', (progress) => {
        if (progress.percent) {
          console.log(`Processing: ${Math.round(progress.percent)}% done`);
        }
      })
      .on('end', () => {
        console.log('Video compilation complete!');
        resolve();
      })
      .on('error', (err) => {
        console.error('Error compiling video:', err);
        reject(err);
      })
      .run();
  });
}

// Main execution
async function main() {
  try {
    await generateSlides();
    await compileVideo();
    
    console.log('\n✅ Video generation complete!');
    console.log(`📹 Output: ${path.join(outputDir, 'explanation-video.mp4')}`);
    console.log(`📊 Total slides: 16`);
    console.log(`⏱️  Duration: ${16 * SLIDE_DURATION} seconds`);
    
    // Clean up frames to save space
    console.log('\nCleaning up temporary frames...');
    fs.rmSync(framesDir, { recursive: true, force: true });
    console.log('✅ Cleanup complete!');
    
  } catch (error) {
    console.error('Error generating video:', error);
    process.exit(1);
  }
}

main();
