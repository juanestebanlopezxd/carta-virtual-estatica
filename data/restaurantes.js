// ============================================================
//  DATOS DE LA CARTA  (edita aquí precios, productos, horario…)
//  Es JavaScript: respeta comillas, comas y llaves.
//
//  HORARIO: "dias" puede llevar lun mar mie jue vie sab dom.
//  "desde" y "hasta" en formato 24 h (16:00 = 4 p. m.).
//  Si un día cambia, agrega otra línea, por ejemplo:
//    { "dias": ["vie", "sab"], "desde": "16:00", "hasta": "01:00" }   <- hasta la 1 a. m.
//  "abierto": false cierra la carta a mano (festivos, imprevistos).
// ============================================================
window.RESTAURANTES = [
  {
    "slug": "hard-burgers",
    "nombre": "Hard Burgers",
    "eslogan": "Hamburguesas y sándwiches",
    "colorPrimario": "#111111",
    "logo": "img/logo-hard-blanco.png",
    "logoAncho": true,
    "whatsapp": "573185255540",
    "direccion": "Por definir",
    "abierto": true,
    "soloDomicilio": true,
    "horario": [
      {
        "dias": [
          "lun",
          "mar",
          "mie",
          "jue",
          "vie",
          "sab",
          "dom"
        ],
        "desde": "16:00",
        "hasta": "23:00"
      }
    ],
    "domicilioAparte": true,
    "costoDomicilio": 0,
    "pedidoMinimo": 0,
    "adicionales": [
      {
        "id": "ad-mozzarella",
        "nombre": "Queso mozzarella",
        "precio": 2000
      },
      {
        "id": "ad-cheddar",
        "nombre": "Queso cheddar",
        "precio": 2000
      },
      {
        "id": "ad-tocineta",
        "nombre": "Tocineta",
        "precio": 2000
      },
      {
        "id": "ad-cebolla",
        "nombre": "Cebolla caramelizada",
        "precio": 1000
      },
      {
        "id": "ad-carne",
        "nombre": "Carne de res 150 g",
        "precio": 6000
      },
      {
        "id": "ad-salsa",
        "nombre": "Salsas extra",
        "precio": 1000
      },
      {
        "id": "ad-pepinillos",
        "nombre": "Pepinillos extra",
        "precio": 1000
      }
    ],
    "maxPorAdicional": 3,
    "pago": {
      "efectivo": true,
      "qr": "img/qr-hard-burgers.png",
      "cuentas": [
        {
          "tipo": "Llave Bre-B · Nequi Negocios",
          "numero": "0093626961",
          "titular": "Tairona Food · Alejandro Bernal"
        }
      ],
      "instrucciones": "Escanea el QR o envía a la llave desde cualquier banco (opción «Enviar con llave Bre-B»). Verifica que salga a nombre de Tairona Food, paga el total exacto y toma la captura del pago aprobado.",
      "qrDescarga": "img/qr-hard-burgers-tarjeta.png"
    },
    "categorias": [
      {
        "id": "hamburguesas",
        "nombre": "Hamburguesas",
        "productos": [
          {
            "id": "A-HAM-001",
            "nombre": "La Clasic",
            "precio": 24900,
            "disponible": true,
            "ingredientes": [
              {
                "nombre": "Carne de res 150 g",
                "fijo": true
              },
              {
                "nombre": "Pan",
                "fijo": true,
                "oculto": true
              },
              {
                "nombre": "Queso mozzarella",
                "fijo": true
              },
              {
                "nombre": "Queso cheddar",
                "fijo": true
              },
              {
                "nombre": "Cebolla caramelizada"
              },
              {
                "nombre": "Tomate"
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Salsa R"
              },
              {
                "nombre": "Rub de la casa",
                "fijo": true,
                "oculto": true
              }
            ],
            "imagen": "img/productos/la-clasic.jpg"
          },
          {
            "id": "A-HAM-002",
            "nombre": "Hard Bacon",
            "precio": 26900,
            "disponible": true,
            "ingredientes": [
              {
                "nombre": "Carne de res 150 g",
                "fijo": true
              },
              {
                "nombre": "Pan",
                "fijo": true,
                "oculto": true
              },
              {
                "nombre": "Queso mozzarella",
                "fijo": true
              },
              {
                "nombre": "Queso cheddar",
                "fijo": true
              },
              {
                "nombre": "Cebolla caramelizada"
              },
              {
                "nombre": "Tomate"
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Tocino (2 unidades)",
                "fijo": true
              },
              {
                "nombre": "Salsa R"
              },
              {
                "nombre": "Rub de la casa",
                "fijo": true,
                "oculto": true
              }
            ],
            "imagen": "img/productos/hard-bacon.jpg"
          },
          {
            "id": "A-HAM-003",
            "nombre": "Doble Hard",
            "precio": 43900,
            "disponible": true,
            "ingredientes": [
              {
                "nombre": "Doble carne de res (2 × 150 g)",
                "fijo": true
              },
              {
                "nombre": "Pan",
                "fijo": true,
                "oculto": true
              },
              {
                "nombre": "Doble queso mozzarella",
                "fijo": true
              },
              {
                "nombre": "Doble queso cheddar",
                "fijo": true
              },
              {
                "nombre": "Cebolla caramelizada"
              },
              {
                "nombre": "Tomate"
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Tocineta",
                "fijo": true
              },
              {
                "nombre": "Salsa R"
              },
              {
                "nombre": "Rub de la casa",
                "fijo": true,
                "oculto": true
              }
            ],
            "imagen": "img/productos/doble-hard.jpg"
          },
          {
            "id": "A-HAM-004",
            "nombre": "Chicken Hard",
            "precio": 31900,
            "disponible": true,
            "ingredientes": [
              {
                "nombre": "Carne de res 150 g",
                "fijo": true
              },
              {
                "nombre": "Pollo desmechado 150 g",
                "fijo": true
              },
              {
                "nombre": "Pan",
                "fijo": true,
                "oculto": true
              },
              {
                "nombre": "Queso mozzarella",
                "fijo": true
              },
              {
                "nombre": "Queso cheddar",
                "fijo": true
              },
              {
                "nombre": "Cebolla caramelizada"
              },
              {
                "nombre": "Tomate"
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Salsa R"
              },
              {
                "nombre": "Salsa A"
              },
              {
                "nombre": "Rub de la casa",
                "fijo": true,
                "oculto": true
              }
            ],
            "imagen": "img/productos/chicken-hard.jpg"
          },
          {
            "id": "A-HAM-005",
            "nombre": "The Hard Burger",
            "precio": 49900,
            "disponible": true,
            "ingredientes": [
              {
                "nombre": "Pulled pork 150 g",
                "fijo": true
              },
              {
                "nombre": "Carne de res 150 g",
                "fijo": true
              },
              {
                "nombre": "Pan",
                "fijo": true,
                "oculto": true
              },
              {
                "nombre": "Doble queso mozzarella",
                "fijo": true
              },
              {
                "nombre": "Doble queso cheddar",
                "fijo": true
              },
              {
                "nombre": "Tocineta",
                "fijo": true
              },
              {
                "nombre": "Cebolla caramelizada"
              },
              {
                "nombre": "Salsa R"
              },
              {
                "nombre": "Salsa M"
              },
              {
                "nombre": "Rub de la casa",
                "fijo": true,
                "oculto": true
              }
            ],
            "imagen": "img/productos/the-hard-burger.jpg"
          },
          {
            "id": "A-HAM-006",
            "nombre": "The Smash",
            "precio": 28900,
            "disponible": true,
            "ingredientes": [
              {
                "nombre": "Carne smash (2 × 75 g)",
                "fijo": true
              },
              {
                "nombre": "Pan",
                "fijo": true,
                "oculto": true
              },
              {
                "nombre": "Doble queso cheddar",
                "fijo": true
              },
              {
                "nombre": "Tocineta",
                "fijo": true
              },
              {
                "nombre": "Pepinillos"
              },
              {
                "nombre": "Cebolla caramelizada"
              },
              {
                "nombre": "Salsa M"
              },
              {
                "nombre": "Salsa A"
              },
              {
                "nombre": "Rub de la casa",
                "fijo": true,
                "oculto": true
              }
            ],
            "imagen": "img/productos/the-smash.jpg"
          },
          {
            "id": "A-HAM-007",
            "nombre": "Doble Smash",
            "precio": 43900,
            "disponible": true,
            "ingredientes": [
              {
                "nombre": "Carne smash (4 × 75 g)",
                "fijo": true
              },
              {
                "nombre": "Pan",
                "fijo": true,
                "oculto": true
              },
              {
                "nombre": "Cuádruple queso cheddar",
                "fijo": true
              },
              {
                "nombre": "Tocineta",
                "fijo": true
              },
              {
                "nombre": "Pepinillos"
              },
              {
                "nombre": "Cebolla caramelizada"
              },
              {
                "nombre": "Salsa A"
              },
              {
                "nombre": "Salsa M"
              },
              {
                "nombre": "Sazonado de carne",
                "fijo": true,
                "oculto": true
              }
            ],
            "imagen": "img/productos/doble-smash.jpg"
          },
          {
            "id": "A-HAM-008",
            "nombre": "Hard Christmas",
            "precio": 29900,
            "disponible": true,
            "ingredientes": [
              {
                "nombre": "Carne de res 150 g",
                "fijo": true
              },
              {
                "nombre": "Pan",
                "fijo": true,
                "oculto": true
              },
              {
                "nombre": "Queso mozzarella",
                "fijo": true
              },
              {
                "nombre": "Queso cheddar",
                "fijo": true
              },
              {
                "nombre": "Cebolla caramelizada"
              },
              {
                "nombre": "Tomate"
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Queso crema de tocineta",
                "fijo": true
              },
              {
                "nombre": "Mermelada de frutos rojos",
                "fijo": true
              },
              {
                "nombre": "Salsa R"
              },
              {
                "nombre": "Salsa M"
              },
              {
                "nombre": "Rub de la casa",
                "fijo": true,
                "oculto": true
              }
            ]
          }
        ]
      },
      {
        "id": "sandwiches",
        "nombre": "Sándwiches",
        "productos": [
          {
            "id": "A-SAN-001",
            "nombre": "Sándwich de Pollo",
            "precio": 20900,
            "disponible": true,
            "ingredientes": [
              {
                "nombre": "Pollo desmechado 150 g",
                "fijo": true
              },
              {
                "nombre": "Pan",
                "fijo": true,
                "oculto": true
              },
              {
                "nombre": "Jamón",
                "fijo": true
              },
              {
                "nombre": "Queso mozzarella",
                "fijo": true
              },
              {
                "nombre": "Cebolla caramelizada"
              },
              {
                "nombre": "Tomate"
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Pepinillos"
              },
              {
                "nombre": "Salsa A"
              },
              {
                "nombre": "Salsa M"
              }
            ],
            "imagen": "img/productos/sandwich-pollo.jpg"
          },
          {
            "id": "A-SAN-002",
            "nombre": "Sándwich Pulled Pork",
            "precio": 23900,
            "disponible": true,
            "ingredientes": [
              {
                "nombre": "Pulled pork 150 g",
                "fijo": true
              },
              {
                "nombre": "Pan",
                "fijo": true,
                "oculto": true
              },
              {
                "nombre": "Jamón",
                "fijo": true
              },
              {
                "nombre": "Queso mozzarella",
                "fijo": true
              },
              {
                "nombre": "Cebolla caramelizada"
              },
              {
                "nombre": "Tomate"
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Pepinillos"
              },
              {
                "nombre": "Salsa A"
              },
              {
                "nombre": "Salsa M"
              }
            ],
            "imagen": "img/productos/sandwich-pulled-pork.jpg"
          },
          {
            "id": "A-SAN-003",
            "nombre": "Sándwich Mixto",
            "precio": 29900,
            "disponible": true,
            "ingredientes": [
              {
                "nombre": "Pollo desmechado 75 g",
                "fijo": true
              },
              {
                "nombre": "Pulled pork 75 g",
                "fijo": true
              },
              {
                "nombre": "Pan",
                "fijo": true,
                "oculto": true
              },
              {
                "nombre": "Jamón",
                "fijo": true
              },
              {
                "nombre": "Queso mozzarella",
                "fijo": true
              },
              {
                "nombre": "Cebolla caramelizada"
              },
              {
                "nombre": "Tomate"
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Pepinillos"
              },
              {
                "nombre": "Salsa A"
              },
              {
                "nombre": "Salsa M"
              }
            ],
            "imagen": "img/productos/sandwich-mixto.jpg"
          }
        ]
      },
      {
        "id": "salchipapas",
        "nombre": "Salchipapas",
        "productos": [
          {
            "id": "SP-001",
            "nombre": "Salchipapa Personal Clásica",
            "precio": 22000,
            "disponible": true,
            "adicionales": false,
            "ingredientes": [
              {
                "nombre": "Papa francesa",
                "fijo": true
              },
              {
                "nombre": "Salchicha",
                "fijo": true
              },
              {
                "nombre": "Butifarra",
                "fijo": true
              },
              {
                "nombre": "Chorizo",
                "fijo": true
              },
              {
                "nombre": "Queso costeño",
                "fijo": true
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Papita ripio"
              },
              {
                "nombre": "Salsa tártara"
              },
              {
                "nombre": "Salsa de piña"
              }
            ],
            "porciones": "Para 1 persona",
            "imagen": "img/productos/salchipapa.jpg"
          },
          {
            "id": "SP-002",
            "nombre": "Salchipapa Clásica con Pollo",
            "precio": 26500,
            "disponible": true,
            "adicionales": false,
            "ingredientes": [
              {
                "nombre": "Papa francesa",
                "fijo": true
              },
              {
                "nombre": "Salchicha",
                "fijo": true
              },
              {
                "nombre": "Butifarra",
                "fijo": true
              },
              {
                "nombre": "Chorizo",
                "fijo": true
              },
              {
                "nombre": "Pollo desmechado",
                "fijo": true
              },
              {
                "nombre": "Queso costeño",
                "fijo": true
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Papita ripio"
              },
              {
                "nombre": "Salsa tártara"
              },
              {
                "nombre": "Salsa de piña"
              }
            ],
            "porciones": "Para 1 persona",
            "imagen": "img/productos/salchipapa.jpg"
          },
          {
            "id": "SP-003",
            "nombre": "Salchipapa Pollo y Cerdo",
            "precio": 27500,
            "disponible": true,
            "adicionales": false,
            "ingredientes": [
              {
                "nombre": "Papa francesa",
                "fijo": true
              },
              {
                "nombre": "Maíz dulce"
              },
              {
                "nombre": "Salchicha",
                "fijo": true
              },
              {
                "nombre": "Butifarra",
                "fijo": true
              },
              {
                "nombre": "Chorizo",
                "fijo": true
              },
              {
                "nombre": "Pollo desmechado",
                "fijo": true
              },
              {
                "nombre": "Cerdo desmechado",
                "fijo": true
              },
              {
                "nombre": "Queso costeño",
                "fijo": true
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Papita ripio"
              },
              {
                "nombre": "Salsa tártara"
              },
              {
                "nombre": "Salsa de piña"
              }
            ],
            "porciones": "Para 1 persona",
            "imagen": "img/productos/salchipapa.jpg"
          },
          {
            "id": "SP-004",
            "nombre": "Salchipapa Especial BBQ",
            "precio": 32000,
            "disponible": true,
            "adicionales": false,
            "ingredientes": [
              {
                "nombre": "Papa francesa",
                "fijo": true
              },
              {
                "nombre": "Maíz dulce"
              },
              {
                "nombre": "Salchicha",
                "fijo": true
              },
              {
                "nombre": "Butifarra",
                "fijo": true
              },
              {
                "nombre": "Chorizo",
                "fijo": true
              },
              {
                "nombre": "Pollo desmechado",
                "fijo": true
              },
              {
                "nombre": "Cerdo desmechado",
                "fijo": true
              },
              {
                "nombre": "Cerdo BBQ",
                "fijo": true
              },
              {
                "nombre": "Tocineta",
                "fijo": true
              },
              {
                "nombre": "Queso costeño",
                "fijo": true
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Papita ripio"
              },
              {
                "nombre": "Salsa tártara"
              },
              {
                "nombre": "Salsa de piña"
              }
            ],
            "porciones": "Para 1 persona",
            "imagen": "img/productos/salchipapa.jpg"
          },
          {
            "id": "SP-005",
            "nombre": "Salchipapa Pollo x2",
            "precio": 53000,
            "disponible": true,
            "adicionales": false,
            "ingredientes": [
              {
                "nombre": "Papa francesa",
                "fijo": true
              },
              {
                "nombre": "Salchicha",
                "fijo": true
              },
              {
                "nombre": "Butifarra",
                "fijo": true
              },
              {
                "nombre": "Chorizo",
                "fijo": true
              },
              {
                "nombre": "Pollo desmechado",
                "fijo": true
              },
              {
                "nombre": "Queso costeño",
                "fijo": true
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Papita ripio"
              },
              {
                "nombre": "Salsa tártara"
              },
              {
                "nombre": "Salsa de piña"
              }
            ],
            "porciones": "Para 2 personas",
            "imagen": "img/productos/salchipapa.jpg"
          },
          {
            "id": "SP-006",
            "nombre": "Salchipapa Pollo y Cerdo x2",
            "precio": 54500,
            "disponible": true,
            "adicionales": false,
            "ingredientes": [
              {
                "nombre": "Papa francesa",
                "fijo": true
              },
              {
                "nombre": "Maíz dulce"
              },
              {
                "nombre": "Salchicha",
                "fijo": true
              },
              {
                "nombre": "Butifarra",
                "fijo": true
              },
              {
                "nombre": "Chorizo",
                "fijo": true
              },
              {
                "nombre": "Pollo desmechado",
                "fijo": true
              },
              {
                "nombre": "Cerdo desmechado",
                "fijo": true
              },
              {
                "nombre": "Queso costeño",
                "fijo": true
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Papita ripio"
              },
              {
                "nombre": "Salsa tártara"
              },
              {
                "nombre": "Salsa de piña"
              }
            ],
            "porciones": "Para 2 personas",
            "imagen": "img/productos/salchipapa.jpg"
          },
          {
            "id": "SP-007",
            "nombre": "Salchipapa Especial BBQ x2",
            "precio": 63500,
            "disponible": true,
            "adicionales": false,
            "ingredientes": [
              {
                "nombre": "Papa francesa",
                "fijo": true
              },
              {
                "nombre": "Maíz dulce"
              },
              {
                "nombre": "Salchicha",
                "fijo": true
              },
              {
                "nombre": "Butifarra",
                "fijo": true
              },
              {
                "nombre": "Chorizo",
                "fijo": true
              },
              {
                "nombre": "Pollo desmechado",
                "fijo": true
              },
              {
                "nombre": "Cerdo desmechado",
                "fijo": true
              },
              {
                "nombre": "Cerdo BBQ",
                "fijo": true
              },
              {
                "nombre": "Tocineta",
                "fijo": true
              },
              {
                "nombre": "Queso costeño",
                "fijo": true
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Papita ripio"
              },
              {
                "nombre": "Salsa tártara"
              },
              {
                "nombre": "Salsa de piña"
              }
            ],
            "porciones": "Para 2 personas",
            "imagen": "img/productos/salchipapa.jpg"
          },
          {
            "id": "SP-008",
            "nombre": "Salchipapa Pollo y Cerdo x3",
            "precio": 82000,
            "disponible": true,
            "adicionales": false,
            "ingredientes": [
              {
                "nombre": "Papa francesa",
                "fijo": true
              },
              {
                "nombre": "Maíz dulce"
              },
              {
                "nombre": "Salchicha",
                "fijo": true
              },
              {
                "nombre": "Butifarra",
                "fijo": true
              },
              {
                "nombre": "Chorizo",
                "fijo": true
              },
              {
                "nombre": "Pollo desmechado",
                "fijo": true
              },
              {
                "nombre": "Cerdo desmechado",
                "fijo": true
              },
              {
                "nombre": "Queso costeño",
                "fijo": true
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Papita ripio"
              },
              {
                "nombre": "Salsa tártara"
              },
              {
                "nombre": "Salsa de piña"
              }
            ],
            "porciones": "Para 3 personas",
            "imagen": "img/productos/salchipapa.jpg"
          },
          {
            "id": "SP-009",
            "nombre": "Salchipapa Carne Molida x3",
            "precio": 89000,
            "disponible": true,
            "adicionales": false,
            "ingredientes": [
              {
                "nombre": "Papa francesa",
                "fijo": true
              },
              {
                "nombre": "Maíz dulce"
              },
              {
                "nombre": "Salchicha",
                "fijo": true
              },
              {
                "nombre": "Butifarra",
                "fijo": true
              },
              {
                "nombre": "Chorizo",
                "fijo": true
              },
              {
                "nombre": "Pollo desmechado",
                "fijo": true
              },
              {
                "nombre": "Carne molida",
                "fijo": true
              },
              {
                "nombre": "Queso costeño",
                "fijo": true
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Papita ripio"
              },
              {
                "nombre": "Salsa tártara"
              },
              {
                "nombre": "Salsa de piña"
              }
            ],
            "porciones": "Para 3 personas",
            "imagen": "img/productos/salchipapa.jpg"
          },
          {
            "id": "SP-010",
            "nombre": "Salchipapa Especial BBQ x3",
            "precio": 95500,
            "disponible": true,
            "adicionales": false,
            "ingredientes": [
              {
                "nombre": "Papa francesa",
                "fijo": true
              },
              {
                "nombre": "Maíz dulce"
              },
              {
                "nombre": "Salchicha",
                "fijo": true
              },
              {
                "nombre": "Butifarra",
                "fijo": true
              },
              {
                "nombre": "Chorizo",
                "fijo": true
              },
              {
                "nombre": "Pollo desmechado",
                "fijo": true
              },
              {
                "nombre": "Cerdo desmechado",
                "fijo": true
              },
              {
                "nombre": "Cerdo BBQ",
                "fijo": true
              },
              {
                "nombre": "Tocineta",
                "fijo": true
              },
              {
                "nombre": "Queso costeño",
                "fijo": true
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Papita ripio"
              },
              {
                "nombre": "Salsa tártara"
              },
              {
                "nombre": "Salsa de piña"
              }
            ],
            "porciones": "Para 3 personas",
            "imagen": "img/productos/salchipapa.jpg"
          },
          {
            "id": "SP-011",
            "nombre": "Salchipapa Pollo y Cerdo x4",
            "precio": 109000,
            "disponible": true,
            "adicionales": false,
            "ingredientes": [
              {
                "nombre": "Papa francesa",
                "fijo": true
              },
              {
                "nombre": "Maíz dulce"
              },
              {
                "nombre": "Salchicha",
                "fijo": true
              },
              {
                "nombre": "Butifarra",
                "fijo": true
              },
              {
                "nombre": "Chorizo",
                "fijo": true
              },
              {
                "nombre": "Pollo desmechado",
                "fijo": true
              },
              {
                "nombre": "Cerdo desmechado",
                "fijo": true
              },
              {
                "nombre": "Queso costeño",
                "fijo": true
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Papita ripio"
              },
              {
                "nombre": "Salsa tártara"
              },
              {
                "nombre": "Salsa de piña"
              }
            ],
            "porciones": "Para 4 personas",
            "imagen": "img/productos/salchipapa.jpg"
          },
          {
            "id": "SP-012",
            "nombre": "Salchipapa Pollo, Cerdo y Carne x4",
            "precio": 130500,
            "disponible": true,
            "adicionales": false,
            "ingredientes": [
              {
                "nombre": "Papa francesa",
                "fijo": true
              },
              {
                "nombre": "Maíz dulce"
              },
              {
                "nombre": "Salchicha",
                "fijo": true
              },
              {
                "nombre": "Butifarra",
                "fijo": true
              },
              {
                "nombre": "Chorizo",
                "fijo": true
              },
              {
                "nombre": "Pollo desmechado",
                "fijo": true
              },
              {
                "nombre": "Cerdo desmechado",
                "fijo": true
              },
              {
                "nombre": "Carne molida",
                "fijo": true
              },
              {
                "nombre": "Queso costeño",
                "fijo": true
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Papita ripio"
              },
              {
                "nombre": "Salsa tártara"
              },
              {
                "nombre": "Salsa de piña"
              }
            ],
            "porciones": "Para 4 personas",
            "imagen": "img/productos/salchipapa.jpg"
          },
          {
            "id": "SP-013",
            "nombre": "Salchipapa Especial BBQ x4",
            "precio": 127000,
            "disponible": true,
            "adicionales": false,
            "ingredientes": [
              {
                "nombre": "Papa francesa",
                "fijo": true
              },
              {
                "nombre": "Maíz dulce"
              },
              {
                "nombre": "Salchicha",
                "fijo": true
              },
              {
                "nombre": "Butifarra",
                "fijo": true
              },
              {
                "nombre": "Chorizo",
                "fijo": true
              },
              {
                "nombre": "Pollo desmechado",
                "fijo": true
              },
              {
                "nombre": "Cerdo desmechado",
                "fijo": true
              },
              {
                "nombre": "Cerdo BBQ",
                "fijo": true
              },
              {
                "nombre": "Tocineta",
                "fijo": true
              },
              {
                "nombre": "Queso costeño",
                "fijo": true
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Papita ripio"
              },
              {
                "nombre": "Salsa tártara"
              },
              {
                "nombre": "Salsa de piña"
              }
            ],
            "porciones": "Para 4 personas",
            "imagen": "img/productos/salchipapa.jpg"
          }
        ]
      },
      {
        "id": "perros",
        "nombre": "Perros calientes",
        "productos": [
          {
            "id": "PC-001",
            "nombre": "Perro Clásico",
            "precio": 16000,
            "disponible": true,
            "adicionales": false,
            "ingredientes": [
              {
                "nombre": "Pan",
                "fijo": true,
                "oculto": true
              },
              {
                "nombre": "Salchicha",
                "fijo": true
              },
              {
                "nombre": "Queso mozzarella",
                "fijo": true
              },
              {
                "nombre": "Cebolla"
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Papita ripio"
              },
              {
                "nombre": "Salsa tártara"
              }
            ]
          },
          {
            "id": "PC-002",
            "nombre": "Perro Ranchero con Tocineta",
            "precio": 26500,
            "disponible": true,
            "adicionales": false,
            "ingredientes": [
              {
                "nombre": "Pan",
                "fijo": true,
                "oculto": true
              },
              {
                "nombre": "Salchicha ranchera",
                "fijo": true
              },
              {
                "nombre": "Tocineta",
                "fijo": true
              },
              {
                "nombre": "Queso mozzarella",
                "fijo": true
              },
              {
                "nombre": "Cebolla"
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Papita ripio"
              },
              {
                "nombre": "Salsa tártara"
              }
            ]
          },
          {
            "id": "PC-003",
            "nombre": "Perro Clásico Mozzarella Fundida",
            "precio": 20000,
            "disponible": true,
            "adicionales": false,
            "ingredientes": [
              {
                "nombre": "Pan",
                "fijo": true,
                "oculto": true
              },
              {
                "nombre": "Salchicha",
                "fijo": true
              },
              {
                "nombre": "Tocineta",
                "fijo": true
              },
              {
                "nombre": "Queso mozzarella",
                "fijo": true
              },
              {
                "nombre": "Cebolla"
              },
              {
                "nombre": "Lechuga"
              },
              {
                "nombre": "Papita ripio"
              },
              {
                "nombre": "Salsa tártara"
              }
            ]
          },
          {
            "id": "PC-004",
            "nombre": "Planchiperro",
            "precio": 21000,
            "disponible": true,
            "adicionales": false,
            "ingredientes": [
              {
                "nombre": "Pan",
                "fijo": true,
                "oculto": true
              },
              {
                "nombre": "Salchicha",
                "fijo": true
              },
              {
                "nombre": "Pollo desmechado",
                "fijo": true
              },
              {
                "nombre": "Cerdo desmechado",
                "fijo": true
              },
              {
                "nombre": "Queso mozzarella",
                "fijo": true
              },
              {
                "nombre": "Papita ripio"
              },
              {
                "nombre": "Salsa tártara"
              }
            ]
          }
        ]
      },
      {
        "id": "desgranados",
        "nombre": "Desgranados",
        "productos": [
          {
            "id": "DG-001",
            "nombre": "Desgranado de Pollo",
            "precio": 14000,
            "disponible": true,
            "adicionales": false,
            "ingredientes": [
              {
                "nombre": "Maíz dulce",
                "fijo": true
              },
              {
                "nombre": "Pollo desmechado",
                "fijo": true
              },
              {
                "nombre": "Queso mozzarella",
                "fijo": true
              },
              {
                "nombre": "Papita ripio"
              },
              {
                "nombre": "Salsa tártara"
              }
            ]
          },
          {
            "id": "DG-002",
            "nombre": "Desgranado Pollo y Cerdo",
            "precio": 17000,
            "disponible": true,
            "adicionales": false,
            "ingredientes": [
              {
                "nombre": "Maíz dulce",
                "fijo": true
              },
              {
                "nombre": "Pollo desmechado",
                "fijo": true
              },
              {
                "nombre": "Cerdo desmechado",
                "fijo": true
              },
              {
                "nombre": "Queso mozzarella",
                "fijo": true
              },
              {
                "nombre": "Papita ripio"
              },
              {
                "nombre": "Salsa tártara"
              }
            ]
          }
        ]
      }
    ]
  }
];
