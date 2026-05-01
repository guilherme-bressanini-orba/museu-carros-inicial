const carros = [
  { id:"buick-1949", nome:"Buick 1949", ano:"1949", cor:"Amarelo", placa:"SXX4B49", frota:"10-MIAMI", local:"Gramado", imagem:"imagens/buick-1949.png" },
  { id:"cadillac-1951", nome:"Cadillac 1951", ano:"1951", cor:"Rosa", placa:"AYY1951", frota:"01-REX", local:"Gramado", imagem:"imagens/cadillac-1951.png" },
  { id:"cadillac-1955", nome:"Cadillac 1955", ano:"1955", cor:"Vermelha", placa:"GVQ1955", frota:"01-REX", local:"Gramado", imagem:"imagens/cadillac-1955.png" },
  { id:"cadillac-1956", nome:"Cadillac 1956", ano:"1956", cor:"Branca", placa:"GVQ1956", frota:"01-REX", local:"Gramado", imagem:"imagens/cadillac-1956.png" },
  { id:"cadillac-brougham-1957", nome:"Cadillac Brougham 1957", ano:"1957", cor:"Verde", placa:"AOQ0057", frota:"10-MIAMI", local:"Gramado", imagem:"imagens/cadillac-brougham-1957.png" },
  { id:"cadillac-cabriolet-1930", nome:"Cadillac Cabriolet 1930", ano:"1930", cor:"Vermelha", placa:"GVQ1930", frota:"18-ROSI", local:"Gramado", imagem:"imagens/cadillac-cabriolet-1930.png" },
  { id:"cadillac-convertible-1941", nome:"Cadillac Convertible 1941", ano:"1941", cor:"Vermelha", placa:"AYY1941", frota:"01-REX", local:"Gramado", imagem:"imagens/cadillac-convertible-1941.png" },
  { id:"cadillac-deville-1959", nome:"Cadillac DeVille 1959", ano:"1959", cor:"Azul", placa:"HBX1959", frota:"01-REX", local:"Gramado", imagem:"imagens/cadillac-deville-1959.png" },
  { id:"cadillac-deville-1965", nome:"Cadillac DeVille 1965", ano:"1965", cor:"Azul", placa:"GZL1965", frota:"01-REX", local:"Gramado", imagem:"imagens/cadillac-deville-1965.png" },
  { id:"cadillac-eldorado-1958", nome:"Cadillac Eldorado 1958", ano:"1958", cor:"Preta", placa:"QIO5823", frota:"10-MIAMI", local:"Gramado", imagem:"imagens/cadillac-eldorado-1958.png" },

  { id:"cadillac-eldorado-biarritz-1957", nome:"Cadillac Eldorado Biarritz 1957", ano:"1957", cor:"Rosa", placa:"EJW1957", frota:"01-REX", local:"Gramado", imagem:"imagens/cadillac-eldorado-biarritz-1957.png" },
  { id:"cadillac-eldorado-convertible-1953", nome:"Cadillac Eldorado Convertible 1953", ano:"1953", cor:"Azul", placa:"QIZ5362", frota:"19-LF", local:"Gramado", imagem:"imagens/cadillac-eldorado-convertible-1953.png" },
  { id:"cadillac-eldorado-convertible-1955", nome:"Cadillac Eldorado Convertible 1955", ano:"1955", cor:"Laranja", placa:"RHA0A55", frota:"19-LF", local:"Gramado", imagem:"imagens/cadillac-eldorado-convertible-1955.png" },
  { id:"cadillac-eldorado-convertible-1957", nome:"Cadillac Eldorado Convertible 1957", ano:"1957", cor:"Vermelha", placa:"BDD1J72", frota:"19-LF", local:"Gramado", imagem:"imagens/cadillac-eldorado-convertible-1957.png" },
  { id:"cadillac-eldorado-coupe-1967", nome:"Cadillac Eldorado Coupe 1967", ano:"1967", cor:"Dourado", placa:"SXX1C67", frota:"10-MIAMI", local:"Gramado", imagem:"imagens/cadillac-eldorado-coupe-1967.png" },
  { id:"cadillac-eldorado-coupe-1968", nome:"Cadillac Eldorado Coupe 1968", ano:"1968", cor:"Dourado", placa:"HDE1968", frota:"01-REX", local:"Gramado", imagem:"imagens/cadillac-eldorado-coupe-1968.png" },
  { id:"cadillac-v12-1932", nome:"Cadillac V12 1932", ano:"1932", cor:"Preta", placa:"AUY0032", frota:"10-MIAMI", local:"Gramado", imagem:"imagens/cadillac-v12-1932.png" },
  { id:"chevrolet-bel-air-convertible-1957", nome:"Chevrolet Bel Air Convertible 1957", ano:"1957", cor:"Vermelha", placa:"LYB2754", frota:"01-REX", local:"Gramado", imagem:"imagens/chevrolet-bel-air-convertible-1957.png" },
  { id:"chrysler-new-yorker-1953", nome:"Chrysler New Yorker 1953", ano:"1953", cor:"Laranja", placa:"FWZ1953", frota:"10-MIAMI", local:"Gramado", imagem:"imagens/chrysler-new-yorker-1953.png" },
  { id:"ford-skyline-1958", nome:"Ford Skyline 1958", ano:"1958", cor:"Azul / Branco", placa:"BNG0584", frota:"10-MIAMI", local:"Gramado", imagem:"imagens/ford-skyline-1958.png" },

  { id:"ford-thunderbird-convertible-1957", nome:"Ford Thunderbird Convertible 1957", ano:"1957", cor:"Branca", placa:"FTB0057", frota:"01-REX", local:"Gramado", imagem:"imagens/ford-thunderbird-convertible-1957.png" },
  { id:"jaguar-1949", nome:"Jaguar 1949", ano:"1949", cor:"Preta", placa:"CPB1949", frota:"01-REX", local:"Gramado", imagem:"imagens/jaguar-1949.png" },
  { id:"lincoln-1990", nome:"Lincoln 1990", ano:"1990", cor:"Azul", placa:"LYO4600", frota:"01-REX", local:"Gramado", imagem:"imagens/lincoln-1990.png" },
  { id:"lincoln-continental-1956", nome:"Lincoln Continental 1956", ano:"1956", cor:"Azul", placa:"AUC0056", frota:"10-MIAMI", local:"Gramado", imagem:"imagens/lincoln-continental-1956.png" },
  { id:"lincoln-continental-mark-1979", nome:"Lincoln Continental Mark 1979", ano:"1979", cor:"Bege", placa:"FKD1979", frota:"01-REX", local:"Gramado", imagem:"imagens/lincoln-continental-mark-1979.png" },
  { id:"lincoln-premiere-1959", nome:"Lincoln Premiere 1959", ano:"1959", cor:"Cinza", placa:"AYH1959", frota:"01-REX", local:"Gramado", imagem:"imagens/lincoln-premiere-1959.png" },
  { id:"lincoln-premiere-convertible-1957", nome:"Lincoln Premiere Convertible 1957", ano:"1957", cor:"Preta", placa:"HOB1J57", frota:"10-MIAMI", local:"Gramado", imagem:"imagens/lincoln-premiere-convertible-1957.png" },
  { id:"mercury-convertible-1957", nome:"Mercury Convertible 1957", ano:"1957", cor:"Verde", placa:"MIL1J57", frota:"10-MIAMI", local:"Gramado", imagem:"imagens/mercury-convertible-1957.png" },
  { id:"rolls-royce-1961", nome:"Rolls Royce 1961", ano:"1961", cor:"Cinza", placa:"CJM0520", frota:"01-REX", local:"Gramado", imagem:"imagens/rolls-royce-1961.png" },
  { id:"romi-isetta-1957", nome:"Romi Isetta 1957", ano:"1957", cor:"Vermelha", placa:"DEW7368", frota:"01-REX", local:"Gramado", imagem:"imagens/romi-isetta-1957.png" }
];

