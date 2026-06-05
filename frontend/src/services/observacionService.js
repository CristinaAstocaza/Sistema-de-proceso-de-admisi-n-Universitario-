import apiClient from "@/api/apiClient";
import { DEMO_MODE, isDemoAuth } from "@/config/demoConfig";

const demoFallbackActivo = () => DEMO_MODE && isDemoAuth();

const observacionService = {
  listarIncidencias: async (procesoId) => {
    try {
      const { data } = await apiClient.get(`/api/procesos/${procesoId}/incidencias`);
      return data;
    } catch (error) {
      if (demoFallbackActivo()) return [];
      throw error;
    }
  },

  resolverIncidencia: async (incidenciaId, payload) => {
    const { data } = await apiClient.post(`/api/incidencias/${incidenciaId}/resolver`, payload);
    return data;
  },

  anularAlumno: async (procesoId, codigo, payload) => {
    const { data } = await apiClient.post(`/api/procesos/${procesoId}/alumnos/${codigo}/anular`, payload);
    return data;
  },

  crearAnulacion: async (payload) => {
    const { data } = await apiClient.post("/api/anulaciones", payload);
    return data;
  },

  listarAnulaciones: async (procesoId) => {
    const { data } = await apiClient.get(`/api/procesos/${procesoId}/anulaciones`);
    return data;
  },
};

export default observacionService;

