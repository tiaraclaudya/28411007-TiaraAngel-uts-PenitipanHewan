import express from 'express';
import {
  getAllHewan,
  getHewanById,
  createHewan,
  updateHewan,
  deleteHewan
} from '../controllers/dataHewanController.js';

const router = express.Router();

// Get semua data
router.get('/', getAllHewan);

// Get by id
router.get('/:id', getHewanById);

// create
router.post('/', createHewan);

// update
router.put('/:id', updateHewan);

// delete
router.delete('/:id', deleteHewan);

export default router;