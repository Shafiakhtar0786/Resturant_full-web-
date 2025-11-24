const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB connection error:', err));

async function createAdmin() {
  try {
    // Delete existing admin if exists
    await User.deleteOne({ email: 'admin@aryans.com' });
    console.log('Removed existing admin (if any)...');

    // Create admin user (password will be hashed automatically by the model)
    const admin = new User({
      name: 'Admin',
      email: 'admin@aryans.com',
      password: 'admin123',  // Plain password - model will hash it
      role: 'admin'
    });

    await admin.save();

    console.log('✅ Admin user created successfully!');
    console.log('');
    console.log('═══════════════════════════════════════');
    console.log('  ADMIN LOGIN CREDENTIALS');
    console.log('═══════════════════════════════════════');
    console.log('  Email:    admin@aryans.com');
    console.log('  Password: admin123');
    console.log('═══════════════════════════════════════');
    console.log('');
    console.log('You can now login with these credentials!');
    
    process.exit(0);
  } catch (error) {
    console.error('Error creating admin:', error);
    process.exit(1);
  }
}

createAdmin();
