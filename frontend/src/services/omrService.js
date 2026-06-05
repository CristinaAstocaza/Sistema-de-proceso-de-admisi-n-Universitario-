import apiClient from "@/api/apiClient";
import { DEMO_MODE, isDemoAuth } from "@/config/demoConfig";

const demoFallbackActivo = () => DEMO_MODE && isDemoAuth();
const demoUpload = (tipo, procesoId, archivo) => ({ tipo, procesoId, archivo: archivo?.name, mensaje: `Carga demo ${tipo} registrada` });

const omrService = {
  cargarIdentifi: async (procesoId, payload) => {
    const { data } = await apiClient.post(`/api/procesos/${procesoId}/cargar-identifi`, payload);
    return data;
  },

  cargarRespuest: async (procesoId, payload) => {
    const { data } = await apiClient.post(`/api/procesos/${procesoId}/cargar-respuest`, payload);
    return data;
  },

  cargarClaves: async (procesoId, payload) => {
    const { data } = await apiClient.post(`/api/procesos/${procesoId}/cargar-claves`, payload);
    return data;
  },

  subirIdentifiDbf: async (procesoId, archivo) => {
    const formData = new FormData();
    formData.append("archivo", archivo);
    try {
      const { data } = await apiClient.post(`/api/procesos/${procesoId}/upload-identifi-dbf`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return data;
    } catch (error) {
      if (demoFallbackActivo()) return demoUpload("identifi", procesoId, archivo);
      throw error;
    }
  },

  subirRespuestDbf: async (procesoId, archivo) => {
    const formData = new FormData();
    formData.append("archivo", archivo);
    try {
      const { data } = await apiClient.post(`/api/procesos/${procesoId}/upload-respuest-dbf`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return data;
    } catch (error) {
      if (demoFallbackActivo()) return demoUpload("respuest", procesoId, archivo);
      throw error;
    }
  },

  subirClavesDbf: async (procesoId, archivo) => {
    const formData = new FormData();
    formData.append("archivo", archivo);
    try {
      const { data } = await apiClient.post(`/api/procesos/${procesoId}/upload-claves-dbf`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return data;
    } catch (error) {
      if (demoFallbackActivo()) return demoUpload("claves", procesoId, archivo);
      throw error;
    }
  },

  procesar: async (procesoId) => {
    try {
      const { data } = await apiClient.post(`/api/procesos/${procesoId}/procesar`);
      return data;
    } catch (error) {
      if (demoFallbackActivo()) {
        localStorage.setItem(`demo_proceso_${procesoId}_procesado`, "true");
        return { mensaje: "Procesamiento demo ejecutado correctamente" };
      }
      throw error;
    }
  },

  generarReporte: async (procesoId) => {
    try {
      const { data } = await apiClient.post(`/api/procesos/${procesoId}/generar-reporte`);
      return data;
    } catch (error) {
      if (demoFallbackActivo()) return { mensaje: "Reporte demo generado correctamente" };
      throw error;
    }
  },
};

export default omrService;

