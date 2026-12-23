// Assinatura oculta de Walison — só aparece no console do navegador (F12)
console.log("Site feito por Walison Henriques Silva - 2026");
console.log("https://walison232henriques-cyber.github.io/site-livros/");

// ============================================================
// LOGIN DO ADMINISTRADOR — FIREBASE AUTH (e-mail e senha)
// ------------------------------------------------------------
// A senha NÃO fica mais no código. O login é feito com uma
// conta criada no Firebase, e só quem tem essa conta consegue
// cadastrar ou apagar livros.
// PARA ATIVAR (só precisa fazer 1 vez, no console do Firebase):
// 1. No projeto "minhas-vendas", vá em Build > Authentication
//    > Começar > método "E-mail/senha" > Ativar > Salvar.
// 2. Em Authentication > Usuários > Adicionar usuário, crie
//    o e-mail e a senha do administrador. Não escreva essa
//    senha no chat nem no código — ela fica só no Firebase.
// 3. Em Build > Firestore Database > Regras, cole isto e publique:
//    rules_version = '2';
//    service cloud.firestore {
//      match /databases/{database}/documents {
//        match /livros/{livro} {
//          allow read: if true;
//          allow write: if request.auth != null;
//        }
//      }
//    }
//    Assim, qualquer visitante pode LER os livros, mas só
//    quem estiver logado consegue ESCREVER (cadastrar/apagar).
// ============================================================

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAN8jM6CJgV52SpJuzl1Pw-2EifgAu6-M8",
  authDomain: "minhas-vendas-668ae.firebaseapp.com",
  projectId: "minhas-vendas-668ae",
  storageBucket: "minhas-vendas-668ae.firebasestorage.app",
  messagingSenderId: "72175547279",
  appId: "1:72175547279:web:a1b1444e16da7769dad1fa",
  measurementId: "G-L1PGSH53KR"
};

// A senha do administrador NÃO fica mais neste arquivo.
// O login é feito com e-mail e senha criados no Firebase Auth.
const CHAVE_LIVROS_ADMIN = "livros_personalizados";

const bancoAtivo = FIREBASE_CONFIG.apiKey !== "COLE_AQUI_O_APIKEY"
  && typeof firebase !== "undefined";

let db = null;
let auth = null;
if (bancoAtivo) {
  firebase.initializeApp(FIREBASE_CONFIG);
  db = firebase.firestore();
  auth = firebase.auth();
}

const livros = [
  {
    titulo: "Remédio Sem Mistério",
    capa: "capa.jpg",
    tag: "",
    descricao: "Guia ilustrado sobre interações medicamentosas: o que pode e o que não pode misturar — antes da primeira dose!",
    detalhes: "",
    opcoes: [
      { grupo: "Na Hotmart", tipo: "E-book", detalhe: "Leitura imediata no celular, tablet ou computador", preco: "R$ 14,90", link: "https://go.hotmart.com/R108841067H", destaque: true },
      { grupo: "Na Hotmart", tipo: "Livro impresso", detalhe: "Versão física vendida pela Hotmart", preco: "", link: "https://go.hotmart.com/G108846162R", destaque: false },
      { grupo: "No Clube de Autores", tipo: "Livro impresso", detalhe: "Brochura com orelhas, A5, miolo colorido", preco: "R$ 101,85", link: "https://clubedeautores.com.br/livro/remedio-sem-misterio", destaque: false },
      { grupo: "No Clube de Autores", tipo: "E-book", detalhe: "Mesma loja, versão digital", preco: "R$ 36,92", link: "https://clubedeautores.com.br/livro/remedio-sem-misterio", destaque: false }
    ]
  },
  {
    titulo: "Interações Medicamentosas na Prática",
    capa: "capa-interacoes.jpg",
    tag: "Edição para profissionais e estudantes de saúde",
    descricao: "Mecanismo, gravidade e manejo das interações dos medicamentos mais usados no Brasil — direto ao ponto, em texto corrido, fichas e tabelas de consulta rápida, sem perder o rigor científico.",
    detalhes: "12 capítulos • Fichas e tabelas de consulta rápida • Impresso com 150 páginas",
    opcoes: [
      { grupo: "Na Hotmart", tipo: "E-book", detalhe: "Leitura imediata no celular, tablet ou computador", preco: "R$ 39,90", link: "https://go.hotmart.com/H108841278R", destaque: true },
      { grupo: "Na Hotmart", tipo: "Livro impresso", detalhe: "Versão física vendida pela Hotmart", preco: "", link: "https://go.hotmart.com/N108846053Q", destaque: false },
      { grupo: "No Clube de Autores", tipo: "Livro impresso", detalhe: "Brochura com orelhas, A5", preco: "R$ 90,60", link: "https://clubedeautores.com.br/livro/interacoes-medicamentosa-na-pratica", destaque: false },
      { grupo: "No Clube de Autores", tipo: "E-book", detalhe: "Mesma loja, versão digital", preco: "R$ 55,44", link: "https://clubedeautores.com.br/livro/interacoes-medicamentosa-na-pratica", destaque: false }
    ]
  }
];

