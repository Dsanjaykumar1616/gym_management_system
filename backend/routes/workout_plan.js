const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/', async (req, res) => {
    try {
        const { Workout_Type, Duration, Schedule, Member_ID, Trainer_ID } = req.body;
        const result = await db.executeQuery(
            `INSERT INTO WORKOUT_PLAN (Workout_Type, Duration, Schedule, Member_ID, Trainer_ID) 
             VALUES (:1, :2, :3, :4, :5) 
             RETURNING Workout_ID INTO :id`,
            [Workout_Type, Duration, Schedule, Member_ID, Trainer_ID || null, { dir: require('oracledb').BIND_OUT, type: require('oracledb').NUMBER }]
        );
        res.status(201).json({ id: result.outBinds[0][0], message: 'Workout Plan created successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const result = await db.executeQuery("SELECT * FROM WORKOUT_PLAN");
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const { Workout_Type, Duration, Schedule, Member_ID, Trainer_ID } = req.body;
        await db.executeQuery(
            "UPDATE WORKOUT_PLAN SET Workout_Type = :1, Duration = :2, Schedule = :3, Member_ID = :4, Trainer_ID = :5 WHERE Workout_ID = :6",
            [Workout_Type, Duration, Schedule, Member_ID, Trainer_ID || null, Number(req.params.id)]
        );
        res.json({ message: 'Workout plan updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await db.executeQuery("DELETE FROM WORKOUT_PLAN WHERE Workout_ID = :1", [Number(req.params.id)]);
        res.json({ message: 'Workout plan deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
