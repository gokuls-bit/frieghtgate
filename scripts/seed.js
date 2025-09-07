const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { connectDB } = require('../lib/db');
const User = require('../models/User');
const Provider = require('../models/Provider');

// Load environment variables for the script
require('dotenv').config({ path: '.env' });

const providersData = [
    { name: 'Global Cargo Assurance', code: 'GCA', baseRate: 1.1, coverage: 'Worldwide all-risk coverage' },
    { name: 'Maritime Protection Inc.', code: 'MPI', baseRate: 0.95, coverage: 'Sea freight specialized insurance' },
    { name: 'Overland Secure', code: 'OS', baseRate: 0.8, coverage: 'Road and rail transport insurance' },
];

async function seed() {
  try {
    console.log('Connecting to database...');
    await connectDB();

    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Provider.deleteMany({});

    console.log('Creating admin user...');
    const adminPassword = await bcrypt.hash('adminpass', 12);
    await new User({
      name: 'Admin User',
      email: 'admin@example.com',
      password: adminPassword,
      role: 'admin',
      plan: 'premium',
    }).save();

    console.log('Creating test user...');
    const testPassword = await bcrypt.hash('userpass', 12);
    await new User({
      name: 'Test User',
      email: 'user@example.com',
      password: testPassword,
      role: 'user',
      plan: 'free',
    }).save();

    console.log('Creating sample providers...');
    await Provider.insertMany(providersData);

    console.log('\n✅ Database seeded successfully!');
    console.log('------------------------------------');
    console.log('Admin Login: admin@example.com / adminpass');
    console.log('User Login:  user@example.com / userpass');
    console.log('------------------------------------');
  } catch (error) {
    console.error('❌ Seeding failed:', error);
  } finally {
    await mongoose.disconnect();
    process.exit();
  }
}

seed();