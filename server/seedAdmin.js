const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('./models/User'); // Correct path relative to server/

dotenv.config();

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {});
        console.log('MongoDB Connected...');

        const adminEmail = 'admin@aicte.gov.in';
        const existingAdmin = await User.findOne({ email: adminEmail });

        if (existingAdmin) {
            console.log('Admin already exists');
            process.exit();
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('admin123', salt);

        const adminUser = new User({
            name: 'AICTE Admin',
            email: adminEmail,
            password: hashedPassword,
            role: 'admin',
            instituteCode: 'ADMIN001'
        });

        await adminUser.save();
        console.log('Admin user created successfully');
        console.log('Email: admin@aicte.gov.in');
        console.log('Password: admin123');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedAdmin();
