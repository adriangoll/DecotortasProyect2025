import { Sequelize } from "sequelize";
import dotenv from 'dotenv';

//carga variables de entorno (.env)
dotenv.config();


// -- Insertar admin (password = admin123 encriptado con bcrypt)
//INSERT INTO admins (email, password) VALUES
//('admin@tienda.com', '$2b$10$D2zxi.RjZsZtqDg6kFzPpeGh0J/n9d.t0ZjQdTw1hSmv6m9o1gM3K');
//Extraer variables de entorno
const dbName = process.env.DB_NAME || 'decotortas_db';

const dbUser = process.env.DB_USER || 'root';

const dbPassword = process.env.DB_PASSWORD || 'Lara2010#';

const dbHost = process.env.DB_HOST || 'localhost';

const dbDialect = process.env.DB_DIALECT || 'mysql';

const dbPort = process.env.DB_PORT || 3306;

//Creamos la instancia de sequalize

const sequelize = new Sequelize(dbName, dbUser, dbPassword,{
    host:dbHost,
    dialect: dbDialect,
    port: dbPort,
    logging: false //Desactiva los logs de SQL


})
try {
  await sequelize.authenticate();
  console.log("✅ Conexión con la base de datos establecida correctamente");
} catch (error) {
  console.error("❌ Error de conexión a la base de datos:", error.message);
}

export default sequelize;
