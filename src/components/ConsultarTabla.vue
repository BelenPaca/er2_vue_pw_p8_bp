<template>
  <div class="contairner_consultar_tabla">
    <div class="boton_consultar">
        <button @click="obtenerEstudiantes()" :disabled="cargando">
            {{ cargando ? 'cargando...' : 'Consultar Estudiantes' }}
        </button>
        
        <div v-if="error" class="mensaje-error">
            {{ error }}
        </div>
        <div class="tabla" v-if="mostrarTabla">
            <table border="1" cellspacing="0">
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Cédula</th>
                        <th>Acción</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="est in estudiantes" :key="est.cedula">
                        <td>{{ est.nombre }}</td>
                        <td>{{ est.cedula }}</td>
                        <td><button>Vizualizar</button></td>
                    </tr>
                </tbody>
            </table>

        </div>

    </div>
 
  </div>
</template>

<script>
import { obtenerTodasFachada} from '@/clients/EstudianteClients.js';
export default {
    data() {
        return {
            estudiantes: [],
            cargando: false,
            error: null,
            mostrarTabla: false
        }
    },
    methods: {
        async obtenerEstudiantes() {
            try {
                this.cargando = true;
                this.error = null;
                this.mostrarTabla = false; 
                
                const datos = await obtenerTodasFachada();
                this.estudiantes = datos || [];
                
                
                this.mostrarTabla = true;
            } catch (error) {
                console.error('Error al obtener estudiantes:', error);
                this.error = 'Error al cargar los estudiantes';
                this.estudiantes = [];
                this.mostrarTabla = false; 
            } finally {
                this.cargando = false;
            }
        }
    }



};
</script>

<style scoped>
.contairner_consultar_tabla {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 20px;
    width: 100%;
}

.boton_consultar {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    width: 100%;
}

button {
    padding: 10px;
    background-color: #42b983;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 15px;
    transition: background-color 0.3s;
}

.tabla {
    width: 100%;
    max-width: 1000px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin-top: 20px;
}

table {
    width: 100%;
    background-color: white;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    border-radius: 5px;
    
}

td button {
    padding: 5px 10px;
    background-color: #007bff;
    font-size: 12px;
}

.mensaje-error {
    color: #c62828;
    background-color: #ffebee;
    padding: 10px;
    border-radius: 5px;
    border: 1px solid #ffcdd2;
    text-align: center;
}
</style>