import mongoose from "mongoose";

async function conectaNaDatabase(){
    mongoose.connect(process.env.DB_CONNECTION_STRING).catch((error) => {
        console.error("Erro ao conectar ao banco de dados:", error);
        throw error;
    });

    return mongoose.connection;
} 

export default conectaNaDatabase;