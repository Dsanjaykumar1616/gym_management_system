const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Import Routes
const memberRoutes = require('./routes/member');
const trainerRoutes = require('./routes/trainer');
const paymentRoutes = require('./routes/payment');
const attendanceRoutes = require('./routes/attendance');
const workoutPlanRoutes = require('./routes/workout_plan');
const equipmentRoutes = require('./routes/equipment');
const trainerMemberRoutes = require('./routes/trainer_member');
const memberPhoneRoutes = require('./routes/member_phone');

// Mount Routes
app.use('/api/members', memberRoutes);
app.use('/api/trainers', trainerRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/workout_plans', workoutPlanRoutes);
app.use('/api/equipment', equipmentRoutes);
app.use('/api/trainer_members', trainerMemberRoutes);
app.use('/api/member_phones', memberPhoneRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
