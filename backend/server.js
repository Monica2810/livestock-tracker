const express = require('express');
const cors = require('cors');
require('dotenv').config();

const animalsRouter = require('./routes/animals');
const vaccinationsRouter = require('./routes/vaccinations');
const healthRouter = require('./routes/health');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/animals', animalsRouter);
app.use('/vaccinations', vaccinationsRouter);
app.use('/health-records', healthRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));