import { api } from "@/api/internal/api";

export const deleteTranscritions = async (id: number) => {
  try {
    const response = await api.delete(`/transcribe/delete/${id}`, {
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
