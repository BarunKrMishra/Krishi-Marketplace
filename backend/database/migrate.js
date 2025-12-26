// MongoDB doesn't require migrations like SQL databases
// Collections are created automatically when models are used
// This script ensures the default admin user exists

const { connectDB } = require('../src/config/database');
const { User } = require('../src/models');

async function migrate() {
  try {
    console.log('🔄 Starting database setup...');
    
    // Connect to MongoDB
    await connectDB();
    
    console.log('✅ Database connected!');
    console.log('📊 Collections will be created automatically when models are used.');
    
    // Create default admin user if it doesn't exist
    const adminExists = await User.findOne({ role: 'admin' });
    if (!adminExists) {
      const adminUser = await User.create({
        name: 'Admin User',
        role: 'admin',
        phone_number: '9999999999',
        email: 'admin@krishi.com',
        is_verified: true,
        is_active: true
      });
      console.log('✅ Default admin user created:', {
        id: adminUser._id.toString(),
        phone: adminUser.phone_number,
        role: adminUser.role
      });
    } else {
      // Ensure admin user has correct phone number
      if (adminExists.phone_number !== '9999999999') {
        adminExists.phone_number = '9999999999';
        adminExists.is_active = true;
        adminExists.is_verified = true;
        await adminExists.save();
        console.log('✅ Admin user updated with correct phone number');
      } else {
        console.log('✅ Admin user already exists:', {
          id: adminExists._id.toString(),
          phone: adminExists.phone_number,
          role: adminExists.role
        });
      }
    }

    console.log('✅ Database setup completed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Database setup error:', error);
    process.exit(1);
  }
}

// Run migration if called directly
if (require.main === module) {
  migrate();
}

module.exports = migrate;
