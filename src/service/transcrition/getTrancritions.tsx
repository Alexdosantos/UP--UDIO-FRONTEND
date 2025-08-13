import { api } from "@/api/internal/api";
import { IGetTrancritionsResponse } from "@/types/IGetTrancritionsResponse";

export const getTrancritions = async (): Promise<
  IGetTrancritionsResponse[]
> => {
  try {
    const response = await api.get("/transcribe/all", {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
