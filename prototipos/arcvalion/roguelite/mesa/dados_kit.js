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
   }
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
   }
  },
  {
   "nome": "Carroças em Barricada",
   "custo": 1,
   "vel": "R",
   "elem": "E",
   "alc": "Aqui",
   "ef": "O Distrito ganha <b>+2 Defesa</b> até o fim da rodada. Se nenhum Vulto o devastar, +1 Esperança.",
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
   }
  },
  {
   "nome": "Trégua Armada",
   "custo": 1,
   "vel": "L",
   "elem": "EC",
   "alc": "Aqui",
   "ef": "Troque o caminho de 1 Vulto (Espada ↔ Palavra) <b>sem perder o progresso</b>. Depois, +1 no caminho novo.",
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
   }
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
   }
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
   }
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
   }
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
   }
  },
  {
   "nome": "Bolsa de Viagem",
   "custo": 0,
   "vel": "R",
   "elem": "M",
   "alc": "—",
   "ef": "Ganhe <b>2 Crédito</b>. Se jogar outra carta com Moeda nesta rodada, +1 Crédito.",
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
   }
  },
  {
   "nome": "Vício: Medo de Insistir",
   "custo": 1,
   "vel": "L",
   "elem": "U",
   "alc": "—",
   "ef": "<i>Na mão:</i> ao rolar para Urgência, role 1 dado a menos. <i>Jogada:</i> descarte-a e conte 1 Ampulheta.",
   "ap": null,
   "ar": [
    0,
    "−1 dado (o medo contagia)"
   ],
   "id": "vicio_medo_de_insistir",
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
   }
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
   }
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
   }
  },
  {
   "nome": "Escudo da Muralha",
   "custo": 1,
   "vel": "R",
   "elem": "E",
   "alc": "Aqui",
   "ef": "O Distrito ganha <b>+3 Defesa</b> até o fim da rodada e você recupera 2 de Vida.",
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
   }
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
   }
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
   }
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
   }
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
   }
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
   }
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
   }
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
   }
  }
 ],
 "reserva": [
  {
   "fam": "Criatura da Cinza",
   "nome": "Cão de Cinza",
   "nv": "1f",
   "vida": 6,
   "atk": 2,
   "pal": null,
   "habil": "Matilha: entra na estrada junto com o próximo Vulto.",
   "esp": "+1 Crédito e 1 Espólio"
  },
  {
   "fam": "Criatura da Cinza",
   "nome": "Corvo Agourento",
   "nv": "1f",
   "vida": 6,
   "atk": 2,
   "pal": null,
   "habil": "Ao chegar, dá 1 Suspeita a um mercador no Distrito.",
   "esp": "+1 Crédito e 1 Espólio"
  },
  {
   "fam": "Criatura da Cinza",
   "nome": "Lobo das Brumas",
   "nv": "1F",
   "vida": 7,
   "atk": 3,
   "pal": null,
   "habil": "Rápido: anda 2 casas na estrada.",
   "esp": "+1 Crédito e 1 Espólio"
  },
  {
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
  {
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
  {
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
  {
   "fam": "Criatura da Cinza",
   "nome": "O Vigia dos Mil Olhos",
   "nv": "3F",
   "vida": 11,
   "atk": 5,
   "pal": null,
   "habil": "Mil olhos: enquanto ele estiver na estrada, ninguém olha nem reordena as Brumas. <b>Devastar:</b> o Relógio avança 1.",
   "esp": "+3 Crédito e 1 Espólio raro, +1 Prestígio"
  }
 ],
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
 "regra_encaixe": "Preceito no verso de uma Criatura (que não negocia) vale +1 Vida."
};
  if (typeof module !== 'undefined') module.exports = G.KIT_DADOS; })(typeof globalThis !== 'undefined' ? globalThis : this);
