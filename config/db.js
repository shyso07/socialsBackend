// const { Sequelize } = require('sequelize');
// require('dotenv').config();

// // Create a Sequelize instance and connect to the MySQL database
// const sequelize = new Sequelize(
//   process.env.DB_NAME || 'socials_backend',
//   process.env.DB_USER || 'root',
//   process.env.DB_PASS || '',
//   {
//     host: process.env.DB_HOST || 'localhost',
//     dialect: 'mysql',
//     port: process.env.DB_PORT || 3306,
//     logging: false, // Set to true to see the SQL queries in the console
//   }
// );

// // Test the connection
// sequelize.authenticate()
//   .then(() => {
//     console.log('Database connected!');
//   })
//   .catch((err) => {
//     console.error('Database connection failed:', err);
//   });

// module.exports = sequelize;

const { Sequelize } = require('sequelize');
require('dotenv').config();

// Create a Sequelize instance and connect to the MySQL database
const sequelize = new Sequelize(
  process.env.DB_NAME || 'socials_backend',
  process.env.DB_USER || 'root',
  process.env.DB_PASS || '',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'mysql',
    port: parseInt(process.env.DB_PORT) || 3306,
    logging: false, // Set to true to see SQL queries
    dialectOptions: {
      ssl: process.env.DB_HOST !== 'localhost' ? {
        require: true,
        rejectUnauthorized: false
      } : null
    }
  }
);

// Test the connection
sequelize.authenticate()
  .then(() => {
    console.log('Database connected!');
  })
  .catch((err) => {
    console.error('Database connection failed:', err);
  });

module.exports = sequelize;