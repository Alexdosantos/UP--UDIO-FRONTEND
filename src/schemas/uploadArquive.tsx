import * as yup from "yup";

export const uploadArquiveSchema = yup.object({
  file: yup
    .mixed<FileList>()
    .required("Selecione um arquivo")
    .test("fileFormat", "Formato inválido", (value) => {
      if (!value || value.length === 0) return false;
      const file = value[0];
      const allowedTypes = [
        "audio/mpeg",
        "audio/wav",
        "audio/x-wav",
        "audio/mp4",
        "audio/x-m4a",
        "audio/aac",
        "audio/ogg",
        "audio/webm",
      ];
      return allowedTypes.includes(file.type);
    }),
});

export type UploadFormData = yup.InferType<typeof uploadArquiveSchema>;