// ============================================================
// A PARTIR DAQUI O SITE MONTA OS CARTÕES SOZINHO.
// ============================================================

function criarCartao(livro) {
  const artigo = document.createElement("article");
  artigo.className = "cartao livro";

  let html = "";
  if (livro.capa) {
    html += '<img src="' + livro.capa + '" alt="Capa do livro ' + livro.titulo + '">';
  }
  if (livro.tag) {
    html += '<p class="tag-livro">' + livro.tag + "</p>";
  }
  html += "<h3>" + livro.titulo + "</h3>";
  html += "<p>" + livro.descricao + "</p>";
  if (livro.detalhes) {
    html += "<p>" + livro.detalhes + "</p>";
  }

  let grupoAtual = "";
  var amazonPorLivro = {
    "Remédio Sem Mistério": [
      { grupo: "Na Amazon", tipo: "eBook na Amazon", detalhe: "Versão digital Kindle", preco: "", link: "https://www.amazon.com.br/dp/B0HVLGV31D", destaque: false },
      { grupo: "Na Amazon", tipo: "Capa comum na Amazon", detalhe: "Versão impressa", preco: "", link: "https://www.amazon.com.br/dp/B0HVVCF4KR", destaque: false }
    ],
    "Interações Medicamentosas na Prática": [
      { grupo: "Na Amazon", tipo: "eBook na Amazon", detalhe: "Versão digital Kindle", preco: "", link: "https://www.amazon.com.br/dp/B0HVR82S8W", destaque: false },
      { grupo: "Na Amazon", tipo: "Capa comum na Amazon", detalhe: "Versão impressa", preco: "", link: "https://www.amazon.com.br/dp/B0HVX4SJSV", destaque: false }
    ],
    "Farmacologia Ilustrada": [
      { grupo: "Na Amazon", tipo: "eBook na Amazon", detalhe: "Versão digital Kindle", preco: "", link: "https://www.amazon.com.br/dp/B0HV5SFRFX", destaque: false },
      { grupo: "Na Amazon", tipo: "Capa comum na Amazon", detalhe: "Versão impressa", preco: "", link: "https://www.amazon.com.br/dp/B0HW26WGN2", destaque: false }
    ]
  };
  var opcoesLivro = (livro.opcoes || []).filter(function (opcao) { return opcao.grupo !== "Na Amazon"; }).concat(amazonPorLivro[livro.titulo] || []);
  opcoesLivro.forEach(function (opcao) {
    if (!opcao.link && !opcao.preco) return;
    if (opcao.grupo !== grupoAtual) {
      grupoAtual = opcao.grupo;
      html += "<h4>" + grupoAtual + "</h4>";
    }
    const classeDestaque = opcao.destaque ? " preco-destaque" : "";
    const precoOuSeta = opcao.preco
      ? '<strong class="preco">' + opcao.preco + "</strong>"
      : '<span class="seta">→</span>';
    html += '<a href="' + (opcao.link || "#livros") + '" class="preco-linha' + classeDestaque + '" target="_blank" rel="noopener">';
    html += "<span><strong>" + opcao.tipo + "</strong><br>" + opcao.detalhe + "</span>";
    html += precoOuSeta;
    html += "</a>";
  });

  artigo.innerHTML = html;
  return artigo;
}