function textos(lang) {
  if (lang === "en") {
    return {
      historia: "Brand History",
      video: "Curiosity Video",
      galeria: "Images / 360° Model",
      info: "Technical Information",
      voltar: "Back",
      emBreve: "Realistic 1-minute AI video coming soon.",
      imagensBreve: "Vehicle images or interactive 360° model coming soon.",
      ano: "Year",
      cor: "Color",
      placa: "Plate",
      frota: "Fleet",
      local: "Location"
    };
  }

  if (lang === "es") {
    return {
      historia: "Historia de la marca",
      video: "Video de curiosidades",
      galeria: "Imágenes / Modelo 360°",
      info: "Información técnica",
      voltar: "Volver",
      emBreve: "Video realista de IA de 1 minuto próximamente.",
      imagensBreve: "Imágenes del vehículo o modelo 360° interactivo próximamente.",
      ano: "Año",
      cor: "Color",
      placa: "Placa",
      frota: "Flota",
      local: "Ubicación"
    };
  }

  return {
    historia: "História da Marca",
    video: "Vídeo de Curiosidades",
    galeria: "Imagens / Modelo 360°",
    info: "Informações Técnicas",
    voltar: "Voltar",
    emBreve: "Vídeo realista de IA de 1 minuto em breve.",
    imagensBreve: "Imagens do veículo ou modelo 360° interativo em breve.",
    ano: "Ano",
    cor: "Cor",
    placa: "Placa",
    frota: "Frota",
    local: "Local"
  };
}

