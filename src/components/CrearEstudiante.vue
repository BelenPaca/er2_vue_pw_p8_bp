//crear formulario 
<template>
    <div class="container_crear">
        <h1>Crear Estudiante    </h1>

        <div class="formulario">
            <p type="Nombre"><input type="text" v-model="nombre"></p>
            <p type="Apellido"><input type="text" v-model="apellido"></p>
            <p type="Cedula"><input type="text" v-model="cedula"></p>
            <p type="Fecha de Nacimiento"><input type="date" v-model="fechaNacimiento"></p>
            <p type="Genero">
                <select v-model="genero">
                    <option value="">Seleccionar género</option>
                    <option value="Masculino">Masculino</option>
                    <option value="Femenino">Femenino</option>
                </select>
            </p>
            <button @click="guardar()">Guardar</button>

            <div class="mensaje" v-if="mensajeExito">
                <h3> {{ mensajeExito }} </h3>
            </div>

            <div class="mensaje error" v-if="mensajeError">
                <h3> {{ mensajeError }} </h3>
            </div>

        </div>

    </div>
</template>

<script>
import { guardarFachada } from '@/clients/EstudianteClients.js';
export default {
    data() {
        return {
            nombre: '',
            apellido: '',
            cedula: '',
            fechaNacimiento: '',
            genero: '',
            mensajeExito: null,
            mensajeError: null
        }
    },
    methods: {
        async guardar() {
            try {
                const bodyEstudiante = {
                    nombre: this.nombre,
                    apellido: this.apellido,
                    cedula: this.cedula,
                    fechaNacimiento: this.fechaNacimiento,
                    genero: this.genero
                }

                if (!this.nombre || !this.apellido || !this.cedula || !this.fechaNacimiento || !this.genero) {
                    this.mensajeError = 'Por favor, complete todos los campos';
                    setTimeout(() => {
                        this.mensajeError = null;
                    }, 1000);
                    return;
                }

                console.log('Datos a enviar:', bodyEstudiante); 

                this.mensajeError = null;
                const resultado = await guardarFachada(bodyEstudiante);
                console.log('Resultado del servidor:', resultado); 
                
                this.mensajeExito = 'Estudiante guardado exitosamente';
                setTimeout(() => {
                    this.mensajeExito = null;
                    this.reiniciarVariables();
                }, 10000);

            } catch (error) {
                console.error('Error completo:', error);
                console.error('Respuesta del servidor:', error.response);
                console.error('Status:', error.response?.status);
                console.error('Data:', error.response?.data);
                
                this.mensajeError = mensajeError;
                setTimeout(() => {
                    this.mensajeError = null;
                }, 8000);
            }
        },
        reiniciarVariables() {
            this.nombre = '';
            this.apellido = '';
            this.cedula = '';
            this.fechaNacimiento = '';
            this.genero = '';
            this.mensajeError = null;
        }
    }


}
</script>

<style scoped>
.container_crear {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    gap: 20px;

}

.formulario {
    border: 2px solid;
    width: 15%;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 15px;
    padding: 15px;
}

input {
    width: 100%;
    height: 20px;

}

select {
    width: 100%;
    height: 26px;
    border: 1px solid;
    border-radius: 2px;
    padding: 2px;
}

p:before {
    content: attr(type)': ';
    display: block;
    text-align: left;
}

p {
    width: 100%;
}

button {
    padding: 10px;
    background: #42b983;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}

.mensaje {
    padding: 10px;
    border-radius: 5px;
    margin-top: 10px;
    text-align: center;
    max-width: 400px;
    word-wrap: break-word;
}

.mensaje.error {
    background-color: #ffebee;
    color: #c62828;
    border: 1px solid #ffcdd2;
    font-size: 14px;
}
</style> 


