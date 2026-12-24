
      const express = require('express');
  const db = require('./db');
                    require('dotenv').config();

             const app = express();

           app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to Sunbeam Project API');
      });

           app.get('/users', async (req, res) => {
             try {
        const [rows] = await db.execute(
                         'SELECT * FROM users'
        );
       
        res.json(rows);
                } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/users/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const [rows] = await db.execute(
            'SELECT * FROM users WHERE user_id = ?',
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                message: 'User not found'
            });
        }
       
        res.json(rows[0]);
      } catch (error) {
        res.status(500).json({ error: error.message });
    }
   });

             app.post('/users', async (req, res) => {
      try {
        const {
            name, email, password, phone,
            designation, role, status
        } = req.body;

        const [result] = await db.execute(
            `INSERT INTO users
            (name, email, password, phone, designation, role, status)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [name, email, password, phone, designation, role, status]
        );

        res.status(201).json({
            message: 'User inserted successfully',
            user_id: result.insertId
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/users/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const {
            name, email, password, phone,
            designation, role, status
        } = req.body;

        const [result] = await db.execute(
            `UPDATE users SET
            name = ?, email = ?, password = ?, phone = ?,
            designation = ?, role = ?, status = ?
            WHERE user_id = ?`,
            [name, email, password, phone, designation, role, status, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

                 res.json({ message: 'User updated successfully' });
                 } catch (error) {
                    res.status(500).json({ error: error.message });
    }
          });

                 app.patch('/users/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const [result] = await db.execute(
            'UPDATE users SET status = ? WHERE user_id = ?',
            [status, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.json({ message: 'User status updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

                   app.delete('/users/:id', async (req, res) => {
    try {
        const { id } = req.params;
 
        const [result] = await db.execute(
            'DELETE FROM users WHERE user_id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

           const PORT = process.env.PORT || 5000;

           app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
