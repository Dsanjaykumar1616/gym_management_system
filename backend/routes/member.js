const express = require('express');
const router = express.Router();
const db = require('../db');

// Create Member
router.post('/', async (req, res) => {
    try {
        const { Name, Phone_No, Join_Date, Membership_Status } = req.body;
        // In Oracle, to get the inserted ID we can use RETURNING INTO
        const result = await db.executeQuery(
            `INSERT INTO MEMBER (Name, Phone_No, Join_Date, Membership_Status) 
             VALUES (:1, :2, TO_DATE(:3, 'YYYY-MM-DD'), :4) 
             RETURNING Member_ID INTO :id`,
            [Name, Phone_No, Join_Date, Membership_Status, { dir: require('oracledb').BIND_OUT, type: require('oracledb').NUMBER }]
        );
        res.status(201).json({ id: result.outBinds[0][0], message: 'Member created successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get All Members
router.get('/', async (req, res) => {
    try {
        const result = await db.executeQuery("SELECT * FROM MEMBER");
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update Member
router.put('/:id', async (req, res) => {
    try {
        const { Name, Phone_No, Join_Date, Membership_Status } = req.body;
        await db.executeQuery(
            "UPDATE MEMBER SET Name = :1, Phone_No = :2, Join_Date = TO_DATE(:3, 'YYYY-MM-DD'), Membership_Status = :4 WHERE Member_ID = :5",
            [Name, Phone_No, Join_Date, Membership_Status, Number(req.params.id)]
        );
        res.json({ message: 'Member updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete Member
router.delete('/:id', async (req, res) => {
    try {
        await db.executeQuery("DELETE FROM MEMBER WHERE Member_ID = :1", [Number(req.params.id)]);
        res.json({ message: 'Member deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
