const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const connect = require('../config/db');
(async()=>{await connect();assert.equal(mongoose.connection.readyState,1);const c=mongoose.connection.collection('cleanup_ci_probe');await c.insertOne({check:'synthetic'});assert.equal(await c.countDocuments({check:'synthetic'}),1);await c.deleteMany({check:'synthetic'});await mongoose.disconnect();console.log('PASS: environment-configured MongoDB connection and CRUD');})().catch(()=>{console.error('Database integration check failed');process.exitCode=1;});
