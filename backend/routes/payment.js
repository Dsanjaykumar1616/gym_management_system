const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/', async (req, res) => {
    try {
        const { Payment_Date, Amount, Payment_Mode, Member_ID } = req.body;
        const result = await db.executeQuery(
            `INSERT INTO PAYMENT (Payment_Date, Amount, Payment_Mode, Member_ID) 
             VALUES (TO_DATE(:1, 'YYYY-MM-DD'), :2, :3, :4) 
             RETURNING Payment_ID INTO :id`,
            [Payment_Date, Amount, Payment_Mode, Member_ID, { dir: require('oracledb').BIND_OUT, type: require('oracledb').NUMBER }]
        );
        res.status(201).json({ id: result.outBinds[0][0], message: 'Payment recorded successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const result = await db.executeQuery("SELECT * FROM PAYMENT");
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const { Payment_Date, Amount, Payment_Mode, Member_ID } = req.body;
        await db.executeQuery(
            "UPDATE PAYMENT SET Payment_Date = TO_DATE(:1, 'YYYY-MM-DD'), Amount = :2, Payment_Mode = :3, Member_ID = :4 WHERE Payment_ID = :5",
            [Payment_Date, Amount, Payment_Mode, Member_ID, Number(req.params.id)]
        );
        res.json({ message: 'Payment updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await db.executeQuery("DELETE FROM PAYMENT WHERE Payment_ID = :1", [Number(req.params.id)]);
        res.json({ message: 'Payment deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