// Livros do painel: do Firebase (para todos) ou do navegador (só local)
async function carregarLivrosAdmin() {
  if (bancoAtivo) {
    const snap = await db.collection("livros").orderBy("criadoEm").get();
    return snap.docs.map(function (doc) {
      const dados = doc.data();
      dados.id = doc.id;
      return dados;
    });
  }
  try {
    return JSON.parse(localStorage.getItem(CHAVE_LIVROS_ADMIN) || "[]");
  } catch (e) {
    return [];
  }
}

async function salvarLivroAdmin(novoLivro) {
  if (bancoAtivo) {
    novoLivro.criadoEm = Date.now();
    await db.collection("livros").add(novoLivro);
    return;
  }
  const lista = JSON.parse(localStorage.getItem(CHAVE_LIVROS_ADMIN) || "[]");
  lista.push(novoLivro);
  localStorage.setItem(CHAVE_LIVROS_ADMIN, JSON.stringify(lista));
}

async function removerLivroAdmin(livro) {
  if (bancoAtivo && livro.id) {
    await db.collection("livros").doc(livro.id).delete();
    return;
  }
  const lista = JSON.parse(localStorage.getItem(CHAVE_LIVROS_ADMIN) || "[]");
  const resto = lista.filter(function (item) { return item.titulo !== livro.titulo; });
  localStorage.setItem(CHAVE_LIVROS_ADMIN, JSON.stringify(resto));
}

async function mostrarLivros() {
  const lista = document.getElementById("lista-livros");
  if (!lista) return;
  lista.innerHTML = "";
  let cadastrados = [];
  try {
    cadastrados = await carregarLivrosAdmin();
  } catch (e) {
    console.warn("Não foi possível carregar os livros do banco:", e);
  }
  livros.concat(cadastrados).forEach(function (livro) {
    lista.appendChild(criarCartao(livro));
  });
}

// Animação suave ao rolar a página
function observarSecoes() {
  const secoes = document.querySelectorAll(".revelar");
  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0 });
  secoes.forEach(function (secao) {
    observador.observe(secao);
  });
  // Segurança: se o navegador interno (ex.: Instagram) não disparar
  // a animação, mostra tudo depois de 1,5s em vez de ficar em branco.
  setTimeout(function () {
    secoes.forEach(function (secao) { secao.classList.add("visivel"); });
  }, 1500);
}

// ============================================================
// ÁREA DO ADMINISTRADOR
// ============================================================

let capaEscolhida = "";

function abrirModal(id) {
  document.getElementById(id).hidden = false;
}

function fecharModais() {
  document.getElementById("modal-login").hidden = true;
  document.getElementById("modal-painel").hidden = true;
}

function valor(id) {
  return document.getElementById(id).value.trim();
}

function montarOpcoes() {
  return [
    { grupo: "Na Hotmart", tipo: "E-book", detalhe: "Leitura imediata no celular, tablet ou computador", preco: valor("campo-hotmart-ebook-preco"), link: valor("campo-hotmart-ebook-link"), destaque: true },
    { grupo: "Na Hotmart", tipo: "Livro impresso", detalhe: "Versão física vendida pela Hotmart", preco: valor("campo-hotmart-fisico-preco"), link: valor("campo-hotmart-fisico-link"), destaque: false },
    { grupo: "No Clube de Autores", tipo: "Livro impresso", detalhe: "Versão impressa", preco: valor("campo-clube-fisico-preco"), link: valor("campo-clube-fisico-link"), destaque: false },
    { grupo: "No Clube de Autores", tipo: "E-book", detalhe: "Mesma loja, versão digital", preco: valor("campo-clube-ebook-preco"), link: valor("campo-clube-ebook-link"), destaque: false }
  ];
}

async function atualizarListaAdmin() {
  const lista = document.getElementById("lista-admin");
  const vazia = document.getElementById("sem-livros-admin");
  const status = document.getElementById("status-banco");
  if (status) {
    status.textContent = bancoAtivo
      ? "Banco conectado: os livros cadastrados aqui aparecem para todos os visitantes."
      : "Banco ainda não configurado: os livros cadastrados aqui aparecem só neste navegador. Preencha o FIREBASE_CONFIG no script.js para ativar.";
  }
  const cadastrados = await carregarLivrosAdmin();
  vazia.hidden = cadastrados.length > 0;
  lista.innerHTML = "";
  cadastrados.forEach(function (livro) {
    const item = document.createElement("li");
    item.className = "item-admin";
    item.innerHTML = "<span>" + livro.titulo + "</span>";
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "botao-remover";
    botao.textContent = "Remover";
    botao.addEventListener("click", async function () {
      await removerLivroAdmin(livro);
      await mostrarLivros();
      await atualizarListaAdmin();
    });
    item.appendChild(botao);
    lista.appendChild(item);
  });
}

