import apiClient from "@/api/apiClient";
import { DEMO_MODE, isDemoAuth } from "@/config/demoConfig";
import { demoPuntajes, getDemoProcesos, getDemoVacantes, saveDemoProceso } from "@/data/demoData";

const demoFallbackActivo = () => DEMO_MODE && isDemoAuth();

const procesoService = {
  listarProcesos: async () => {
    try {
      const { data } = await apiClient.get("/api/procesos");
      return data;
    } catch (error) {
      if (demoFallbackActivo()) return getDemoProcesos();
      throw error;
    }
  },

  crearProceso: async (payload) => {
    try {
      const { data } = await apiClient.post("/api/procesos", payload);
      return data;
    } catch (error) {
      if (demoFallbackActivo()) return saveDemoProceso(payload);
      throw error;
    }
  },

  actualizarProceso: async (id, payload) => {
    const { data } = await apiClient.put(`/api/procesos/${id}`, payload);
    return data;
  },

  listarConfiguracionPuntaje: async (procesoId) => {
    try {
      const { data } = await apiClient.get(`/api/procesos/${procesoId}/configuracion-puntaje`);
      return data;
    } catch (error) {
      if (demoFallbackActivo()) return demoPuntajes;
      throw error;
    }
  },

  guardarConfiguracionPuntaje: async (procesoId, payload) => {
    try {
      const { data } = await apiClient.post(`/api/procesos/${procesoId}/configuracion-puntaje`, payload);
      return data;
    } catch (error) {
      if (demoFallbackActivo()) return { id: Date.now(), procesoId, ...payload };
      throw error;
    }
  },

  listarVacantesPorProceso: async (procesoId) => {
    try {
      const { data } = await apiClient.get(`/api/procesos/${procesoId}/carreras`);
      return data;
    } catch (error) {
      if (demoFallbackActivo()) return getDemoVacantes();
      throw error;
    }
  },

  guardarVacantePorCarrera: async (procesoId, payload) => {
    try {
      const { data } = await apiClient.post(`/api/procesos/${procesoId}/carreras`, payload);
      return data;
    } catch (error) {
      if (demoFallbackActivo()) return { id: Date.now(), procesoId, ...payload };
      throw error;
    }
  },
};

export default procesoService;

