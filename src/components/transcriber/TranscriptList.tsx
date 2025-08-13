import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { IGetTrancritionsResponse } from "@/types/IGetTrancritionsResponse";
import { Button } from "../ui/button";
import { Trash } from "lucide-react";

interface TranscriptListProps {
  items: IGetTrancritionsResponse[] | undefined;
  onDelete: (id: number) => void;
}

export const TranscriptList = ({ items, onDelete }: TranscriptListProps) => {
  if (!items?.length) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Suas Transcrições</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Nenhuma transcrição ainda. Envie um áudio para começar.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Suas Transcrições</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <Dialog key={(item?.id ?? "local") + idx}>
              <DialogTrigger asChild>
                <button
                  className="w-full text-left"
                  aria-label={`Abrir transcrição de ${item?.transcription}`}
                >
                  <div className="rounded-lg border bg-card p-4 hover:shadow-md transition-shadow h-full">
                    <div className="flex items-center justify-between">
                      <p
                        className="font-medium truncate"
                        title={item?.transcription}
                      >
                        {`${item?.id} - Transcrição`}
                      </p>
                    </div>
                    {item?.createdAt && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(item?.createdAt).toLocaleString()}
                      </p>
                    )}
                    <p className="text-sm text-muted-foreground mt-2 break-words sm:truncate line-clamp-2">
                      {item?.transcription || "(Sem conteúdo)"}
                    </p>
                  </div>
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl ">
                <DialogHeader>
                  <DialogTitle className="truncate">
                    {`${item.id} - Transcrição`}{" "}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDelete(item?.id)}
                    >
                      <Trash className="h-4 w-4" />
                    </Button>
                  </DialogTitle>
                </DialogHeader>
                {item?.createdAt && (
                  <p className="text-xs text-muted-foreground">
                    {new Date(item?.createdAt).toLocaleString()}
                  </p>
                )}
                <div className="mt-3">
                  <p className="text-sm leading-relaxed whitespace-pre-wrap break-words text-left">
                    {item?.transcription || "(Sem conteúdo)"}
                  </p>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
