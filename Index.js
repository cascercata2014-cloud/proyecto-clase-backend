const express = require("express"); //libreria para conexion con servidor
const cors = require("cors") ; //para conectar una url con otra
const mongoose = require("mongoose"); //crear modelos y estructuras datos
const axios = require ("axios"); //para conexiones con front end


const app = express();

app.use(cors());//utilizar cors
app.use(express.json());//usar objetos y no objetos planos
app.use(express.urlencoded({extended:true})); //



const PORT = 5000;

app.listen(PORT,function (){ //decir q se entra en una puerta en especifico
    console.log("CONECTADO AL PUERTO:" + PORT); //sale si conexion es existosa

});

const bbdd ="app-futuro"; //variable base de mongodb
const url = "mongodb+srv://catalinacastilloc:Nick-0127@cluster0.imlj97k.mongodb.net/"+bbdd+"?retryWrites=true&w=majority&appName=Cluster0"; //url para conectar con mongodb (Toca agrear la contraseña)
const connection = mongoose.connect(url); //para que se conecte con la url

connection.then(function(){
    console.log("CONTECTADO A LA BASE DE DATOS");
}).catch(function(error){
    console.log("Error en la conexión" + error);
});

require("./assets/models/mensajes.js");

const Mensajes = mongoose.model("mensajes");

app.post("/subir", function(req,res){

    const mensaje = req.body.mensaje;

    try {
        Mensajes.create(mensaje);

        res.send({
            status: true,
            message: "Mensaje Enviado"
        })
    }

    catch (error) {
        res.send({
            status: false,
            message: "No se logro enviar el mensaje", 
            error:error.message
    })
    }
});

app.get("/recibir", async function (req,res){
    try {
        const mensajes = await Mensajes.find({}); //sin await no ejecuta si se usa async
        res.send({
            status: true,
            message: "Mensajes recibidos correctamente",
            datos: mensajes
        })
    }
    catch (error){
        res.send({
            status: false,
            message:"Error al enviar el mensaje", 
            error:error.message
    })
    }

}); //get es para pedir información (catch), async para que hasat q no llegue esa base de datos no carge el resto del codigo