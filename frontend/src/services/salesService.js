import axios from "axios";

const API_URL = process.env.REACT_APP_SALES_API || "http://localhost:8084";
const SALES_ENDPOINT = `${API_URL}/sales`;

export const getAllSales = () => axios.get(SALES_ENDPOINT);

export const getSalesBySowing = (sowingId) =>
  axios.get(`${SALES_ENDPOINT}/sowing/${sowingId}`);

export const createSale = (data) =>
  axios.post(SALES_ENDPOINT, data);

export const updateSale = (id, data) =>
  axios.put(`${SALES_ENDPOINT}/${id}`, data);

export const deleteSale = (id) =>
  axios.delete(`${SALES_ENDPOINT}/${id}`);