function configurarAdmin() {
  const botaoAdmin = document.getElementById("botao-admin");
  const email = document.getElementById("email-admin");
  const senha = document.getElementById("senha-admin");
  if (!botaoAdmin) return;

  botaoAdmin.addEventListener("click", function () {
    // Se já estiver logado, abre o painel direto, sem pedir login de novo
    if (auth && auth.currentUser) {
      abrirModal("modal-painel");
      atualizarListaAdmin();
      return;
    }
    abrirModal("modal-login");
    email.focus();
  });

  document.querySelectorAll(".fechar-modal").forEach(function (botao) {
    botao.addEventListener("click", fecharModais);
  });

  async function entrar() {
    if (!auth) {
      document.getElementById("erro-login").hidden = false;
      return;
    }
    try {
      await auth.signInWithEmailAndPassword(email.value.trim(), senha.value);
      document.getElementById("erro-login").hidden = true;
      senha.value = "";
      fecharModais();
      abrirModal("modal-painel");
      await atualizarListaAdmin();
    } catch (e) {
      document.getElementById("erro-login").hidden = false;
    }
  }

  document.getElementById("entrar-admin").addEventListener("click", entrar);

  senha.addEventListener("keydown", function (evento) {
    if (evento.key === "Enter") {
      evento.preventDefault();
      entrar();
    }
  });

  document.getElementById("sair-admin").addEventListener("click", async function () {
    if (auth) {
      await auth.signOut();
    }
    fecharModais();
  });

  document.getElementById("campo-capa-arquivo").addEventListener("change", function (evento) {
    const arquivo = evento.target.files[0];
    if (!arquivo) return;
    const leitor = new FileReader();
    leitor.onload = function () {
      const imagem = new Image();
      imagem.onload = function () {
        // Reduz a capa antes de salvar: sem isso, imagem grande
        // passa do limite de 1 MB do banco e o salvamento falha.
        const escala = Math.min(1, 600 / Math.max(imagem.width, imagem.height));
        const tela = document.createElement("canvas");
        tela.width = Math.round(imagem.width * escala);
        tela.height = Math.round(imagem.height * escala);
        tela.getContext("2d").drawImage(imagem, 0, 0, tela.width, tela.height);
        capaEscolhida = tela.toDataURL("image/jpeg", 0.85);
        const previa = document.getElementById("previa-capa");
        previa.src = capaEscolhida;
        previa.hidden = false;
      };
      imagem.src = leitor.result;
    };
    leitor.readAsDataURL(arquivo);
  });

  document.getElementById("form-livro").addEventListener("submit", async function (evento) {
    evento.preventDefault();
    // Com o Firebase, prefira o link da capa: uma imagem enviada
    // vira texto grande e pode passar do limite de 1 MB por livro.
    const novoLivro = {
      titulo: valor("campo-titulo"),
      capa: capaEscolhida || valor("campo-capa-url"),
      tag: valor("campo-tag"),
      descricao: valor("campo-descricao"),
      detalhes: valor("campo-detalhes"),
      opcoes: montarOpcoes()
    };
    try {
      await salvarLivroAdmin(novoLivro);
    } catch (e) {
      alert("Não consegui salvar no banco. Verifique a configuração do Firebase e as regras do Firestore.");
      return;
    }
    await mostrarLivros();
    await atualizarListaAdmin();
    evento.target.reset();
    capaEscolhida = "";
    document.getElementById("previa-capa").hidden = true;
    document.getElementById("modal-painel").scrollTop = 0;
    alert(bancoAtivo
      ? "Livro cadastrado! Ele já aparece para todos os visitantes."
      : "Livro cadastrado neste navegador. Ative o Firebase no script.js para ele aparecer para todos.");
  });
}

mostrarLivros();
observarSecoes();
configurarAdmin();
