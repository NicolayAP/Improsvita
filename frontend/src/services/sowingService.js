// src/services/sowingService.js
import axios from "axios";

const API_URL = process.env.REACT_APP_SOWING_API || "http://localhost:8082";
const SOWING_ENDPOINT = `${API_URL}/sowings`;

/**
 * Obtener todas las siembras
 */
export const getAllSowings = () => axios.get(SOWING_ENDPOINT);

/**
 * Obtener siembras activas (apartadas)
 */
export const getActiveSowings = () => 
  axios.get(`${SOWING_ENDPOINT}/active`);

/**
 * Obtener una siembra por ID
 */
export const getSowingById = (id) => 
  axios.get(`${SOWING_ENDPOINT}/${id}`);

/**
 * Crear/Registrar una nueva siembra
 */
export const createSowing = (data) => 
  axios.post(SOWING_ENDPOINT, data);

/**
 * Alias para createSowing - para mantener compatibilidad
 * ✅ ESTA ES LA FUNCIÓN QUE FALTABA
 */
export const registerSowing = (data) => 
  axios.post(SOWING_ENDPOINT, data);

/**
 * Actualizar una siembra (contacto o disponibilidad)
 */
export const updateSowing = (id, data) => 
  axios.put(`${SOWING_ENDPOINT}/${id}`, data);

/**
 * Actualizar el estado del ciclo de una siembra
 */
export const updateSowingStatus = (id, status) =>
  axios.patch(`${SOWING_ENDPOINT}/${id}/status`, null, {
    params: { status }
  });

/**
 * Eliminar una siembra
 */
export const deleteSowing = (id) => 
  axios.delete(`${SOWING_ENDPOINT}/${id}`);

/**
 * Obtener siembras listas para cosecha/venta
 */
export const getSowingsReadyForSale = () =>
  axios.get(`${SOWING_ENDPOINT}/ready`);

/**
 * Reducir la cantidad de una siembra
 */
export const reduceQuantity = (id, amount) =>
  axios.put(`${SOWING_ENDPOINT}/${id}/reduce`, null, {
    params: { amount }
  });

// Exportación por defecto (opcional)
export default {
  getAllSowings,
  getActiveSowings,
  getSowingById,
  createSowing,
  registerSowing, // ✅ Ahora está exportada
  updateSowing,
  updateSowingStatus,
  deleteSowing,
  getSowingsReadyForSale,
  reduceQuantity,
};