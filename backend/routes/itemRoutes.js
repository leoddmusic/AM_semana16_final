const express = require('express');
const Item = require('../models/Item');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);

router.get('/', async (req, res) => {
  try {
    const items = await Item.findAll({
      where: { userId: req.user.id },
      order: [['id', 'DESC']],
    });

    return res.json(items);
  } catch (error) {
    console.error('Error al listar items:', error);
    return res.status(500).json({ message: 'Error al listar items' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const item = await Item.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id,
      },
    });

    if (!item) {
      return res.status(404).json({ message: 'Item no encontrado' });
    }

    return res.json(item);
  } catch (error) {
    console.error('Error al obtener item:', error);
    return res.status(500).json({ message: 'Error al obtener item' });
  }
});

router.post('/', async (req, res) => {
  const { title, description, status } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ message: 'El título es obligatorio' });
  }

  try {
    const newItem = await Item.create({
      title: title.trim(),
      description: description ? description.trim() : '',
      status: status || 'pendiente',
      userId: req.user.id,
    });

    return res.status(201).json(newItem);
  } catch (error) {
    console.error('Error al crear item:', error);
    return res.status(500).json({ message: 'Error al crear item' });
  }
});

router.put('/:id', async (req, res) => {
  const { title, description, status } = req.body;

  try {
    const item = await Item.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id,
      },
    });

    if (!item) {
      return res.status(404).json({ message: 'Item no encontrado' });
    }

    if (title !== undefined) item.title = title.trim();
    if (description !== undefined) item.description = description.trim();
    if (status !== undefined) item.status = status;

    await item.save();

    return res.json(item);
  } catch (error) {
    console.error('Error al actualizar item:', error);
    return res.status(500).json({ message: 'Error al actualizar item' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const item = await Item.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id,
      },
    });

    if (!item) {
      return res.status(404).json({ message: 'Item no encontrado' });
    }

    await item.destroy();

    return res.json({ message: 'Item eliminado correctamente' });
  } catch (error) {
    console.error('Error al eliminar item:', error);
    return res.status(500).json({ message: 'Error al eliminar item' });
  }
});

module.exports = router;