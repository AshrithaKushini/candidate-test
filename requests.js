import { Router } from 'express';
import { getDb } from '../db.js';

const router = Router();

router.get('/requests', async (req, res) => {
  try {
    const { employee_name } = req.query;
    const db = getDb();
    
    const filter = employee_name ? { employee_name: employee_name } : {};
    const requests = await db.collection('requests')
      .find(filter)
      .sort({ created_at: -1 })
      .toArray();
    
    res.json(requests);
  } catch (error) {
    console.error('Error fetching requests:', error);
    res.status(500).json({ error: 'Failed to fetch requests' });
  }
});

router.post('/requests', async (req, res) => {
  try {
    const { employee_name, category, description } = req.body;

    if (!employee_name || !category || !description) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const db = getDb();
    const newRequest = {
      employee_name,
      category,
      description,
      status: 'Submitted',
      created_at: new Date(),
      updated_at: new Date()
    };

    const result = await db.collection('requests').insertOne(newRequest);
    const insertedRequest = await db.collection('requests').findOne({ _id: result.insertedId });

    res.status(201).json({
      id: result.insertedId.toString(),
      ...newRequest
    });
  } catch (error) {
    console.error('Error creating request:', error);
    res.status(500).json({ error: 'Failed to create request' });
  }
});

router.patch('/requests/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }

    const db = getDb();
    const { ObjectId } = await import('mongodb');
    
    const result = await db.collection('requests').findOneAndUpdate(
      { _id: new ObjectId(id) },
      { 
        $set: { 
          status,
          updated_at: new Date()
        }
      },
      { returnDocument: 'after' }
    );

    if (!result) {
      return res.status(404).json({ error: 'Request not found' });
    }

    res.json({
      id: result._id.toString(),
      employee_name: result.employee_name,
      category: result.category,
      description: result.description,
      status: result.status,
      created_at: result.created_at,
      updated_at: result.updated_at
    });
  } catch (error) {
    console.error('Error updating request:', error);
    res.status(500).json({ error: 'Failed to update request' });
  }
});

export default router;