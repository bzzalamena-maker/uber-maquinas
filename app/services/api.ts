import { Pedido } from "../types/pedido";

let pedidoAtual: Pedido = {
  servico: "Pulverização",
  maquina: "Pulverizador Autopropelido",
  hectares: 50,
  cidade: "Campo Novo",
  valor: 6000,
  data: new Date().toISOString(), // 👈 ADICIONADO
  status: "Aguardando prestador",
};

let historico: Pedido[] = [
  {
    servico: "Plantio",
    maquina: "Plantadeira 11 Linhas",
    hectares: 40,
    cidade: "Três Passos",
    valor: 6000,
    data: new Date().toISOString(), // 👈 ADICIONADO
    status: "Concluído",
  },
];

export function getPedidoAtual(): Pedido {
  return pedidoAtual;
}

export function criarPedido(novoPedido: Pedido) {
  pedidoAtual = novoPedido;
}

export function atualizarStatusPedido(status: Pedido["status"]) {
  pedidoAtual.status = status;

  if (status === "Concluído") {
    historico.unshift({ ...pedidoAtual });
  }
}

export function getHistorico(): Pedido[] {
  return historico;
}