(function(){
  var steps=[
    ["Soltar","Pulsa el botón del cargador para soltarlo de la empuñadura."],
    ["Sacar","Con la otra mano, saca el cargador vacío y apártalo."],
    ["Coger","Toma un cargador nuevo de tu cinturón o chaleco."],
    ["Insertar","Mete el cargador nuevo en el arma hasta que encaje."],
    ["Montar","Tira de la palanca de montar para dejar el arma lista."]
  ];
  var box=document.getElementById("steps"),txt=document.getElementById("stepText");
  function pick(i){
    var bs=box.children;
    for(var k=0;k<bs.length;k++)bs[k].setAttribute("aria-pressed",k===i?"true":"false");
    txt.textContent=(i+1)+". "+steps[i][0]+": "+steps[i][1];
  }
  steps.forEach(function(s,i){
    var b=document.createElement("button");b.type="button";b.textContent=(i+1)+". "+s[0];
    b.onclick=function(){pick(i)};box.appendChild(b);
  });
  pick(0);

  var w=ARMAS;
  var ranges=["Todas","Corta","Media","Larga"],cur="Todas";
  var f=document.getElementById("filters"),g=document.getElementById("weapons");
  function draw(){
    var bs=f.children;
    for(var k=0;k<bs.length;k++)bs[k].setAttribute("aria-pressed",ranges[k]===cur?"true":"false");
    g.innerHTML="";
    w.filter(function(x){return cur==="Todas"||x[1]===cur}).forEach(function(x){
      var d=document.createElement("div");d.className="card";
      var t=document.createElement("span");t.className="tag";t.textContent="Distancia "+x[1].toLowerCase();
      var h=document.createElement("h3");h.textContent=x[0];
      var p=document.createElement("p");p.textContent=x[2];
      d.appendChild(t);d.appendChild(h);d.appendChild(p);g.appendChild(d);
    });
  }
  ranges.forEach(function(r){
    var b=document.createElement("button");b.type="button";b.textContent=r;
    b.onclick=function(){cur=r;draw()};f.appendChild(b);
  });
  draw();

  function pintarJugadores(lista,id){
    var c=document.getElementById(id);c.innerHTML="";
    lista.forEach(function(j){
      var d=document.createElement("div");d.className="card jugador";
      var a;
      if(j.foto){a=document.createElement("img");a.src=j.foto;a.alt="Foto de "+j.alias;}
      else{a=document.createElement("div");a.textContent=j.alias.charAt(0).toUpperCase();a.setAttribute("aria-hidden","true");}
      a.className="avatar";
      var h=document.createElement("h3");h.textContent=j.alias;
      var r=document.createElement("span");r.className="tag";r.textContent=j.rol;
      var y=document.createElement("p");y.className="periodo";y.textContent=j.periodo;
      var f=document.createElement("p");f.textContent=j.frase;
      [a,h,r,y,f].forEach(function(e){d.appendChild(e)});
      c.appendChild(d);
    });
  }
  pintarJugadores(JUGADORES.actuales,"actuales");
  pintarJugadores(JUGADORES.veteranos,"veteranos");
})();
