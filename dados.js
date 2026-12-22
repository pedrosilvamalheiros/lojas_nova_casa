/* =========================================================
   DADOS DA LOJA — Lojas Novacasa
   Para mudar produtos e ofertas sem mexer no código, use o
   Painel do lojista (admin.html). Este arquivo guarda os
   dados de exemplo que aparecem quando nada foi alterado.

   Nome, cidades, condições, WhatsApp das lojas e as ofertas
   do Instagram são reais. Endereços, horários e os demais
   produtos e preços ainda são de EXEMPLO.
   ========================================================= */
const LOJA = {
  nome: "Lojas Novacasa",
  whatsapp: "5524998566595",     // central de atendimento ao cliente (só números, com DDI e DDD)
  telefoneCentral: "(24) 99856-6595",
  parcelasCartao: 10,            // sem juros no cartão
  parcelasCrediario: 24,         // no crediário, sem entrada
  parcelaMinima: 50,             // valor mínimo de cada parcela no cartão
  fimOfertas: "",                // data real do fim das ofertas (ex. "2026-12-31"); vazio esconde a contagem
  site: "https://pedrosilvamalheiros.github.io/lojas_nova_casa/", // endereço do site, usado no "Mandar para alguém"
  pagamentos: ["Crediário em até 24x sem entrada", "Cartão de crédito em até 10x sem juros", "Pix ou dinheiro (à vista)", "Cartão de débito"],

  categorias: [
    { nome:"Sala", icone:"sofa", desenho:"sofa" },
    { nome:"Quarto", icone:"cama", desenho:"cama" },
    { nome:"Cozinha", icone:"fogao", desenho:"fogao" },
    { nome:"Eletrodomésticos", icone:"geladeira", desenho:"geladeira" },
    { nome:"Celulares", icone:"celular", desenho:"celular" }
  ],

  // x, y: posição no mapa ilustrado (0 a 600 / 0 a 440)
  // whatsapp vazio: os pedidos dessa cidade vão para a central de atendimento
  cidades: [
    { id:"paraiba",   nome:"Paraíba do Sul",  x:470, y:150, whatsapp:"5524998586721", telefone:"(24) 99858-6721", endereco:"Rua exemplo, 100 – Centro", horario:"Seg. a sex. 8h às 18h, sáb. 8h às 13h" },
    { id:"rioflores", nome:"Rio das Flores",  x:250, y:120, whatsapp:"5524999178602", telefone:"(24) 99917-8602", endereco:"Rua exemplo, 200 – Centro", horario:"Seg. a sex. 8h às 18h, sáb. 8h às 13h" },
    { id:"vassouras", nome:"Vassouras",       x:150, y:300, whatsapp:"5524999011950", telefone:"(24) 99901-1950", endereco:"Rua exemplo, 300 – Centro", horario:"Seg. a sex. 8h às 18h, sáb. 8h às 13h" },
    { id:"paty",      nome:"Paty do Alferes", x:380, y:320, whatsapp:"5524999172356", telefone:"(24) 99917-2356", endereco:"Rua exemplo, 400 – Centro", horario:"Seg. a sex. 8h às 18h, sáb. 8h às 13h" },
    { id:"miguel",    nome:"Miguel Pereira",  x:270, y:390, whatsapp:"", telefone:"", endereco:"Rua exemplo, 500 – Centro", horario:"Seg. a sex. 8h às 18h, sáb. 8h às 13h" }
  ],

  /* PRODUTOS
     preco: preço à vista. de: preço antigo (preencha para o produto virar OFERTA; deixe 0 para tirar).
     disponibilidade: "sim" | "poucas" | "nao". voltagem: true mostra 110 V / 220 V.
     foto: caminho ou endereço de uma foto; vazio usa o desenho.
     entregaGratis: true mostra o selo "Entrega grátis" no produto (confirmar com a loja antes de usar). */
  produtos: [
    { id:"geladeira", nome:"Geladeira frost free duplex 375 L", detalhe:"Branca · classe A · 2 portas", categoria:"Eletrodomésticos", preco:3299, de:0, disponibilidade:"sim", voltagem:true, desenho:"geladeira", foto:"" },
    { id:"sofa", nome:"Sofá retrátil e reclinável 3 lugares", detalhe:"2,10 m · suede cinza", categoria:"Sala", preco:1899, de:0, disponibilidade:"sim", desenho:"sofa", foto:"" },
    { id:"celular1", nome:"Smartphone 6,7\" 256 GB", detalhe:"Câmera tripla · 8 GB de RAM", categoria:"Celulares", preco:1899, de:0, disponibilidade:"sim", desenho:"celular", foto:"" },
    { id:"tv", nome:"Smart TV 50\" 4K", detalhe:"Wi-Fi · 3 entradas HDMI", categoria:"Eletrodomésticos", preco:2399, de:0, disponibilidade:"sim", desenho:"tv", foto:"" },
    { id:"cama", nome:"Cama box casal conjugado Dream Ortobom", detalhe:"Box conjugado com colchão · Ortobom", categoria:"Quarto", preco:799, de:949, disponibilidade:"sim", desenho:"cama", foto:"" },
    { id:"guardaroupa", nome:"Roupeiro Panamá 2 portas com espelho", detalhe:"2 portas · espelho na porta", categoria:"Quarto", preco:1299, de:1649, disponibilidade:"sim", desenho:"guardaroupa", foto:"" },
    { id:"fogao", nome:"Fogão 4 bocas com acendimento automático", detalhe:"Forno de 62 L · inox", categoria:"Cozinha", preco:1149, de:0, disponibilidade:"sim", desenho:"fogao", foto:"" },
    { id:"poltrona", nome:"Poltrona decorativa", detalhe:"Linho azul · pés de madeira", categoria:"Sala", preco:599, de:0, disponibilidade:"sim", desenho:"poltrona", foto:"" },
    { id:"celular2", nome:"Smartphone 6,6\" 128 GB", detalhe:"Bateria de 5000 mAh · 4 GB de RAM", categoria:"Celulares", preco:1199, de:0, disponibilidade:"sim", desenho:"celular2", foto:"" },
    { id:"lavadora", nome:"Máquina de lavar 13 kg", detalhe:"12 programas · branca", categoria:"Eletrodomésticos", preco:2149, de:0, disponibilidade:"sim", voltagem:true, desenho:"lavadora", foto:"" },
    { id:"rack", nome:"Rack com painel para TV até 55\"", detalhe:"1,80 m · freijó com off-white", categoria:"Sala", preco:649, de:0, disponibilidade:"sim", desenho:"rack", foto:"" },
    { id:"comoda", nome:"Cômoda Califórnia", detalhe:"Gavetas amplas · linha Califórnia", categoria:"Quarto", preco:999, de:1299, disponibilidade:"sim", desenho:"comoda", foto:"" },
    { id:"armario", nome:"Cozinha Itatiaia Rose", detalhe:"Cozinha de aço Itatiaia · cor rosé", categoria:"Cozinha", preco:1599, de:1899, disponibilidade:"sim", desenho:"armario", foto:"" },
    { id:"mesa", nome:"Mesa de jantar com 4 cadeiras", detalhe:"Tampo de vidro · 1,20 m", categoria:"Cozinha", preco:1199, de:0, disponibilidade:"sim", desenho:"mesa", foto:"" },
    { id:"microondas", nome:"Micro-ondas 30 L", detalhe:"Função descongelar · espelhado", categoria:"Eletrodomésticos", preco:699, de:0, disponibilidade:"sim", voltagem:true, desenho:"microondas", foto:"" },
    { id:"colchao", nome:"Colchão solteiro D33 Portobel", detalhe:"Espuma densidade 33 · Portobel", categoria:"Quarto", preco:399, de:499, disponibilidade:"sim", desenho:"colchao", foto:"" },
    { id:"colchao2", nome:"Colchão solteiro D20 Umaflex", detalhe:"Espuma densidade 20 · Umaflex", categoria:"Quarto", preco:269, de:499, disponibilidade:"sim", desenho:"colchao", foto:"" },
    { id:"celular3", nome:"Smartphone 6,5\" 64 GB", detalhe:"Tela grande · bom custo-benefício", categoria:"Celulares", preco:799, de:0, disponibilidade:"sim", desenho:"celular3", foto:"" },
    { id:"fone", nome:"Fone de ouvido sem fio", detalhe:"Bluetooth · estojo carregador", categoria:"Celulares", preco:149, de:0, disponibilidade:"sim", desenho:"fone", foto:"" },
    { id:"ventilador", nome:"Ventilador de coluna 40 cm", detalhe:"6 pás · 3 velocidades", categoria:"Eletrodomésticos", preco:229, de:0, disponibilidade:"sim", voltagem:true, desenho:"ventilador", foto:"" }
  ],

  // ambientes da casa ilustrada: produtos na cena (id, x, linha do chão, escala) e combo com desconto
  ambientes: {
    Sala:    { parede:"#e9ebff", pecas:[["tv",14,334,.8], ["sofa",168,410,1.35], ["poltrona",432,412,1.0]], combo:["sofa","tv","rack"], desconto:.08 },
    Quarto:  { parede:"#eef0fb", pecas:[["guardaroupa",-6,410,1.25], ["cama",200,410,1.42], ["comoda",452,410,1.0]], combo:["cama","guardaroupa","comoda"], desconto:.08 },
    Cozinha: { parede:"#e6f0fb", pecas:[["armario",4,410,1.3], ["geladeira",236,410,1.35], ["fogao",408,410,1.1]], combo:["geladeira","fogao","microondas"], desconto:.08 }
  },

  duvidas: [
    ["Preciso dar entrada no crediário?", "Não. No crediário da loja você parcela em até 24x sem entrada, sujeito a análise de cadastro. Leve documento com foto, CPF e comprovante de residência."],
    ["O cartão é mesmo sem juros?", "Sim, em até 10x sem juros no cartão de crédito, respeitando a parcela mínima."],
    ["Pagar pelo site é seguro?", "Você não paga nada pelo site. Ele só monta a lista e envia para o WhatsApp da loja. O pagamento é feito na loja ou combinado com o vendedor, depois que ele confirmar o estoque."],
    ["Vocês entregam e montam?", "Sim. A loja combina com você o dia da entrega, e a equipe monta os móveis na sua casa. Consulte o frete para fora da cidade."],
    ["Os produtos têm garantia?", "Todos os produtos são novos, vendidos com nota fiscal e garantia do fabricante."],
    ["Os preços do site valem na loja?", "Os preços podem mudar e o estoque é confirmado pelo WhatsApp antes de fechar o pedido."]
  ]
};

/* Alterações feitas no Painel do lojista (ficam salvas neste navegador na demonstração) */
LOJA.produtosExemplo = LOJA.produtos;
try {
  const salvos = JSON.parse(localStorage.getItem("novacasa-produtos-v2"));
  if (Array.isArray(salvos) && salvos.length) LOJA.produtos = salvos;
} catch (e) {}
