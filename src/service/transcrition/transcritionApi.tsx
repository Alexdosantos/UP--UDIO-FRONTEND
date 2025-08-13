import { api } from "@/api/internal/api";

export const transcritionApi = (audio: File) => {
  try {
    const formData = new FormData();
    formData.append("audio", audio);
    const response = api.post("/transcribe/create", formData, {
      headers: {
        "Content-Type": "multipart/form-data",

        Accept: "multipart/form-data",
      },
    });
    return response;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
