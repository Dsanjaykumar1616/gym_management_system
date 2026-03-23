const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/', async (req, res) => {
    try {
        const { Member_ID, Phone_Number } = req.body;
        await db.executeQuery(
            "INSERT INTO MEMBER_PHONE (Member_ID, Phone_Number) VALUES (:1, :2)",
            [Member_ID, Phone_Number]
        );
        res.status(201).json({ message: 'Member phone recorded successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const result = await db.executeQuery("SELECT * FROM MEMBER_PHONE");
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.put('/:member_id/:old_phone', async (req, res) => {
    try {
        const { Phone_Number } = req.body; // new phone number
        await db.executeQuery(
            "UPDATE MEMBER_PHONE SET Phone_Number = :1 WHERE Member_ID = :2 AND Phone_Number = :3",
            [Phone_Number, Number(req.params.member_id), req.params.old_phone]
        );
        res.json({ message: 'Member phone updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.delete('/:member_id/:phone_number', async (req, res) => {
    try {
        await db.executeQuery(
            "DELETE FROM MEMBER_PHONE WHERE Member_ID = :1 AND Phone_Number = :2",
            [Number(req.params.member_id), req.params.phone_number]
        );
        res.json({ message: 'Member phone deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
