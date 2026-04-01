require('dotenv').config();

const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');

const sequelize = require('./config/db');
const User = require('./models/User');
const Item = require('./models/Item');

const authRoutes = require('./routes/authRoutes');
const itemRoutes = require('./routes/itemRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

User.hasMany(Item, { foreignKey: 'userId', onDelete: 'CASCADE' });
Item.belongsTo(User, { foreignKey: 'userId' });

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Backend Semana 16 OK' });
});

app.use('/auth', authRoutes);
app.use('/items', itemRoutes);

const seedDefaultUser = async () => {
  const existingUser = await User.findOne({ where: { username: 'admin' } });

  if (!existingUser) {
    const passwordHash = await bcrypt.hash('admin123', 10);

    await User.create({
      username: 'admin',
      passwordHash,
    });

    console.log('Usuario demo creado: admin / admin123');
  } else {
    console.log('Usuario demo ya existe: admin / admin123');
  }
};

const startServer = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    await seedDefaultUser();

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al iniciar el backend:', error);
    process.exit(1);
  }
};

startServer();