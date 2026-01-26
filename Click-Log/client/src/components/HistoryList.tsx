import { format } from "date-fns";
import { pt } from "date-fns/locale";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, MousePointer2 } from "lucide-react";
import type { Click } from "@shared/schema";

interface HistoryListProps {
  clicks: Click[];
  isLoading: boolean;
}

export function HistoryList({ clicks, isLoading }: HistoryListProps) {
  if (isLoading) {
    return (
      <div className="w-full space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-16 bg-muted/50 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (clicks.length === 0) {
    return (
      <div className="text-center py-20 bg-white/50 rounded-3xl border border-dashed border-border/60">
        <MousePointer2 className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-muted-foreground">Sem cliques ainda</h3>
        <p className="text-sm text-muted-foreground/60">Comece a clicar nos botões acima!</p>
      </div>
    );
  }

  // Sort by latest first
  const sortedClicks = [...clicks].sort((a, b) => 
    new Date(b.clickedAt).getTime() - new Date(a.clickedAt).getTime()
  );

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-border/50 overflow-hidden">
      <div className="p-6 border-b border-border/40 bg-gray-50/50 flex items-center gap-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Clock className="w-5 h-5 text-primary" />
        </div>
        <h2 className="text-xl font-bold text-foreground">Histórico de Atividade</h2>
        <span className="ml-auto text-xs font-semibold px-3 py-1 bg-white border border-border rounded-full text-muted-foreground">
          {clicks.length} total
        </span>
      </div>

      <div className="max-h-[500px] overflow-y-auto p-4 space-y-2">
        <AnimatePresence initial={false}>
          {sortedClicks.map((click) => (
            <motion.div
              key={click.id}
              initial={{ opacity: 0, height: 0, y: -20 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="group flex items-center justify-between p-4 rounded-xl hover:bg-muted/30 border border-transparent hover:border-border/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shadow-sm
                  ${getButtonColor(click.buttonId)}
                `}>
                  {click.buttonId}
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    Botão {click.buttonId} Clicado
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Registado via API
                  </p>
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-sm font-medium text-foreground tabular-nums">
                  {format(new Date(click.clickedAt), "HH:mm:ss")}
                </p>
                <p className="text-xs text-muted-foreground text-capitalize">
                  {format(new Date(click.clickedAt), "d 'de' MMMM, yyyy", { locale: pt })}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

function getButtonColor(id: string) {
  switch (id) {
    case "1": return "bg-blue-500";
    case "2": return "bg-purple-500";
    case "3": return "bg-emerald-500";
    case "4": return "bg-rose-500";
    default: return "bg-gray-500";
  }
}
