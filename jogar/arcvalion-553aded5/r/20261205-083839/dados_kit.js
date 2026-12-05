// GERADO por gerar_dados.py a partir de kit/cartas.py. Não edite à mão.
(function (G) { G.KIT_DADOS = {
 "fonte": "prototipos/arcvalion/kit/cartas.py",
 "cartas": [
  {
   "nome": "Golpe de Guarda",
   "custo": 1,
   "vel": "R",
   "elem": "E",
   "alc": "Aqui",
   "ef": "<b>Espada +2</b> contra 1 Vulto. Se ele tiver Fortificação, remova 1 em vez de somar.",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "−1 Espada"
   ],
   "id": "golpe_de_guarda",
   "origem": "inicial",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Batedor de Cinza",
    "nv": "1f",
    "vida": 7,
    "atk": 2,
    "pal": null,
    "habil": "",
    "esp": "+1 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Investida",
   "custo": 2,
   "vel": "L",
   "elem": "EE",
   "alc": "Vizinho",
   "ef": "Mova-se para um Distrito vizinho. <b>Espada +4</b> contra 1 Vulto lá. Se vencer, +1 Esperança.",
   "ap": [
    2,
    "+2 Espada"
   ],
   "ar": [
    2,
    "−2 Espada"
   ],
   "id": "investida",
   "origem": "inicial",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Saqueador de Celeiro",
    "nv": "1F",
    "vida": 9,
    "atk": 2,
    "pal": {
     "C": 2,
     "V": 2,
     "U": 2
    },
    "obj": "Meus filhos comem o que eu levo.",
    "tipo": "Preço",
    "social": "+1 Esperança e 1 Aliado",
    "esp": "+1 Crédito",
    "caido": "Saqueador Cinzento",
    "caido_atk": 3,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Carroças em Barricada",
   "custo": 1,
   "vel": "R",
   "elem": "E",
   "alc": "Aqui",
   "ef": "<b>Espada +2</b> contra 1 Vulto. O Distrito onde você está ganha <b>+2 Defesa</b> neste turno.",
   "ap": [
    1,
    "+1 Espada e +2 Defesa"
   ],
   "ar": [
    1,
    "O Vulto ganha +2 Ataque"
   ],
   "id": "carrocas_em_barricada",
   "origem": "inicial",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Mercenário sem Soldo",
    "nv": "1F",
    "vida": 9,
    "atk": 2,
    "pal": {
     "C": 1,
     "V": 3,
     "U": 2
    },
    "obj": "Sem soldo, sem espada.",
    "tipo": "Preço",
    "social": "+1 Crédito e 1 Aliado",
    "esp": "+1 Crédito",
    "caido": "Mercenário da Cinza",
    "caido_atk": 3,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Trégua Armada",
   "custo": 1,
   "vel": "L",
   "elem": "C",
   "alc": "Aqui",
   "molde": "palavra",
   "ef": "<b>Palavra: +1 ícone à escolha</b> em 1 Pessoa. Se ela estava na Espada, passa para a Palavra <b>sem perder o progresso</b>.",
   "ap": [
    1,
    "Falhou: sem penalidade"
   ],
   "ar": [
    1,
    "Falhou: zera o progresso"
   ],
   "id": "tregua_armada",
   "origem": "inicial",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Sentinela de Cinza",
    "nv": "1F",
    "vida": 8,
    "atk": 3,
    "pal": null,
    "habil": "",
    "esp": "+1 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Palavra Mansa",
   "custo": 1,
   "vel": "R",
   "elem": "C",
   "alc": "Aqui",
   "ef": "<b>Palavra: +1 Confiança ou +1 Urgência</b> em 1 Vulto. No primeiro avanço nele, role 1 dado a mais.",
   "ap": [
    1,
    "+1 Confiança ou Urgência"
   ],
   "ar": [
    1,
    "−1 ícone"
   ],
   "id": "palavra_mansa",
   "origem": "inicial",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Lobo da Fumaça",
    "nv": "1f",
    "vida": 7,
    "atk": 2,
    "pal": null,
    "habil": "",
    "esp": "+1 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "O Espelho do Amanhã",
   "custo": 1,
   "vel": "L",
   "elem": "UU",
   "alc": "Vizinho",
   "ef": "<b>Palavra: +2 Urgência</b> em 1 Vulto. Se a Urgência completar, ele <b>não devasta</b> nesta rodada.",
   "ap": [
    1,
    "+1 Urgência"
   ],
   "ar": [
    1,
    "−1 Urgência"
   ],
   "id": "o_espelho_do_amanha",
   "origem": "inicial",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Desertor Assustado",
    "nv": "1f",
    "vida": 8,
    "atk": 1,
    "pal": {
     "C": 2,
     "V": 1,
     "U": 2
    },
    "obj": "Ninguém vai me proteger lá dentro.",
    "tipo": "Confiança",
    "social": "Olhe as 3 próximas cartas das suas Brumas e 1 Aliado",
    "esp": "+1 Crédito",
    "caido": "Desertor Cinzento",
    "caido_atk": 2,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Proposta Selada",
   "custo": 2,
   "vel": "L",
   "elem": "MM",
   "alc": "Vizinho",
   "ef": "<b>Palavra: +2 Valor</b> em 1 Vulto. <b>Portão:</b> só conta com a Urgência cheia. Se vencer, +2 Crédito.",
   "ap": [
    2,
    "+2 Valor"
   ],
   "ar": [
    1,
    "Desvio: leva o Crédito"
   ],
   "id": "proposta_selada",
   "origem": "inicial",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Cobrador dos Lenmark",
    "nv": "1F",
    "vida": 9,
    "atk": 2,
    "pal": {
     "C": 2,
     "V": 2,
     "U": 2
    },
    "obj": "Dívida é dívida. Quem paga a minha?",
    "tipo": "Preço",
    "social": "A próxima melhoria custa 1 Crédito a menos e 1 Aliado",
    "esp": "+1 Crédito",
    "caido": "Cobrador da Cinza",
    "caido_atk": 3,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Ouvir nas Tavernas",
   "custo": 1,
   "vel": "R",
   "elem": "CU",
   "alc": "Qualquer",
   "ef": "Olhe as 3 próximas cartas das suas Brumas e reordene <b>ou</b> olhe a próxima Invasão. +1 Confiança em 1 Vulto.",
   "ap": [
    1,
    "+2 dados"
   ],
   "ar": [
    1,
    "−2 dados"
   ],
   "id": "ouvir_nas_tavernas",
   "origem": "inicial",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Contrabandista",
    "nv": "1f",
    "vida": 8,
    "atk": 1,
    "pal": {
     "C": 2,
     "V": 2,
     "U": 1
    },
    "obj": "O que eu ganho ficando do seu lado?",
    "tipo": "Preço",
    "social": "Olhe a próxima carta de Invasão e 1 Aliado",
    "esp": "+1 Crédito",
    "caido": "Contrabandista Cinzento",
    "caido_atk": 2,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Bolsa de Viagem",
   "custo": 0,
   "vel": "R",
   "elem": "EM",
   "alc": "Aqui",
   "ef": "<b>Espada +1</b> contra 1 Vulto. Ganhe <b>2 Crédito</b>.",
   "ap": [
    0,
    "Pague 2 Crédito: +2 dados"
   ],
   "ar": [
    1,
    "Desvio: leva o Prestígio"
   ],
   "id": "bolsa_de_viagem",
   "origem": "inicial",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Arauto do Rei-Cinza",
    "nv": "1f",
    "vida": 8,
    "atk": 1,
    "pal": {
     "C": 2,
     "V": 1,
     "U": 2
    },
    "obj": "O Rei-Cinza já venceu. Eu só cheguei antes.",
    "tipo": "Autoridade",
    "social": "+1 Esperança e 1 Aliado",
    "esp": "+1 Crédito",
    "caido": "Voz do Rei-Cinza",
    "caido_atk": 2,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Golpe de Guarda",
   "id": "golpe_de_guarda_2",
   "custo": 1,
   "vel": "R",
   "elem": "E",
   "alc": "Aqui",
   "ef": "<b>Espada +2</b> contra 1 Vulto. Se ele tiver Fortificação, remova 1 em vez de somar.",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "−1 Espada"
   ],
   "origem": "inicial",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Sombra do Medo",
    "nv": "1f",
    "vida": 7,
    "atk": 2,
    "pal": null,
    "habil": "",
    "esp": "+1 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Lâmina de Aluguel",
   "custo": 1,
   "vel": "R",
   "elem": "EE",
   "alc": "Aqui",
   "ef": "<b>Espada +3</b> contra 1 Vulto.",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "−1 Espada"
   ],
   "id": "lamina_de_aluguel",
   "origem": "guardiao",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Serpente do Poço",
    "nv": "2f",
    "vida": 8,
    "atk": 3,
    "pal": null,
    "habil": "Quem falhar contra ela descarta 1 carta da mão (ela sussurra).",
    "esp": "+2 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Grito de Guerra",
   "custo": 2,
   "vel": "L",
   "elem": "EE",
   "alc": "Vizinho",
   "ef": "<b>Espada +4</b> contra 1 Vulto. Se vencer, cada outro Vulto no mesmo Distrito perde 1 Fortificação.",
   "ap": [
    2,
    "+2 Espada"
   ],
   "ar": [
    1,
    "O Vulto ganha +2 Ataque"
   ],
   "id": "grito_de_guerra",
   "origem": "guardiao",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Enxame de Gafanhotos",
    "nv": "2F",
    "vida": 9,
    "atk": 4,
    "pal": null,
    "habil": "<b>Devastar:</b> cada mercador perde 1 Crédito (come a colheita).",
    "esp": "+2 Crédito e 1 Espólio, +1 Esperança"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Escudo da Muralha",
   "custo": 1,
   "vel": "R",
   "elem": "E",
   "alc": "Aqui",
   "ef": "<b>Espada +2</b> contra 1 Vulto. O Distrito onde você está ganha <b>+3 Defesa</b> neste turno e você recupera 2 de Vida.",
   "ap": [
    1,
    "+1 Espada e +2 Defesa"
   ],
   "ar": [
    1,
    "O Vulto ganha +2 Ataque"
   ],
   "id": "escudo_da_muralha",
   "origem": "guardiao",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Gigante de Cinza",
    "nv": "2F",
    "vida": 10,
    "atk": 4,
    "pal": null,
    "habil": "Uma Sentinela que o vencer ganha +2 Prestígio (o menor derruba o maior).",
    "esp": "+2 Crédito e 1 Espólio, +1 Esperança"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Conversa ao Pé do Fogo",
   "custo": 1,
   "vel": "R",
   "elem": "CC",
   "alc": "Aqui",
   "ef": "<b>Palavra: +2 Confiança e +1 Urgência</b> em 1 Vulto.",
   "ap": [
    1,
    "+1 Confiança"
   ],
   "ar": [
    1,
    "−1 ícone"
   ],
   "id": "conversa_ao_pe_do_fogo",
   "origem": "guardiao",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Coletor dos Lenmark",
    "nv": "2f",
    "vida": 10,
    "atk": 2,
    "pal": {
     "C": 3,
     "V": 2,
     "U": 2
    },
    "obj": "Quanto você ganha nisso?",
    "tipo": "Preço",
    "social": "+2 Crédito e 1 Aliado",
    "esp": "+2 Crédito",
    "caido": "Usurário Cinzento",
    "caido_atk": 3,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "A Promessa Cumprida",
   "custo": 2,
   "vel": "L",
   "elem": "MU",
   "alc": "Vizinho",
   "ef": "<b>Palavra: +2 Urgência e +2 Valor</b> em 1 Vulto. A Urgência conta primeiro (portão).",
   "ap": [
    2,
    "+2 Valor"
   ],
   "ar": [
    1,
    "Desvio: leva o Crédito"
   ],
   "id": "a_promessa_cumprida",
   "origem": "guardiao",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Filho que Partiu",
    "nv": "2f",
    "vida": 10,
    "atk": 2,
    "pal": {
     "C": 3,
     "V": 1,
     "U": 3
    },
    "obj": "Meu pai não vai me receber.",
    "tipo": "Confiança",
    "social": "+1 Esperança e todos no Distrito recuperam 2 de Vida e 1 Aliado",
    "esp": "+2 Crédito",
    "caido": "Filho Perdido",
    "caido_atk": 3,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Mapa das Brumas",
   "custo": 1,
   "vel": "R",
   "elem": "CU",
   "alc": "Qualquer",
   "ef": "Olhe as 3 próximas cartas das suas Brumas e ponha 1 no fundo. Depois, <b>+1 Confiança e +1 Urgência</b> em 1 Vulto.",
   "ap": [
    1,
    "+2 dados"
   ],
   "ar": [
    1,
    "−2 dados"
   ],
   "id": "mapa_das_brumas",
   "origem": "guardiao",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Sargento Druvar Faminto",
    "nv": "2F",
    "vida": 11,
    "atk": 3,
    "pal": {
     "C": 3,
     "V": 2,
     "U": 3
    },
    "obj": "A tropa não come promessa.",
    "tipo": "Prazo",
    "social": "+1 Defesa permanente num Distrito e 1 Aliado",
    "esp": "+2 Crédito, +1 Esperança",
    "caido": "Saqueador Druvar",
    "caido_atk": 4,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Golpe do Caçador",
   "custo": 1,
   "vel": "R",
   "elem": "EE",
   "alc": "Vizinho",
   "ef": "Remova 1 Fortificação do Vulto. Depois, <b>Espada +4</b> contra ele.",
   "ap": [
    2,
    "+2 Espada"
   ],
   "ar": [
    2,
    "−2 Espada"
   ],
   "id": "golpe_do_cacador",
   "origem": "vigiamor",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Cavaleiro Sem Rosto",
    "nv": "3f",
    "vida": 10,
    "atk": 4,
    "pal": null,
    "habil": "<b>Devastar:</b> o Relógio avança 1.",
    "esp": "+3 Crédito e 1 Espólio raro"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Carga ao Portão",
   "custo": 2,
   "vel": "L",
   "elem": "EEM",
   "alc": "Qualquer",
   "ef": "<b>Espada +5</b> contra 1 Vulto no Portão ou Acampado. Se vencer, o Distrito recupera 1 de Integridade.",
   "ap": [
    2,
    "+2 Espada"
   ],
   "ar": [
    2,
    "−2 Espada"
   ],
   "id": "carga_ao_portao",
   "origem": "vigiamor",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Serpe Alada",
    "nv": "3F",
    "vida": 11,
    "atk": 5,
    "pal": null,
    "habil": "Voa: ataca qualquer Distrito, e as torres não a alcançam na estrada.",
    "esp": "+3 Crédito e 1 Espólio raro, +1 Prestígio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "A Palavra do Caçador",
   "custo": 1,
   "vel": "L",
   "elem": "CUM",
   "alc": "Vizinho",
   "ef": "<b>Palavra: +2 Confiança, +1 Urgência e +1 Valor</b> em 1 Vulto (portão no Valor).",
   "ap": [
    1,
    "+1 ícone à escolha"
   ],
   "ar": [
    1,
    "−1 ícone"
   ],
   "id": "a_palavra_do_cacador",
   "origem": "vigiamor",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Capitã dos Mercenários",
    "nv": "3f",
    "vida": 12,
    "atk": 3,
    "pal": {
     "C": 3,
     "V": 3,
     "U": 3
    },
    "obj": "Quem paga mais leva a minha espada.",
    "tipo": "Preço",
    "social": "+1 Defesa em 2 Distritos até o fim da onda e 1 Aliado",
    "esp": "+3 Crédito",
    "caido": "Senhora da Guerra",
    "caido_atk": 4,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Aperto de Mão no Portão",
   "custo": 2,
   "vel": "L",
   "elem": "UUM",
   "alc": "Qualquer",
   "ef": "<b>Palavra: +2 Urgência e +2 Valor</b> em 1 Vulto. Se completar, +1 Esperança.",
   "ap": [
    2,
    "+2 ícones à escolha"
   ],
   "ar": [
    1,
    "Desvio: leva o Prestígio"
   ],
   "id": "aperto_de_mao_no_portao",
   "origem": "vigiamor",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Cavaleiro Exilado",
    "nv": "3F",
    "vida": 13,
    "atk": 4,
    "pal": {
     "C": 4,
     "V": 3,
     "U": 3
    },
    "obj": "Já traí um rei. Por que você confiaria em mim?",
    "tipo": "Confiança",
    "social": "Vira companheiro: +1 Espada em toda carta sua enquanto ele estiver na mão e 1 Aliado",
    "esp": "+3 Crédito, +1 Prestígio",
    "caido": "Cavaleiro da Cinza",
    "caido_atk": 5,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Estocada Rápida",
   "custo": 0,
   "vel": "R",
   "elem": "E",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "espada",
   "ef": "<b>Espada +1</b> contra 1 Vulto. <b>Compre 1 carta.</b>",
   "ap": [
    0,
    "+1 Espada"
   ],
   "ar": [
    0,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 1,
    "compra": 1
   },
   "id": "estocada_rapida",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Cão de Cinza",
    "nv": "1f",
    "vida": 6,
    "atk": 2,
    "pal": null,
    "habil": "Matilha: entra na estrada junto com o próximo Vulto.",
    "esp": "+1 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Corte Duplo",
   "custo": 1,
   "vel": "R",
   "elem": "EE",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "espada",
   "ef": "<b>Espada +2</b> contra 1 Vulto. Se você já jogou outra carta de Espada neste turno, <b>Espada +4</b> em vez disso.",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 2,
    "se_jogou": "espada",
    "E_se": 4
   },
   "id": "corte_duplo",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Lobo das Brumas",
    "nv": "1F",
    "vida": 7,
    "atk": 3,
    "pal": null,
    "habil": "Rápido: anda 2 casas na estrada.",
    "esp": "+1 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Pergunta Certa",
   "custo": 1,
   "vel": "R",
   "elem": "C",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "palavra",
   "ef": "<b>Palavra: +1 Confiança</b> em 1 Vulto. Se você já jogou uma carta de Espada neste turno, <b>+2 Confiança e +1 Urgência</b> em vez disso.",
   "ap": [
    1,
    "+1 Confiança"
   ],
   "ar": [
    1,
    "−1 ícone"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "C": 1
    },
    "se_jogou": "espada",
    "ic_se": {
     "C": 2,
     "U": 1
    }
   },
   "id": "pergunta_certa",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Desertor de Cinza",
    "nv": "1f",
    "vida": 8,
    "atk": 1,
    "pal": {
     "C": 2,
     "V": 1,
     "U": 2
    },
    "obj": "Se eu voltar, me enforcam.",
    "tipo": "Confiança",
    "social": "Olhe os 3 próximos Vultos das Brumas e 1 Aliado",
    "esp": "+1 Crédito",
    "caido": "Carrasco de Cinza",
    "caido_atk": 2,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Ameaça Velada",
   "custo": 1,
   "vel": "R",
   "elem": "E",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "espada",
   "ef": "<b>Espada +2</b> contra 1 Vulto. Se você já jogou uma carta de Palavra neste turno, <b>Espada +2 a mais</b>.",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 2,
    "se_jogou": "palavra",
    "E_mais": 2
   },
   "id": "ameaca_velada",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Menino da Ponte",
    "nv": "1F",
    "vida": 9,
    "atk": 2,
    "pal": {
     "C": 2,
     "V": 2,
     "U": 2
    },
    "obj": "Vocês só aparecem quando querem alguma coisa.",
    "tipo": "Confiança",
    "social": "Pegue 1 carta do descarte e ganhe 1 Crédito e 1 Aliado",
    "esp": "+1 Crédito",
    "caido": "Ladrão das Brumas",
    "caido_atk": 3,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Fôlego",
   "custo": 0,
   "vel": "R",
   "elem": "EU",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "espada",
   "ef": "<b>Espada +1</b> contra 1 Vulto. <b>Ganhe 1 ação.</b> <b>Esgota.</b>",
   "ap": [
    0,
    "+1 Espada"
   ],
   "ar": [
    0,
    "−1 dado"
   ],
   "efx": {
    "cam": "E",
    "E": 1,
    "acao": 1,
    "esgota": true
   },
   "id": "folego",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Fogo-Fátuo",
    "nv": "1f",
    "vida": 6,
    "atk": 2,
    "pal": null,
    "habil": "Engana: quem falhar contra ele tem 1 ação a menos no próximo turno.",
    "esp": "+1 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Troco Miúdo",
   "custo": 0,
   "vel": "R",
   "elem": "MM",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "palavra",
   "ef": "<b>Palavra: +1 Valor</b> em 1 Vulto. Ganhe <b>1 Crédito</b>.",
   "ap": [
    0,
    "Pague 1 Crédito: +1 dado"
   ],
   "ar": [
    0,
    "Desvio: leva 1 Crédito"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "V": 1
    },
    "cred": 1
   },
   "id": "troco_miudo",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Corvo Agourento",
    "nv": "1f",
    "vida": 6,
    "atk": 2,
    "pal": null,
    "habil": "Ao chegar, o mercador no Distrito perde 1 Crédito.",
    "esp": "+1 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Escudo Erguido",
   "custo": 1,
   "vel": "R",
   "elem": "E",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "espada",
   "ef": "<b>Espada +1</b> contra 1 Vulto. O Distrito ganha <b>+2 Defesa</b> neste turno. A próxima carta de Espada neste turno ganha <b>Espada +2</b>.",
   "ap": [
    1,
    "+2 Defesa"
   ],
   "ar": [
    1,
    "O Vulto ganha +2 Ataque"
   ],
   "efx": {
    "cam": "E",
    "E": 1,
    "def_": 2,
    "proxima": {
     "molde": "espada",
     "E": 2
    }
   },
   "id": "escudo_erguido",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Viúva do Moinho",
    "nv": "1f",
    "vida": 8,
    "atk": 1,
    "pal": {
     "C": 2,
     "V": 1,
     "U": 2
    },
    "obj": "Ninguém veio quando o moinho queimou.",
    "tipo": "Confiança",
    "social": "+1 Esperança e 1 Aliado",
    "esp": "+1 Crédito",
    "caido": "Carpideira das Brumas",
    "caido_atk": 2,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Promessa de Pão",
   "custo": 1,
   "vel": "R",
   "elem": "CM",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "palavra",
   "ef": "<b>Palavra: +1 Confiança e +1 Valor</b> em 1 Vulto. Se você tem 5 Crédito ou mais, <b>+1 Urgência</b>.",
   "ap": [
    1,
    "+1 Valor"
   ],
   "ar": [
    1,
    "Desvio: leva o Crédito"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "C": 1,
     "V": 1
    },
    "se_credito": 5,
    "ic_mais": {
     "U": 1
    }
   },
   "id": "promessa_de_pao",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Mendiga da Encruzilhada",
    "nv": "1f",
    "vida": 8,
    "atk": 1,
    "pal": {
     "C": 2,
     "V": 1,
     "U": 2
    },
    "obj": "Pão hoje. Promessa é para quem já comeu.",
    "tipo": "Preço",
    "social": "+1 Esperança e 1 Aliado",
    "esp": "+1 Crédito",
    "caido": "Fome Cinzenta",
    "caido_atk": 2,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Lenha na Fogueira",
   "custo": 1,
   "vel": "R",
   "elem": "U",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "palavra",
   "ef": "<b>Palavra: +2 Urgência</b> em 1 Vulto. Conta como <b>2 cartas</b> para o Combo.",
   "ap": [
    1,
    "+1 Urgência"
   ],
   "ar": [
    1,
    "−1 Urgência"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "U": 2
    },
    "combo_conta": 2
   },
   "id": "lenha_na_fogueira",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Ferreiro sem Freguesia",
    "nv": "1F",
    "vida": 9,
    "atk": 2,
    "pal": {
     "C": 2,
     "V": 2,
     "U": 2
    },
    "obj": "Ninguém compra ferro de quem perdeu a guerra.",
    "tipo": "Confiança",
    "social": "+2 Crédito e 1 Aliado",
    "esp": "+1 Crédito",
    "caido": "Ferreiro da Cinza",
    "caido_atk": 3,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Fúria Crescente",
   "custo": 1,
   "vel": "R",
   "elem": "EE",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "espada",
   "ef": "<b>Espada +2</b> contra 1 Vulto, e <b>+1</b> para cada carta de Espada que você já jogou neste turno.",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 2,
    "por_jogada": "espada",
    "E_por": 1
   },
   "id": "furia_crescente",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Lobisomem",
    "nv": "2F",
    "vida": 9,
    "atk": 4,
    "pal": null,
    "habil": "Cada falha contra ele lhe dá +1 Ataque até ele cair.",
    "esp": "+2 Crédito e 1 Espólio, +1 Esperança"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Boa Prosa",
   "custo": 1,
   "vel": "R",
   "elem": "CU",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "palavra",
   "ef": "<b>Palavra: +1 ícone à escolha</b> em 1 Vulto para cada carta que você já jogou neste turno (até +3).",
   "ap": [
    1,
    "+1 ícone à escolha"
   ],
   "ar": [
    1,
    "−1 ícone"
   ],
   "efx": {
    "cam": "P",
    "qualquer_por_jogada": 1,
    "max": 3
   },
   "id": "boa_prosa",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Juiz Comprado",
    "nv": "2F",
    "vida": 11,
    "atk": 3,
    "pal": {
     "C": 3,
     "V": 2,
     "U": 3
    },
    "obj": "A lei é de quem paga a vela.",
    "tipo": "Autoridade",
    "social": "+2 Crédito e 1 Aliado",
    "esp": "+2 Crédito, +1 Esperança",
    "caido": "Juiz da Cinza",
    "caido_atk": 4,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Golpe e Recuo",
   "custo": 1,
   "vel": "R",
   "elem": "E",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "espada",
   "ef": "<b>Espada +3</b> contra 1 Vulto. Se vencer, <b>ganhe 1 ação e compre 1 carta</b>.",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 3,
    "vit_acao": 1,
    "vit_compra": 1
   },
   "id": "golpe_e_recuo",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Lavadeira da Noite",
    "nv": "2f",
    "vida": 8,
    "atk": 3,
    "pal": null,
    "habil": "<b>Devastar:</b> o Distrito não recupera Integridade até o fim da onda.",
    "esp": "+2 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Bolsa Cheia",
   "custo": 1,
   "vel": "R",
   "elem": "MM",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "palavra",
   "ef": "<b>Palavra: +1 Valor</b> em 1 Vulto. Ganhe <b>2 Crédito</b>. Até o fim do turno, cada carta com Moeda que você jogar dá <b>+1 Crédito</b>.",
   "ap": [
    1,
    "Pague 2 Crédito: +2 dados"
   ],
   "ar": [
    1,
    "Desvio: leva o Crédito"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "V": 1
    },
    "cred": 2,
    "turno_moeda_cred": 1
   },
   "id": "bolsa_cheia",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Moleiro Endividado",
    "nv": "2f",
    "vida": 10,
    "atk": 2,
    "pal": {
     "C": 2,
     "V": 2,
     "U": 3
    },
    "obj": "O moinho é do banco. Eu sou só o barulho.",
    "tipo": "Preço",
    "social": "+2 Crédito e 1 Aliado",
    "esp": "+2 Crédito",
    "caido": "Moleiro Cinzento",
    "caido_atk": 3,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Duas Línguas",
   "custo": 1,
   "vel": "R",
   "elem": "EC",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "palavra",
   "ef": "Escolha: <b>Espada +3</b> ou <b>Palavra: +2 ícones à escolha</b> em 1 Vulto. Trocar de caminho com esta carta <b>não zera</b> o progresso.",
   "ap": [
    1,
    "+1 Espada ou +1 ícone"
   ],
   "ar": [
    1,
    "−1 ícone"
   ],
   "efx": {
    "cam": "EP",
    "E": 3,
    "qualquer": 2,
    "troca_sem_zerar": true
   },
   "id": "duas_linguas",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Capitão do Porto",
    "nv": "2f",
    "vida": 10,
    "atk": 2,
    "pal": {
     "C": 3,
     "V": 1,
     "U": 3
    },
    "obj": "O porto fecha ao pôr do sol. Para todos.",
    "tipo": "Prazo",
    "social": "Olhe as 3 próximas cartas das suas Brumas e 1 Aliado",
    "esp": "+2 Crédito",
    "caido": "Capitão da Cinza",
    "caido_atk": 3,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Fogo Cruzado",
   "custo": 2,
   "vel": "R",
   "elem": "EE",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "espada",
   "ef": "<b>Espada +3</b> contra 1 Vulto e <b>Espada +2</b> contra outro Vulto da mesma onda ou do mesmo Distrito.",
   "ap": [
    2,
    "+2 Espada"
   ],
   "ar": [
    1,
    "O Vulto ganha +2 Ataque"
   ],
   "efx": {
    "cam": "E",
    "E": 3,
    "segundo_alvo": 2
   },
   "id": "fogo_cruzado",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Kikimora",
    "nv": "2f",
    "vida": 8,
    "atk": 3,
    "pal": null,
    "habil": "Ao chegar, 1 carta da sua mão, ao acaso, vai para o descarte.",
    "esp": "+2 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Lâmina Faminta",
   "custo": 1,
   "vel": "R",
   "elem": "EE",
   "alc": "Aqui",
   "rar": "rara",
   "molde": "espada",
   "ef": "<b>Espada +3</b> contra 1 Vulto. Cada vez que vencer um Vulto, esta carta ganha <b>Espada +1</b> até o fim da partida.",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 3,
    "cresce_ao_vencer": 1
   },
   "id": "lamina_faminta",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Mula sem Cabeça",
    "nv": "3f",
    "vida": 10,
    "atk": 4,
    "pal": null,
    "habil": "<b>Devastar:</b> o Distrito vizinho também perde 1 de Integridade.",
    "esp": "+3 Crédito e 1 Espólio raro"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Voz do Arauto",
   "custo": 2,
   "vel": "R",
   "elem": "CUM",
   "alc": "Aqui",
   "rar": "rara",
   "molde": "palavra",
   "ef": "<b>Palavra: +2 Confiança e +2 Urgência</b> em 1 Vulto. Até o fim do turno, suas cartas de Palavra custam <b>1 ação a menos</b>.",
   "ap": [
    2,
    "+2 ícones à escolha"
   ],
   "ar": [
    1,
    "Desvio: leva o Prestígio"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "C": 2,
     "U": 2
    },
    "turno_desconto": {
     "molde": "palavra",
     "n": 1
    }
   },
   "id": "voz_do_arauto",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Magistrada dos Lenmark",
    "nv": "3F",
    "vida": 13,
    "atk": 4,
    "pal": {
     "C": 3,
     "V": 3,
     "U": 4
    },
    "obj": "Assine aqui, e Valderren será sua. No papel.",
    "tipo": "Autoridade",
    "social": "+1 Esperança e a próxima melhoria custa 2 Crédito a menos e 1 Aliado",
    "esp": "+3 Crédito, +1 Prestígio",
    "caido": "Juíza da Cinza",
    "caido_atk": 5,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Hora da Coragem",
   "custo": 1,
   "vel": "R",
   "elem": "EU",
   "alc": "Aqui",
   "rar": "rara",
   "molde": "espada",
   "ef": "<b>Espada +2</b> contra 1 Vulto. Até o fim do turno, o <b>Combo não tem teto</b>: cada carta jogada dá +1 na próxima tentativa. <b>Esgota.</b>",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "−1 dado"
   ],
   "efx": {
    "cam": "E",
    "E": 2,
    "combo_sem_teto": true,
    "esgota": true
   },
   "id": "hora_da_coragem",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "O Vigia dos Mil Olhos",
    "nv": "3F",
    "vida": 11,
    "atk": 5,
    "pal": null,
    "habil": "Mil olhos: enquanto ele estiver na estrada, ninguém olha nem reordena as Brumas. <b>Devastar:</b> o Relógio avança 1.",
    "esp": "+3 Crédito e 1 Espólio raro, +1 Prestígio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Martelo de Cerco",
   "custo": 1,
   "vel": "R",
   "elem": "EE",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "espada",
   "ef": "<b>Espada +2</b> contra 1 Vulto. Se ele tiver Fortificação, remova todas e <b>Espada +2 a mais</b>.",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 2,
    "tira_toda_fort": true,
    "E_se_fort": 2
   },
   "id": "martelo_de_cerco",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Rato das Criptas",
    "nv": "1f",
    "vida": 6,
    "atk": 2,
    "pal": null,
    "habil": "Roedor: ao chegar, 1 carta do seu descarte sai do baralho até o fim da Etapa.",
    "esp": "+1 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Sangue Quente",
   "custo": 0,
   "vel": "R",
   "elem": "E",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "espada",
   "ef": "Perca <b>2 de Vida</b>. <b>Espada +3</b> contra 1 Vulto.",
   "ap": [
    0,
    "+1 Espada"
   ],
   "ar": [
    0,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 3,
    "perde_vida": 2
   },
   "id": "sangue_quente",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Gato Preto da Viela",
    "nv": "1F",
    "vida": 7,
    "atk": 3,
    "pal": null,
    "habil": "Azar: a primeira tentativa contra ele em cada turno rola 1 dado a menos.",
    "esp": "+1 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Palavra Guardada",
   "custo": 1,
   "vel": "R",
   "elem": "C",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "palavra",
   "ef": "<b>Palavra: +2 Confiança</b> em 1 Vulto. <b>Fica.</b>",
   "ap": [
    1,
    "+1 Confiança"
   ],
   "ar": [
    1,
    "−1 ícone"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "C": 2
    },
    "fica": true
   },
   "id": "palavra_guardada",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Coveiro Bêbado",
    "nv": "1f",
    "vida": 8,
    "atk": 1,
    "pal": {
     "C": 2,
     "V": 1,
     "U": 2
    },
    "obj": "Enterro gente boa todo dia. Por que ajudar você?",
    "tipo": "Confiança",
    "social": "+1 Esperança e 1 Aliado",
    "esp": "+1 Crédito",
    "caido": "Coveiro da Cinza",
    "caido_atk": 2,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Olhar Firme",
   "custo": 1,
   "vel": "R",
   "elem": "U",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "palavra",
   "ef": "<b>Palavra: +2 Urgência</b> em 1 Vulto. Se for a primeira carta do turno, <b>compre 1 carta</b>.",
   "ap": [
    1,
    "+1 Urgência"
   ],
   "ar": [
    1,
    "−1 Urgência"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "U": 2
    },
    "se_primeira_compra": 1
   },
   "id": "olhar_firme",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Vendedora de Velas",
    "nv": "1f",
    "vida": 8,
    "atk": 1,
    "pal": {
     "C": 2,
     "V": 1,
     "U": 2
    },
    "obj": "Vela acesa não espanta a Névoa. Mas vende.",
    "tipo": "Preço",
    "social": "+1 Crédito e 1 Aliado",
    "esp": "+1 Crédito",
    "caido": "Vela Apagada",
    "caido_atk": 2,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Pedras do Caminho",
   "custo": 1,
   "vel": "R",
   "elem": "E",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "espada",
   "ef": "<b>Espada +1</b> contra 1 Vulto, e <b>+1</b> para cada carta de Espada no seu descarte (até +4).",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 1,
    "por_descarte": "espada",
    "E_por": 1,
    "max": 4
   },
   "id": "pedras_do_caminho",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Sapo de Cinza",
    "nv": "1f",
    "vida": 6,
    "atk": 2,
    "pal": null,
    "habil": "Veneno: quem falhar contra ele perde 1 de Vida a mais.",
    "esp": "+1 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Moeda no Chão",
   "custo": 1,
   "vel": "R",
   "elem": "EM",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "espada",
   "ef": "<b>Espada +2</b> contra 1 Vulto. Se você tem 5 Crédito ou mais, <b>compre 1 carta</b>.",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "Desvio: leva 1 Crédito"
   ],
   "efx": {
    "cam": "E",
    "E": 2,
    "se_credito": 5,
    "compra_se": 1
   },
   "id": "moeda_no_chao",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Aprendiz Fugido",
    "nv": "1F",
    "vida": 9,
    "atk": 2,
    "pal": {
     "C": 2,
     "V": 2,
     "U": 2
    },
    "obj": "Meu mestre me batia. Você vai bater também?",
    "tipo": "Confiança",
    "social": "Compre 1 carta e 1 Aliado",
    "esp": "+1 Crédito",
    "caido": "Aprendiz da Cinza",
    "caido_atk": 3,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Carga de Cavalaria",
   "custo": 2,
   "vel": "R",
   "elem": "EE",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "espada",
   "ef": "<b>Espada +6</b> contra 1 Vulto. Se vencer, outro Vulto da mesma onda leva <b>Espada +2</b>.",
   "ap": [
    2,
    "+2 Espada"
   ],
   "ar": [
    2,
    "−2 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 6,
    "vit_segundo_alvo": 2
   },
   "id": "carga_de_cavalaria",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Cavalo d’Água",
    "nv": "2F",
    "vida": 9,
    "atk": 4,
    "pal": null,
    "habil": "Afoga: quem falhar contra ele descarta 1 carta da mão.",
    "esp": "+2 Crédito e 1 Espólio, +1 Esperança"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Desarmar",
   "custo": 1,
   "vel": "R",
   "elem": "EC",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "espada",
   "ef": "<b>Espada +2</b> contra 1 Vulto, e ele tem <b>−2 de Ataque</b> até o fim do turno. Se for uma Pessoa, também <b>+1 Confiança</b>.",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 2,
    "ataque_menos": 2,
    "se_pessoa_ic": {
     "C": 1
    }
   },
   "id": "desarmar",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Velha do Pântano",
    "nv": "2F",
    "vida": 11,
    "atk": 3,
    "pal": {
     "C": 3,
     "V": 2,
     "U": 3
    },
    "obj": "Já vi três reis caírem. Você é só o quarto erro.",
    "tipo": "Autoridade",
    "social": "+1 Esperança e recupere 3 de Vida e 1 Aliado",
    "esp": "+2 Crédito, +1 Esperança",
    "caido": "Velha da Cinza",
    "caido_atk": 4,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Coro da Taverna",
   "custo": 1,
   "vel": "R",
   "elem": "CU",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "palavra",
   "ef": "<b>Palavra: +1 Confiança e +1 Urgência</b> em 1 Vulto, e <b>+1 ícone à escolha</b> para cada carta de Palavra no seu descarte (até +3).",
   "ap": [
    1,
    "+1 ícone à escolha"
   ],
   "ar": [
    1,
    "−1 ícone"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "C": 1,
     "U": 1
    },
    "qualquer_por_descarte": "palavra",
    "max": 3
   },
   "id": "coro_da_taverna",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Agiota das Criptas",
    "nv": "2f",
    "vida": 10,
    "atk": 2,
    "pal": {
     "C": 2,
     "V": 2,
     "U": 3
    },
    "obj": "Os mortos também devem. E pagam juros.",
    "tipo": "Preço",
    "social": "+3 Crédito e 1 Aliado",
    "esp": "+2 Crédito",
    "caido": "Agiota da Cinza",
    "caido_atk": 3,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Sangria",
   "custo": 1,
   "vel": "R",
   "elem": "E",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "espada",
   "ef": "<b>Espada +2</b> contra 1 Vulto. Depois, se quiser, perca <b>1 de Vida</b> e <b>compre 2 cartas</b>.",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 2,
    "opcional": {
     "perde_vida": 1,
     "compra": 2
    }
   },
   "id": "sangria",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Nixe do Poço",
    "nv": "2f",
    "vida": 8,
    "atk": 3,
    "pal": null,
    "habil": "Canto: ao chegar, a carta mais cara da sua mão custa 1 a mais neste turno.",
    "esp": "+2 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Fúria do Sangue",
   "custo": 1,
   "vel": "R",
   "elem": "EE",
   "alc": "Aqui",
   "rar": "rara",
   "molde": "espada",
   "ef": "<b>Espada +2</b> contra 1 Vulto, e <b>+1</b> para cada 2 de Vida que faltam a você (até +6).",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 2,
    "por_vida_faltando": 2,
    "max": 6
   },
   "id": "furia_do_sangue",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Draugr",
    "nv": "3F",
    "vida": 11,
    "atk": 5,
    "pal": null,
    "habil": "Morto que volta: na primeira vez que a Vida dele zerar, ele volta com 3 de Vida.",
    "esp": "+3 Crédito e 1 Espólio raro, +1 Prestígio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Acordo de Ouro",
   "custo": 2,
   "vel": "R",
   "elem": "MMC",
   "alc": "Aqui",
   "rar": "rara",
   "molde": "palavra",
   "ef": "<b>Palavra: +1 ícone à escolha</b> em 1 Vulto para cada 3 Crédito que você tem (até +4). O Crédito <b>não</b> é gasto.",
   "ap": [
    2,
    "+2 ícones à escolha"
   ],
   "ar": [
    1,
    "Desvio: leva o Crédito"
   ],
   "efx": {
    "cam": "P",
    "qualquer_por_credito": 3,
    "max": 4
   },
   "id": "acordo_de_ouro",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Duquesa sem Herdeiros",
    "nv": "3f",
    "vida": 12,
    "atk": 3,
    "pal": {
     "C": 3,
     "V": 3,
     "U": 3
    },
    "obj": "Tudo o que é meu morre comigo. Inclusive você.",
    "tipo": "Prazo",
    "social": "+1 Esperança e +3 Crédito e 1 Aliado",
    "esp": "+3 Crédito",
    "caido": "Duquesa da Cinza",
    "caido_atk": 4,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Finta",
   "custo": 0,
   "vel": "R",
   "elem": "E",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "espada",
   "linha": "escada",
   "ef": "<b>Espada +1</b> contra 1 Vulto. A próxima carta que você jogar neste turno faz <b>Elo</b> com qualquer ícone (custa 1 a menos).",
   "ap": [
    0,
    "+1 Espada"
   ],
   "ar": [
    0,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 1,
    "elo_livre": true
   },
   "expansao": true,
   "id": "finta",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Rato de Cinza",
    "nv": "1f",
    "vida": 6,
    "atk": 2,
    "pal": null,
    "habil": "Foge: se ficar de pé no fim do turno, volta 1 casa na estrada.",
    "esp": "+1 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Meia Palavra",
   "custo": 0,
   "vel": "R",
   "elem": "C",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "palavra",
   "linha": "escada",
   "ef": "<b>Palavra: +1 Confiança</b> em 1 Vulto. <b>Coringa:</b> esta carta sempre sobe 1 degrau da Escada, e a Escada continua do custo da carta anterior.",
   "ap": [
    0,
    "+1 Confiança"
   ],
   "ar": [
    0,
    "−1 ícone"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "C": 1
    },
    "coringa": true
   },
   "expansao": true,
   "id": "meia_palavra",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Aprendiz de Escriba",
    "nv": "1f",
    "vida": 8,
    "atk": 1,
    "pal": {
     "C": 2,
     "V": 1,
     "U": 2
    },
    "obj": "Eu só copio o que me mandam.",
    "tipo": "Confiança",
    "social": "Olhe a próxima Invasão e 1 Aliado",
    "esp": "+1 Crédito",
    "caido": "Escriba de Cinza",
    "caido_atk": 2,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Ataduras",
   "custo": 0,
   "vel": "R",
   "elem": "EC",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "espada",
   "linha": "defesa",
   "ef": "<b>Espada +1</b> contra 1 Vulto. Recupere <b>1 de Vida</b>, ou <b>3</b> se você tem Guarda. <b>Esgota.</b> <b>Sem pena</b> se não vencer.",
   "ap": [
    0,
    "+1 Defesa"
   ],
   "ar": [
    0,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 1,
    "cura": 1,
    "cura_se_guarda": 3,
    "esgota": true,
    "sem_pena": true
   },
   "expansao": true,
   "id": "ataduras",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Curandeira da Vila",
    "nv": "1f",
    "vida": 8,
    "atk": 1,
    "pal": {
     "C": 2,
     "V": 1,
     "U": 2
    },
    "obj": "Remédio eu tenho. Falta quem mereça.",
    "tipo": "Confiança",
    "social": "Recupere 2 de Vida e 1 Aliado",
    "esp": "+1 Crédito",
    "caido": "Envenenadora de Cinza",
    "caido_atk": 2,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Parede de Escudos",
   "custo": 1,
   "vel": "R",
   "elem": "E",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "espada",
   "linha": "defesa",
   "ef": "<b>Espada +1</b> contra 1 Vulto. O Distrito ganha <b>+2 Defesa</b> neste turno. Se você já tinha Guarda, <b>+3 Defesa a mais</b>. <b>Sem pena</b> se não vencer.",
   "ap": [
    1,
    "+2 Defesa"
   ],
   "ar": [
    1,
    "O Vulto ganha +1 Ataque"
   ],
   "efx": {
    "cam": "E",
    "E": 1,
    "def_": 2,
    "def_se_guarda": 3,
    "sem_pena": true
   },
   "expansao": true,
   "id": "parede_de_escudos",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Besouro de Ferrugem",
    "nv": "1F",
    "vida": 7,
    "atk": 3,
    "pal": null,
    "habil": "Casca: o primeiro golpe de Espada nele em cada turno perde 1.",
    "esp": "+1 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Escuta Paciente",
   "custo": 1,
   "vel": "R",
   "elem": "CU",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "palavra",
   "linha": "defesa",
   "ef": "<b>Palavra: +1 Confiança e +1 Urgência</b> em 1 Vulto. O Distrito ganha <b>+2 Defesa</b> neste turno.",
   "ap": [
    1,
    "+1 ícone à escolha"
   ],
   "ar": [
    1,
    "−1 ícone"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "C": 1,
     "U": 1
    },
    "def_": 2
   },
   "expansao": true,
   "id": "escuta_paciente",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Pastor sem Rebanho",
    "nv": "1F",
    "vida": 9,
    "atk": 2,
    "pal": {
     "C": 2,
     "V": 2,
     "U": 2
    },
    "obj": "Levaram as ovelhas. Depois levaram o cão.",
    "tipo": "Urgência",
    "social": "+1 Esperança e 1 Aliado",
    "esp": "+1 Crédito",
    "caido": "Pastor de Cinza",
    "caido_atk": 3,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Contragolpe",
   "custo": 1,
   "vel": "R",
   "elem": "E",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "espada",
   "linha": "defesa",
   "ef": "<b>Espada +1</b> contra 1 Vulto, e <b>+1 para cada ponto de Guarda</b> que você tem agora (até +6).",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 1,
    "E_por_guarda": 1,
    "max": 6
   },
   "expansao": true,
   "id": "contragolpe",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Javali de Brasa",
    "nv": "2f",
    "vida": 8,
    "atk": 3,
    "pal": null,
    "habil": "Investe: se chegar ao Portão, ataca com +1.",
    "esp": "+2 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Espinhos da Muralha",
   "custo": 1,
   "vel": "R",
   "elem": "E",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "espada",
   "linha": "defesa",
   "ef": "<b>Espada +1</b> contra 1 Vulto. O Distrito ganha <b>+2 Defesa</b> neste turno. No fim deste turno, cada Vulto ou chefe que bater em você <b>perde 2 de Vida</b> (não cai por isso). <b>Sem pena</b> se não vencer.",
   "ap": [
    1,
    "+2 Defesa"
   ],
   "ar": [
    1,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 1,
    "def_": 2,
    "espinhos": 2,
    "sem_pena": true
   },
   "expansao": true,
   "id": "espinhos_da_muralha",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Ouriço de Cinza",
    "nv": "1F",
    "vida": 7,
    "atk": 3,
    "pal": null,
    "habil": "Espinhos: quem falhar na Espada contra ele perde 1 de Vida a mais.",
    "esp": "+1 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Degrau por Degrau",
   "custo": 1,
   "vel": "R",
   "elem": "EE",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "espada",
   "linha": "escada",
   "ef": "<b>Espada +1</b> contra 1 Vulto. Cada degrau da Escada vale <b>+2</b> nesta carta, em vez de +1.",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 1,
    "E_por_degrau": 1
   },
   "expansao": true,
   "id": "degrau_por_degrau",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Cabra do Penhasco",
    "nv": "1F",
    "vida": 7,
    "atk": 3,
    "pal": null,
    "habil": "Salta: ignora a primeira Fortificação tirada dela.",
    "esp": "+1 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Mudança de Passo",
   "custo": 1,
   "vel": "R",
   "elem": "EU",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "espada",
   "linha": "escada",
   "ef": "<b>Espada +1</b> contra 1 Vulto. A próxima carta que você jogar neste turno <b>não recomeça a Escada</b>, mesmo que custe menos.",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "−1 dado"
   ],
   "efx": {
    "cam": "E",
    "E": 1,
    "segura_escada": true
   },
   "expansao": true,
   "id": "mudanca_de_passo",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Dançarina da Feira",
    "nv": "2f",
    "vida": 10,
    "atk": 2,
    "pal": {
     "C": 2,
     "V": 2,
     "U": 3
    },
    "obj": "Dancei para reis. Para a Cinza eu não danço.",
    "tipo": "Autoridade",
    "social": "Compre 1 carta e 1 Aliado",
    "esp": "+2 Crédito",
    "caido": "Dançarina de Cinza",
    "caido_atk": 3,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Golpe de Misericórdia",
   "custo": 2,
   "vel": "R",
   "elem": "EE",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "espada",
   "linha": "ataque",
   "ef": "<b>Espada +3</b> contra 1 Vulto. Se ele já foi ferido neste turno, <b>Espada +4 a mais</b>.",
   "ap": [
    2,
    "+2 Espada"
   ],
   "ar": [
    2,
    "−2 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 3,
    "se_ferido": 4
   },
   "expansao": true,
   "id": "golpe_de_misericordia",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Urso da Fuligem",
    "nv": "2f",
    "vida": 8,
    "atk": 3,
    "pal": null,
    "habil": "Pesado: não anda no turno em que foi ferido.",
    "esp": "+2 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Argumento em Três Tempos",
   "custo": 2,
   "vel": "R",
   "elem": "CUM",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "palavra",
   "linha": "escada",
   "ef": "<b>Palavra: +1 Confiança, +1 Urgência e +1 Valor</b> em 1 Vulto. Cada degrau da Escada vale <b>+2 ícones</b> nesta carta, em vez de +1.",
   "ap": [
    2,
    "+1 ícone à escolha"
   ],
   "ar": [
    2,
    "−1 ícone"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "C": 1,
     "U": 1,
     "V": 1
    },
    "qualquer_por_degrau": 1
   },
   "expansao": true,
   "id": "argumento_em_tres_tempos",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Juiz Deposto",
    "nv": "2F",
    "vida": 11,
    "atk": 3,
    "pal": {
     "C": 3,
     "V": 2,
     "U": 3
    },
    "obj": "Julguei homens melhores que você.",
    "tipo": "Autoridade",
    "social": "+1 Esperança e 1 Crédito e 1 Aliado",
    "esp": "+2 Crédito, +1 Esperança",
    "caido": "Juiz de Cinza",
    "caido_atk": 4,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Muralha Viva",
   "custo": 2,
   "vel": "R",
   "elem": "EC",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "espada",
   "linha": "defesa",
   "ef": "<b>Espada +2</b> contra 1 Vulto. O Distrito ganha <b>+4 Defesa</b> neste turno. Neste turno a sua Guarda segura o golpe do chefe <b>inteiro, menos 1</b> (em vez da metade). <b>Sem pena</b> se não vencer.",
   "ap": [
    2,
    "+3 Defesa"
   ],
   "ar": [
    2,
    "O Vulto ganha +2 Ataque"
   ],
   "efx": {
    "cam": "E",
    "E": 2,
    "def_": 4,
    "guarda_cheia": true,
    "sem_pena": true
   },
   "expansao": true,
   "id": "muralha_viva",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Golem de Entulho",
    "nv": "2F",
    "vida": 9,
    "atk": 4,
    "pal": null,
    "habil": "Maciço: Espada de 3 ou menos não o fere.",
    "esp": "+2 Crédito e 1 Espólio, +1 Esperança"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Tempestade de Aço",
   "custo": 2,
   "vel": "R",
   "elem": "EE",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "espada",
   "linha": "ataque",
   "ef": "<b>Espada +2</b> contra 1 Vulto e <b>Espada +2</b> contra cada outro Vulto na estrada.",
   "ap": [
    2,
    "+2 Espada"
   ],
   "ar": [
    2,
    "−2 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 2,
    "todos": 2
   },
   "expansao": true,
   "id": "tempestade_de_aco",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Enxame de Cinza",
    "nv": "2f",
    "vida": 8,
    "atk": 3,
    "pal": null,
    "habil": "Muitos: cada golpe de Espada nele tira no máximo 4.",
    "esp": "+2 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Mestre de Armas",
   "custo": 2,
   "vel": "R",
   "elem": "EE",
   "alc": "Aqui",
   "rar": "rara",
   "molde": "espada",
   "linha": "escada",
   "ef": "<b>Espada +2</b> contra 1 Vulto, e <b>+2 para cada custo diferente</b> entre as cartas que você já jogou neste turno (até +6).",
   "ap": [
    2,
    "+2 Espada"
   ],
   "ar": [
    2,
    "−2 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 2,
    "por_custos": 2,
    "max": 6
   },
   "expansao": true,
   "id": "mestre_de_armas",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Capitão Aposentado",
    "nv": "3f",
    "vida": 12,
    "atk": 3,
    "pal": {
     "C": 3,
     "V": 3,
     "U": 3
    },
    "obj": "Ensinei a Guarda inteira. Ninguém me ouviu.",
    "tipo": "Autoridade",
    "social": "Compre 2 cartas e 1 Aliado",
    "esp": "+3 Crédito",
    "caido": "Capitão de Cinza",
    "caido_atk": 4,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Machado do Carrasco",
   "custo": 3,
   "vel": "R",
   "elem": "EEE",
   "alc": "Aqui",
   "rar": "rara",
   "molde": "espada",
   "linha": "ataque",
   "ef": "<b>Espada +5</b> contra 1 Vulto. No <b>degrau 3</b> da Escada (o mais alto), <b>Espada +6 a mais</b>.",
   "ap": [
    3,
    "+3 Espada"
   ],
   "ar": [
    3,
    "−3 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 5,
    "se_degrau": 3,
    "E_degrau": 6
   },
   "expansao": true,
   "id": "machado_do_carrasco",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Touro de Cinza",
    "nv": "3f",
    "vida": 10,
    "atk": 4,
    "pal": null,
    "habil": "Raiva: ganha +1 de Ataque cada vez que é ferido e fica de pé.",
    "esp": "+3 Crédito e 1 Espólio raro"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Juramento Público",
   "custo": 3,
   "vel": "R",
   "elem": "CUM",
   "alc": "Aqui",
   "rar": "rara",
   "molde": "palavra",
   "linha": "ataque",
   "ef": "<b>Palavra: +2 Confiança, +2 Urgência e +1 Valor</b> em 1 Vulto. Se convencer, ganhe <b>1 Aliado a mais</b> e recupere <b>2 de Vida</b>.",
   "ap": [
    3,
    "+2 ícones à escolha"
   ],
   "ar": [
    3,
    "−2 ícones"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "C": 2,
     "U": 2,
     "V": 1
    },
    "vit_aliado": 1,
    "vit_cura": 2
   },
   "expansao": true,
   "id": "juramento_publico",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Arauto Banido",
    "nv": "3F",
    "vida": 13,
    "atk": 4,
    "pal": {
     "C": 4,
     "V": 3,
     "U": 3
    },
    "obj": "Eu anunciei a queda de três casas. A sua é a quarta.",
    "tipo": "Autoridade",
    "social": "+1 Esperança e 2 Crédito e 1 Aliado",
    "esp": "+3 Crédito, +1 Prestígio",
    "caido": "Arauto de Cinza",
    "caido_atk": 5,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Isca",
   "custo": 1,
   "vel": "R",
   "elem": "C",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "palavra",
   "linha": "mistura",
   "ef": "<b>Palavra: +1 Confiança</b> em 1 Vulto. Se <b>Confundir</b>, +1 de Confuso a mais.",
   "ap": [
    1,
    "+1 Confiança"
   ],
   "ar": [
    1,
    "−1 ícone"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "C": 1
    },
    "confusoMais": 1
   },
   "expansao": true,
   "etapa3": true,
   "id": "isca",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Peixeira dos Corwen",
    "nv": "1f",
    "vida": 8,
    "atk": 1,
    "pal": {
     "C": 2,
     "V": 1,
     "U": 2
    },
    "obj": "Peixe fresco e conversa fiada: os dois têm prazo.",
    "tipo": "Prazo",
    "social": "+1 Crédito e 1 Aliado",
    "esp": "+1 Crédito",
    "caido": "Peixeira de Cinza",
    "caido_atk": 2,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Meias Verdades",
   "custo": 2,
   "vel": "R",
   "elem": "CU",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "palavra",
   "linha": "mistura",
   "ef": "<b>Palavra: +2 ícones à escolha</b> em 1 Vulto. Se <b>Confundir</b>, +2 de Confuso a mais.",
   "ap": [
    1,
    "+1 ícone à escolha"
   ],
   "ar": [
    1,
    "−1 ícone"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "T": 2
    },
    "confusoMais": 2
   },
   "expansao": true,
   "etapa3": true,
   "id": "meias_verdades",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Escrivão dos Lenmark",
    "nv": "2f",
    "vida": 10,
    "atk": 2,
    "pal": {
     "C": 3,
     "V": 2,
     "U": 2
    },
    "obj": "Sem carimbo não existe. Com carimbo, depende.",
    "tipo": "Autoridade",
    "social": "+2 Crédito e 1 Aliado",
    "esp": "+2 Crédito",
    "caido": "Escrivão de Cinza",
    "caido_atk": 3,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Golpe Certeiro",
   "custo": 2,
   "vel": "R",
   "elem": "EE",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "espada",
   "linha": "mistura",
   "ef": "<b>Espada +3</b> contra 1 Vulto. Se ele está <b>Confuso</b>, o Confuso vale <b>em dobro</b> nesta carta.",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 3,
    "confusoDobro": true
   },
   "expansao": true,
   "etapa3": true,
   "id": "golpe_certeiro",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Coruja de Fuligem",
    "nv": "2f",
    "vida": 9,
    "atk": 3,
    "pal": null,
    "habil": "",
    "esp": "+2 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Punho na Mesa",
   "custo": 1,
   "vel": "R",
   "elem": "EU",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "espada",
   "linha": "mistura",
   "ef": "<b>Espada +2</b> contra 1 Vulto. Se <b>Ameaçar</b>, +1 Urgência a mais.",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 2,
    "ameacaMais": 1
   },
   "expansao": true,
   "etapa3": true,
   "id": "punho_na_mesa",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Capataz dos Vhalden",
    "nv": "1F",
    "vida": 9,
    "atk": 2,
    "pal": {
     "C": 2,
     "V": 2,
     "U": 2
    },
    "obj": "A ceifa atrasou. Alguém vai pagar o atraso.",
    "tipo": "Prazo",
    "social": "+1 Esperança e 1 Aliado",
    "esp": "+1 Crédito",
    "caido": "Capataz de Cinza",
    "caido_atk": 3,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Ultimato",
   "custo": 2,
   "vel": "R",
   "elem": "EU",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "espada",
   "linha": "mistura",
   "ef": "<b>Espada +4</b> contra 1 Vulto. Se <b>Ameaçar</b>, não tira Confiança e a Urgência que sobra vira Valor.",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "O Vulto ganha +1 Ataque"
   ],
   "efx": {
    "cam": "E",
    "E": 4,
    "ameacaLimpa": true,
    "sobraValor": true
   },
   "expansao": true,
   "etapa3": true,
   "id": "ultimato",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Lanceira dos Druvar",
    "nv": "2F",
    "vida": 11,
    "atk": 3,
    "pal": {
     "C": 3,
     "V": 2,
     "U": 3
    },
    "obj": "Ordem é ordem. A sua não é.",
    "tipo": "Autoridade",
    "social": "+1 Esperança e 1 Aliado",
    "esp": "+2 Crédito, +1 Esperança",
    "caido": "Lanceira de Cinza",
    "caido_atk": 4,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Cerco Paciente",
   "custo": 3,
   "vel": "L",
   "elem": "EEE",
   "alc": "Aqui",
   "rar": "rara",
   "molde": "espada",
   "linha": "escada",
   "ef": "<b>Espada +5</b> contra 1 Vulto. Nesta carta, cada degrau da Escada vale <b>+2</b>.",
   "ap": [
    2,
    "+2 Espada"
   ],
   "ar": [
    1,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 5,
    "E_por_degrau": 1
   },
   "expansao": true,
   "etapa3": true,
   "id": "cerco_paciente",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Golem de Escora",
    "nv": "3f",
    "vida": 11,
    "atk": 4,
    "pal": null,
    "habil": "",
    "esp": "+3 Crédito e 1 Espólio raro"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Elo Final",
   "custo": 2,
   "vel": "R",
   "elem": "EC",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "espada",
   "linha": "elo",
   "ef": "<b>Espada +3</b> contra 1 Vulto. Se você já fez <b>2 Elos</b> neste turno, <b>+3</b>.",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 3,
    "se_elos": 2,
    "E_elos": 3
   },
   "expansao": true,
   "etapa3": true,
   "id": "elo_final",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Cão de Guarda Perdido",
    "nv": "2f",
    "vida": 9,
    "atk": 3,
    "pal": null,
    "habil": "",
    "esp": "+2 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Avanço em Linha",
   "custo": 2,
   "vel": "R",
   "elem": "EE",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "espada",
   "linha": "defesa",
   "ef": "<b>Espada +3</b> contra 1 Vulto. Ganhe <b>1 de Guarda</b> para cada carta já jogada neste turno (até 3).",
   "ap": [
    1,
    "+1 Espada"
   ],
   "ar": [
    1,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 3,
    "guarda_por_jogada": 1,
    "max": 3
   },
   "expansao": true,
   "etapa3": true,
   "id": "avanco_em_linha",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Javali do Aterro",
    "nv": "1F",
    "vida": 8,
    "atk": 3,
    "pal": null,
    "habil": "",
    "esp": "+1 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Mão Firme",
   "custo": 1,
   "vel": "R",
   "elem": "E",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "espada",
   "linha": "dados",
   "ef": "<b>Espada +1</b> contra 1 Vulto. Role <b>2 dados a mais</b>.",
   "ap": [
    1,
    "+1 dado"
   ],
   "ar": [
    1,
    "−1 dado"
   ],
   "efx": {
    "cam": "E",
    "E": 1,
    "dadoExtra": 2
   },
   "expansao": true,
   "etapa3": true,
   "id": "mao_firme",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Vespa de Cinza",
    "nv": "1f",
    "vida": 7,
    "atk": 2,
    "pal": null,
    "habil": "",
    "esp": "+1 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Palavra Pesada",
   "custo": 2,
   "vel": "L",
   "elem": "UU",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "palavra",
   "linha": "dados",
   "ef": "<b>Palavra: +2 Urgência</b> em 1 Vulto. Role <b>1 dado a mais</b>.",
   "ap": [
    1,
    "+1 Urgência"
   ],
   "ar": [
    1,
    "−1 Urgência"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "U": 2
    },
    "dadoExtra": 1
   },
   "expansao": true,
   "etapa3": true,
   "id": "palavra_pesada",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Cereira dos Sevrin",
    "nv": "1F",
    "vida": 9,
    "atk": 2,
    "pal": {
     "C": 2,
     "V": 2,
     "U": 2
    },
    "obj": "Vela custa. Escuro custa mais.",
    "tipo": "Preço",
    "social": "+1 Esperança e 1 Aliado",
    "esp": "+1 Crédito",
    "caido": "Cereira de Cinza",
    "caido_atk": 3,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Trato Fechado",
   "custo": 2,
   "vel": "L",
   "elem": "M",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "palavra",
   "linha": "palavra",
   "ef": "<b>Palavra: +2 Valor</b> em 1 Vulto. Ao convencer com esta carta, ganhe <b>3 Crédito</b> e compre 1 carta.",
   "ap": [
    1,
    "+1 Valor"
   ],
   "ar": [
    1,
    "Desvio: leva o Crédito"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "V": 2
    },
    "vit_credito": 3,
    "vit_compra": 1
   },
   "expansao": true,
   "etapa3": true,
   "id": "trato_fechado",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Feitor do Cais",
    "nv": "2f",
    "vida": 10,
    "atk": 2,
    "pal": {
     "C": 2,
     "V": 2,
     "U": 3
    },
    "obj": "Carga parada é dinheiro afogado.",
    "tipo": "Prazo",
    "social": "+2 Crédito e 1 Aliado",
    "esp": "+2 Crédito",
    "caido": "Feitor de Cinza",
    "caido_atk": 3,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Discurso na Praça",
   "custo": 3,
   "vel": "L",
   "elem": "CMU",
   "alc": "Aqui",
   "rar": "rara",
   "molde": "palavra",
   "linha": "palavra",
   "ef": "<b>Palavra: +2 Urgência, +2 Confiança e +2 Valor</b> em 1 Vulto.",
   "ap": [
    2,
    "+2 ícones à escolha"
   ],
   "ar": [
    1,
    "−1 ícone"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "U": 2,
     "C": 2,
     "V": 2
    }
   },
   "expansao": true,
   "etapa3": true,
   "id": "discurso_na_praca",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Ferreira dos Therion",
    "nv": "3f",
    "vida": 12,
    "atk": 3,
    "pal": {
     "C": 3,
     "V": 3,
     "U": 3
    },
    "obj": "Ferro eu tenho. Motivo para dar, não.",
    "tipo": "Preço",
    "social": "+3 Crédito e 1 Aliado",
    "esp": "+3 Crédito",
    "caido": "Ferreira de Cinza",
    "caido_atk": 4,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Cumprimento",
   "custo": 0,
   "vel": "R",
   "elem": "C",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "palavra",
   "linha": "escada",
   "ef": "<b>Palavra: +1 Confiança</b> em 1 Vulto. Se esta for a primeira carta do turno, <b>+1 ícone à escolha</b>.",
   "ap": [
    0,
    "+1 Confiança"
   ],
   "ar": [
    0,
    "−1 ícone"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "C": 1
    },
    "primeira_qualquer": 1
   },
   "expansao": true,
   "etapa3": true,
   "id": "cumprimento",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Menino de Recados",
    "nv": "1f",
    "vida": 8,
    "atk": 1,
    "pal": {
     "C": 2,
     "V": 1,
     "U": 2
    },
    "obj": "Recado eu levo. Resposta custa.",
    "tipo": "Preço",
    "social": "+1 Crédito e 1 Aliado",
    "esp": "+1 Crédito",
    "caido": "Recadeiro de Cinza",
    "caido_atk": 2,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Deixa no Ar",
   "custo": 0,
   "vel": "R",
   "elem": "U",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "palavra",
   "linha": "elo",
   "ef": "<b>Palavra: +1 Urgência</b> em 1 Vulto. A próxima carta que você jogar neste turno faz <b>Elo</b> com qualquer ícone (custa 1 a menos).",
   "ap": [
    0,
    "+1 Urgência"
   ],
   "ar": [
    0,
    "−1 ícone"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "U": 1
    },
    "elo_livre": true
   },
   "expansao": true,
   "etapa3": true,
   "id": "deixa_no_ar",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Aguadeira dos Corwen",
    "nv": "1f",
    "vida": 8,
    "atk": 1,
    "pal": {
     "C": 2,
     "V": 1,
     "U": 2
    },
    "obj": "Água eu carrego. Fofoca vem de brinde.",
    "tipo": "Confiança",
    "social": "+1 Esperança e 1 Aliado",
    "esp": "+1 Crédito",
    "caido": "Aguadeira de Cinza",
    "caido_atk": 2,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Carta na Manga",
   "custo": 0,
   "vel": "R",
   "elem": "CU",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "palavra",
   "linha": "palavra",
   "ef": "<b>Palavra: +2 ícones à escolha</b> em 1 Vulto. <b>Esgota.</b>",
   "ap": [
    0,
    "+1 ícone à escolha"
   ],
   "ar": [
    0,
    "−1 ícone"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "T": 2
    },
    "esgota": true
   },
   "expansao": true,
   "etapa3": true,
   "id": "carta_na_manga",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Jogador de Dados",
    "nv": "2f",
    "vida": 10,
    "atk": 2,
    "pal": {
     "C": 2,
     "V": 2,
     "U": 3
    },
    "obj": "Aposto que você não tem o que eu quero.",
    "tipo": "Preço",
    "social": "+2 Crédito e 1 Aliado",
    "esp": "+2 Crédito",
    "caido": "Trapaceiro de Cinza",
    "caido_atk": 3,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Empurrão",
   "custo": 0,
   "vel": "R",
   "elem": "E",
   "alc": "Aqui",
   "rar": "comum",
   "molde": "espada",
   "linha": "defesa",
   "ef": "<b>Espada +1</b> contra 1 Vulto. Ganhe <b>1 de Guarda</b>.",
   "ap": [
    0,
    "+1 Espada"
   ],
   "ar": [
    0,
    "−1 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 1,
    "def_": 1
   },
   "expansao": true,
   "etapa3": true,
   "id": "empurrao",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Bode de Cinza",
    "nv": "1f",
    "vida": 7,
    "atk": 2,
    "pal": null,
    "habil": "",
    "esp": "+1 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Provocação",
   "custo": 0,
   "vel": "R",
   "elem": "EU",
   "alc": "Aqui",
   "rar": "incomum",
   "molde": "espada",
   "linha": "mistura",
   "ef": "<b>Espada +1</b> contra 1 Vulto. Se <b>Ameaçar</b>, +2 Urgência a mais.",
   "ap": [
    0,
    "+1 Espada"
   ],
   "ar": [
    0,
    "O Vulto ganha +1 Ataque"
   ],
   "efx": {
    "cam": "E",
    "E": 1,
    "ameacaMais": 2
   },
   "expansao": true,
   "etapa3": true,
   "id": "provocacao",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Gralha de Fuligem",
    "nv": "1f",
    "vida": 7,
    "atk": 2,
    "pal": null,
    "habil": "",
    "esp": "+1 Crédito e 1 Espólio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Brado da Muralha",
   "custo": 4,
   "vel": "L",
   "elem": "EEE",
   "alc": "Aqui",
   "rar": "rara",
   "molde": "espada",
   "linha": "alto",
   "ef": "<b>Espada +6</b> contra 1 Vulto e <b>Espada +3</b> em todos os outros Vultos na estrada.",
   "ap": [
    2,
    "+2 Espada"
   ],
   "ar": [
    2,
    "−2 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 6,
    "todos": 3
   },
   "expansao": true,
   "etapa3": true,
   "alto": true,
   "id": "brado_da_muralha",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Torre de Fuligem",
    "nv": "3f",
    "vida": 11,
    "atk": 4,
    "pal": null,
    "habil": "",
    "esp": "+3 Crédito e 1 Espólio raro"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Assembleia no Mercado",
   "custo": 4,
   "vel": "L",
   "elem": "CMU",
   "alc": "Aqui",
   "rar": "rara",
   "molde": "palavra",
   "linha": "alto",
   "ef": "<b>Palavra: +4 ícones à escolha</b> em 1 Vulto. Compre 1 carta.",
   "ap": [
    2,
    "+2 ícones à escolha"
   ],
   "ar": [
    2,
    "−2 ícones"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "T": 4
    },
    "compra": 1
   },
   "expansao": true,
   "etapa3": true,
   "alto": true,
   "id": "assembleia_no_mercado",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Pregoeira dos Lenmark",
    "nv": "3f",
    "vida": 12,
    "atk": 3,
    "pal": {
     "C": 3,
     "V": 3,
     "U": 3
    },
    "obj": "Quem fala mais alto vende primeiro.",
    "tipo": "Autoridade",
    "social": "+3 Crédito e 1 Aliado",
    "esp": "+3 Crédito",
    "caido": "Pregoeira de Cinza",
    "caido_atk": 4,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Malho do Mestre-Ferreiro",
   "custo": 5,
   "vel": "L",
   "elem": "EEE",
   "alc": "Aqui",
   "rar": "rara",
   "molde": "espada",
   "linha": "alto",
   "ef": "<b>Espada +9</b> contra 1 Vulto. Nesta carta, cada degrau da Escada vale <b>+2</b>.",
   "ap": [
    2,
    "+2 Espada"
   ],
   "ar": [
    2,
    "−2 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 9,
    "E_por_degrau": 1
   },
   "expansao": true,
   "etapa3": true,
   "alto": true,
   "id": "malho_do_mestre_ferreiro",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Bigorna Viva",
    "nv": "3f",
    "vida": 11,
    "atk": 4,
    "pal": null,
    "habil": "",
    "esp": "+3 Crédito e 1 Espólio raro"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Promessa Diante de Todos",
   "custo": 5,
   "vel": "L",
   "elem": "CMU",
   "alc": "Aqui",
   "rar": "rara",
   "molde": "palavra",
   "linha": "alto",
   "ef": "<b>Palavra: +3 Urgência, +2 Confiança e +2 Valor</b> em 1 Vulto. Ao convencer com esta carta, compre 1 carta.",
   "ap": [
    2,
    "+2 ícones à escolha"
   ],
   "ar": [
    2,
    "−2 ícones"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "U": 3,
     "C": 2,
     "V": 2
    },
    "vit_compra": 1
   },
   "expansao": true,
   "etapa3": true,
   "alto": true,
   "id": "promessa_diante_de_todos",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Juíza dos Druvar",
    "nv": "3f",
    "vida": 12,
    "atk": 3,
    "pal": {
     "C": 3,
     "V": 3,
     "U": 3
    },
    "obj": "Jure na frente de todos. Desdizer custa caro.",
    "tipo": "Autoridade",
    "social": "+1 Esperança e 1 Aliado",
    "esp": "+3 Crédito",
    "caido": "Juíza de Cinza",
    "caido_atk": 4,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Carga dos Lanceiros",
   "custo": 6,
   "vel": "L",
   "elem": "EEE",
   "alc": "Aqui",
   "rar": "rara",
   "molde": "espada",
   "linha": "alto",
   "ef": "<b>Espada +8</b> contra 1 Vulto e <b>Espada +4</b> em todos os outros Vultos na estrada. Ganhe <b>3 de Guarda</b>.",
   "ap": [
    3,
    "+3 Espada"
   ],
   "ar": [
    2,
    "−2 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 8,
    "todos": 4,
    "def_": 3
   },
   "expansao": true,
   "etapa3": true,
   "alto": true,
   "id": "carga_dos_lanceiros",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Capitão das Lanças",
    "nv": "3F",
    "vida": 13,
    "atk": 4,
    "pal": {
     "C": 4,
     "V": 2,
     "U": 4
    },
    "obj": "A Muralha não pede licença.",
    "tipo": "Confiança",
    "social": "+1 Prestígio e 1 Aliado",
    "esp": "+3 Crédito, +1 Prestígio",
    "caido": "Capitão de Cinza",
    "caido_atk": 5,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Palavra do Conselho",
   "custo": 6,
   "vel": "L",
   "elem": "CMU",
   "alc": "Aqui",
   "rar": "rara",
   "molde": "palavra",
   "linha": "alto",
   "ef": "<b>Palavra: +3 Urgência, +3 Confiança e +3 Valor</b> em 1 Vulto. Role <b>2 dados a mais</b>.",
   "ap": [
    3,
    "+3 ícones à escolha"
   ],
   "ar": [
    2,
    "−2 ícones"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "U": 3,
     "C": 3,
     "V": 3
    },
    "dadoExtra": 2
   },
   "expansao": true,
   "etapa3": true,
   "alto": true,
   "id": "palavra_do_conselho",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Conselheira dos Vhalden",
    "nv": "3F",
    "vida": 13,
    "atk": 4,
    "pal": {
     "C": 4,
     "V": 2,
     "U": 4
    },
    "obj": "O Conselho ouve. Decidir já é outra conversa.",
    "tipo": "Prazo",
    "social": "+1 Prestígio e 1 Aliado",
    "esp": "+3 Crédito, +1 Prestígio",
    "caido": "Conselheira de Cinza",
    "caido_atk": 5,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "Golpe Decisivo",
   "custo": 7,
   "vel": "L",
   "elem": "EEE",
   "alc": "Aqui",
   "rar": "rara",
   "molde": "espada",
   "linha": "alto",
   "ef": "<b>Espada +12</b> contra 1 Vulto. Se ele está <b>Confuso</b>, o Confuso vale <b>em dobro</b>. Ganhe <b>4 de Guarda</b>.",
   "ap": [
    3,
    "+3 Espada"
   ],
   "ar": [
    2,
    "−2 Espada"
   ],
   "efx": {
    "cam": "E",
    "E": 12,
    "confusoDobro": true,
    "def_": 4
   },
   "expansao": true,
   "etapa3": true,
   "alto": true,
   "id": "golpe_decisivo",
   "origem": "oferta",
   "vulto": {
    "fam": "Criatura da Cinza",
    "nome": "Colosso de Cinza",
    "nv": "3F",
    "vida": 12,
    "atk": 5,
    "pal": null,
    "habil": "",
    "esp": "+3 Crédito e 1 Espólio raro, +1 Prestígio"
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "O Grande Acordo",
   "custo": 7,
   "vel": "L",
   "elem": "CMU",
   "alc": "Aqui",
   "rar": "rara",
   "molde": "palavra",
   "linha": "alto",
   "ef": "<b>Palavra: +4 Urgência, +4 Confiança e +4 Valor</b> em 1 Vulto. Ao convencer com esta carta, ganhe <b>5 Crédito</b> e compre 2 cartas.",
   "ap": [
    3,
    "+3 ícones à escolha"
   ],
   "ar": [
    2,
    "Desvio: leva o Crédito"
   ],
   "efx": {
    "cam": "P",
    "ic": {
     "U": 4,
     "C": 4,
     "V": 4
    },
    "vit_credito": 5,
    "vit_compra": 2
   },
   "expansao": true,
   "etapa3": true,
   "alto": true,
   "id": "o_grande_acordo",
   "origem": "oferta",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Tesoureiro da Guilda",
    "nv": "3F",
    "vida": 13,
    "atk": 4,
    "pal": {
     "C": 4,
     "V": 2,
     "U": 4
    },
    "obj": "A Guilda compra de todos. E cobra de todos.",
    "tipo": "Preço",
    "social": "+1 Prestígio e 1 Aliado",
    "esp": "+3 Crédito, +1 Prestígio",
    "caido": "Tesoureiro de Cinza",
    "caido_atk": 5,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  },
  {
   "nome": "O Monge Estudioso",
   "custo": 0,
   "vel": "R",
   "elem": "ECMU",
   "alc": "Aqui",
   "rar": "exclusiva",
   "molde": "palavra",
   "linha": "exclusiva",
   "ef": "Escolha: <b>Espada +3</b> ou <b>Palavra: +3 ícones à escolha</b> em 1 Vulto. <b>Compre 1 carta.</b> Tem os quatro ícones: faz Elo com qualquer carta.",
   "ap": [
    0,
    "+1 Espada ou +1 ícone à escolha"
   ],
   "ar": [
    0,
    "−1 ícone"
   ],
   "efx": {
    "cam": "EP",
    "E": 3,
    "qualquer": 3,
    "compra": 1
   },
   "exclusiva": true,
   "id": "o_monge_estudioso",
   "origem": "exclusiva",
   "vulto": {
    "fam": "Pessoa",
    "nome": "Noviço que Largou os Livros",
    "nv": "2f",
    "vida": 10,
    "atk": 2,
    "pal": {
     "C": 3,
     "V": 2,
     "U": 2
    },
    "obj": "Li tudo. Não achei nenhum motivo para ficar.",
    "tipo": "Confiança",
    "social": "+2 Crédito e 1 Aliado",
    "esp": "+2 Crédito",
    "caido": "Noviço de Cinza",
    "caido_atk": 3,
    "habil": ""
   },
   "arte": true,
   "leitura": true
  }
 ],
 "reserva": [],
 "invasao": [
  {
   "id": "fumaca_no_celeiro",
   "nome": "Fumaça no Celeiro",
   "distrito": "Celeiro",
   "efeito": ""
  },
  {
   "id": "fome_no_celeiro",
   "nome": "Fome no Celeiro",
   "distrito": "Celeiro",
   "efeito": "Ao devastar, o Celeiro perde 1 de Integridade a mais."
  },
  {
   "id": "saque_no_mercado",
   "nome": "Saque no Mercado",
   "distrito": "Mercado",
   "efeito": ""
  },
  {
   "id": "boatos_no_mercado",
   "nome": "Boatos no Mercado",
   "distrito": "Mercado",
   "efeito": "Os Vultos desta onda chegam com 1 Fortificação."
  },
  {
   "id": "brasas_na_forja",
   "nome": "Brasas na Forja",
   "distrito": "Forja",
   "efeito": ""
  },
  {
   "id": "fornalha_apagada",
   "nome": "Fornalha Apagada",
   "distrito": "Forja",
   "efeito": "Enquanto esta onda estiver na estrada, as torres da Forja não disparam."
  },
  {
   "id": "escadas_na_muralha",
   "nome": "Escadas na Muralha",
   "distrito": "Muralha",
   "efeito": ""
  },
  {
   "id": "ariete_na_muralha",
   "nome": "Aríete na Muralha",
   "distrito": "Muralha",
   "efeito": "No Devastar, cada Vulto desta onda tem +1 de Ataque."
  }
 ],
 "distritos": [
  {
   "id": "celeiro",
   "nome": "Celeiro",
   "bonus": "Quem começa a rodada aqui recupera 1 de Vida no Crescimento.",
   "defesa": 1,
   "teste": true
  },
  {
   "id": "mercado",
   "nome": "Mercado",
   "bonus": "Uma vez por rodada, a melhoria comprada por quem está aqui custa 1 Crédito a menos.",
   "defesa": 1,
   "teste": true
  },
  {
   "id": "forja",
   "nome": "Forja",
   "bonus": "A primeira tentativa de Espada da rodada feita aqui ganha +1 Espada.",
   "defesa": 1,
   "teste": true
  },
  {
   "id": "muralha",
   "nome": "Muralha",
   "bonus": "Defesa 2 em vez de 1.",
   "defesa": 2,
   "teste": true
  },
  {
   "id": "porto",
   "nome": "Porto",
   "bonus": "Quem está aqui e escolhe Investir ganha 3 Crédito em vez de 2.",
   "defesa": 1,
   "teste": false
  },
  {
   "id": "templo",
   "nome": "Templo",
   "bonus": "Uma vez por rodada, vencer um Vulto pela Palavra aqui dá +1 Esperança.",
   "defesa": 1,
   "teste": false
  },
  {
   "id": "cais",
   "nome": "Cais",
   "bonus": "Quem está aqui pode olhar a próxima carta de Invasão a qualquer momento.",
   "defesa": 1,
   "teste": false
  },
  {
   "id": "banco",
   "nome": "Banco",
   "bonus": "Recrutar um Ofício aqui custa 1 Crédito a menos.",
   "defesa": 1,
   "teste": false
  }
 ],
 "esperanca": [
  {
   "id": "degelo",
   "nome": "Degelo",
   "efeito": "Pule o próximo Explorar."
  },
  {
   "id": "agua_correndo",
   "nome": "Água Correndo",
   "efeito": "Tire todas as Fortificações de 1 onda."
  },
  {
   "id": "passaro_na_janela",
   "nome": "Pássaro na Janela",
   "efeito": "1 Distrito recupera 2 de Integridade (nunca acima do máximo; Distrito caído não volta)."
  },
  {
   "id": "broto_na_neve",
   "nome": "Broto na Neve",
   "efeito": "Cada mercador recupera 3 de Vida e pega 1 carta do descarte para a mão."
  },
  {
   "id": "pegadas_na_neve",
   "nome": "Pegadas na Neve",
   "efeito": "Olhe as 3 próximas cartas de Invasão e ponha na ordem que quiser."
  },
  {
   "id": "sino_ao_longe",
   "nome": "Sino ao Longe",
   "efeito": "A onda que está no Portão volta para a Muralha."
  }
 ],
 "melhorias": [
  {
   "nome": "Lâmina do Ferreiro",
   "tipo": "Espólio",
   "enc": "sup",
   "custo": 3,
   "fr": [
    [
     "+1",
     "E"
    ]
   ],
   "cor": "E",
   "texto": "+1 Espada nesta carta.",
   "vu": "V",
   "id": "lamina_do_ferreiro",
   "arte": true
  },
  {
   "nome": "Lâmina Dentada",
   "tipo": "Espólio",
   "enc": "sup",
   "custo": 4,
   "fr": [
    [
     "+2",
     "E"
    ]
   ],
   "cor": "E",
   "texto": "+2 Espada nesta carta. Raro.",
   "vu": "A",
   "id": "lamina_dentada",
   "arte": true
  },
  {
   "nome": "Escudo de Carvalho",
   "tipo": "Espólio",
   "enc": "sup",
   "custo": 2,
   "fr": [
    [
     "+2",
     "S"
    ]
   ],
   "cor": "S",
   "texto": "Ao jogar esta carta, ganhe 2 de Guarda.",
   "vu": "V",
   "texto_fisico": "Ao jogar esta carta, ganhe 2 de Guarda.",
   "id": "escudo_de_carvalho",
   "arte": true
  },
  {
   "nome": "Escudo de Ferro Batido",
   "tipo": "Espólio",
   "enc": "sup",
   "custo": 3,
   "fr": [
    [
     "+1",
     "E"
    ],
    [
     "+1",
     "S"
    ]
   ],
   "cor": "S",
   "texto": "+1 Espada e, ao jogar, 1 de Guarda. Raro.",
   "vu": "A",
   "texto_fisico": "+1 Espada e, ao jogar, 1 de Guarda. Raro.",
   "id": "escudo_de_ferro_batido",
   "arte": true
  },
  {
   "nome": "Elmo Rachado",
   "tipo": "Espólio",
   "enc": "sup",
   "custo": 2,
   "fr": [
    [
     "+1",
     "D"
    ]
   ],
   "cor": "D",
   "texto": "+1 dado nas tentativas de Espada com esta carta.",
   "vu": "V",
   "id": "elmo_rachado",
   "arte": true
  },
  {
   "nome": "Elmo de Vigia",
   "tipo": "Espólio",
   "enc": "sup",
   "custo": 3,
   "fr": [
    [
     "+1",
     "E"
    ],
    [
     "+1",
     "N"
    ]
   ],
   "cor": "D",
   "texto": "+1 Espada. Na primeira vez em cada turno que jogar esta carta, compre 1 carta. Raro.",
   "vu": "A",
   "texto_fisico": "+1 Espada. Na primeira vez em cada turno que jogar esta carta, compre 1 carta. Raro.",
   "id": "elmo_de_vigia",
   "arte": true
  },
  {
   "nome": "Couraça Amassada",
   "tipo": "Espólio",
   "enc": "sup",
   "custo": 3,
   "fr": [
    [
     "+3",
     "S"
    ]
   ],
   "cor": "S",
   "texto": "Ao jogar esta carta, ganhe 3 de Guarda.",
   "vu": "V",
   "texto_fisico": "Ao jogar esta carta, ganhe 3 de Guarda.",
   "id": "couraca_amassada",
   "arte": true
  },
  {
   "nome": "Botas de Estrada",
   "tipo": "Espólio",
   "enc": "sup",
   "custo": 2,
   "fr": [
    [
     "+1",
     "P"
    ]
   ],
   "cor": "U",
   "texto": "Esta carta sempre sobe 1 degrau da Escada, seja qual for o custo.",
   "vu": "A",
   "texto_fisico": "Esta carta sempre sobe 1 degrau da Escada, seja qual for o custo.",
   "id": "botas_de_estrada",
   "arte": true
  },
  {
   "nome": "Cinto de Couro Cru",
   "tipo": "Espólio",
   "enc": "sup",
   "custo": 2,
   "fr": [
    [
     "+1",
     "Z"
    ]
   ],
   "cor": "T",
   "texto": "Quando esta carta vencer um Vulto, ganhe 1 de energia.",
   "vu": "V",
   "texto_fisico": "Quando esta carta vencer um Vulto, ganhe 1 de energia.",
   "id": "cinto_de_couro_cru",
   "arte": true
  },
  {
   "nome": "Cinto de Fivela de Bronze",
   "tipo": "Espólio",
   "enc": "sup",
   "custo": 3,
   "fr": [
    [
     "+1",
     "G"
    ]
   ],
   "cor": "G",
   "texto": "+1 Crédito toda vez que você jogar esta carta. Raro.",
   "vu": "V",
   "id": "cinto_de_fivela_de_bronze",
   "arte": true
  },
  {
   "nome": "A Porta Aberta",
   "tipo": "Preceito",
   "enc": "inf",
   "custo": 2,
   "fr": [
    [
     "+1",
     "C"
    ],
    [
     "",
     "O"
    ]
   ],
   "cor": "C",
   "texto": "+1 Confiança. Se esta for a primeira carta neste alvo, role 1 dado a mais.",
   "vu": "C",
   "texto_fisico": "+1 Confiança. Se esta for a primeira carta neste alvo, role 1 dado a mais. (Guia, Lei 8)",
   "id": "a_porta_aberta",
   "arte": true
  },
  {
   "nome": "O Fio de Ariadne",
   "tipo": "Preceito",
   "enc": "inf",
   "custo": 3,
   "fr": [
    [
     "+1",
     "C"
    ],
    [
     "+1",
     "D"
    ]
   ],
   "cor": "C",
   "texto": "+1 Confiança e +1 dado de Palavra. Ao convencer com esta carta, compre 1 carta.",
   "vu": "C",
   "texto_fisico": "+1 Confiança e +1 dado de Palavra. Ao convencer com esta carta, compre 1 carta. (Guia, Lei 9)",
   "id": "o_fio_de_ariadne",
   "arte": true
  },
  {
   "nome": "O Peso do Silêncio",
   "tipo": "Preceito",
   "enc": "inf",
   "custo": 2,
   "fr": [
    [
     "+1",
     "U"
    ],
    [
     "+1",
     "D"
    ]
   ],
   "cor": "U",
   "texto": "+1 Urgência e +1 dado de Palavra. Ameaçar com esta carta não tira Confiança.",
   "vu": "U",
   "texto_fisico": "+1 Urgência e +1 dado de Palavra. Ameaçar com esta carta não tira Confiança. (Guia, Lei 12)",
   "id": "o_peso_do_silencio",
   "arte": true
  },
  {
   "nome": "O Sinal Verde",
   "tipo": "Preceito",
   "enc": "inf",
   "custo": 2,
   "fr": [
    [
     "+1",
     "T"
    ]
   ],
   "cor": "T",
   "texto": "+1 ícone à escolha. Esta carta passa pelo cadeado: o Valor conta mesmo sem a Urgência cheia.",
   "vu": "U",
   "texto_fisico": "+1 ícone à escolha. Esta carta passa pelo cadeado: o Valor conta mesmo sem a Urgência cheia. (Guia, Lei 13)",
   "id": "o_sinal_verde",
   "arte": true
  },
  {
   "nome": "A Sombra do Vizinho",
   "tipo": "Preceito",
   "enc": "inf",
   "custo": 3,
   "fr": [
    [
     "+2",
     "U"
    ]
   ],
   "cor": "U",
   "texto": "+2 Urgência. A Urgência que sobrar desta carta vira Valor.",
   "vu": "U",
   "texto_fisico": "+2 Urgência. A Urgência que sobrar desta carta vira Valor. (Guia, Lei 19)",
   "id": "a_sombra_do_vizinho",
   "arte": true
  },
  {
   "nome": "O Caminho Desenhado",
   "tipo": "Preceito",
   "enc": "inf",
   "custo": 3,
   "fr": [
    [
     "+1",
     "M"
    ],
    [
     "+1",
     "U"
    ]
   ],
   "cor": "M",
   "texto": "+1 Valor e +1 Urgência. Se a Confiança do alvo já está cheia, +2 ícones à escolha.",
   "vu": "M",
   "texto_fisico": "+1 Valor e +1 Urgência. Se a Confiança do alvo já está cheia, +2 ícones à escolha. (Guia, Lei 20)",
   "id": "o_caminho_desenhado",
   "arte": true
  },
  {
   "nome": "O Alívio Vendido",
   "tipo": "Preceito",
   "enc": "inf",
   "custo": 3,
   "fr": [
    [
     "+2",
     "M"
    ]
   ],
   "cor": "M",
   "texto": "+2 Valor. Ao convencer com esta carta, recupere 2 de Vida.",
   "vu": "M",
   "texto_fisico": "+2 Valor. Ao convencer com esta carta, recupere 2 de Vida. (Guia, Lei 21)",
   "id": "o_alivio_vendido",
   "arte": true
  },
  {
   "nome": "A Acusação Honesta",
   "tipo": "Preceito",
   "enc": "inf",
   "custo": 3,
   "fr": [
    [
     "+2",
     "C"
    ]
   ],
   "cor": "C",
   "texto": "+2 Confiança. Ao Confundir com esta carta, +2 de Confuso.",
   "vu": "C",
   "texto_fisico": "+2 Confiança. Ao Confundir com esta carta, +2 de Confuso. (Guia, Lei 23)",
   "id": "a_acusacao_honesta",
   "arte": true
  },
  {
   "nome": "Bainha Oleada",
   "tipo": "Espólio",
   "enc": "sup",
   "custo": 4,
   "fr": [
    [
     "−1",
     "A"
    ]
   ],
   "cor": "R",
   "texto": "Esta carta custa 1 a menos (mínimo 0). Raro.",
   "vu": "A",
   "id": "bainha_oleada",
   "novo": true,
   "arte": true
  },
  {
   "nome": "Amuleto de Ervas",
   "tipo": "Espólio",
   "enc": "sup",
   "custo": 3,
   "fr": [
    [
     "+2",
     "H"
    ]
   ],
   "cor": "S",
   "texto": "Quando esta carta vencer um Vulto, recupere 2 de Vida.",
   "vu": "V",
   "id": "amuleto_de_ervas",
   "novo": true,
   "arte": true
  },
  {
   "nome": "Anel de Guilda",
   "tipo": "Espólio",
   "enc": "sup",
   "custo": 3,
   "fr": [
    [
     "",
     "L"
    ]
   ],
   "cor": "G",
   "texto": "Esta carta faz Elo com qualquer carta jogada antes dela.",
   "vu": "V",
   "id": "anel_de_guilda",
   "novo": true,
   "arte": true
  },
  {
   "nome": "Gancho de Ferro",
   "tipo": "Espólio",
   "enc": "sup",
   "custo": 4,
   "fr": [
    [
     "",
     "V"
    ]
   ],
   "cor": "D",
   "texto": "Na primeira vez que você jogar esta carta em cada luta, ela volta para a sua mão. Raro.",
   "vu": "A",
   "id": "gancho_de_ferro",
   "novo": true,
   "arte": true
  }
 ],
 "rei": {
  "nome": "O Rei-Cinza",
  "vida": "12 por jogador, +2 por Cinza, +2 por degrau de Vigília acima de Sentinela",
  "atk": "4, +1 por Cinza",
  "regras": [
   "Entra quando o Relógio enche ou quando há 3 de Cinza sobre ele.",
   "<b>Guarda:</b> não pode ser atacado enquanto houver Vulto Acampado ou onda na estrada.",
   "<b>Ação:</b> depois de cada Invasão, devasta o Distrito com mais Integridade (Ataque menos Defesa).",
   "<b>Espada:</b> cai quando a Vida zera. O progresso fica de uma rodada para a outra.",
   "<b>Palavra (rendição):</b> Confiança 3, Valor 4 e Urgência 4 por jogador. Quem conseguir ganha 5 Prestígio."
  ]
 },
 "vulto_ganha": {
  "V": "+1 Vida",
  "A": "+1 Ataque",
  "C": "+1 Confiança",
  "M": "+1 Valor",
  "U": "+1 Urgência"
 },
 "regra_encaixe": "Preceito no verso de uma Criatura (que não negocia) vale +1 Vida.",
 "chefes": [
  {
   "id": "carpideira",
   "nome": "A Carpideira da Névoa",
   "dificuldade": 1,
   "vida": 20,
   "atk": 3,
   "pal": {
    "C": 3,
    "V": 3,
    "U": 5
   },
   "sala": "sala_chefe_criptas",
   "regras": [
    "<b>Lamento:</b> enquanto houver Vulto na estrada, ela recupera 2 de Vida por turno.",
    "<b>Pranto:</b> na metade da Vida, recupera 6 e chama 2 Vultos."
   ],
   "fala": "Choro por todos que a Névoa levou. Logo chorarei por você."
  },
  {
   "id": "senhora_meio_dia",
   "nome": "A Senhora do Meio-Dia",
   "dificuldade": 1,
   "vida": 18,
   "atk": 3,
   "pal": {
    "C": 3,
    "V": 2,
    "U": 5
   },
   "sala": "sala_chefe_meio_dia",
   "origem": "Eslava (Południca)",
   "regras": [
    "<b>Pergunta do meio-dia:</b> encerrou o turno com ação sobrando, perde 2 de Vida.",
    "<b>Sol a pino:</b> a cada 3 turnos, ataca em dobro."
   ],
   "fala": "Responda antes que o sol se mova. Quem hesita, eu ceifo.",
   "vitoria": "A sombra volta ao chão. O sol de pedra se apaga e a escada aparece."
  },
  {
   "id": "barqueiro",
   "nome": "O Barqueiro sem Rosto",
   "dificuldade": 2,
   "vida": 26,
   "atk": 4,
   "pal": {
    "C": 5,
    "V": 5,
    "U": 5
   },
   "sala": "sala_chefe_rio",
   "regras": [
    "<b>Pedágio:</b> a cada turno, cobra 1 Crédito; sem Crédito, cobra 1 de Vida.",
    "<b>Moeda na boca:</b> todo turno leva 1 carta da sua mão; todas voltam quando ele cai."
   ],
   "fala": "Toda travessia tem preço. O seu já foi pago por outros."
  },
  {
   "id": "baba_yaga",
   "nome": "A Baba Yaga",
   "dificuldade": 2,
   "vida": 24,
   "atk": 4,
   "pal": {
    "C": 5,
    "V": 5,
    "U": 3
   },
   "sala": "sala_chefe_baba_yaga",
   "origem": "Eslava (Baba Yaga)",
   "regras": [
    "<b>Tarefa impossível:</b> turno com carta de Palavra, ela ataca −2; sem, ataca +2.",
    "<b>O caldeirão:</b> na metade da Vida, recupera 8; depois, +2 a cada turno sem Palavra."
   ],
   "fala": "Veio por vontade própria ou foi mandado? Responda direito.",
   "vitoria": "A cabana dobra as pernas e se deita. A velha aponta a escada e some no mato."
  },
  {
   "id": "cavaleiro_verde",
   "nome": "O Cavaleiro Verde",
   "dificuldade": 3,
   "vida": 33,
   "atk": 4,
   "pal": {
    "C": 6,
    "V": 5,
    "U": 6
   },
   "sala": "sala_chefe_cavaleiro",
   "origem": "Inglesa (Sir Gawain e o Cavaleiro Verde, séc. XIV)",
   "regras": [
    "<b>Golpe por golpe:</b> depois de um turno em que você tirou 9+ de Vida dele, o próximo ataque vem com +3.",
    "<b>A cabeça volta:</b> na primeira vez que cai, se levanta com metade da Vida."
   ],
   "fala": "Um golpe seu agora. Um golpe meu depois. Esse é o trato.",
   "vitoria": "O gigante verde recolhe o machado e faz uma reverência. O trato está cumprido."
  },
  {
   "id": "koschei",
   "nome": "Koschei, o Imortal",
   "dificuldade": 3,
   "vida": 30,
   "atk": 4,
   "pal": {
    "C": 5,
    "V": 6,
    "U": 6
   },
   "sala": "sala_chefe_koschei",
   "origem": "Eslava (A morte de Koschei, o Imortal)",
   "regras": [
    "<b>A morte no ovo:</b> pela Espada, não cai abaixo de 1 de Vida até você completar uma trilha de Palavra.",
    "<b>Imortal:</b> não perde mais de 9 de Vida por turno."
   ],
   "fala": "Pode me cortar quanto quiser. Minha morte não está aqui.",
   "vitoria": "O ovo racha, a agulha quebra. O velho rei vira pó dentro da coroa."
  },
  {
   "id": "arawn",
   "nome": "Arawn, Rei do Outro Mundo",
   "dificuldade": 3,
   "vida": 32,
   "atk": 4,
   "pal": {
    "C": 6,
    "V": 6,
    "U": 5
   },
   "sala": "sala_chefe_arawn",
   "origem": "Galesa (Pwyll, Primeiro Ramo do Mabinogi)",
   "regras": [
    "<b>A matilha:</b> no início do turno, se não houver Cão Branco (3/2, só Espada) na estrada, solta 1.",
    "<b>A caçada:</b> os Cães Brancos na estrada ganham +1 de Ataque a cada turno."
   ],
   "fala": "Você caçou na minha terra. Ou paga com sangue, ou fazemos um acordo.",
   "vitoria": "O rei sopra a trompa e a matilha recua para a névoa. O acordo está feito."
  }
 ],
 "elites": [
  {
   "id": "vodianoi",
   "nome": "O Vodianói",
   "dificuldade": 2,
   "vida": 16,
   "atk": 3,
   "pal": null,
   "sala": "sala_chefe_vodianoi",
   "origem": "Eslava (Vodyanoy)",
   "regras": [
    "<b>Afoga:</b> quando ele ataca, se você não ganhou Defesa neste turno, perde 2 de Vida a mais."
   ],
   "fala": "A água guarda tudo o que cai nela. Você também vai ficar.",
   "vitoria": "O açude baixa. No fundo, entre as lanternas afogadas, uma passagem seca."
  },
  {
   "id": "twrch_trwyth",
   "nome": "Twrch Trwyth, o Javali-Rei",
   "dificuldade": 3,
   "vida": 20,
   "atk": 4,
   "pal": null,
   "sala": "sala_chefe_twrch",
   "origem": "Galesa (Culhwch e Olwen)",
   "regras": [
    "<b>Fuga pelas terras:</b> na primeira vez que cair à metade da Vida, sai da mesa por 1 turno e deixa 2 Javalis (Vultos de nível 1) na estrada."
   ],
   "fala": "(Um bramido que faz a pedra tremer. Entre as orelhas, o pente e a tesoura brilham.)",
   "vitoria": "O Javali-Rei tomba. O pente e a tesoura rolam até os seus pés."
  },
  {
   "id": "zmei",
   "nome": "O Zmei de Três Cabeças",
   "dificuldade": 3,
   "vida": 19,
   "atk": 2,
   "pal": null,
   "sala": "sala_chefe_zmei",
   "origem": "Eslava (Zmei)",
   "regras": [
    "<b>Três cabeças:</b> ataca 3 vezes por turno. A cada 7 de dano que sofre, perde uma cabeça (um ataque)."
   ],
   "fala": "Uma cabeça pergunta, outra ri, a terceira já tem fome.",
   "vitoria": "A última cabeça se cala. O ouro do covil é seu."
  },
  {
   "id": "nuckelavee",
   "nome": "O Nuckelavee",
   "dificuldade": 3,
   "vida": 18,
   "atk": 3,
   "pal": null,
   "sala": "sala_chefe_nuckelavee",
   "origem": "Órcadas, Escócia",
   "regras": [
    "<b>Bafo negro:</b> no fim de cada turno, você perde 2 de Vida, e a Defesa não segura."
   ],
   "fala": "(O bafo negro murcha tudo o que toca. O único olho se fixa em você.)",
   "vitoria": "A fumaça se desfaz no mar escuro. O ar volta a ser respirável."
  }
 ],
 "subchefes": [
  {
   "id": "coveiro_de_cinza",
   "nome": "O Coveiro de Cinza",
   "prof": 0,
   "vida": 12,
   "atk": 2,
   "pal": {
    "C": 2,
    "V": 2,
    "U": 2
   },
   "efeito": "cova",
   "regras": [
    "<b>Cova rasa:</b> no fim do turno, se há menos de 2 Vultos na estrada, ele desenterra 1."
   ],
   "fala": "Cada cova que eu abro já tem dono. Esta aqui tem o seu tamanho.",
   "vitoria": "A pá cai no chão. As covas abertas ficam vazias, pela primeira vez.",
   "arte": false
  },
  {
   "id": "sineira_das_criptas",
   "nome": "A Sineira das Criptas",
   "prof": 0,
   "vida": 11,
   "atk": 2,
   "pal": {
    "C": 2,
    "V": 2,
    "U": 2
   },
   "efeito": "dobre",
   "regras": [
    "<b>Dobre:</b> a cada 2 turnos, o sino toca e você perde 1 de energia nesse turno."
   ],
   "fala": "Cada badalada é um nome. O próximo nome é o seu.",
   "vitoria": "A corda arrebenta. O sino fica mudo, e o silêncio pesa mais que o som.",
   "arte": false
  },
  {
   "id": "pescadora_de_rostos",
   "nome": "A Pescadora de Rostos",
   "prof": 1,
   "vida": 14,
   "atk": 3,
   "pal": {
    "C": 3,
    "V": 2,
    "U": 3
   },
   "efeito": "anzol",
   "regras": [
    "<b>Anzol:</b> no fim do turno, se você tem 3 ou mais de Crédito, ela fisga 2."
   ],
   "fala": "No rio de cinza, todo rosto boia. Eu só pesco os que valem alguma coisa.",
   "vitoria": "A rede rasga. Os rostos afundam devagar, e alguns parecem aliviados.",
   "arte": false
  },
  {
   "id": "faroleiro_afogado",
   "nome": "O Faroleiro Afogado",
   "prof": 1,
   "vida": 15,
   "atk": 3,
   "pal": {
    "C": 3,
    "V": 3,
    "U": 2
   },
   "efeito": "mare",
   "regras": [
    "<b>Maré:</b> nos turnos pares, a maré sobe e ele recupera 3 de Vida."
   ],
   "fala": "A luz não é para guiar. É para atrair.",
   "vitoria": "A lanterna do farol se apaga. No escuro, você enxerga a outra margem.",
   "arte": false
  },
  {
   "id": "mordomo_dos_saloes",
   "nome": "O Mordomo dos Salões",
   "prof": 2,
   "vida": 16,
   "atk": 3,
   "pal": {
    "C": 3,
    "V": 3,
    "U": 3
   },
   "efeito": "etiqueta",
   "regras": [
    "<b>Etiqueta:</b> a 1ª carta que você joga em cada turno custa 1 de energia a mais."
   ],
   "fala": "O senhor da casa não recebe sem hora marcada. E a sua hora já passou.",
   "vitoria": "O mordomo dobra a toalha, faz uma mesura e sai por uma porta que não estava ali.",
   "arte": false
  },
  {
   "id": "escultora_de_ecos",
   "nome": "A Escultora de Ecos",
   "prof": 2,
   "vida": 15,
   "atk": 3,
   "pal": {
    "C": 3,
    "V": 3,
    "U": 3
   },
   "efeito": "eco",
   "regras": [
    "<b>Eco:</b> no fim do turno, ataca você uma segunda vez, com metade do Ataque."
   ],
   "fala": "Toda voz que bate nestas paredes fica presa. Eu dou forma a ela.",
   "vitoria": "As estátuas racham. Por um instante, os salões repetem o seu nome, e depois esquecem.",
   "arte": false
  },
  {
   "id": "lenhador_sem_sombra",
   "nome": "O Lenhador sem Sombra",
   "prof": 3,
   "vida": 18,
   "atk": 3,
   "pal": {
    "C": 4,
    "V": 3,
    "U": 3
   },
   "efeito": "corte",
   "regras": [
    "<b>Corte raso:</b> no fim do turno, todos os bairros que ainda estão de pé perdem 1 de vida."
   ],
   "fala": "Lá em cima vocês cortaram as árvores. Aqui embaixo eu corto o que vocês plantaram.",
   "vitoria": "O machado fica cravado numa raiz. A raiz sangra seiva, e a seiva brilha.",
   "arte": false
  },
  {
   "id": "pastora_de_raizes",
   "nome": "A Pastora de Raízes",
   "prof": 3,
   "vida": 17,
   "atk": 3,
   "pal": {
    "C": 3,
    "V": 4,
    "U": 3
   },
   "efeito": "seiva",
   "regras": [
    "<b>Seiva:</b> na metade da Vida, recupera 5 e ganha +1 de Ataque."
   ],
   "fala": "As raízes não têm pressa. Elas esperam você deitar.",
   "vitoria": "As raízes se encolhem para o teto. No chão, a trilha volta a aparecer.",
   "arte": false
  },
  {
   "id": "arauto_do_trono",
   "nome": "O Arauto do Trono",
   "prof": 4,
   "vida": 20,
   "atk": 3,
   "pal": {
    "C": 4,
    "V": 4,
    "U": 4
   },
   "efeito": "decreto",
   "regras": [
    "<b>Decreto:</b> a cada turno, lê mais uma lei do Rei-Cinza e ganha +1 de Ataque."
   ],
   "fala": "Por ordem do trono, toda luz é proibida. Inclusive a sua.",
   "vitoria": "O pergaminho dos decretos vira cinza nas mãos dele. Ninguém mais lê as leis do trono.",
   "arte": false
  },
  {
   "id": "guardia_do_veu",
   "nome": "A Guardiã do Véu",
   "prof": 4,
   "vida": 19,
   "atk": 4,
   "pal": {
    "C": 4,
    "V": 4,
    "U": 4
   },
   "efeito": "veu",
   "regras": [
    "<b>Véu:</b> não perde mais de 6 de Vida por turno."
   ],
   "fala": "Atrás deste véu está o trono. Atrás do trono, o fim de Valderren.",
   "vitoria": "O véu se rasga de cima a baixo. Lá no fundo, o trono espera, vazio de desculpas.",
   "arte": false
  }
 ],
 "eventos_arte": [
  "a_balanca",
  "a_oferta",
  "a_sua_rua",
  "acampamento_dos_lenhadores",
  "arquivo_afogado",
  "as_marmitas",
  "barcos_de_papel",
  "braseiro_de_bolso",
  "carpideiras_dispensadas",
  "chapeu_de_palha",
  "coluna_que_sua",
  "conta_dos_braseiros",
  "contas_do_capataz",
  "contrabandista_de_sal",
  "cunha_da_guilda",
  "dados_das_ruas",
  "ecos_adiantados",
  "espelho_de_cinza",
  "farol_do_cais",
  "fiscal_do_cais",
  "fogao_da_cabana",
  "fogueira_da_margem",
  "fonte_verde",
  "frutas_ao_contrario",
  "gato_da_velha",
  "jogo_do_golpe",
  "jogo_dos_ossinhos",
  "laco_de_raiz",
  "lanternas_da_cerca",
  "livro_das_mudas",
  "livro_oficial",
  "merenda_no_sulco",
  "mesa_menor",
  "ninho_vazio",
  "o_canil",
  "o_edital",
  "o_raizeiro",
  "onze_pedras",
  "outro_arauto",
  "pato_de_ferro",
  "pedagio_adiantado",
  "pescador_de_cinza",
  "placa_trocada",
  "ponte_de_barcos",
  "porta_da_sua_rua",
  "porta_por_dentro",
  "remo_partido",
  "rol_do_cais",
  "rosto_emprestado",
  "sala_que_aperta",
  "sombra_do_carvalho",
  "toco_que_sangra",
  "trato_do_fogo",
  "trompa_de_caca",
  "ultima_cereira",
  "um_dia_de_servico",
  "vendedora_de_folego",
  "vigia_dos_cofres",
  "volta_no_pilao",
  "vulto_que_lembra"
 ],
 "mapas_arte": [
  "chao_coracao",
  "chao_criptas",
  "chao_floresta",
  "chao_rio",
  "chao_saloes",
  "mesa_coracao",
  "mesa_criptas",
  "mesa_floresta",
  "mesa_rio",
  "mesa_saloes"
 ],
 "dilemas_arte": [
  "a_agulha",
  "a_cabeca",
  "a_charada",
  "a_lebre",
  "a_muda",
  "a_pergunta",
  "a_prisioneira",
  "agua_do_meio_dia",
  "cao_na_armadilha",
  "cerca_de_ossos",
  "corda_do_cais",
  "coroa_no_chao",
  "crianca_no_trigo",
  "escada_de_volta",
  "fogo_emprestado",
  "foice_parada",
  "golpe_por_outro",
  "grao_por_grao",
  "guarda_que_ficou",
  "lapide_trocada",
  "lista_do_barco",
  "livro_dos_soterrados",
  "livro_razao",
  "lugar_trocado",
  "machado_na_parede",
  "menina_do_sino",
  "moeda_falsa",
  "moeda_na_boca",
  "moedas_contadas",
  "o_acorrentado",
  "o_banquete",
  "o_caldeirao",
  "o_cervo",
  "o_cinto_escondido",
  "o_cofre",
  "o_espantalho",
  "o_forno",
  "o_ganho_do_dia",
  "o_pilao",
  "o_portao_que_range",
  "o_segundo_golpe",
  "o_sobrevivente",
  "os_dois_irmaos",
  "passageiro_vivo",
  "pedra_do_aterro",
  "porta_vendida",
  "presa_da_matilha",
  "recado_da_outra_margem",
  "sino_do_meio_dia",
  "tres_tarefas",
  "ultima_brasa",
  "ultima_vela",
  "ultimo_carvalho",
  "velorio_escondido",
  "voz_na_nevoa",
  "vulto_conhecido"
 ]
};
  if (typeof module !== 'undefined') module.exports = G.KIT_DADOS; })(typeof globalThis !== 'undefined' ? globalThis : this);
