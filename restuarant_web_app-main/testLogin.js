const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB connection error:', err));

async function testLogin() {
  try {
    const email = 'admin@aryans.com';
    const password = 'admin123';

    console.log('Testing Login Process...');
    console.log('Email:', email);
    console.log('Password:', password);
    console.log('');

    // Step 1: Find user
    console.log('Step 1: Looking for user...');
    const user = await User.findOne({ email }).select('+password');
    
    if (!user) {
      console.log('❌ User not found!');
      process.exit(1);
    }
    
    console.log('✅ User found!');
    console.log('- Name:', user.name);
    console.log('- Email:', user.email);
    console.log('- Role:', user.role);
    console.log('- Has password field:', !!user.password);
    console.log('- Password hash:', user.password ? user.password.substring(0, 30) + '...' : 'NO PASSWORD');
    console.log('');

    // Step 2: Check if comparePassword method exists
    console.log('Step 2: Checking comparePassword method...');
    if (typeof user.comparePassword !== 'function') {
      console.log('❌ comparePassword method not found!');
      process.exit(1);
    }
    console.log('✅ comparePassword method exists');
    console.log('');

    // Step 3: Compare password
    console.log('Step 3: Comparing password...');
    const isMatch = await user.comparePassword(password);
    console.log('Result:', isMatch ? '✅ MATCH' : '❌ NO MATCH');
    console.log('');

    // Step 4: Manual bcrypt check
    console.log('Step 4: Manual bcrypt comparison...');
    const manualMatch = await bcrypt.compare(password, user.password);
    console.log('Result:', manualMatch ? '✅ MATCH' : '❌ NO MATCH');
    console.log('');

    if (isMatch && manualMatch) {
      console.log('═══════════════════════════════════════');
      console.log('  ✅ LOGIN SHOULD WORK!');
      console.log('═══════════════════════════════════════');
      console.log('  Email:    admin@aryans.com');
      console.log('  Password: admin123');
      console.log('═══════════════════════════════════════');
    } else {
      console.log('═══════════════════════════════════════');
      console.log('  ❌ LOGIN WILL FAIL!');
      console.log('═══════════════════════════════════════');
      console.log('  Issue: Password comparison failed');
      console.log('  comparePassword result:', isMatch);
      console.log('  bcrypt.compare result:', manualMatch);
      console.log('═══════════════════════════════════════');
    }

    process.exit(0);
  } catch (error) {
    console.error('Error during test:', error);
    process.exit(1);
  }
}

testLogin();
