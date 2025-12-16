import { useState } from "react";
import { Calendar, ChevronDown, Filter, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "@/lib/utils";

const indicadores = [
  { value: "all", label: "Todos" },
  { value: "geracao", label: "Geração de Energia" },
  { value: "compressao-principal", label: "Compressão Principal" },
  { value: "compressao-exportacao", label: "Compressão Exportação" },
  { value: "bombas", label: "Bombas" },
];

const categorias = [
  { value: "all", label: "Todas" },
  { value: "turbogeracao", label: "Turbogeração" },
  { value: "compressores", label: "Compressores" },
  { value: "bombas-injecao", label: "Bombas de Injeção" },
  { value: "bombas-incendio", label: "Bombas de Combate a Incêndio" },
  { value: "bombas-captacao", label: "Bombas de Captação" },
];

const plataformas = [
  { value: "all", label: "Todas" },
  { value: "p-51", label: "P-51" },
  { value: "p-52", label: "P-52" },
  { value: "p-53", label: "P-53" },
  { value: "p-54", label: "P-54" },
  { value: "p-55", label: "P-55" },
  { value: "p-56", label: "P-56" },
];

const statusOperacao = [
  { value: "all", label: "Todos" },
  { value: "operando", label: "Operando" },
  { value: "manutencao", label: "Em Manutenção" },
  { value: "parado", label: "Parado" },
  { value: "standby", label: "Standby" },
];

const turnos = [
  { value: "all", label: "Todos" },
  { value: "diurno", label: "Diurno (06h - 18h)" },
  { value: "noturno", label: "Noturno (18h - 06h)" },
];

export const FilterPanel = () => {
  const [indicador, setIndicador] = useState("all");
  const [categoria, setCategoria] = useState("all");
  const [plataforma, setPlataforma] = useState("all");
  const [status, setStatus] = useState("all");
  const [turno, setTurno] = useState("all");
  const [dateRange, setDateRange] = useState<{
    from: Date | undefined;
    to: Date | undefined;
  }>({
    from: undefined,
    to: undefined,
  });

  const handleReset = () => {
    setIndicador("all");
    setCategoria("all");
    setPlataforma("all");
    setStatus("all");
    setTurno("all");
    setDateRange({ from: undefined, to: undefined });
  };

  const activeFiltersCount = [
    indicador !== "all",
    categoria !== "all",
    plataforma !== "all",
    status !== "all",
    turno !== "all",
    dateRange.from !== undefined,
  ].filter(Boolean).length;

  return (
    <div className="glass-card p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-foreground">Filtros</span>
          {activeFiltersCount > 0 && (
            <span className="px-2 py-0.5 text-xs font-medium bg-primary/20 text-primary rounded-full">
              {activeFiltersCount} ativo{activeFiltersCount > 1 ? "s" : ""}
            </span>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleReset}
          className="text-muted-foreground hover:text-foreground"
        >
          <RotateCcw className="h-3 w-3 mr-1" />
          Limpar
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Indicadores */}
        <div className="space-y-1.5">
          <label className="text-xs text-muted-foreground">Indicadores</label>
          <Select value={indicador} onValueChange={setIndicador}>
            <SelectTrigger className="h-9 bg-background/50 border-border/50 text-sm">
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              {indicadores.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Categoria de Indicadores */}
        <div className="space-y-1.5">
          <label className="text-xs text-muted-foreground">Categoria</label>
          <Select value={categoria} onValueChange={setCategoria}>
            <SelectTrigger className="h-9 bg-background/50 border-border/50 text-sm">
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              {categorias.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Plataforma */}
        <div className="space-y-1.5">
          <label className="text-xs text-muted-foreground">Plataforma</label>
          <Select value={plataforma} onValueChange={setPlataforma}>
            <SelectTrigger className="h-9 bg-background/50 border-border/50 text-sm">
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              {plataformas.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Status Operação */}
        <div className="space-y-1.5">
          <label className="text-xs text-muted-foreground">Status</label>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="h-9 bg-background/50 border-border/50 text-sm">
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              {statusOperacao.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Período */}
        <div className="space-y-1.5">
          <label className="text-xs text-muted-foreground">Período</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "h-9 w-full justify-start text-left font-normal bg-background/50 border-border/50 text-sm",
                  !dateRange.from && "text-muted-foreground"
                )}
              >
                <Calendar className="mr-2 h-3 w-3" />
                {dateRange.from ? (
                  dateRange.to ? (
                    <>
                      {format(dateRange.from, "dd/MM", { locale: ptBR })} -{" "}
                      {format(dateRange.to, "dd/MM", { locale: ptBR })}
                    </>
                  ) : (
                    format(dateRange.from, "dd/MM/yy", { locale: ptBR })
                  )
                ) : (
                  <span>Selecione</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 bg-popover border-border" align="start">
              <CalendarComponent
                initialFocus
                mode="range"
                defaultMonth={dateRange.from}
                selected={dateRange}
                onSelect={(range) =>
                  setDateRange({ from: range?.from, to: range?.to })
                }
                numberOfMonths={2}
                locale={ptBR}
                className="pointer-events-auto"
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Turno */}
        <div className="space-y-1.5">
          <label className="text-xs text-muted-foreground">Turno</label>
          <Select value={turno} onValueChange={setTurno}>
            <SelectTrigger className="h-9 bg-background/50 border-border/50 text-sm">
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              {turnos.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};
