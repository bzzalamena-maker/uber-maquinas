export let pedidoAtual = {
    servico: "Pulverização",
    hectares: 50,
    cidade: "Campo Novo",
    valor: 6000,
    status: "Aguardando prestador",
  };
  
  export function atualizarPedido(
    servico: string,
    hectares: number,
    cidade: string,
    valor: number
  ) {
    pedidoAtual.servico = servico;
    pedidoAtual.hectares = hectares;
    pedidoAtual.cidade = cidade;
    pedidoAtual.valor = valor;
    pedidoAtual.status = "Aguardando prestador";
  }