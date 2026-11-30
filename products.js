const PRODUCTS = [
  {
    "id": "arvore-de-natal-em-croche",
    "title": "Árvore de Natal em Crochê",
    "type": "Decoração natalina",
    "description": "Os ramos em camadas e a textura de pontos dão a esta árvore a aparência de uma peça artesanal.",
    "media": "./assets/01",
    "photos": [
      "Árvore de Natal em Crochê"
    ],
    "status": "Exclusividade em vigor",
    "sizes": [
      {
        "label": "P",
        "cm": 7,
        "cents": 2190
      },
      {
        "label": "M",
        "cm": 10,
        "cents": 2790
      },
      {
        "label": "G",
        "cm": 14,
        "cents": 3990
      }
    ]
  },
  {
    "media": "./assets/14",
    "id": "conjunto-estrela-de-belem",
    "title": "Conjunto Estrela de Belém",
    "type": "Presépio",
    "description": "Figuras de traços geométricos compõem uma cena de presépio com a Sagrada Família, os Reis Magos e um animal. Organize o conjunto na mesa ou no aparador.",
    "photos": [
      "Figuras do presépio em estilo geométrico"
    ],
    "status": "Pedido pendente de confirmação da licença",
    "sizes": [
      {
        "label": "P",
        "cm": 7,
        "cents": 3090
      },
      {
        "label": "M",
        "cm": 10,
        "cents": 4190
      },
      {
        "label": "G",
        "cm": 15,
        "cents": 7290
      }
    ]
  },
  {
    "media": "./assets/20",
    "id": "anjo-em-croche",
    "title": "Anjo em Crochê",
    "type": "Decoração de Natal",
    "description": "Anjo com textura de crochê e auréola.",
    "photos": [
      "Anjo em Crochê"
    ],
    "hasVideo": false,
    "sizes": [
      {
        "label": "P",
        "cm": 5,
        "cents": 2190
      },
      {
        "label": "M",
        "cm": 8,
        "cents": 2890
      },
      {
        "label": "G",
        "cm": 12,
        "cents": 4290
      }
    ]
  },
  {
    "media": "./assets/05",
    "id": "boneco-de-neve-em-croche-para-arvore",
    "title": "Boneco de Neve em Crochê para Árvore de Natal",
    "type": "Enfeite de árvore",
    "description": "Enfeite de boneco de neve com argola no gorro, que também pode ser apoiado sobre a mesa.",
    "photos": [
      "Boneco de neve com argola pendurado em um galho",
      "O mesmo boneco com argola apoiado sobre uma mesa"
    ],
    "sizes": [
      {
        "label": "P",
        "cm": 5,
        "cents": 1890
      },
      {
        "label": "M",
        "cm": 7,
        "cents": 2390
      },
      {
        "label": "G",
        "cm": 10,
        "cents": 3290
      }
    ]
  },
  {
    "id": "cabana-estrelada",
    "title": "Cabana Estrelada para Árvore e Mesa",
    "type": "Presépio",
    "description": "Presépio com estrela e telhado de duas águas, com referências visuais para mesa e árvore.",
    "media": "./assets/06",
    "photos": [
      "Cabana Estrelada para Árvore e Mesa",
      "Versão para pendurar na árvore"
    ],
    "status": "Exclusividade em vigor",
    "sizes": [
      {
        "label": "P",
        "cm": 6,
        "cents": 2290
      },
      {
        "label": "M",
        "cm": 9,
        "cents": 2890
      },
      {
        "label": "G",
        "cm": 12,
        "cents": 3890
      }
    ]
  },
  {
    "media": "./assets/21",
    "id": "anao-de-natal",
    "title": "Anão de Natal",
    "type": "Decoração de Natal",
    "description": "Figura decorativa de anão natalino.",
    "photos": [
      "Anão de Natal"
    ],
    "hasVideo": false,
    "sizes": [
      {
        "label": "P",
        "cm": 6,
        "cents": 2290
      },
      {
        "label": "M",
        "cm": 9,
        "cents": 2990
      },
      {
        "label": "G",
        "cm": 13,
        "cents": 4390
      }
    ]
  },
  {
    "media": "./assets/29",
    "id": "quebra-nozes",
    "title": "Quebra-Nozes",
    "type": "Decoração de Natal",
    "description": "Figura decorativa inspirada no clássico quebra-nozes natalino.",
    "photos": [
      "Quebra-Nozes"
    ],
    "hasVideo": false,
    "sizes": [
      {
        "label": "P",
        "cm": 8,
        "cents": 2690
      },
      {
        "label": "M",
        "cm": 12,
        "cents": 3590
      },
      {
        "label": "G",
        "cm": 17,
        "cents": 5290
      }
    ]
  },
  {
    "media": "./assets/15",
    "id": "gnomo-de-natal-em-croche",
    "title": "Gnomo de Natal em Crochê",
    "type": "Decoração de mesa",
    "description": "O gorro caído e a barba volumosa dão personalidade ao gnomo de textura inspirada em crochê. Uma peça para compor prateleiras e cantinhos natalinos.",
    "photos": [
      "Gnomo com gorro vermelho e barba branca"
    ],
    "status": "Pedido pendente de confirmação da licença",
    "sizes": [
      {
        "label": "P",
        "cm": 5,
        "cents": 1990
      },
      {
        "label": "M",
        "cm": 8,
        "cents": 2590
      },
      {
        "label": "G",
        "cm": 12,
        "cents": 3790
      }
    ]
  },
  {
    "media": "./assets/22",
    "id": "arvore-articulada",
    "title": "Árvore de Natal Articulada",
    "type": "Decoração de Natal",
    "description": "Árvore natalina com segmentos articulados.",
    "photos": [
      "Árvore de Natal Articulada"
    ],
    "hasVideo": false,
    "sizes": [
      {
        "label": "P",
        "cm": 6,
        "cents": 1890
      },
      {
        "label": "M",
        "cm": 10,
        "cents": 2690
      },
      {
        "label": "G",
        "cm": 15,
        "cents": 4290
      }
    ]
  },
  {
    "media": "./assets/12",
    "id": "sagrada-familia-em-croche",
    "title": "Sagrada Família em Crochê – Presépio Natalino",
    "type": "Presépio",
    "description": "Três figuras de mantos texturizados e rostos lisos, com manjedoura em destaque.",
    "photos": [
      "Maria, José e Bebê Jesus com rostos lisos e mantos texturizados"
    ],
    "status": "Pedido pendente de confirmação da licença",
    "sizes": [
      {
        "label": "P",
        "cm": 6,
        "cents": 2690
      },
      {
        "label": "M",
        "cm": 10,
        "cents": 3990
      },
      {
        "label": "G",
        "cm": 14,
        "cents": 6090
      }
    ]
  },
  {
    "media": "./assets/23",
    "id": "boneco-de-neve-articulado",
    "title": "Boneco de Neve Articulado",
    "type": "Modelo articulado",
    "description": "Boneco de neve em versão articulada.",
    "photos": [
      "Boneco de Neve Articulado"
    ],
    "hasVideo": false,
    "sizes": [
      {
        "label": "P",
        "cm": 6,
        "cents": 1990
      },
      {
        "label": "M",
        "cm": 9,
        "cents": 2590
      },
      {
        "label": "G",
        "cm": 13,
        "cents": 3890
      }
    ]
  },
  {
    "media": "./assets/30",
    "id": "rena-articulada-em-croche",
    "title": "Rena Articulada em Crochê",
    "type": "Modelo articulado",
    "description": "Rena articulada com textura inspirada em crochê.",
    "photos": [
      "Rena Articulada em Crochê"
    ],
    "hasVideo": false,
    "sizes": [
      {
        "label": "P",
        "cm": 5,
        "cents": 2090
      },
      {
        "label": "M",
        "cm": 8,
        "cents": 2790
      },
      {
        "label": "G",
        "cm": 11,
        "cents": 3790
      }
    ]
  },
  {
    "media": "./assets/16",
    "id": "guardioes-da-luz-de-natal",
    "title": "Guardiões da Luz de Natal",
    "type": "Decoração de mesa",
    "description": "As figuras de gorros alongados têm recortes que aparecem iluminados na foto. Juntas, formam uma composição para a janela ou o aparador de Natal.",
    "photos": [
      "Figuras decorativas com recortes iluminados sobre um aparador"
    ],
    "status": "Pedido pendente de confirmação da licença",
    "sizes": [
      {
        "label": "P",
        "cm": 7,
        "cents": 2890
      },
      {
        "label": "M",
        "cm": 10,
        "cents": 3790
      },
      {
        "label": "G",
        "cm": 14,
        "cents": 5690
      }
    ]
  },
  {
    "media": "./assets/24",
    "id": "diorama-presepio-de-natal",
    "title": "Diorama Presépio de Natal",
    "type": "Presépio",
    "description": "Cena de presépio composta por peças separadas, com base e elementos decorativos.",
    "photos": [
      "Diorama Presépio de Natal"
    ],
    "hasVideo": false,
    "sizes": [
      {
        "label": "P",
        "cm": 8,
        "cents": 3490
      },
      {
        "label": "M",
        "cm": 12,
        "cents": 5090
      },
      {
        "label": "G",
        "cm": 16,
        "cents": 7590
      }
    ]
  },
  {
    "media": "./assets/04",
    "id": "boneco-de-neve-em-croche-para-mesa",
    "title": "Boneco de Neve em Crochê para Mesa",
    "type": "Decoração de mesa",
    "description": "Com gorro, cachecol e pontos bem marcados, este boneco de neve traz a aparência de crochê para a mesa, o aparador ou uma prateleira decorada.",
    "photos": [
      "Boneco de neve arredondado com gorro e cachecol vermelhos"
    ],
    "sizes": [
      {
        "label": "P",
        "cm": 5,
        "cents": 2090
      },
      {
        "label": "M",
        "cm": 8,
        "cents": 2890
      },
      {
        "label": "G",
        "cm": 12,
        "cents": 4390
      }
    ]
  },
  {
    "media": "./assets/25",
    "id": "gato-em-croche",
    "title": "Gato em Crochê",
    "type": "Decoração de Natal",
    "description": "Figura de gato com aparência de crochê.",
    "photos": [
      "Gato em Crochê"
    ],
    "hasVideo": false,
    "sizes": [
      {
        "label": "P",
        "cm": 5,
        "cents": 1990
      },
      {
        "label": "M",
        "cm": 8,
        "cents": 2590
      },
      {
        "label": "G",
        "cm": 11,
        "cents": 3590
      }
    ]
  },
  {
    "media": "./assets/31",
    "id": "sapo-de-natal",
    "title": "Sapo de Natal",
    "type": "Decoração de Natal",
    "description": "Figura de sapo com temática natalina para impressão 3D.",
    "photos": [
      "Sapo de Natal"
    ],
    "hasVideo": false,
    "sizes": [
      {
        "label": "P",
        "cm": 4,
        "cents": 1790
      },
      {
        "label": "M",
        "cm": 7,
        "cents": 2490
      },
      {
        "label": "G",
        "cm": 10,
        "cents": 3490
      }
    ]
  },
  {
    "media": "./assets/17",
    "id": "papai-noel-em-croche",
    "title": "Papai Noel em Crochê",
    "type": "Decoração de mesa",
    "description": "Papai Noel com barba cheia, gorro clássico, botas arredondadas e textura de crochê.",
    "photos": [
      "Papai Noel com textura de crochê, barba branca e botas pretas"
    ],
    "status": "Pedido pendente de confirmação da licença",
    "sizes": [
      {
        "label": "P",
        "cm": 6,
        "cents": 2490
      },
      {
        "label": "M",
        "cm": 9,
        "cents": 3290
      },
      {
        "label": "G",
        "cm": 13,
        "cents": 4890
      }
    ]
  },
  {
    "media": "./assets/26",
    "id": "mamae-noel-em-croche",
    "title": "Mamãe Noel em Crochê",
    "type": "Decoração de Natal",
    "description": "Mamãe Noel com avental, cachecol e textura inspirada em crochê.",
    "photos": [
      "Mamãe Noel em Crochê"
    ],
    "hasVideo": false,
    "sizes": [
      {
        "label": "P",
        "cm": 6,
        "cents": 2690
      },
      {
        "label": "M",
        "cm": 9,
        "cents": 3490
      },
      {
        "label": "G",
        "cm": 13,
        "cents": 5190
      }
    ]
  },
  {
    "media": "./assets/19",
    "id": "renas-natalinas-em-croche",
    "title": "Renas Natalinas em Crochê",
    "type": "Decoração de mesa",
    "description": "Figura de alce sentada, com galhadas largas e acabamento inspirado em crochê.",
    "photos": [
      "Três impressões da rena em verde, branco e marrom"
    ],
    "status": "Pedido indisponível por licença",
    "sizes": [
      {
        "label": "P",
        "cm": 5,
        "cents": 2090
      },
      {
        "label": "M",
        "cm": 8,
        "cents": 2690
      },
      {
        "label": "G",
        "cm": 11,
        "cents": 3690
      }
    ]
  },
  {
    "media": "./assets/27",
    "id": "pinguim-em-croche",
    "title": "Pinguim em Crochê",
    "type": "Decoração de Natal",
    "description": "Figura decorativa de pinguim com textura inspirada em crochê.",
    "photos": [
      "Pinguim em Crochê"
    ],
    "hasVideo": false,
    "sizes": [
      {
        "label": "P",
        "cm": 5,
        "cents": 1890
      },
      {
        "label": "M",
        "cm": 8,
        "cents": 2390
      },
      {
        "label": "G",
        "cm": 12,
        "cents": 3690
      }
    ]
  },
  {
    "media": "./assets/32",
    "id": "urso-em-croche",
    "title": "Urso em Crochê",
    "type": "Decoração de Natal",
    "description": "Figura de urso com aparência de crochê.",
    "photos": [
      "Urso em Crochê"
    ],
    "hasVideo": false,
    "sizes": [
      {
        "label": "P",
        "cm": 5,
        "cents": 2090
      },
      {
        "label": "M",
        "cm": 8,
        "cents": 2790
      },
      {
        "label": "G",
        "cm": 12,
        "cents": 4290
      }
    ]
  },
  {
    "media": "./assets/18",
    "id": "rena-de-natal-em-croche",
    "title": "Rena de Natal em Crochê",
    "type": "Decoração de mesa",
    "description": "O nariz vermelho e o cachecol dão destaque a esta rena sentada, com galhadas arredondadas e textura de crochê. Uma figura para acompanhar outras peças na decoração da ceia.",
    "photos": [
      "Rena sentada com nariz vermelho, cachecol e textura de crochê"
    ],
    "status": "Pedido indisponível por licença",
    "sizes": [
      {
        "label": "P",
        "cm": 5,
        "cents": 2090
      },
      {
        "label": "M",
        "cm": 8,
        "cents": 2790
      },
      {
        "label": "G",
        "cm": 12,
        "cents": 4290
      }
    ]
  },
  {
    "media": "./assets/28",
    "id": "presepio-de-natal-estilo-chibi",
    "title": "Presépio de Natal em Estilo Chibi",
    "type": "Presépio",
    "description": "Cena de presépio em estilo chibi com figuras e animais.",
    "photos": [
      "Presépio de Natal em Estilo Chibi"
    ],
    "hasVideo": false,
    "sizes": [
      {
        "label": "P",
        "cm": 7,
        "cents": 3390
      },
      {
        "label": "M",
        "cm": 10,
        "cents": 4790
      },
      {
        "label": "G",
        "cm": 14,
        "cents": 7490
      }
    ]
  },
  {
    "id": "bebe-jesus-em-croche",
    "title": "Bebê Jesus em Crochê",
    "type": "Presépio",
    "description": "Bebê adormecido com manta texturizada e manjedoura elevada.",
    "media": "./assets/02",
    "photos": [
      "Bebê Jesus em Crochê"
    ],
    "status": "Exclusividade em vigor",
    "sizes": [
      {
        "label": "P",
        "cm": 4,
        "cents": 2090
      },
      {
        "label": "M",
        "cm": 6,
        "cents": 2690
      },
      {
        "label": "G",
        "cm": 9,
        "cents": 3990
      }
    ]
  },
  {
    "id": "decorativo-de-mesa-feliz-natal",
    "title": "Decorativo de Mesa Feliz Natal",
    "type": "Decoração natalina",
    "description": "Letreiro cursivo com árvore e biscoito, apoiado em uma base.",
    "media": "./assets/07",
    "photos": [
      "Decorativo de Mesa Feliz Natal"
    ],
    "status": "Exclusividade em vigor",
    "sizes": [
      {
        "label": "P",
        "cm": 7,
        "cents": 2590
      },
      {
        "label": "M",
        "cm": 10,
        "cents": 3490
      },
      {
        "label": "G",
        "cm": 14,
        "cents": 5390
      }
    ]
  },
  {
    "id": "enfeite-de-mesa-sagrada-familia",
    "title": "Enfeite de Mesa Sagrada Família",
    "type": "Presépio",
    "description": "Maria, José e a manjedoura sobre uma base oval.",
    "media": "./assets/08",
    "photos": [
      "Enfeite de Mesa Sagrada Família"
    ],
    "status": "Exclusividade em vigor",
    "sizes": [
      {
        "label": "P",
        "cm": 7,
        "cents": 2890
      },
      {
        "label": "M",
        "cm": 10,
        "cents": 3890
      },
      {
        "label": "G",
        "cm": 14,
        "cents": 5790
      }
    ]
  },
  {
    "id": "jesus-em-croche",
    "title": "Jesus em Crochê",
    "type": "Decoração natalina",
    "description": "Figura com cabelo cacheado, túnica com faixa e textura de crochê.",
    "media": "./assets/09",
    "photos": [
      "Jesus em Crochê"
    ],
    "status": "Exclusividade em vigor",
    "sizes": [
      {
        "label": "P",
        "cm": 6,
        "cents": 2390
      },
      {
        "label": "M",
        "cm": 9,
        "cents": 3090
      },
      {
        "label": "G",
        "cm": 13,
        "cents": 4490
      }
    ]
  },
  {
    "id": "presepio-de-mesa-estilo-moderno",
    "title": "Presépio de Mesa em Estilo Moderno",
    "type": "Presépio",
    "description": "Formas suaves enquadram a manjedoura sob um arco com estrela.",
    "media": "./assets/10",
    "photos": [
      "Presépio de Mesa em Estilo Moderno"
    ],
    "status": "Exclusividade em vigor",
    "sizes": [
      {
        "label": "P",
        "cm": 7,
        "cents": 2290
      },
      {
        "label": "M",
        "cm": 11,
        "cents": 3190
      },
      {
        "label": "G",
        "cm": 15,
        "cents": 4690
      }
    ]
  },
  {
    "id": "presepio-de-natal-em-croche",
    "title": "Presépio de Natal em Crochê",
    "type": "Presépio",
    "description": "Três figuras com textura em relevo e bordas trançadas nos mantos.",
    "media": "./assets/11",
    "photos": [
      "Presépio de Natal em Crochê"
    ],
    "status": "Exclusividade em vigor",
    "sizes": [
      {
        "label": "P",
        "cm": 6,
        "cents": 2790
      },
      {
        "label": "M",
        "cm": 9,
        "cents": 3890
      },
      {
        "label": "G",
        "cm": 13,
        "cents": 6290
      }
    ]
  },
  {
    "id": "sagrada-familia-estilo-chibi",
    "title": "Sagrada Família em Estilo Chibi",
    "type": "Presépio",
    "description": "Figuras de proporções arredondadas, com auréolas e manjedoura ao centro.",
    "media": "./assets/13",
    "photos": [
      "Sagrada Família em Estilo Chibi"
    ],
    "status": "Exclusividade em vigor",
    "sizes": [
      {
        "label": "P",
        "cm": 6,
        "cents": 2590
      },
      {
        "label": "M",
        "cm": 9,
        "cents": 3590
      },
      {
        "label": "G",
        "cm": 13,
        "cents": 5390
      }
    ]
  },
  {
    "id": "biscoito-de-gengibre-natalino",
    "title": "Biscoito de Gengibre Natalino",
    "type": "Decoração natalina",
    "description": "Figura sorridente, com contorno e botões que lembram glacê.",
    "media": "./assets/03",
    "photos": [
      "Biscoito de Gengibre Natalino"
    ],
    "status": "Exclusividade em vigor",
    "sizes": [
      {
        "label": "P",
        "cm": 5,
        "cents": 1690
      },
      {
        "label": "M",
        "cm": 8,
        "cents": 2090
      },
      {
        "label": "G",
        "cm": 11,
        "cents": 2790
      }
    ]
  }
];
