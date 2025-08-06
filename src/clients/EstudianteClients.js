import axios from "axios";

const API_URL = "http://localhost:8081/api/universidad/v1/estudiantes";

const guardar = async (body) => {
    const response = await axios.post(API_URL, body);
    return response.data;
}

const obtenerTodas = async () => {
    const response = await axios.get(API_URL);
    return response.data;
}

// Funciones Fachada

export const guardarFachada = async (body) => {
    return await guardar(body);
}

export const obtenerTodasFachada = async () => {
    return await obtenerTodas();
}

