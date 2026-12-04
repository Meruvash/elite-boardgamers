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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "arte": true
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
   "id": "lamina_do_ferreiro"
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
   "id": "lamina_dentada"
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
   "texto": "Ao falhar na Espada, +2 Defesa contra o golpe do Vulto.",
   "vu": "V",
   "id": "escudo_de_carvalho"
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
   "texto": "+1 Espada e, ao falhar, +1 Defesa. Raro.",
   "vu": "A",
   "id": "escudo_de_ferro_batido"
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
   "id": "elmo_rachado"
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
     "",
     "O"
    ]
   ],
   "cor": "D",
   "texto": "+1 Espada. Ao jogar, olhe a próxima carta de Invasão. Raro.",
   "vu": "A",
   "id": "elmo_de_vigia"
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
   "texto": "Ao falhar na Espada, +3 Defesa contra o golpe do Vulto.",
   "vu": "V",
   "id": "couraca_amassada"
  },
  {
   "nome": "Botas de Estrada",
   "tipo": "Espólio",
   "enc": "sup",
   "custo": 2,
   "fr": [
    [
     "+1",
     "R"
    ]
   ],
   "cor": "R",
   "texto": "O Alcance sobe um passo: Aqui, Vizinho, Qualquer.",
   "vu": "A",
   "id": "botas_de_estrada"
  },
  {
   "nome": "Cinto de Couro Cru",
   "tipo": "Espólio",
   "enc": "sup",
   "custo": 2,
   "fr": [
    [
     "+1",
     "F"
    ]
   ],
   "cor": "F",
   "texto": "Quando esta carta for Reforço, soma 1 a mais.",
   "vu": "V",
   "rot": "reforço",
   "id": "cinto_de_couro_cru"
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
   "id": "cinto_de_fivela_de_bronze"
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
   "texto": "+1 Confiança. Ao jogar, olhe a próxima carta das suas Brumas. (Guia, Lei 8)",
   "vu": "C",
   "id": "a_porta_aberta"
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
   "texto": "+1 Confiança e +1 dado nas tentativas de Palavra. (Guia, Lei 9)",
   "vu": "C",
   "id": "o_fio_de_ariadne"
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
   "texto": "+1 Urgência e +1 dado nas tentativas de Palavra. (Guia, Lei 12)",
   "vu": "U",
   "id": "o_peso_do_silencio"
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
   "texto": "+1 ícone da Palavra, do tipo que você escolher. (Guia, Lei 13)",
   "vu": "U",
   "id": "o_sinal_verde"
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
   "texto": "+2 Urgência. (Guia, Lei 19)",
   "vu": "U",
   "id": "a_sombra_do_vizinho"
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
   "texto": "+1 Valor e +1 Urgência. (Guia, Lei 20)",
   "vu": "M",
   "id": "o_caminho_desenhado"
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
   "texto": "+2 Valor. O Valor só conta com a Urgência cheia. (Guia, Lei 21)",
   "vu": "M",
   "id": "o_alivio_vendido"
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
   "texto": "+2 Confiança. (Guia, Lei 23)",
   "vu": "C",
   "id": "a_acusacao_honesta"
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
   "vida": 13,
   "atk": 3,
   "pal": {
    "C": 2,
    "V": 2,
    "U": 3
   },
   "sala": "sala_chefe_criptas",
   "regras": [
    "<b>Lamento:</b> enquanto houver Vulto na estrada, ela recupera 2 de Vida por turno.",
    "<b>Pranto:</b> na metade da Vida, recupera 4 e chama 2 Vultos."
   ],
   "fala": "Choro por todos que a Névoa levou. Logo chorarei por você."
  },
  {
   "id": "senhora_meio_dia",
   "nome": "A Senhora do Meio-Dia",
   "dificuldade": 1,
   "vida": 12,
   "atk": 3,
   "pal": {
    "C": 2,
    "V": 1,
    "U": 3
   },
   "sala": "sala_chefe_meio_dia",
   "origem": "Eslava (Południca)",
   "regras": [
    "<b>Pergunta do meio-dia:</b> encerrou o turno com ação sobrando, perde 2 de Vida.",
    "<b>Sol a pino:</b> a cada 3 turnos, ataca em dobro; no turno seguinte, descansa."
   ],
   "fala": "Responda antes que o sol se mova. Quem hesita, eu ceifo.",
   "vitoria": "A sombra volta ao chão. O sol de pedra se apaga e a escada aparece."
  },
  {
   "id": "barqueiro",
   "nome": "O Barqueiro sem Rosto",
   "dificuldade": 2,
   "vida": 17,
   "atk": 4,
   "pal": {
    "C": 3,
    "V": 3,
    "U": 3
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
   "vida": 16,
   "atk": 4,
   "pal": {
    "C": 3,
    "V": 3,
    "U": 2
   },
   "sala": "sala_chefe_baba_yaga",
   "origem": "Eslava (Baba Yaga)",
   "regras": [
    "<b>Tarefa impossível:</b> turno com carta de Palavra, ela ataca −2; sem, ataca +2.",
    "<b>O caldeirão:</b> na metade da Vida, recupera 6; depois, +2 a cada turno sem Palavra."
   ],
   "fala": "Veio por vontade própria ou foi mandado? Responda direito.",
   "vitoria": "A cabana dobra as pernas e se deita. A velha aponta a escada e some no mato."
  },
  {
   "id": "cavaleiro_verde",
   "nome": "O Cavaleiro Verde",
   "dificuldade": 3,
   "vida": 22,
   "atk": 4,
   "pal": {
    "C": 4,
    "V": 3,
    "U": 4
   },
   "sala": "sala_chefe_cavaleiro",
   "origem": "Inglesa (Sir Gawain e o Cavaleiro Verde, séc. XIV)",
   "regras": [
    "<b>Golpe por golpe:</b> depois de um turno em que você tirou 6+ de Vida dele, o próximo ataque vem com +3.",
    "<b>A cabeça volta:</b> na primeira vez que cai, se levanta com metade da Vida."
   ],
   "fala": "Um golpe seu agora. Um golpe meu depois. Esse é o trato.",
   "vitoria": "O gigante verde recolhe o machado e faz uma reverência. O trato está cumprido."
  },
  {
   "id": "koschei",
   "nome": "Koschei, o Imortal",
   "dificuldade": 3,
   "vida": 20,
   "atk": 4,
   "pal": {
    "C": 3,
    "V": 4,
    "U": 4
   },
   "sala": "sala_chefe_koschei",
   "origem": "Eslava (A morte de Koschei, o Imortal)",
   "regras": [
    "<b>A morte no ovo:</b> pela Espada, não cai abaixo de 1 de Vida até você completar uma trilha de Palavra.",
    "<b>Imortal:</b> não perde mais de 8 de Vida por turno."
   ],
   "fala": "Pode me cortar quanto quiser. Minha morte não está aqui.",
   "vitoria": "O ovo racha, a agulha quebra. O velho rei vira pó dentro da coroa."
  },
  {
   "id": "arawn",
   "nome": "Arawn, Rei do Outro Mundo",
   "dificuldade": 3,
   "vida": 21,
   "atk": 4,
   "pal": {
    "C": 4,
    "V": 4,
    "U": 3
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
   "vida": 13,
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
   "vida": 16,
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
   "vida": 15,
   "atk": 2,
   "pal": null,
   "sala": "sala_chefe_zmei",
   "origem": "Eslava (Zmei)",
   "regras": [
    "<b>Três cabeças:</b> ataca 3 vezes por turno. A cada 5 de dano que sofre, perde uma cabeça (um ataque)."
   ],
   "fala": "Uma cabeça pergunta, outra ri, a terceira já tem fome.",
   "vitoria": "A última cabeça se cala. O ouro do covil é seu."
  },
  {
   "id": "nuckelavee",
   "nome": "O Nuckelavee",
   "dificuldade": 3,
   "vida": 14,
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
 ]
};
  if (typeof module !== 'undefined') module.exports = G.KIT_DADOS; })(typeof globalThis !== 'undefined' ? globalThis : this);
