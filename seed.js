import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from './models/User.js';
import Service from './models/Service.js';
dotenv.config();

const services = [
  { name: 'Basic service', category: 'Routine', price: 1999, durationHours: 3, description: 'Oil and filter change, fluid top-up, 20-point check.' },
  { name: 'Full service', category: 'Routine', price: 4499, durationHours: 6, description: 'Basic service plus brakes, battery, suspension and air filter.' },
  { name: 'Oil change', category: 'Routine', price: 999, durationHours: 1, description: 'Engine oil and oil filter replacement.' },
  { name: 'Brake service', category: 'Repair', price: 2499, durationHours: 3, description: 'Pads, discs and brake fluid inspection or replacement.' },
  { name: 'Tyre rotation and balancing', category: 'Wheels', price: 799, durationHours: 1, description: 'Rotation, balancing and pressure check.' },
  { name: 'Wheel alignment', category: 'Wheels', price: 1199, durationHours: 2, description: 'Computerised four-wheel alignment.' },
  { name: 'AC service', category: 'Comfort', price: 1799, durationHours: 3, description: 'Gas refill, filter clean and cooling test.' },
  { name: 'Battery check and replace', category: 'Electrical', price: 899, durationHours: 1, description: 'Load test, terminal clean, replacement if needed.' },
  { name: 'Detailing and wash', category: 'Care', price: 1499, durationHours: 4, description: 'Interior vacuum, exterior wash, polish and wax.' },
];

await mongoose.connect(process.env.MONGO_URI);
await Service.deleteMany();
await Service.insertMany(services);
if (!(await User.findOne({ email: 'admin@garage.com' })))
  await User.create({ name: 'Garage Admin', email: 'admin@garage.com', password: 'Admin@123', role: 'admin' });
console.log('Seeded services and admin user');
process.exit(0);
