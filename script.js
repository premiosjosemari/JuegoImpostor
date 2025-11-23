document.addEventListener("DOMContentLoaded", () => {
  // ----- PANTALLA 1 (JUGADORES) -----
  const screenPlayers = document.getElementById("screen-players");
  const playersRange = document.getElementById("players-range");
  const playersCount = document.getElementById("players-count");
  const btnAceptarJugadores = document.getElementById("btn-aceptar-jugadores");
  const btnVolverPlayers = document.getElementById("btn-volver-players");

  // ----- PANTALLA 2 (IMPOSTORES) -----
  const screenImpostors = document.getElementById("screen-impostors");
  const impostorsRange = document.getElementById("impostors-range");
  const impostorsCount = document.getElementById("impostors-count");
  const btnAceptarImpostores = document.getElementById("btn-aceptar-impostores");
  const btnVolverImpostors = document.getElementById("btn-volver-impostors");

  // ----- PANTALLA 3 (JUEGO) -----
  const screenGame = document.getElementById("screen-game");
  const playersContainer = document.getElementById("players-container");
  const btnNuevaRonda = document.getElementById("btn-nueva-ronda");
  const btnVolverGame = document.getElementById("btn-volver-game");

  // ----- MODAL ROL + PALABRA / PISTA -----
  const roleModal = document.getElementById("role-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalRole = document.getElementById("modal-role");
  const modalWord = document.getElementById("modal-word");
  const modalSecondLabel = document.getElementById("modal-second-label");
  const modalClose = document.getElementById("modal-close");

  // ===== LISTA DE PALABRAS + PISTAS (MEZCLADAS) =====
  // ===== LISTA DE PALABRAS + PISTAS (MEZCLADAS) =====
const ENTRADAS = [
  { palabra: "BURGER", pista: "fastfood" },
{ palabra: "PLAYA", pista: "arena" },
{ palabra: "HELADO", pista: "frio" },
{ palabra: "PIZZA", pista: "queso" },
{ palabra: "TIKTOK", pista: "videos" },
{ palabra: "ROBLOX", pista: "bloques" },
{ palabra: "FORTNITE", pista: "battle" },
{ palabra: "INSTAGRAM", pista: "fotos" },
{ palabra: "NETFLIX", pista: "series" },
{ palabra: "AMAZON", pista: "envio" },

{ palabra: "GOOGLE", pista: "buscador" },
{ palabra: "TESLA", pista: "electrico" },
{ palabra: "SPOTIFY", pista: "musica" },
{ palabra: "YOUTUBE", pista: "videos" },
{ palabra: "PLAYSTATION", pista: "consola" },
{ palabra: "XBOX", pista: "consola" },
{ palabra: "NINTENDO", pista: "mario" },
{ palabra: "WHATSAPP", pista: "mensajes" },
{ palabra: "TWITCH", pista: "directos" },
{ palabra: "DISCORD", pista: "chat" },

{ palabra: "IBUPROFENO", pista: "pastilla" },
{ palabra: "BICI", pista: "pedales" },
{ palabra: "PATINETE", pista: "ruedas" },
{ palabra: "MOCHILA", pista: "espalda" },
{ palabra: "COLONIA", pista: "olor" },
{ palabra: "CEPILLO", pista: "dientes" },
{ palabra: "PEINE", pista: "pelo" },
{ palabra: "CALCETIN", pista: "pie" },
{ palabra: "CHALECO", pista: "ropa" },
{ palabra: "GAFAS", pista: "cristales" },

{ palabra: "TOMATE", pista: "rojo" },
{ palabra: "HUEVO", pista: "pollo" },
{ palabra: "LECHUGA", pista: "verde" },
{ palabra: "ARROZ", pista: "grano" },
{ palabra: "NACHOS", pista: "mexico" },
{ palabra: "SUSHI", pista: "japon" },
{ palabra: "RAMEN", pista: "fideos" },
{ palabra: "CHOCOLATE", pista: "dulce" },
{ palabra: "BATIDO", pista: "leche" },
{ palabra: "ENERGETICA", pista: "lataverde" },

{ palabra: "LEON", pista: "melena" },
{ palabra: "CABALLO", pista: "crines" },
{ palabra: "ZORRO", pista: "astuto" },
{ palabra: "LOBO", pista: "manada" },
{ palabra: "PINGUINO", pista: "hielo" },
{ palabra: "DELFIN", pista: "inteligente" },
{ palabra: "GAVIOTA", pista: "playa" },
{ palabra: "ARAÑA", pista: "ocho" },
{ palabra: "RATON", pista: "pequeno" },
{ palabra: "CONEJO", pista: "orejas" },

{ palabra: "MESSI", pista: "zurdo" },
{ palabra: "MBAPPE", pista: "rapido" },
{ palabra: "NEYMAR", pista: "regates" },
{ palabra: "VINICIUS", pista: "extremo" },
{ palabra: "SUAREZ", pista: "uruguayo" },
{ palabra: "MODRIC", pista: "croata" },
{ palabra: "DEMBELE", pista: "regate" },
{ palabra: "GRIEZMANN", pista: "rosa" },
{ palabra: "KANE", pista: "ingles" },
{ palabra: "COURTOIS", pista: "portero" },

{ palabra: "MADRID", pista: "capital" },
{ palabra: "BARCELONA", pista: "ramblas" },
{ palabra: "VALENCIA", pista: "fallas" },
{ palabra: "PARIS", pista: "torre" },
{ palabra: "TOKIO", pista: "neones" },
{ palabra: "MIAMI", pista: "playa" },
{ palabra: "ROMA", pista: "coliseo" },
{ palabra: "SEVILLA", pista: "feria" },
{ palabra: "BERLIN", pista: "muro" },
{ palabra: "VENECIA", pista: "canales" },

{ palabra: "GOKU", pista: "kamehameha" },
{ palabra: "NARUTO", pista: "ninja" },
{ palabra: "LUFFY", pista: "pirata" },
{ palabra: "DEKU", pista: "heroe" },
{ palabra: "TANJIRO", pista: "demonios" },
{ palabra: "ZELDA", pista: "hyrule" },
{ palabra: "SONIC", pista: "rapido" },
{ palabra: "LARA CROFT", pista: "tumbas" },
{ palabra: "KRATOS", pista: "dioses" },
{ palabra: "PACMAN", pista: "fantasmas" },

{ palabra: "CASCO", pista: "proteccion" },
{ palabra: "ALMOHADA", pista: "sueno" },
{ palabra: "PARAGUAS", pista: "lluvia" },
{ palabra: "BATERIA", pista: "carga" },
{ palabra: "RELOJ", pista: "hora" },
{ palabra: "CARGADOR", pista: "cable" },
{ palabra: "TELEFONO", pista: "llamada" },
{ palabra: "MANDO", pista: "botones" },
{ palabra: "PORTATIL", pista: "teclado" },
{ palabra: "AURICULARES", pista: "musica" },

{ palabra: "BOMBA", pista: "explosion" },
{ palabra: "MOJITO", pista: "hierbabuena" },
{ palabra: "TEQUILA", pista: "mexico" },
{ palabra: "SANGRIA", pista: "verano" },
{ palabra: "HAMBURGUESA", pista: "carne" },
{ palabra: "PATATAS", pista: "fritas" },
{ palabra: "BRAVAS", pista: "salsa" },
{ palabra: "TORTILLA", pista: "huevo" },
{ palabra: "YOGUR", pista: "lacteo" },
{ palabra: "ENSALADA", pista: "verde" },

{ palabra: "ACEITUNA", pista: "aperitivo" },
{ palabra: "PIMIENTO", pista: "rojo" },
{ palabra: "ALMENDRA", pista: "fruto" },
{ palabra: "PIPAS", pista: "girasol" },
{ palabra: "ROSQUILLA", pista: "dulce" },
{ palabra: "DONA", pista: "glaseado" },
{ palabra: "TARTA", pista: "velas" },
{ palabra: "MAGDALENA", pista: "esponjoso" },
{ palabra: "BIZCOCHO", pista: "horno" },
{ palabra: "COLA", pista: "refresco" },

{ palabra: "KINDER", pista: "sorpresa" },
{ palabra: "HUESITOS", pista: "chocolate" },
{ palabra: "HARIBO", pista: "gominolas" },
{ palabra: "SNICKERS", pista: "cacahuete" },
{ palabra: "MILKA", pista: "morado" },
{ palabra: "PRINGLES", pista: "tubo" },
{ palabra: "RUFLES", pista: "onduladas" },
{ palabra: "DORITOS", pista: "triangulo" },
{ palabra: "LAYERS", pista: "patata" },
{ palabra: "FERRERO", pista: "navidad" },

{ palabra: "BAYERN", pista: "alemania" },
{ palabra: "CHELSEA", pista: "inglaterra" },
{ palabra: "ARSENAL", pista: "gunner" },
{ palabra: "MILAN", pista: "rosonero" },
{ palabra: "JUVENTUS", pista: "italia" },
{ palabra: "PORTO", pista: "portugal" },
{ palabra: "BENFICA", pista: "lisboa" },
{ palabra: "SEVILLA", pista: "nervion" },
{ palabra: "BETIS", pista: "verdiblanco" },
{ palabra: "VALLECAS", pista: "rayo" },

{ palabra: "MINUTO", pista: "sesenta" },
{ palabra: "HORA", pista: "tiempo" },
{ palabra: "CALENDARIO", pista: "dias" },
{ palabra: "SEMANA", pista: "siete" },
{ palabra: "MES", pista: "treinta" },
{ palabra: "ANIO", pista: "doce" },
{ palabra: "RELOJ", pista: "pulsera" },
{ palabra: "CRONOMETRO", pista: "segundos" },
{ palabra: "ALARMA", pista: "despertador" },
{ palabra: "COMPAS", pista: "circulo" },

{ palabra: "MASCARA", pista: "disfraz" },
{ palabra: "GUITARRA", pista: "cuerdas" },
{ palabra: "PIANO", pista: "teclas" },
{ palabra: "VIOLIN", pista: "arco" },
{ palabra: "BATERIA", pista: "tambores" },
{ palabra: "MICROFONO", pista: "voz" },
{ palabra: "ALTAVOZ", pista: "sonido" },
{ palabra: "RADIO", pista: "emisora" },
{ palabra: "CASCO", pista: "audio" },
{ palabra: "TROMPETA", pista: "metal" },

{ palabra: "SUPERMAN", pista: "kripton" },
{ palabra: "BATMAN", pista: "murcielago" },
{ palabra: "JOKER", pista: "villano" },
{ palabra: "HULK", pista: "verde" },
{ palabra: "THOR", pista: "martillo" },
{ palabra: "LOKI", pista: "travesura" },
{ palabra: "WANDA", pista: "caos" },
{ palabra: "STRANGE", pista: "magia" },
{ palabra: "SPIDERMAN", pista: "arania" },
{ palabra: "VISION", pista: "sintetico" },

{ palabra: "IBAI", pista: "velada" },
{ palabra: "GERARDOMG", pista: "tiktok" },
{ palabra: "NINJA", pista: "fortnite" },
{ palabra: "POKIMANE", pista: "stream" },
{ palabra: "XOKAS", pista: "gallego" },
{ palabra: "JUANSGUARNIZO", pista: "mexico" },
{ palabra: "GREFG", pista: "skin" },
{ palabra: "KUN", pista: "twitch" },
{ palabra: "AURON", pista: "humor" },
{ palabra: "KARMALAND", pista: "serie" },

{ palabra: "PERCHA", pista: "armario" },
{ palabra: "BOTELLA", pista: "liquido" },
{ palabra: "TERMO", pista: "caliente" },
{ palabra: "VASO", pista: "agua" },
{ palabra: "CUCHILLO", pista: "cortar" },
{ palabra: "TENEDOR", pista: "pinchar" },
{ palabra: "CUCHARA", pista: "sopa" },
{ palabra: "PLATO", pista: "comida" },
{ palabra: "SARTEN", pista: "freir" },
{ palabra: "HORNO", pista: "calor" },

{ palabra: "CANGREJO", pista: "pinzas" },
{ palabra: "ALMEJA", pista: "concha" },
{ palabra: "BOA", pista: "serpiente" },
{ palabra: "GAMBA", pista: "marisco" },
{ palabra: "CALAMAR", pista: "tentaculos" },
{ palabra: "MEDUSA", pista: "picadura" },
{ palabra: "CARPINCHO", pista: "roedor" },
{ palabra: "TUCAN", pista: "pico" },
{ palabra: "GUEPARDO", pista: "velocidad" },
{ palabra: "ORANGUTAN", pista: "selva" },

{ palabra: "FOGATA", pista: "fuego" },
{ palabra: "BARBACOA", pista: "brasas" },
{ palabra: "PICNIC", pista: "campo" },
{ palabra: "PICOTEO", pista: "tapas" },
{ palabra: "CATERING", pista: "banquete" },
{ palabra: "DESAYUNO", pista: "mañana" },
{ palabra: "MERIENDA", pista: "tarde" },
{ palabra: "BANDEJA", pista: "servir" },
{ palabra: "CUBERTERIA", pista: "tenedores" },
{ palabra: "COCINA", pista: "fuego" },

{ palabra: "YATE", pista: "lujo" },
{ palabra: "FURGONETA", pista: "carga" },
{ palabra: "MOTOCICLETA", pista: "casco" },
{ palabra: "PATIN", pista: "rodillos" },
{ palabra: "TRINEO", pista: "nieve" },
{ palabra: "GLOBO", pista: "aire" },
{ palabra: "CATAMARAN", pista: "vela" },
{ palabra: "BICICLETA ELECTRICA", pista: "motor" },
{ palabra: "AUTOBUS", pista: "parada" },
{ palabra: "CAMION", pista: "trailer" },

{ palabra: "MOCHILA", pista: "carga" },
{ palabra: "CARPETA", pista: "papeles" },
{ palabra: "CUADERNO", pista: "anillas" },
{ palabra: "SUBRAYADOR", pista: "fluor" },
{ palabra: "TIJERAS", pista: "cortar" },
{ palabra: "GRAPADORA", pista: "clips" },
{ palabra: "BOLIGRAFO", pista: "tinta" },
{ palabra: "ROTULADOR", pista: "color" },
{ palabra: "REGLA", pista: "medir" },
{ palabra: "CALCULADORA", pista: "numeros" },

{ palabra: "PANADERIA", pista: "hogaza" },
{ palabra: "PASTELERIA", pista: "dulces" },
{ palabra: "HELADERIA", pista: "helado" },
{ palabra: "CONFITERIA", pista: "golosinas" },
{ palabra: "CAFETERIA", pista: "cafe" },
{ palabra: "BODEGA", pista: "vino" },
{ palabra: "PARRILLA", pista: "carne" },
{ palabra: "RESTAURANTE", pista: "menu" },
{ palabra: "TERRAZA", pista: "sombra" },
{ palabra: "COMEDOR", pista: "mesa" },

{ palabra: "SERIE", pista: "capitulos" },
{ palabra: "DOCUMENTAL", pista: "real" },
{ palabra: "TRAILER", pista: "avance" },
{ palabra: "MARATON", pista: "largo" },
{ palabra: "TEMPORADA", pista: "episodios" },
{ palabra: "ANIME", pista: "japon" },
{ palabra: "REALITY", pista: "concursantes" },
{ palabra: "STANDUP", pista: "humor" },
{ palabra: "DRAMA", pista: "emocion" },
{ palabra: "COMEDIA", pista: "risa" },

{ palabra: "MANGA", pista: "viñetas" },
{ palabra: "NOVELA", pista: "capitulos" },
{ palabra: "ENCICLOPEDIA", pista: "consultar" },
{ palabra: "CUENTO", pista: "infantil" },
{ palabra: "POESIA", pista: "versos" },
{ palabra: "GUIA", pista: "turismo" },
{ palabra: "REVISTA", pista: "articulos" },
{ palabra: "MANUAL", pista: "instrucciones" },
{ palabra: "COMIC", pista: "historieta" },
{ palabra: "ATLAS", pista: "mapas" },

{ palabra: "YOGA", pista: "flexibilidad" },
{ palabra: "PILATES", pista: "equilibrio" },
{ palabra: "CROSSFIT", pista: "intenso" },
{ palabra: "ZUMBA", pista: "baile" },
{ palabra: "SPINNING", pista: "bicis" },
{ palabra: "BOXFIT", pista: "golpes" },
{ palabra: "KICKBOXING", pista: "patadas" },
{ palabra: "BALLET", pista: "danza" },
{ palabra: "SALSA", pista: "baile" },
{ palabra: "HIPHOP", pista: "urbano" },

{ palabra: "JIRAFA", pista: "altura" },
{ palabra: "AVESTRUZ", pista: "rapido" },
{ palabra: "COBAYA", pista: "roedor" },
{ palabra: "CAMALEON", pista: "color" },
{ palabra: "IGUANA", pista: "reptil" },
{ palabra: "KOALA", pista: "eucalipto" },
{ palabra: "LEOPARDO", pista: "manchas" },
{ palabra: "TAPIR", pista: "trompa" },
{ palabra: "GIBON", pista: "braqueo" },
{ palabra: "PAON REAL", pista: "plumas" },

{ palabra: "BREAKING BAD", pista: "quimica" },
{ palabra: "STRANGER THINGS", pista: "demogorgon" },
{ palabra: "THE WITCHER", pista: "brujo" },
{ palabra: "THE BOYS", pista: "superheroes" },
{ palabra: "GAME OF THRONES", pista: "trono" },
{ palabra: "THE OFFICE", pista: "oficina" },
{ palabra: "PEAKY BLINDERS", pista: "gorras" },
{ palabra: "VIKINGS", pista: "nórdicos" },
{ palabra: "SHERLOCK", pista: "detective" },
{ palabra: "HOUSE", pista: "medico" },

{ palabra: "EUPHORIA", pista: "instituto" },
{ palabra: "THE WALKING DEAD", pista: "zombies" },
{ palabra: "NARCOS", pista: "cartel" },
{ palabra: "ELITE", pista: "colegio" },
{ palabra: "LA CASA DE PAPEL", pista: "atraco" },
{ palabra: "MERLINA", pista: "negro" },
{ palabra: "LUCIFER", pista: "diablo" },
{ palabra: "YOU", pista: "obsesion" },
{ palabra: "RIVERDALE", pista: "misterio" },
{ palabra: "DARK", pista: "tiempo" },

{ palabra: "MODERN FAMILY", pista: "familia" },
{ palabra: "FRIENDS", pista: "cafe" },
{ palabra: "HOW I MET YOUR MOTHER", pista: "barney" },
{ palabra: "BIG BANG THEORY", pista: "cientificos" },
{ palabra: "BROOKLYN 99", pista: "policia" },
{ palabra: "ARROW", pista: "flechas" },
{ palabra: "FLASH", pista: "velocidad" },
{ palabra: "SUPERNATURAL", pista: "demonios" },
{ palabra: "THE 100", pista: "supervivencia" },
{ palabra: "LOST", pista: "isla" },

{ palabra: "POSE", pista: "baile" },
{ palabra: "THE MANDALORIAN", pista: "grogu" },
{ palabra: "LOKI", pista: "dios" },
{ palabra: "MOON KNIGHT", pista: "traje" },
{ palabra: "DAREDEVIL", pista: "abogado" },
{ palabra: "JESSICA JONES", pista: "detective" },
{ palabra: "THE CROWN", pista: "realeza" },
{ palabra: "SUITS", pista: "abogados" },
{ palabra: "BETTER CALL SAUL", pista: "legal" },
{ palabra: "PRISON BREAK", pista: "fuga" },

{ palabra: "BRIDGERTON", pista: "época" },
{ palabra: "THIS IS US", pista: "familia" },
{ palabra: "OUTER BANKS", pista: "tesoro" },
{ palabra: "13 REASONS WHY", pista: "cintas" },
{ palabra: "ANNE WITH AN E", pista: "pelirroja" },
{ palabra: "WANDAVISION", pista: "magia" },
{ palabra: "ARCADIA", pista: "fantasia" },
{ palabra: "THE LAST OF US", pista: "cordyceps" },
{ palabra: "SQUID GAME", pista: "juegos" },
{ palabra: "ONE PIECE", pista: "piratas" },

{ palabra: "TITANIC", pista: "barco" },
{ palabra: "AVATAR", pista: "azules" },
{ palabra: "INCEPTION", pista: "sueños" },
{ palabra: "INTERSTELLAR", pista: "espacio" },
{ palabra: "JOKER", pista: "payaso" },
{ palabra: "FROZEN", pista: "hielo" },
{ palabra: "TOY STORY", pista: "juguetes" },
{ palabra: "HARRY POTTER", pista: "magia" },
{ palabra: "STAR WARS", pista: "galaxia" },
{ palabra: "EL REY LEON", pista: "sabana" },

{ palabra: "SPIDERMAN", pista: "telaraña" },
{ palabra: "BATMAN", pista: "murciélago" },
{ palabra: "IRON MAN", pista: "armadura" },
{ palabra: "SUPERMAN", pista: "kripton" },
{ palabra: "LOS VENGADORES", pista: "heroes" },

{ palabra: "PIRATAS DEL CARIBE", pista: "barcos" },
{ palabra: "JURASSIC PARK", pista: "dinosaurios" },
{ palabra: "MATRIX", pista: "pastilla" },
{ palabra: "ROCKY", pista: "boxeo" },
{ palabra: "TERMINATOR", pista: "robot" },

{ palabra: "LOS INCREIBLES", pista: "familia" },
{ palabra: "LOS MINIONS", pista: "amarillos" },
{ palabra: "BUSCANDO A NEMO", pista: "peces" },
{ palabra: "SHREK", pista: "ogro" },
{ palabra: "KUNG FU PANDA", pista: "panda" },

{ palabra: "UP", pista: "globos" },
{ palabra: "COCO", pista: "mexico" },
{ palabra: "ENCANTO", pista: "familia" },
{ palabra: "SOUL", pista: "jazz" },
{ palabra: "INSIDE OUT", pista: "emociones" },

{ palabra: "FAST AND FURIOUS", pista: "coches" },
{ palabra: "MISIÓN IMPOSIBLE", pista: "espia" },
{ palabra: "007", pista: "agente" },
{ palabra: "JOHN WICK", pista: "venganza" },
{ palabra: "TOP GUN", pista: "aviones" },

{ palabra: "GLADIATOR", pista: "coliseo" },
{ palabra: "TROY", pista: "helenos" },
{ palabra: "BRAVEHEART", pista: "escocia" },
{ palabra: "300", pista: "esparta" },
{ palabra: "EL HOBBIT", pista: "anillo" },

{ palabra: "ANABELLE", pista: "muñeca" },
{ palabra: "EL CONJURO", pista: "demonio" },
{ palabra: "IT", pista: "payaso" },
{ palabra: "SAW", pista: "juego" },
{ palabra: "PARANORMAL ACTIVITY", pista: "espiritu" },

{ palabra: "LA LA LAND", pista: "musical" },
{ palabra: "EL GRAN SHOWMAN", pista: "circo" },
{ palabra: "BOHEMIAN RHAPSODY", pista: "queen" },
{ palabra: "MAMMA MIA", pista: "abba" },
{ palabra: "HERCULES", pista: "mitologia" }

];

  let numPlayers = 1;
  let numImpostors = 1;
  let roles = []; // "inocente" o "impostor"
  let palabraInocenteActual = "???";
  let pistaImpostorActual = "???";

  function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }

  function elegirPalabraYpista() {
    const i = Math.floor(Math.random() * ENTRADAS.length);
    palabraInocenteActual = ENTRADAS[i].palabra;
    pistaImpostorActual = ENTRADAS[i].pista;
  }

  function generarRoles() {
    roles = new Array(numPlayers).fill("inocente");
    const indices = [...Array(numPlayers).keys()];
    shuffleArray(indices);
    for (let i = 0; i < numImpostors && i < numPlayers; i++) {
      roles[indices[i]] = "impostor";
    }
  }

  function crearBotonesJugadores() {
    playersContainer.innerHTML = "";
    for (let i = 0; i < numPlayers; i++) {
      const btn = document.createElement("button");
      btn.className = "player-btn";
      btn.textContent = "Jugador " + (i + 1);
      btn.addEventListener("click", () => {
        mostrarInfoJugador(i);
      });
      playersContainer.appendChild(btn);
    }
  }

  function mostrarInfoJugador(index) {
    const rol = roles[index];
    modalTitle.textContent = "Jugador " + (index + 1);
    modalRole.textContent = rol === "impostor" ? "Impostor" : "Inocente";

    if (rol === "impostor") {
      modalSecondLabel.textContent = "Pista:";
      modalWord.textContent = pistaImpostorActual;
    } else {
      modalSecondLabel.textContent = "Palabra:";
      modalWord.textContent = palabraInocenteActual;
    }

    roleModal.classList.remove("hidden");
  }

  // --- eventos ---

  playersRange.addEventListener("input", () => {
    numPlayers = parseInt(playersRange.value, 10);
    playersCount.textContent = numPlayers;
  });

  btnAceptarJugadores.addEventListener("click", () => {
    screenPlayers.classList.add("hidden");
    screenImpostors.classList.remove("hidden");
  });

  btnVolverPlayers.addEventListener("click", () => {
    window.location.reload();
  });

  impostorsRange.addEventListener("input", () => {
    numImpostors = parseInt(impostorsRange.value, 10);
    impostorsCount.textContent = numImpostors;
  });

  btnAceptarImpostores.addEventListener("click", () => {
    numImpostors = parseInt(impostorsRange.value, 10);

    elegirPalabraYpista();
    generarRoles();
    crearBotonesJugadores();

    screenImpostors.classList.add("hidden");
    screenGame.classList.remove("hidden");
  });

  btnVolverImpostors.addEventListener("click", () => {
    screenImpostors.classList.add("hidden");
    screenPlayers.classList.remove("hidden");
  });

  btnVolverGame.addEventListener("click", () => {
    screenGame.classList.add("hidden");
    screenImpostors.classList.remove("hidden");
  });

  btnNuevaRonda.addEventListener("click", () => {
    elegirPalabraYpista();
    generarRoles();
    roleModal.classList.add("hidden");
  });

  modalClose.addEventListener("click", () => {
    roleModal.classList.add("hidden");
  });

  playersCount.textContent = playersRange.value;
  impostorsCount.textContent = impostorsRange.value;
});

