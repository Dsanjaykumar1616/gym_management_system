const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/', async (req, res) => {
    try {
        const { Trainer_ID, Member_ID, Assigned_Date } = req.body;
        await db.executeQuery(
            "INSERT INTO TRAINER_MEMBER (Trainer_ID, Member_ID, Assigned_Date) VALUES (:1, :2, TO_DATE(:3, 'YYYY-MM-DD'))",
            [Trainer_ID, Member_ID, Assigned_Date]
        );
        res.status(201).json({ message: 'Trainer assigned to member successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const result = await db.executeQuery("SELECT * FROM TRAINER_MEMBER");
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.put('/:trainer_id/:member_id', async (req, res) => {
    try {
        const { Assigned_Date } = req.body;
        await db.executeQuery(
            "UPDATE TRAINER_MEMBER SET Assigned_Date = TO_DATE(:1, 'YYYY-MM-DD') WHERE Trainer_ID = :2 AND Member_ID = :3",
            [Assigned_Date, Number(req.params.trainer_id), Number(req.params.member_id)]
        );
        res.json({ message: 'Trainer-Member assignment updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.delete('/:trainer_id/:member_id', async (req, res) => {
    try {
        await db.executeQuery(
            "DELETE FROM TRAINER_MEMBER WHERE Trainer_ID = :1 AND Member_ID = :2",
            [Number(req.params.trainer_id), Number(req.params.member_id)]
        );
        res.json({ message: 'Trainer-Member assignment deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
