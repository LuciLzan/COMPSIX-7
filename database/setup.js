const { Sequelize, DataTypes } = require("sequelize");
require('dotenv').config();
const db = new Sequelize({
    dialect: 'sqlite',
    storage: `database/${process.env.DB_NAME}`,
    logging: console.log // Not necessary, but shows SQL queries in the console
})

const tracks = db.define("tracks",{
    "trackID":{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    "songTitle":{
        type: DataTypes.STRING,
        allowNull: false
    },
    "artistName": {
        type: DataTypes.STRING,
        allowNull: false
    },
    "albumName": {
        type: DataTypes.STRING,
        allowNull: false
    },
    "genre": {
        type: DataTypes.STRING,
        allowNull: false
    },
    "duration": {
        type: DataTypes.INTEGER,
    },
    "releaseYear": {
        type: DataTypes.INTEGER,
    }
})

//Via https://app.rize.education/courses/4751/resource/157966c9-f9dc-45df-9eb5-4e1b6013537b?weekId=10838
async function setupDatabase() {
    try {
        await db.authenticate();
        console.log('Connection to database established successfully.');

        await db.sync({ force: true })
        console.log('Database file created at:',
            `database/${process.env.DB_NAME}`);

        await db.close();
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}



// Run setup if this file is executed directly
if (require.main === module) {
    setupDatabase();
}

module.exports = {db,tracks};