// Almacén local para Modo Demo (se usa automáticamente en GitHub Pages cuando no hay backend en vivo)
const KEY = "artesanal_mock_db_v3";

function initialData() {
  return {
    nextId: 200,
    categories: [
      { idCategoria: 1, nombre: "Alfarería", descripcion: "Barro negro, talavera y cerámica tradicional." },
      { idCategoria: 2, nombre: "Textiles", descripcion: "Rebozos, huipiles y caminos bordados a mano." },
      { idCategoria: 3, nombre: "Madera Tallada", descripcion: "Alebrijes y piezas talladas en madera de copal." },
      { idCategoria: 4, nombre: "Joyería Artesanal", descripcion: "Plata .925, filigrana y diseño tradicional." },
      { idCategoria: 5, nombre: "Cestería", descripcion: "Canastas y artículos tejidos en palma natural." },
    ],
    users: [
      { idUsuario: 1, nombre: "Administrador General", correo: "admin@artesanal.mx", rol: "Administrador", ciudad: "Tijuana, B.C.", descripcionTaller: "Moderación y verificación de talleres.", verificado: true, activo: true },
      { idUsuario: 2, nombre: "Taller Barro y Copal Oaxaca", correo: "vendedor@artesanal.mx", rol: "Vendedor", ciudad: "Oaxaca de Juárez, Oax.", descripcionTaller: "Colectivo familiar de tercera generación especializado en barro negro bruñido, talavera y alebrijes tallados en copal.", verificado: true, activo: true },
      { idUsuario: 3, nombre: "Manos Textiles de Chiapas", correo: "textiles@artesanal.mx", rol: "Vendedor", ciudad: "San Cristóbal de las Casas, Chis.", descripcionTaller: "Maestras tejedoras en telar de cintura y pedal usando algodón orgánico y tintes naturales.", verificado: true, activo: true },
      { idUsuario: 4, nombre: "Platería Filigrana Taxco", correo: "plateria@artesanal.mx", rol: "Vendedor", ciudad: "Taxco de Alarcón, Gro.", descripcionTaller: "Orfebres certificados en plata ley .925 con diseños contemporáneos y tradición taxqueña.", verificado: true, activo: true },
      { idUsuario: 5, nombre: "Arte en Palma y Madera Michoacán", correo: "palma@artesanal.mx", rol: "Vendedor", ciudad: "Pátzcuaro, Mich.", descripcionTaller: "Piezas utilitarias y decorativas elaboradas con palma trenzada, laca y madera tallada.", verificado: true, activo: true },
      { idUsuario: 6, nombre: "Cesar Prado (Cliente)", correo: "cliente@artesanal.mx", rol: "Cliente", ciudad: "Tijuana, B.C.", verificado: true, activo: true },
      { idUsuario: 7, nombre: "Sofía Méndez", correo: "sofia@cliente.mx", rol: "Cliente", ciudad: "Guadalajara, Jal.", verificado: true, activo: true },
      { idUsuario: 8, nombre: "Diego Morales", correo: "diego@cliente.mx", rol: "Cliente", ciudad: "Monterrey, N.L.", verificado: true, activo: true },
    ],
    products: [
      {
        idProducto: 1, nombre: "Vasija de barro negro bruñido",
        descripcion: "Pieza ceremonial elaborada y bruñida a mano con piedra de cuarzo en San Bartolo Coyotepec.",
        precio: 480, precioAnterior: 590, stock: 13, idCategoria: 1, categoria: "Alfarería",
        idVendedor: 2, vendedor: "Taller Barro y Copal Oaxaca", ciudadVendedor: "Oaxaca de Juárez, Oax.", vendedorVerificado: true,
        materiales: "Barro negro mineral de Oaxaca", tecnica: "Modelado a mano y bruñido en cuarzo", origen: "San Bartolo Coyotepec, Oaxaca",
        envioGratis: true, tiempoEnvio: "Llega en 2-4 días", calificacionPromedio: 4.67, totalResenas: 3, totalVendidos: 15,
        imagenUrl: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80",
        imagenes: [
          "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=80",
        ],
        resenas: [
          { idResena: 1, idUsuario: 6, autor: "Cesar Prado (Cliente)", calificacion: 5, titulo: "Acabado espectacular", comentario: "El brillo del barro negro se ve increíble en persona y llegó muy bien protegida.", fecha: new Date().toISOString() },
          { idResena: 2, idUsuario: 7, autor: "Sofía Méndez", calificacion: 5, titulo: "Auténtica pieza oaxaqueña", comentario: "La compré para regalo y quedó encantada. El detalle del bruñido es impecable.", fecha: new Date().toISOString() },
          { idResena: 3, idUsuario: 8, autor: "Diego Morales", calificacion: 4, titulo: "Muy bonita", comentario: "Excelente calidad artesanal, tardó 3 días en llegar a Monterrey.", fecha: new Date().toISOString() },
        ],
        preguntas: [
          { idPregunta: 1, idUsuario: 6, autor: "Cesar Prado (Cliente)", pregunta: "¿Se puede usar con agua para flores naturales?", respuesta: "¡Sí! Resiste agua sin problema gracias al bruñido sellado.", fechaPregunta: new Date().toISOString(), fechaRespuesta: new Date().toISOString() },
          { idPregunta: 2, idUsuario: 7, autor: "Sofía Méndez", pregunta: "¿Qué medidas aproximadas tiene de alto y diámetro?", respuesta: null, fechaPregunta: new Date().toISOString(), fechaRespuesta: null },
        ],
      },
      {
        idProducto: 2, nombre: "Juego de tazas Talavera cobalto",
        descripcion: "Par de tazas esmaltadas en azul cobalto mineral con técnica poblana certificada de doble cocción.",
        precio: 650, precioAnterior: 780, stock: 10, idCategoria: 1, categoria: "Alfarería",
        idVendedor: 2, vendedor: "Taller Barro y Copal Oaxaca", ciudadVendedor: "Oaxaca de Juárez, Oax.", vendedorVerificado: true,
        materiales: "Cerámica vidriada sin plomo", tecnica: "Pincelado a mano sobre esmalte blanco", origen: "Puebla, Puebla",
        envioGratis: true, tiempoEnvio: "Llega en 2-4 días", calificacionPromedio: 4.8, totalResenas: 0, totalVendidos: 8,
        imagenUrl: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80",
        imagenes: [
          "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80",
        ],
        resenas: [], preguntas: [],
      },
      {
        idProducto: 3, nombre: "Árbol de la Vida policromado",
        descripcion: "Escultura tradicional de barro rojo modelada en detalles botánicos y pintada a mano con pigmentos minerales.",
        precio: 1150, precioAnterior: 1390, stock: 7, idCategoria: 1, categoria: "Alfarería",
        idVendedor: 2, vendedor: "Taller Barro y Copal Oaxaca", ciudadVendedor: "Oaxaca de Juárez, Oax.", vendedorVerificado: true,
        materiales: "Barro rojo cocido y pigmentos naturales", tecnica: "Modelado en pastillaje y policromía", origen: "Metepec, Estado de México",
        envioGratis: true, tiempoEnvio: "Llega en 2-4 días", calificacionPromedio: 4.9, totalResenas: 0, totalVendidos: 5,
        imagenUrl: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=800&q=80",
        imagenes: ["https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=800&q=80"],
        resenas: [], preguntas: [],
      },
      {
        idProducto: 4, nombre: "Rebozo tradicional tejido en telar",
        descripcion: "Rebozo de algodón mercerizado teñido con grana cochinilla y añil natural, con rapacejo anudado a mano.",
        precio: 1250, precioAnterior: 1490, stock: 5, idCategoria: 2, categoria: "Textiles",
        idVendedor: 3, vendedor: "Manos Textiles de Chiapas", ciudadVendedor: "San Cristóbal de las Casas, Chis.", vendedorVerificado: true,
        materiales: "Algodón 100% orgánico", tecnica: "Telar de pedal tradicional y empuntado manual", origen: "San Cristóbal, Chiapas",
        envioGratis: true, tiempoEnvio: "Llega en 2-4 días", calificacionPromedio: 5.0, totalResenas: 1, totalVendidos: 15,
        imagenUrl: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=800&q=80",
        imagenes: [
          "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=800&q=80",
        ],
        resenas: [{ idResena: 4, idUsuario: 6, autor: "Cesar Prado (Cliente)", calificacion: 5, titulo: "Colores naturales hermosos", comentario: "La textura del algodón es súper suave y el tejido se nota completamente artesanal.", fecha: new Date().toISOString() }],
        preguntas: [],
      },
      {
        idProducto: 5, nombre: "Camino de mesa floral bordado",
        descripcion: "Bordado multicolor hecho a mano sobre manta cruda de 1.80 metros, ideal para comedor artesanal.",
        precio: 790, precioAnterior: null, stock: 9, idCategoria: 2, categoria: "Textiles",
        idVendedor: 3, vendedor: "Manos Textiles de Chiapas", ciudadVendedor: "San Cristóbal de las Casas, Chis.", vendedorVerificado: true,
        materiales: "Manta cruda e hilos de algodón", tecnica: "Bordado de punto satinado a mano", origen: "Zinacantán, Chiapas",
        envioGratis: true, tiempoEnvio: "Llega en 2-4 días", calificacionPromedio: 4.9, totalResenas: 0, totalVendidos: 6,
        imagenUrl: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80",
        imagenes: [
          "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
        ],
        resenas: [], preguntas: [],
      },
      {
        idProducto: 6, nombre: "Tapete de lana teñida con añil",
        descripcion: "Tapete tejido a mano en Teotitlán del Valle con lana virgen de borrego y diseños geométricos zapotecas.",
        precio: 2150, precioAnterior: 2500, stock: 5, idCategoria: 2, categoria: "Textiles",
        idVendedor: 3, vendedor: "Manos Textiles de Chiapas", ciudadVendedor: "San Cristóbal de las Casas, Chis.", vendedorVerificado: true,
        materiales: "Lana virgen 100% e índigo natural", tecnica: "Tejido en telar de pedal", origen: "Teotitlán del Valle, Oaxaca",
        envioGratis: true, tiempoEnvio: "Llega en 3-5 días", calificacionPromedio: 5.0, totalResenas: 0, totalVendidos: 4,
        imagenUrl: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=800&q=80",
        imagenes: ["https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=800&q=80"],
        resenas: [], preguntas: [],
      },
      {
        idProducto: 7, nombre: "Alebrije Jaguar tallado en copal",
        descripcion: "Pieza única de colección tallada en una sola rama de madera de copal y decorada punto por punto.",
        precio: 1450, precioAnterior: 1750, stock: 3, idCategoria: 3, categoria: "Madera Tallada",
        idVendedor: 2, vendedor: "Taller Barro y Copal Oaxaca", ciudadVendedor: "Oaxaca de Juárez, Oax.", vendedorVerificado: true,
        materiales: "Madera de copal curada", tecnica: "Talla directa y punteado zapoteca", origen: "San Martín Tilcajete, Oaxaca",
        envioGratis: true, tiempoEnvio: "Llega en 2-4 días", calificacionPromedio: 5.0, totalResenas: 1, totalVendidos: 7,
        imagenUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80",
        imagenes: [
          "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=800&q=80",
        ],
        resenas: [{ idResena: 5, idUsuario: 7, autor: "Sofía Méndez", calificacion: 5, titulo: "Obra de arte en copal", comentario: "Cada punto pintado tiene una precisión increíble.", fecha: new Date().toISOString() }],
        preguntas: [],
      },
      {
        idProducto: 8, nombre: "Caja alhajero laqueada de Pátzcuaro",
        descripcion: "Caja tallada en madera de cedro con laca tradicional michoacana y acabado en hoja de oro.",
        precio: 890, precioAnterior: null, stock: 11, idCategoria: 3, categoria: "Madera Tallada",
        idVendedor: 5, vendedor: "Arte en Palma y Madera Michoacán", ciudadVendedor: "Pátzcuaro, Mich.", vendedorVerificado: true,
        materiales: "Madera de cedro rojo y laca natural", tecnica: "Maquear tradicional de Pátzcuaro", origen: "Pátzcuaro, Michoacán",
        envioGratis: true, tiempoEnvio: "Llega en 2-4 días", calificacionPromedio: 4.8, totalResenas: 0, totalVendidos: 9,
        imagenUrl: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=800&q=80",
        imagenes: ["https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=800&q=80"],
        resenas: [], preguntas: [],
      },
      {
        idProducto: 9, nombre: "Tabla de servir en parota artesanal",
        descripcion: "Tabla rústica curada con cera de abeja orgánica, ideal para quesos y botanas.",
        precio: 540, precioAnterior: null, stock: 15, idCategoria: 3, categoria: "Madera Tallada",
        idVendedor: 5, vendedor: "Arte en Palma y Madera Michoacán", ciudadVendedor: "Pátzcuaro, Mich.", vendedorVerificado: true,
        materiales: "Madera sólida de parota", tecnica: "Desbaste y pulido fino a mano", origen: "Uruapan, Michoacán",
        envioGratis: false, tiempoEnvio: "Llega en 3-5 días", calificacionPromedio: 4.7, totalResenas: 0, totalVendidos: 11,
        imagenUrl: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=80",
        imagenes: ["https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=80"],
        resenas: [], preguntas: [],
      },
      {
        idProducto: 10, nombre: "Collar de filigrana en plata .925",
        descripcion: "Dije artesanal elaborado con hilos finos de plata ley .925 entrelazados a mano y cadena incluida.",
        precio: 980, precioAnterior: 1180, stock: 6, idCategoria: 4, categoria: "Joyería Artesanal",
        idVendedor: 4, vendedor: "Platería Filigrana Taxco", ciudadVendedor: "Taxco de Alarcón, Gro.", vendedorVerificado: true,
        materiales: "Plata mexicana ley .925", tecnica: "Filigrana tradicional tejida a mano", origen: "Taxco, Guerrero",
        envioGratis: true, tiempoEnvio: "Llega en 2-4 días", calificacionPromedio: 5.0, totalResenas: 1, totalVendidos: 12,
        imagenUrl: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
        imagenes: [
          "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
        ],
        resenas: [{ idResena: 6, idUsuario: 8, autor: "Diego Morales", calificacion: 5, titulo: "Plata legítima y fina", comentario: "Viene con sello .925 y en cajita lista para regalar.", fecha: new Date().toISOString() }],
        preguntas: [{ idPregunta: 3, idUsuario: 8, autor: "Diego Morales", pregunta: "¿Cuánto mide la cadena incluida con el dije?", respuesta: "La cadena mide 45 cm con eslabón de ajuste de 5 cm en plata .925.", fechaPregunta: new Date().toISOString(), fechaRespuesta: new Date().toISOString() }],
      },
      {
        idProducto: 11, nombre: "Aretes de plata y ámbar de Chiapas",
        descripcion: "Aretes ligeros engarzados en plata fina con gota de ámbar auténtico pulido manualmente.",
        precio: 720, precioAnterior: null, stock: 13, idCategoria: 4, categoria: "Joyería Artesanal",
        idVendedor: 4, vendedor: "Platería Filigrana Taxco", ciudadVendedor: "Taxco de Alarcón, Gro.", vendedorVerificado: true,
        materiales: "Plata .925 y ámbar fósil de Simojovel", tecnica: "Engaste artesanal", origen: "Taxco / Simojovel",
        envioGratis: true, tiempoEnvio: "Llega en 2-4 días", calificacionPromedio: 4.9, totalResenas: 0, totalVendidos: 14,
        imagenUrl: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
        imagenes: ["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"],
        resenas: [], preguntas: [],
      },
      {
        idProducto: 12, nombre: "Brazalete martillado en plata pura",
        descripcion: "Pulsera abierta con textura martillada a fuego lento y acabado satinado resistente.",
        precio: 1120, precioAnterior: null, stock: 6, idCategoria: 4, categoria: "Joyería Artesanal",
        idVendedor: 4, vendedor: "Platería Filigrana Taxco", ciudadVendedor: "Taxco de Alarcón, Gro.", vendedorVerificado: true,
        materiales: "Plata mexicana .925", tecnica: "Forja y martillado en yunque", origen: "Taxco de Alarcón, Guerrero",
        envioGratis: true, tiempoEnvio: "Llega en 2-4 días", calificacionPromedio: 4.8, totalResenas: 0, totalVendidos: 6,
        imagenUrl: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
        imagenes: ["https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80"],
        resenas: [], preguntas: [],
      },
      {
        idProducto: 13, nombre: "Canasta tejida en palma natural",
        descripcion: "Cesta multiusos tejida con palma natural secada al sol y asas reforzadas.",
        precio: 340, precioAnterior: null, stock: 20, idCategoria: 5, categoria: "Cestería",
        idVendedor: 5, vendedor: "Arte en Palma y Madera Michoacán", ciudadVendedor: "Pátzcuaro, Mich.", vendedorVerificado: true,
        materiales: "Fibra de palma silvestre", tecnica: "Tejido trenzado en espiral", origen: "Mixteca Oaxaqueña",
        envioGratis: false, tiempoEnvio: "Llega en 3-5 días", calificacionPromedio: 4.6, totalResenas: 0, totalVendidos: 19,
        imagenUrl: "https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=800&q=80",
        imagenes: ["https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=800&q=80"],
        resenas: [], preguntas: [],
      },
      {
        idProducto: 14, nombre: "Set de 3 cestos decorativos en tule",
        descripcion: "Juego de tres canastos organizadores tejidos en fibra de tule del Lago de Pátzcuaro.",
        precio: 690, precioAnterior: 820, stock: 9, idCategoria: 5, categoria: "Cestería",
        idVendedor: 5, vendedor: "Arte en Palma y Madera Michoacán", ciudadVendedor: "Pátzcuaro, Mich.", vendedorVerificado: true,
        materiales: "Fibra natural de tule lacustre", tecnica: "Tejido apretado tradicional", origen: "Tzintzuntzan, Michoacán",
        envioGratis: true, tiempoEnvio: "Llega en 2-4 días", calificacionPromedio: 4.9, totalResenas: 0, totalVendidos: 10,
        imagenUrl: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
        imagenes: ["https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"],
        resenas: [], preguntas: [],
      },
    ],
    favoritesByUser: { "6": [1, 4, 10] },
    addressesByUser: {
      "6": [
        { idDireccion: 1, alias: "Casa Tijuana", direccionCompleta: "Av. Revolución 1020, Zona Centro, Tijuana, B.C.", referencias: "Portón café frente a la plaza", esPrincipal: true },
        { idDireccion: 2, alias: "Oficina Zona Río", direccionCompleta: "Paseo de los Héroes 9210, Zona Urbana Río Tijuana, B.C.", referencias: "Recepción planta baja", esPrincipal: false },
      ],
    },
    cardsByUser: {
      "6": [
        { idMetodoPago: 1, alias: "Visa Débito Principal", titular: "Cesar Enrique Prado Prado", marca: "Visa", ultimos4: "4242", expiracion: "09/29", esPrincipal: true },
        { idMetodoPago: 2, alias: "Mastercard Oro", titular: "Cesar Enrique Prado Prado", marca: "Mastercard", ultimos4: "8819", expiracion: "11/28", esPrincipal: false },
      ],
    },
    orders: [
      {
        idPedido: 5001, idCliente: 6, cliente: "Cesar Prado (Cliente)",
        direccionEnvio: "Av. Revolución 1020, Zona Centro, Tijuana, B.C.",
        fecha: new Date(Date.now() - 86400e3 * 4).toISOString(), estado: "Pagado", estadoEnvio: "Entregado",
        metodoPagoResumen: "Visa •••• 4242", descuentoAplicado: 0, total: 480, referenciaPago: "pay_5001_demo",
        detalles: [{ idDetalle: 1, idProducto: 1, nombreProducto: "Vasija de barro negro bruñido", imagenUrl: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80", cantidad: 1, precioUnitario: 480 }],
      },
      {
        idPedido: 5002, idCliente: 6, cliente: "Cesar Prado (Cliente)",
        direccionEnvio: "Paseo de los Héroes 9210, Zona Río, Tijuana, B.C.",
        fecha: new Date(Date.now() - 86400e3 * 1).toISOString(), estado: "Pagado", estadoEnvio: "Enviado",
        metodoPagoResumen: "Mastercard •••• 8819", descuentoAplicado: 0, total: 1250, referenciaPago: "pay_5002_demo",
        detalles: [{ idDetalle: 2, idProducto: 4, nombreProducto: "Rebozo tradicional tejido en telar", imagenUrl: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=800&q=80", cantidad: 1, precioUnitario: 1250 }],
      },
      {
        idPedido: 5003, idCliente: 7, cliente: "Sofía Méndez",
        direccionEnvio: "Av. Vallarta 2440, Guadalajara, Jal.",
        fecha: new Date().toISOString(), estado: "Pagado", estadoEnvio: "En preparación",
        metodoPagoResumen: "Visa •••• 4242", descuentoAplicado: 0, total: 1450, referenciaPago: "pay_5003_demo",
        detalles: [{ idDetalle: 3, idProducto: 7, nombreProducto: "Alebrije Jaguar tallado en copal", imagenUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80", cantidad: 1, precioUnitario: 1450 }],
      },
    ],
  };
}

function loadDb() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  const seed = initialData();
  localStorage.setItem(KEY, JSON.stringify(seed));
  return seed;
}

function saveDb(db) {
  localStorage.setItem(KEY, JSON.stringify(db));
}

export function mockRequest(path, { method = "GET", body = null, user = null } = {}) {
  const db = loadDb();
  const [cleanPath, queryStr] = path.split("?");
  const params = new URLSearchParams(queryStr || "");
  const uid = user?.idUsuario;

  if (cleanPath === "/api/categorias" && method === "GET") {
    return { success: true, message: "Categorías (Modo Demo)", data: db.categories };
  }

  if (cleanPath === "/api/auth/login" && method === "POST") {
    const found = db.users.find((u) => u.correo.toLowerCase() === body.correo.toLowerCase());
    if (!found) throw new Error("Credenciales inválidas (Modo Demo).");
    return {
      success: true,
      message: "Inicio de sesión exitoso (Modo Demo).",
      data: { token: `demo_jwt_${found.idUsuario}`, refreshToken: `demo_rt_${found.idUsuario}`, expiracionUtc: new Date(Date.now() + 7200e3).toISOString(), usuario: found },
    };
  }
  if (cleanPath === "/api/auth/register" && method === "POST") {
    if (db.users.some((u) => u.correo.toLowerCase() === body.correo.toLowerCase())) {
      throw new Error("Ya existe una cuenta registrada con ese correo.");
    }
    const created = { idUsuario: ++db.nextId, nombre: body.nombre, correo: body.correo, rol: body.rol || "Cliente", ciudad: body.ciudad || "México", descripcionTaller: body.descripcionTaller || null, verificado: true, activo: true };
    db.users.push(created);
    saveDb(db);
    return { success: true, message: "Usuario registrado (Modo Demo).", data: created };
  }

  if (cleanPath === "/api/productos" && method === "GET") {
    let list = [...db.products];
    const cat = params.get("categoriaId");
    const nom = (params.get("nombre") || "").toLowerCase();
    const orden = params.get("orden") || "";
    if (cat) list = list.filter((p) => String(p.idCategoria) === cat);
    if (nom) list = list.filter((p) => p.nombre.toLowerCase().includes(nom) || p.descripcion.toLowerCase().includes(nom) || (p.materiales || "").toLowerCase().includes(nom));
    if (orden === "precio_asc") list.sort((a, b) => a.precio - b.precio);
    if (orden === "precio_desc") list.sort((a, b) => b.precio - a.precio);
    if (orden === "mejor_calificados") list.sort((a, b) => b.calificacionPromedio - a.calificacionPromedio);
    return { success: true, message: "Productos recuperados (Modo Demo).", data: list };
  }

  const prodDetailMatch = cleanPath.match(/^\/api\/productos\/(\d+)$/);
  if (prodDetailMatch && method === "GET") {
    const p = db.products.find((x) => x.idProducto === Number(prodDetailMatch[1]));
    if (!p) throw new Error("Producto no encontrado.");
    return { success: true, message: "Detalle recuperado (Modo Demo).", data: p };
  }

  if (cleanPath === "/api/productos" && method === "POST") {
    const cat = db.categories.find((c) => c.idCategoria === Number(body.idCategoria));
    const imgs = (body.imagenesUrls && body.imagenesUrls.length) ? body.imagenesUrls : (body.imagenUrl ? [body.imagenUrl] : []);
    const np = {
      idProducto: ++db.nextId, nombre: body.nombre, descripcion: body.descripcion || "", precio: Number(body.precio),
      precioAnterior: body.precioAnterior ? Number(body.precioAnterior) : null, stock: Number(body.stock),
      idCategoria: Number(body.idCategoria), categoria: cat?.nombre || "Artesanía",
      idVendedor: uid, vendedor: user.nombre, ciudadVendedor: user.ciudad || "México", vendedorVerificado: true,
      materiales: body.materiales || "Hecho a mano", tecnica: body.tecnica || "Tradicional", origen: body.origen || "México",
      envioGratis: body.envioGratis !== false, tiempoEnvio: "Llega en 2-4 días", calificacionPromedio: 5.0, totalResenas: 0, totalVendidos: 0,
      imagenUrl: imgs[0] || null, imagenes: imgs, resenas: [], preguntas: [],
    };
    db.products.unshift(np);
    saveDb(db);
    return { success: true, message: "Producto creado (Modo Demo).", data: np };
  }
  if (prodDetailMatch && method === "PUT") {
    const p = db.products.find((x) => x.idProducto === Number(prodDetailMatch[1]));
    if (!p) throw new Error("Producto no encontrado.");
    Object.assign(p, {
      nombre: body.nombre, descripcion: body.descripcion, precio: Number(body.precio),
      precioAnterior: body.precioAnterior ? Number(body.precioAnterior) : null, stock: Number(body.stock),
      idCategoria: Number(body.idCategoria), materiales: body.materiales, tecnica: body.tecnica, origen: body.origen,
      envioGratis: body.envioGratis !== false,
      imagenUrl: body.imagenUrl || p.imagenUrl,
      imagenes: (body.imagenesUrls && body.imagenesUrls.length) ? body.imagenesUrls : p.imagenes,
    });
    saveDb(db);
    return { success: true, message: "Producto actualizado (Modo Demo).", data: p };
  }
  if (prodDetailMatch && method === "DELETE") {
    db.products = db.products.filter((x) => x.idProducto !== Number(prodDetailMatch[1]));
    saveDb(db);
    return { success: true, message: "Producto desactivado (Modo Demo).", data: null };
  }

  const revMatch = cleanPath.match(/^\/api\/productos\/(\d+)\/resenas$/);
  if (revMatch && method === "POST") {
    const p = db.products.find((x) => x.idProducto === Number(revMatch[1]));
    const nr = { idResena: ++db.nextId, idUsuario: uid, autor: user.nombre, calificacion: Number(body.calificacion), titulo: body.titulo, comentario: body.comentario, fecha: new Date().toISOString() };
    p.resenas.unshift(nr);
    p.totalResenas = p.resenas.length;
    p.calificacionPromedio = Number((p.resenas.reduce((a, r) => a + r.calificacion, 0) / p.resenas.length).toFixed(2));
    saveDb(db);
    return { success: true, message: "Reseña publicada (Modo Demo).", data: nr };
  }

  const qMatch = cleanPath.match(/^\/api\/productos\/(\d+)\/preguntas$/);
  if (qMatch && method === "POST") {
    const p = db.products.find((x) => x.idProducto === Number(qMatch[1]));
    const nq = { idPregunta: ++db.nextId, idUsuario: uid, autor: user.nombre, pregunta: body.pregunta, respuesta: null, fechaPregunta: new Date().toISOString() };
    p.preguntas.unshift(nq);
    saveDb(db);
    return { success: true, message: "Pregunta enviada (Modo Demo).", data: nq };
  }

  const ansMatch = cleanPath.match(/^\/api\/productos\/preguntas\/(\d+)\/responder$/);
  if (ansMatch && method === "POST") {
    const qid = Number(ansMatch[1]);
    for (const p of db.products) {
      const q = p.preguntas.find((x) => x.idPregunta === qid);
      if (q) {
        q.respuesta = body.respuesta;
        q.fechaRespuesta = new Date().toISOString();
        saveDb(db);
        return { success: true, message: "Respuesta publicada (Modo Demo).", data: q };
      }
    }
    throw new Error("Pregunta no encontrada.");
  }

  const storeMatch = cleanPath.match(/^\/api\/tiendas\/(\d+)$/);
  if (storeMatch && method === "GET") {
    const vid = Number(storeMatch[1]);
    const seller = db.users.find((u) => u.idUsuario === vid);
    if (!seller) throw new Error("Tienda no encontrada.");
    const prods = db.products.filter((p) => p.idVendedor === vid);
    return {
      success: true,
      message: "Tienda recuperada (Modo Demo).",
      data: {
        idVendedor: vid, nombre: seller.nombre, descripcionTaller: seller.descripcionTaller || "Taller artesanal verificado.",
        ciudad: seller.ciudad || "México", verificado: seller.verificado, fechaRegistro: new Date().toISOString(),
        calificacionPromedio: 4.9, totalResenas: prods.reduce((a, p) => a + p.totalResenas, 0),
        ventasCompletadas: prods.reduce((a, p) => a + p.totalVendidos, 0), productos: prods,
      },
    };
  }

  if (cleanPath === "/api/favoritos" && method === "GET") {
    const favIds = db.favoritesByUser[String(uid)] || [];
    return { success: true, message: "Favoritos (Modo Demo).", data: db.products.filter((p) => favIds.includes(p.idProducto)) };
  }
  const favMatch = cleanPath.match(/^\/api\/favoritos\/(\d+)$/);
  if (favMatch) {
    const pid = Number(favMatch[1]);
    const key = String(uid);
    db.favoritesByUser[key] = db.favoritesByUser[key] || [];
    if (method === "POST" && !db.favoritesByUser[key].includes(pid)) db.favoritesByUser[key].push(pid);
    if (method === "DELETE") db.favoritesByUser[key] = db.favoritesByUser[key].filter((x) => x !== pid);
    saveDb(db);
    return { success: true, message: method === "POST" ? "Agregado a favoritos." : "Eliminado de favoritos.", data: null };
  }

  if (cleanPath === "/api/cuenta/direcciones") {
    const key = String(uid);
    db.addressesByUser[key] = db.addressesByUser[key] || [];
    if (method === "GET") return { success: true, message: "Direcciones", data: db.addressesByUser[key] };
    if (method === "POST") {
      const nd = { idDireccion: ++db.nextId, alias: body.alias, direccionCompleta: body.direccionCompleta, referencias: body.referencias, esPrincipal: db.addressesByUser[key].length === 0 };
      db.addressesByUser[key].push(nd);
      saveDb(db);
      return { success: true, message: "Dirección guardada (Modo Demo).", data: nd };
    }
  }
  const dirDel = cleanPath.match(/^\/api\/cuenta\/direcciones\/(\d+)$/);
  if (dirDel && method === "DELETE") {
    const key = String(uid);
    db.addressesByUser[key] = (db.addressesByUser[key] || []).filter((d) => d.idDireccion !== Number(dirDel[1]));
    saveDb(db);
    return { success: true, message: "Dirección eliminada.", data: null };
  }

  if (cleanPath === "/api/cuenta/tarjetas") {
    const key = String(uid);
    db.cardsByUser[key] = db.cardsByUser[key] || [];
    if (method === "GET") return { success: true, message: "Tarjetas", data: db.cardsByUser[key] };
    if (method === "POST") {
      const nc = { idMetodoPago: ++db.nextId, alias: body.alias, titular: body.titular, marca: body.marca, ultimos4: body.ultimos4, expiracion: body.expiracion, esPrincipal: db.cardsByUser[key].length === 0 };
      db.cardsByUser[key].push(nc);
      saveDb(db);
      return { success: true, message: "Tarjeta guardada (Modo Demo).", data: nc };
    }
  }
  const cardDel = cleanPath.match(/^\/api\/cuenta\/tarjetas\/(\d+)$/);
  if (cardDel && method === "DELETE") {
    const key = String(uid);
    db.cardsByUser[key] = (db.cardsByUser[key] || []).filter((c) => c.idMetodoPago !== Number(cardDel[1]));
    saveDb(db);
    return { success: true, message: "Tarjeta eliminada.", data: null };
  }

  if (cleanPath === "/api/pedidos" && method === "POST") {
    let subtotal = 0;
    const detalles = [];
    for (const item of body.items) {
      const p = db.products.find((x) => x.idProducto === Number(item.idProducto));
      if (!p || p.stock < item.cantidad) throw new Error(`Stock insuficiente para ${p?.nombre || item.idProducto}`);
      p.stock -= item.cantidad;
      p.totalVendidos += item.cantidad;
      subtotal += p.precio * item.cantidad;
      detalles.push({ idDetalle: ++db.nextId, idProducto: p.idProducto, nombreProducto: p.nombre, imagenUrl: p.imagenUrl, cantidad: item.cantidad, precioUnitario: p.precio });
    }
    const cupon = (body.cupon || "").trim().toUpperCase();
    const pct = cupon === "ARTESANO10" ? 0.1 : cupon === "BIENVENIDO15" ? 0.15 : 0;
    const descuento = Number((subtotal * pct).toFixed(2));
    const total = Number((subtotal - descuento).toFixed(2));
    const idPedido = ++db.nextId;
    const ref = `pay_${idPedido}_demo`;
    db.orders.unshift({
      idPedido, idCliente: uid, cliente: user.nombre, direccionEnvio: body.direccionEnvio,
      fecha: new Date().toISOString(), estado: "Pendiente", estadoEnvio: "Pendiente de pago",
      metodoPagoResumen: body.metodoPagoResumen || "Pago Sandbox", descuentoAplicado: descuento, total, referenciaPago: ref, detalles,
    });
    saveDb(db);
    return { success: true, message: "Pedido creado (Modo Demo).", data: { idPedido, estado: "Pendiente", total, descuentoAplicado: descuento, direccionNormalizada: body.direccionEnvio, referenciaPago: ref } };
  }
  if (cleanPath === "/api/pedidos/mis-pedidos" && method === "GET") {
    return { success: true, message: "Pedidos (Modo Demo)", data: db.orders.filter((o) => o.idCliente === uid) };
  }
  if (cleanPath === "/api/pagos/simular-checkout" && method === "POST") {
    const o = db.orders.find((x) => x.idPedido === Number(body.idPedido));
    if (!o) throw new Error("Pedido no encontrado.");
    o.estado = body.aprobar ? "Pagado" : "Fallido";
    o.estadoEnvio = body.aprobar ? "Confirmado" : "Cancelado por pago fallido";
    saveDb(db);
    return { success: true, message: `Estado actualizado a ${o.estado}`, data: o };
  }

  if (cleanPath === "/api/vendedor/mis-productos") {
    return { success: true, message: "Catálogo vendedor", data: user.rol === "Administrador" ? db.products : db.products.filter((p) => p.idVendedor === uid) };
  }
  if (cleanPath === "/api/vendedor/ventas") {
    const paid = db.orders.filter((o) => o.estado === "Pagado");
    return {
      success: true, message: "Reporte",
      data: {
        totalIngresos: paid.reduce((a, o) => a + o.total, 0),
        ordenesPagadas: paid.length,
        unidadesVendidas: paid.reduce((a, o) => a + o.detalles.reduce((s, d) => s + d.cantidad, 0), 0),
        productosTop: db.products.slice(0, 4).map((p) => ({ idProducto: p.idProducto, nombre: p.nombre, unidades: p.totalVendidos, ingresos: p.totalVendidos * p.precio })),
      },
    };
  }
  if (cleanPath === "/api/vendedor/pedidos") {
    return { success: true, message: "Órdenes", data: db.orders };
  }
  const shipMatch = cleanPath.match(/^\/api\/vendedor\/pedidos\/(\d+)\/estado-envio$/);
  if (shipMatch && method === "PATCH") {
    const o = db.orders.find((x) => x.idPedido === Number(shipMatch[1]));
    if (!o) throw new Error("Pedido no encontrado.");
    o.estadoEnvio = body.estadoEnvio;
    saveDb(db);
    return { success: true, message: `Estado de envío actualizado a ${body.estadoEnvio}.`, data: o };
  }
  if (cleanPath === "/api/admin/usuarios") {
    const rol = params.get("rol");
    const list = rol ? db.users.filter((u) => u.rol === rol) : db.users;
    return { success: true, message: "Usuarios", data: list };
  }

  throw new Error(`Ruta no soportada en Modo Demo: ${method} ${cleanPath}`);
}
