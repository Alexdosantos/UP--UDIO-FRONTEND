import { UploadPanel } from "@/components/transcriber/UploadPanel";
import { TranscriptList } from "@/components/transcriber/TranscriptList";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getTrancritions } from "@/service/transcrition/getTrancritions";
import { deleteTranscritions } from "@/service/transcrition/delteTranscritions";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

const Home = () => {
  const queryClient = useQueryClient();
  const { data: getTrancritionsData } = useQuery({
    queryKey: ["transcriptions"],
    queryFn: () => getTrancritions(),
  });

  const mutation = useMutation({
    mutationFn: (id: number) => deleteTranscritions(id),
    onSuccess: () => {
      toast.success("Transcrição excluída com sucesso!");
      queryClient.invalidateQueries({ queryKey: ["transcriptions"] });
    },
    onError: () => {
      toast.error("Erro ao excluir transcrição");
    },
  });
  return (
    <div className="flex flex-col items-center">
      <main className="container p-5 ">
        <section className="grid gap-8 md:grid-cols-2 items-start">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-3">
              Transcrição de Áudio com Deepgram
            </h1>
            <p className="text-muted-foreground mb-6">
              Envie arquivos de áudio (.mp3, .wav, .m4a...) e visualize a
              transcrição automaticamente. Simples, rápido e preciso.
            </p>
            <UploadPanel />
          </div>
          <div>
            <TranscriptList
              items={getTrancritionsData}
              onDelete={mutation.mutate}
            />
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