function historiaMarca(nome, lang) {
  const marca = nome.split(" ")[0];

  const historias = {
    pt: `A marca ${marca} ocupa um espaço importante na história dos automóveis clássicos, representando uma época em que design, presença e personalidade eram tão importantes quanto desempenho e tecnologia. Seus modelos antigos carregam elementos visuais marcantes, como carrocerias longas, detalhes cromados, interiores sofisticados e proporções que se tornaram símbolos de elegância automotiva.

Durante o século XX, marcas como ${marca} ajudaram a construir a identidade dos carros de luxo, passeio e exposição. Cada veículo preservado em um museu não é apenas uma máquina antiga, mas também um registro cultural de sua época, revelando hábitos, estilos de vida e avanços da indústria automobilística.

No contexto de um museu digital, conhecer a história da marca ajuda o visitante a entender por que esses veículos continuam despertando admiração. Eles representam memória, engenharia, arte e nostalgia, conectando o passado da indústria automotiva com novas formas de experiência interativa.`,

    en: `${marca} holds an important place in classic automobile history, representing an era when design, presence, and personality were as important as performance and technology. Its older models often feature distinctive visual elements such as long bodies, chrome details, refined interiors, and proportions that became symbols of automotive elegance.

Throughout the 20th century, brands like ${marca} helped shape the identity of luxury, touring, and exhibition cars. Each preserved vehicle is not only an old machine, but also a cultural record of its time, revealing habits, lifestyles, and advances in the automobile industry.

In a digital museum experience, learning about the brand helps visitors understand why these vehicles continue to inspire admiration. They represent memory, engineering, art, and nostalgia, connecting the past of the automotive world with new interactive ways of exploration.`,

    es: `${marca} ocupa un lugar importante en la historia de los automóviles clásicos, representando una época en la que el diseño, la presencia y la personalidad eran tan importantes como el rendimiento y la tecnología. Sus modelos antiguos suelen presentar elementos visuales marcantes, como carrocerías largas, detalles cromados, interiores refinados y proporciones que se convirtieron en símbolos de elegancia automotriz.

Durante el siglo XX, marcas como ${marca} ayudaron a construir la identidad de los autos de lujo, paseo y exhibición. Cada vehículo preservado no es solo una máquina antigua, sino también un registro cultural de su tiempo, mostrando hábitos, estilos de vida y avances de la industria automotriz.

En un museo digital, conocer la historia de la marca ayuda al visitante a entender por qué estos vehículos siguen despertando admiración. Representan memoria, ingeniería, arte y nostalgia, conectando el pasado del mundo automotor con nuevas formas interactivas de exploración.`
  };

  return historias[lang] || historias.pt;
}

function carregarGaleria(lang) {
  const gallery = document.getElementById("gallery");
  gallery.innerHTML = "";

  carros.forEach(carro => {
    const item = document.createElement("a");
    item.className = "car-card";
    item.href = `carro.html?id=${carro.id}&lang=${lang}`;

    item.innerHTML = `
      <img src="${carro.imagem}" alt="${carro.nome}">
      <p>${carro.nome}</p>
    `;

    gallery.appendChild(item);
  });
}

function carregarCarro() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const lang = params.get("lang") || "pt";

  const carro = carros.find(c => c.id === id);
  const page = document.getElementById("carPage");
  const t = textos(lang);

  if (!carro) {
    page.innerHTML = "<h1>Carro não encontrado</h1>";
    return;
  }

  const paginaVoltar = lang === "en" ? "ingles.html" : lang === "es" ? "espanhol.html" : "portugues.html";

  page.innerHTML = `
    <a class="back" href="${paginaVoltar}">← ${t.voltar}</a>

    <h1>${carro.nome}</h1>

    <img class="car-main-img" src="${carro.imagem}" alt="${carro.nome}">

    <details open>
      <summary>${t.historia}</summary>
      <p>${historiaMarca(carro.nome, lang)}</p>
    </details>

    <details>
      <summary>${t.video}</summary>
      <div class="video-box">
        🎬 ${t.emBreve}
      </div>
    </details>

    <details>
      <summary>${t.galeria}</summary>
      <div class="video-box">
        📸 ${t.imagensBreve}
      </div>
    </details>

    <section class="info">
      <h2>${t.info}</h2>
      <p><b>${t.ano}:</b> ${carro.ano}</p>
      <p><b>${t.cor}:</b> ${carro.cor}</p>
      <p><b>${t.placa}:</b> ${carro.placa}</p>
      <p><b>${t.frota}:</b> ${carro.frota}</p>
      <p><b>${t.local}:</b> ${carro.local}</p>
    </section>
  `;
}