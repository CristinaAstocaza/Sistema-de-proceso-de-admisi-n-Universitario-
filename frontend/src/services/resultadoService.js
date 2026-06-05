import apiClient from "@/api/apiClient";
import { DEMO_MODE, isDemoAuth } from "@/config/demoConfig";
import { getDemoDetalleAlumno, getDemoEstadisticas, getDemoResultados } from "@/data/demoData";

const demoFallbackActivo = () => DEMO_MODE && isDemoAuth();

const resultadoService = {
  obtenerResultados: async (procesoId) => {
    try {
      const { data } = await apiClient.get(`/api/procesos/${procesoId}/resultados`);
      return data;
    } catch (error) {
      if (demoFallbackActivo()) return getDemoResultados();
      throw error;
    }
  },

  obtenerEstadisticas: async (procesoId) => {
    try {
      const { data } = await apiClient.get(`/api/procesos/${procesoId}/estadisticas`);
      return data;
    } catch (error) {
      if (demoFallbackActivo()) return getDemoEstadisticas();
      throw error;
    }
  },

  obtenerDetalleAlumno: async (procesoId, codigo) => {
    try {
      const { data } = await apiClient.get(`/api/procesos/${procesoId}/alumnos/${codigo}/detalle`);
      return data;
    } catch (error) {
      if (demoFallbackActivo()) return getDemoDetalleAlumno(codigo);
      throw error;
    }
  },

  ajustarResultadoManual: async (procesoId, codigo, payload) => {
    const { data } = await apiClient.post(`/api/procesos/${procesoId}/alumnos/${codigo}/ajustar-resultado`, payload);
    return data;
  },

  obtenerReporteFinal: async (procesoId) => {
    try {
      const { data } = await apiClient.get(`/api/procesos/${procesoId}/reporte-final`);
      return data;
    } catch (error) {
      if (demoFallbackActivo()) return getDemoResultados();
      throw error;
    }
  },

  obtenerReporteFinalPorCarrera: async (procesoId, carreraId) => {
    const { data } = await apiClient.get(`/api/procesos/${procesoId}/reporte-final/carrera/${carreraId}`);
    return data;
  },
};

export default resultadoService;

