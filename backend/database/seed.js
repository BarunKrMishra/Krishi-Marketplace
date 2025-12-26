// Database Seeding Script for MongoDB
// Seeds initial data for development/testing

const { connectDB } = require('../src/config/database');
const { User, Listing } = require('../src/models');

async function seed() {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Connect to MongoDB
    await connectDB();
    
    console.log('✅ Database connected!');
    
    // Seed admin user (if not exists)
    const adminExists = await User.findOne({ phone_number: '9999999999' });
    if (!adminExists) {
      await User.create({
        name: 'Admin User',
        role: 'admin',
        phone_number: '9999999999',
        email: 'admin@krishi.com',
        is_verified: true,
        is_active: true
      });
      console.log('✅ Admin user seeded');
    }
    
    // Seed sample farmer (if not exists)
    const farmerExists = await User.findOne({ phone_number: '9876543210' });
    if (!farmerExists) {
      await User.create({
        name: 'Sample Farmer',
        role: 'farmer',
        phone_number: '9876543210',
        location_state: 'Maharashtra',
        location_district: 'Pune',
        is_verified: true,
        is_active: true
      });
      console.log('✅ Sample farmer seeded');
    }
    
    // Seed sample buyer (if not exists)
    const buyerExists = await User.findOne({ phone_number: '9876543211' });
    if (!buyerExists) {
      await User.create({
        name: 'Sample Buyer',
        role: 'buyer',
        phone_number: '9876543211',
        location_state: 'Maharashtra',
        location_district: 'Mumbai',
        is_verified: true,
        is_active: true
      });
      console.log('✅ Sample buyer seeded');
    }
    
    console.log('✅ Database seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Database seeding error:', error);
    process.exit(1);
  }
}

// Run seed if called directly
if (require.main === module) {
  seed();
}

module.exports = seed;
