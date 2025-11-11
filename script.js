document.addEventListener("DOMContentLoaded", function () {
  // --- Busca ---
  const formBusca = document.querySelector("form[role='search']");
  const inputBusca = formBusca ? formBusca.querySelector("input[type='search']") : null;
  const cards = document.querySelectorAll(".card");

  // Função para remover acentos / diacríticos
  function normalizeText(t) {
    return t
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") // remove diacríticos
      .trim();
  }

  const paginasProdutos = {
    "violãoks": "violaoKS.html",
    "violãomgs": "violaoMGS.html",
    "violãotos": "violaoTOS.html",
    "violãows": "violaoWS.html",
    "violãord": "violaoRD.html",
    "violãobl": "violaoBL.html",
    "violãogr": "violaoGR.html",
    "banjo": "banjo.html",
    "bassgr": "bassGW.html",
    "basspp": "bassPP.html",
    "bassbl": "bassBL.html",
    "bassrd": "bassRD.html",
    "basswh": "bassWH.html",
    "basssb": "bassSB.html",
    "basspk": "bassPK.html",
    "bassbk": "bassBK.html",
    "violino concert": "violino.html",
    "cello mozart": "cello.html",
    "clarinete": "clarinete.html",
    "viola de arco": "viola.html",
    "flauta transversal": "flauta.html",
    "trompete": "trompete.html",
    "oboé": "oboe.html",
    "sax alto": "sax.html"
  };

  // cria mensagem de feedback (apenas se ainda não existir)
  let msg = document.getElementById("msg-busca-feedback");
  if (!msg) {
    msg = document.createElement("p");
    msg.id = "msg-busca-feedback";
    msg.style.color = "white";
    msg.style.textAlign = "center";
    msg.style.marginTop = "20px";
    document.body.appendChild(msg);
  }

  function mostrarMensagem(texto) {
    msg.textContent = texto;
  }

  if (formBusca && inputBusca) {
    formBusca.addEventListener("submit", function (e) {
      e.preventDefault();
      const termo = normalizeText(inputBusca.value || "");
      if (termo === "") {
        mostrarMensagem("Digite o nome de um produto.");
        return;
      }

      // procurar correspondência: tentamos match direto e também com normalização das keys
      // normalizamos as chaves do mapeamento ao comparar
      let encontrado = null;
      for (const key in paginasProdutos) {
        if (normalizeText(key) === termo) {
          encontrado = paginasProdutos[key];
          break;
        }
      }

      if (encontrado) {
        window.location.href = encontrado;
      } else {
        mostrarMensagem("Produto não encontrado.");
      }
    });
  }

  // quando clicar num card, preenche o input de busca
  if (cards && inputBusca) {
    cards.forEach(card => {
      card.addEventListener("click", () => {
        const titulo = card.querySelector(".card-title");
        if (titulo) inputBusca.value = titulo.textContent.trim();
      });
    });
  }

  // --- Formulário de contato (opcional na página) ---
  const formContato = document.getElementById("formContato"); // pode não existir
  if (formContato) {
    const campos = formContato.querySelectorAll("input, textarea");
    const msgSucesso = document.getElementById("msgSucesso");

    formContato.addEventListener("submit", function (e) {
      e.preventDefault();
      let valido = true;

      campos.forEach(campo => {
        if (campo.value.trim() === "") {
          campo.style.border = "2px solid red";
          valido = false;
        } else {
          campo.style.border = "2px solid green";
        }
      });

      if (valido) {
        if (msgSucesso) msgSucesso.style.display = "block";
        formContato.reset();
        campos.forEach(campo => (campo.style.border = "1px solid #ccc"));
      } else {
        if (msgSucesso) msgSucesso.style.display = "none";
        alert("⚠️ Por favor, preencha todos os campos obrigatórios!");
      }
    });
  }

  // --- Alto contraste + troca de logo ---
  const btnContraste = document.getElementById("btn-contraste");
  const logo = document.getElementById("logo-site");

  // guarda src original e alt-contraste (se existir)
  const originalLogoSrc = logo ? logo.getAttribute("src") : null;
  const altLogoSrc = logo ? logo.getAttribute("data-alt-src") : null;

  if (btnContraste) {
    btnContraste.addEventListener("click", function () {
      const body = document.body;
      const ativado = body.classList.toggle("alto-contraste");

      // trocar logo (se tiver data-alt-src)
      if (logo && altLogoSrc) {
        logo.setAttribute("src", ativado ? altLogoSrc : originalLogoSrc);
      }

      // opcional: atualizar texto do botão para indicar estado
      btnContraste.textContent = ativado ? "Contraste: ON" : "Contraste";
    });
  }
});
