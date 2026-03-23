const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/', async (req, res) => {
    try {
        const { Equipment_Name, Quantity, Condition_Status } = req.body;
        const result = await db.executeQuery(
            `INSERT INTO EQUIPMENT (Equipment_Name, Quantity, Condition_Status) 
             VALUES (:1, :2, :3) 
             RETURNING Equipment_ID INTO :id`,
            [Equipment_Name, Quantity, Condition_Status, { dir: require('oracledb').BIND_OUT, type: require('oracledb').NUMBER }]
        );
        res.status(201).json({ id: result.outBinds[0][0], message: 'Equipment added successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const result = await db.executeQuery("SELECT * FROM EQUIPMENT");
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const { Equipment_Name, Quantity, Condition_Status } = req.body;
        await db.executeQuery(
            "UPDATE EQUIPMENT SET Equipment_Name = :1, Quantity = :2, Condition_Status = :3 WHERE Equipment_ID = :4",
            [Equipment_Name, Quantity, Condition_Status, Number(req.params.id)]
        );
        res.json({ message: 'Equipment updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await db.executeQuery("DELETE FROM EQUIPMENT WHERE Equipment_ID = :1", [Number(req.params.id)]);
        res.json({ message: 'Equipment deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
