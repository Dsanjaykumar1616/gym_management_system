const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/', async (req, res) => {
    try {
        const { Trainer_Name, Phone_Number, Specialization } = req.body;
        const result = await db.executeQuery(
            `INSERT INTO TRAINER (Trainer_Name, Phone_Number, Specialization) 
             VALUES (:1, :2, :3) 
             RETURNING Trainer_ID INTO :id`,
            [Trainer_Name, Phone_Number, Specialization, { dir: require('oracledb').BIND_OUT, type: require('oracledb').NUMBER }]
        );
        res.status(201).json({ id: result.outBinds[0][0], message: 'Trainer created successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const result = await db.executeQuery("SELECT * FROM TRAINER");
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const { Trainer_Name, Phone_Number, Specialization } = req.body;
        await db.executeQuery(
            "UPDATE TRAINER SET Trainer_Name = :1, Phone_Number = :2, Specialization = :3 WHERE Trainer_ID = :4",
            [Trainer_Name, Phone_Number, Specialization, Number(req.params.id)]
        );
        res.json({ message: 'Trainer updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await db.executeQuery("DELETE FROM TRAINER WHERE Trainer_ID = :1", [Number(req.params.id)]);
        res.json({ message: 'Trainer deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
