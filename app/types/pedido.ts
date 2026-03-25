export type StatusPedido =
  | "Aguardando prestador"
  | "Aceito"
  | "Em andamento"
  | "Concluído";

export type Pedido = {
  servico: string;
  maquina: string;
  hectares: number;
  cidade: string;
  valor: number;
  status: StatusPedido;
  data: string;
};