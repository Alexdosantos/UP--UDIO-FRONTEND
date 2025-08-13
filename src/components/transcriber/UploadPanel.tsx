import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { transcritionApi } from "@/service/transcrition/transcritionApi";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { SubmitHandler, useForm } from "react-hook-form";
import { uploadArquiveSchema } from "@/schemas/uploadArquive";
import { yupResolver } from "@hookform/resolvers/yup";
import { useQueryClient } from "@tanstack/react-query";

type UploadFormData = {
  file: FileList;
};

export const UploadPanel = () => {
  const queryClient = useQueryClient();
  const { register, handleSubmit, reset } = useForm<UploadFormData>({
    resolver: yupResolver(uploadArquiveSchema),
  });

  const mutation = useMutation({
    mutationFn: (audio: File) => transcritionApi(audio),
    onSuccess: () => {
      reset();
      toast.success("Transcrição concluída!");
      queryClient.invalidateQueries({ queryKey: ["transcriptions"] });
    },
    onError: () => {
      toast.error("Erro ao transcrever");
    },
  });

  const onSubmit: SubmitHandler<UploadFormData> = (data) => {
    const file = data.file?.[0];
    if (!file) {
      toast.error("Selecione um arquivo primeiro");
      return;
    }
    mutation.mutate(file);
  };

  return (
    <Card className="backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-black/30 border-white/20">
      <CardHeader>
        <CardTitle>Transcrever Áudio</CardTitle>
        <CardDescription>
          Envie um arquivo e receba a transcrição em segundos.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-4 items-start">
            <input
              {...register("file", { required: true })}
              type="file"
              className="block w-full text-sm file:mr-4 file:rounded-md file:border file:border-input file:bg-background file:px-4 file:py-2 file:text-foreground file:hover:bg-accent/50 "
              aria-label="Selecionar arquivo de áudio"
            />
            <div className="flex items-center gap-3">
              <Button
                size="lg"
                className="w-full btn-gradient"
                type="submit"
                disabled={mutation.isPending}
              >
                {mutation.isPending ? "Transcrevendo…" : "Enviar e Transcrever"}
              </Button>

              <Button
                variant="outline"
                onClick={() => reset()}
                disabled={mutation.isPending}
              >
                Limpar
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Formatos aceitos: MP3, WAV, M4A, AAC, OGG, WEBM.
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
