import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

interface ClickButtonProps {
  id: string;
  label: string;
  colorClass: string;
  count: number;
  onClick: (id: string) => void;
  isPending?: boolean;
}

export function ClickButton({ id, label, colorClass, count, onClick, isPending }: ClickButtonProps) {
  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <motion.button
        whileHover={{ scale: 1.05, y: -4 }}
        whileTap={{ scale: 0.95, y: 0 }}
        onClick={() => onClick(id)}
        disabled={isPending}
        className={`
          relative overflow-hidden group
          w-full h-40 md:h-48 rounded-[2rem]
          flex flex-col items-center justify-center p-6
          ${colorClass}
          shadow-xl hover:shadow-2xl hover:shadow-primary/20
          transition-all duration-300
          border-4 border-white/10
        `}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {isPending ? (
          <Loader2 className="w-10 h-10 text-white animate-spin" />
        ) : (
          <>
            <span className="text-xl md:text-2xl font-black text-white drop-shadow-md text-center leading-tight uppercase tracking-tight">
              {label}
            </span>
          </>
        )}
      </motion.button>
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        key={count}
        className="px-6 py-2 bg-white rounded-2xl border-2 border-border shadow-md"
      >
        <span className="text-base font-black text-foreground">
          {count} {count === 1 ? 'clique' : 'cliques'}
        </span>
      </motion.div>
    </div>
  );
}
