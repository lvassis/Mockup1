import { Activity, Bell, Settings, User, Zap, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Zap className="w-8 h-8 text-primary" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-success rounded-full border-2 border-background" />
            </div>
            <div>
              <h1 className="text-lg font-bold gradient-text-primary">
                PredProd
              </h1>
              <p className="text-xs text-muted-foreground -mt-0.5">
                Sistema de Gestão Preditiva
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 ml-8 px-3 py-1.5 rounded-full bg-success/10 border border-success/20">
            <Radio className="w-3 h-3 text-success animate-pulse" />
            <span className="text-xs font-medium text-success">
              Sistema Online
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden lg:flex items-center gap-4 mr-4 text-sm">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">Última atualização:</span>
              <span className="font-mono text-foreground">14:32:45</span>
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="relative text-muted-foreground hover:text-foreground"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-critical text-critical-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
              3
            </span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:text-foreground"
          >
            <Settings className="w-5 h-5" />
          </Button>

          <div className="w-px h-6 bg-border mx-2" />

          <Button
            variant="ghost"
            className="gap-2 text-muted-foreground hover:text-foreground"
          >
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <User className="w-4 h-4 text-primary" />
            </div>
            <span className="hidden md:inline text-sm font-medium">
              Operador
            </span>
          </Button>
        </div>
      </div>
    </header>
  );
};
