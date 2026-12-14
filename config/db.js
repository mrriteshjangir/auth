const mongoose = require('mongoose');

const connectDB = async () => {
  const db = process.env.MONGODB_URI;
  if (!db || !db.trim()) {
    console.error('MONGODB_URI must be configured');
    process.exit(1);
    return;
  }

  try {
    await mongoose.connect(db, { useNewUrlParser: true });
    console.log('MongoDB is Connected...');
  } catch (err) {
    console.error('Database connection failed');
    process.exit(1);
  }
};

module.exports = connectDB;
