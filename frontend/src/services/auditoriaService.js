import apiClient from "@/api/apiClient";
import { DEMO_MODE, isDemoAuth } from "@/config/demoConfig";
import { getDemoAuditoria } from "@/data/demoData";

const demoFallbackActivo = () => DEMO_MODE && isDemoAuth();

const auditoriaService = {
  listarAuditoria: async (params = {}) => {
    try {
      const { data } = await apiClient.get("/api/auditoria", { params });
      return data;
    } catch (error) {
      if (demoFallbackActivo()) return getDemoAuditoria();
      throw error;
    }
  },
};

export default auditoriaService;

