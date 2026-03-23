const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/', async (req, res) => {
    try {
        const { Attendance_Date, Check_In_Time, Member_ID } = req.body;
        const result = await db.executeQuery(
            `INSERT INTO ATTENDANCE (Attendance_Date, Check_In_Time, Member_ID) 
             VALUES (TO_DATE(:1, 'YYYY-MM-DD'), :2, :3) 
             RETURNING Attendance_ID INTO :id`,
            [Attendance_Date, Check_In_Time, Member_ID, { dir: require('oracledb').BIND_OUT, type: require('oracledb').NUMBER }]
        );
        res.status(201).json({ id: result.outBinds[0][0], message: 'Attendance recorded successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const result = await db.executeQuery("SELECT * FROM ATTENDANCE");
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const { Attendance_Date, Check_In_Time, Member_ID } = req.body;
        await db.executeQuery(
            "UPDATE ATTENDANCE SET Attendance_Date = TO_DATE(:1, 'YYYY-MM-DD'), Check_In_Time = :2, Member_ID = :3 WHERE Attendance_ID = :4",
            [Attendance_Date, Check_In_Time, Member_ID, Number(req.params.id)]
        );
        res.json({ message: 'Attendance updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await db.executeQuery("DELETE FROM ATTENDANCE WHERE Attendance_ID = :1", [Number(req.params.id)]);
        res.json({ message: 'Attendance deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
