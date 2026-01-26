import { useClicks, useRegisterClick } from "@/hooks/use-clicks";
import { ClickButton } from "@/components/ClickButton";
import { useToast } from "@/hooks/use-toast";
import { Zap, HelpCircle, X, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { pt } from "date-fns/locale";

interface ConfirmationData {
  id: string;
  name: string;
  count: number;
  total: number;
  date: Date;
}

export default function Home() {
  const { data: clicks = [], isLoading } = useClicks();
  const { mutate: registerClick, isPending } = useRegisterClick();
  const { toast } = useToast();
  const [showHelp, setShowHelp] = useState(false);
  const [confirmation, setConfirmation] = useState<ConfirmationData | null>(null);

  const buttonNames: Record<string, string> = {
    "1": "Professor",
    "2": "Aluno",
    "3": "Funcionária",
    "4": "Encarregados de Educação"
  };

  const handleButtonClick = (buttonId: string) => {
    registerClick(
      { buttonId },
      {
        onSuccess: (data) => {
          const name = buttonNames[buttonId];
          const buttonClicks = clicks.filter(c => c.buttonId === buttonId).length + 1;
          const totalClicks = clicks.length + 1;
          
          setConfirmation({
            id: buttonId,
            name: name,
            count: buttonClicks,
            total: totalClicks,
            date: new Date()
          });
        },
        onError: (error) => {
          toast({
            title: "Erro",
            description: error.message,
            variant: "destructive",
          });
        },
      }
    );
  };

  const getButtonCount = (id: string) => {
    return clicks.filter(c => c.buttonId === id).length;
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 lg:p-12 font-sans selection:bg-primary/20">
      <div className="max-w-4xl mx-auto space-y-12 relative">
        
        {/* Help Button */}
        <div className="fixed bottom-8 right-8 z-50">
          <Button
            size="icon"
            className="w-14 h-14 rounded-full shadow-xl hover:shadow-primary/30 transition-all"
            onClick={() => setShowHelp(true)}
          >
            <HelpCircle className="w-8 h-8" />
          </Button>
        </div>

        {/* Help Modal */}
        <AnimatePresence>
          {showHelp && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border border-border"
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold font-display">Ajuda</h2>
                  <Button variant="ghost" size="icon" onClick={() => setShowHelp(false)}>
                    <X className="w-6 h-6" />
                  </Button>
                </div>
                <div className="space-y-4 text-muted-foreground">
                  <p>Bem-vindo ao <strong>Registo de Cliques</strong>!</p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Clique em qualquer um dos botões para registar uma atividade.</li>
                    <li>Cada categoria tem o seu próprio contador de hoje.</li>
                    <li><strong>Atenção:</strong> Todos os contadores reiniciam à meia-noite.</li>
                    <li>Após clicar, verá um ecrã com os detalhes do seu registo.</li>
                  </ul>
                </div>
                <Button className="w-full mt-8 rounded-xl h-12 text-lg font-bold" onClick={() => setShowHelp(false)}>
                  Entendi!
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Confirmation Screen */}
        <AnimatePresence>
          {confirmation && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[70] bg-primary/10 backdrop-blur-md flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.8, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.8, y: 50 }}
                className="bg-white rounded-[2.5rem] p-10 max-w-sm w-full shadow-2xl border-4 border-primary/20 text-center space-y-6"
              >
                <div className="mx-auto w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-2">
                  <CheckCircle2 className="w-12 h-12 text-primary" />
                </div>
                
                <div className="space-y-1">
                  <h2 className="text-4xl font-black text-primary">
                    {confirmation.count}º Clique
                  </h2>
                  <p className="text-2xl font-bold text-foreground">
                    {confirmation.name}
                  </p>
                </div>

                <div className="py-4 border-y border-border/50 space-y-1">
                  <p className="text-xl font-medium text-muted-foreground capitalize">
                    {format(confirmation.date, "EEEE, d 'de' MMMM", { locale: pt })}
                  </p>
                  <p className="text-3xl font-black text-foreground">
                    {format(confirmation.date, "HH:mm:ss")}
                  </p>
                </div>

                <div className="bg-muted/30 p-4 rounded-2xl">
                  <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
                    Cliques Totais Hoje
                  </p>
                  <p className="text-3xl font-black text-primary">
                    {confirmation.total}
                  </p>
                </div>

                <Button 
                  className="w-full rounded-2xl h-14 text-xl font-bold hover-elevate active-elevate-2 shadow-lg" 
                  onClick={() => setConfirmation(null)}
                >
                  Confirmar
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Header */}
        <header className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-3 bg-white rounded-2xl shadow-sm border border-border mb-4">
            <div className="bg-primary/10 p-2 rounded-lg mr-3">
              <Zap className="w-6 h-6 text-primary fill-current" />
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
              Registo de Cliques
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto">
            Selecione a sua categoria para registar o clique. 
            Os contadores reiniciam no final de cada dia.
          </p>
        </header>

        {/* Interaction Area */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <ClickButton
            id="1"
            label="Professor"
            colorClass="bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/25"
            count={getButtonCount("1")}
            onClick={handleButtonClick}
            isPending={isPending}
          />
          <ClickButton
            id="2"
            label="Aluno"
            colorClass="bg-gradient-to-br from-purple-500 to-purple-600 shadow-purple-500/25"
            count={getButtonCount("2")}
            onClick={handleButtonClick}
            isPending={isPending}
          />
          <ClickButton
            id="3"
            label="Funcionária"
            colorClass="bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-emerald-500/25"
            count={getButtonCount("3")}
            onClick={handleButtonClick}
            isPending={isPending}
          />
          <ClickButton
            id="4"
            label="Encarregados de Educação"
            colorClass="bg-gradient-to-br from-rose-500 to-rose-600 shadow-rose-500/25"
            count={getButtonCount("4")}
            onClick={handleButtonClick}
            isPending={isPending}
          />
        </div>
        
      </div>
    </div>
  );
}
