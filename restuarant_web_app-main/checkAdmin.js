const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB connection error:', err));

async function checkAdmin() {
  try {
    // Find admin user
    const admin = await User.findOne({ email: 'admin@aryans.com' }).select('+password');
    
    if (!admin) {
      console.log('❌ Admin user not found!');
      console.log('Run: node createAdmin.js to create one');
      process.exit(1);
    }

    console.log('✅ Admin user found!');
    console.log('');
    console.log('Admin Details:');
    console.log('- Name:', admin.name);
    console.log('- Email:', admin.email);
    console.log('- Role:', admin.role);
    console.log('- Password Hash:', admin.password.substring(0, 30) + '...');
    console.log('');

    // Test password
    const testPassword = 'admin123';
    const isMatch = await bcrypt.compare(testPassword, admin.password);
    
    console.log('Password Test:');
    console.log('- Testing password:', testPassword);
    console.log('- Match result:', isMatch ? '✅ CORRECT' : '❌ WRONG');
    
    if (!isMatch) {
      console.log('');
      console.log('⚠️ Password mismatch! Recreating admin...');
      
      // Delete and recreate
      await User.deleteOne({ email: 'admin@aryans.com' });
      
      const hashedPassword = await bcrypt.hash('admin123', 10);
      const newAdmin = new User({
        name: 'Admin',
        email: 'admin@aryans.com',
        password: hashedPassword,
        role: 'admin'
      });
      
      await newAdmin.save();
      console.log('✅ Admin recreated successfully!');
    }
    
    console.log('');
    console.log('═══════════════════════════════════════');
    console.log('  ADMIN LOGIN CREDENTIALS');
    console.log('═══════════════════════════════════════');
    console.log('  Email:    admin@aryans.com');
    console.log('  Password: admin123');
    console.log('═══════════════════════════════════════');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkAdmin();
