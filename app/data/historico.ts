export let historicoServicos = [
    {
      servico: "Pulverização",
      hectares: 25,
      cidade: "Campo Novo",
      valor: 3000,
      status: "Concluído",
    },
    {
      servico: "Plantio",
      hectares: 40,
      cidade: "Três Passos",
      valor: 6000,
      status: "Concluído",
    },
  ];
  
  export function adicionarHistorico(
    servico: string,
    hectares: number,
    cidade: string,
    valor: number,
    status: string
  ) {
    historicoServicos.unshift({
      servico,
      hectares,
      cidade,
      valor,
      status,
    });
  }