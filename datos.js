// ARMAS: [nombre, distancia ("Corta" | "Media" | "Larga"), descripción]
var ARMAS=[
  ["Pistolas","Corta","Arma secundaria de respaldo: rápida de sacar cuando te quedas sin munición."],
  ["Subfusiles","Corta","Ideales para interiores y esquinas cerradas, con movilidad alta."],
  ["Escopetas","Corta","Muy eficaces a poca distancia; pierden valor al alejarse."],
  ["Fusiles de asalto","Media","La opción equilibrada para empezar: sirven en casi cualquier situación."],
  ["Ametralladoras ligeras","Media","Mucho volumen de fuego para mantener posiciones y cubrir al equipo."],
  ["Fusiles de precisión","Larga","Exigen paciencia y buena puntería; dominan líneas de visión largas."]
];

// JUGADORES: copia un bloque {...} para añadir a alguien. "foto" es opcional
// (ruta de una imagen, por ejemplo "img/alias.jpg"); sin foto se muestra la inicial.
var JUGADORES={
  actuales:[
    {alias:"Alias 1",rol:"Rol del jugador",periodo:"Desde 2025",frase:"Una frase o descripción corta.",foto:""},
    {alias:"Alias 2",rol:"Rol del jugador",periodo:"Desde 2025",frase:"Una frase o descripción corta.",foto:""},
    {alias:"Alias 3",rol:"Rol del jugador",periodo:"Desde 2026",frase:"Una frase o descripción corta.",foto:""}
  ],
  veteranos:[
    {alias:"Veterano 1",rol:"Rol del jugador",periodo:"2023 – 2025",frase:"Su mejor recuerdo en la agrupación.",foto:""},
    {alias:"Veterano 2",rol:"Rol del jugador",periodo:"2022 – 2024",frase:"Su mejor recuerdo en la agrupación.",foto:""}
  ]
};
