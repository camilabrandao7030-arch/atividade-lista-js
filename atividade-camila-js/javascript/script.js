const formulario = document.querySelector("#formulario");
const input = document.querySelector("#tarefa");
const lista = document.querySelector("#lista");
const mensagem = document.querySelector("#mensagem");
const resumo = document.querySelector("#resumo");
const botaoLimpar = document.querySelector("#limpar-concluidas");

let tarefas = [];

function atualizarResumo() {
  const total = tarefas.length;
  const concluidas = tarefas.filter(function (tarefa) {
    return tarefa.concluida;
  }).length;

  if (total === 0) {
    resumo.textContent = "Nenhuma tarefa cadastrada.";
    return;
  }

  resumo.textContent = `${total} tarefa(s) cadastrada(s), ${concluidas} concluida(s).`;
}

function verificarUrgencia(texto) {
  const textoMinusculo = texto.toLowerCase();
  return textoMinusculo.includes("prova") ||
    textoMinusculo.includes("urgente") ||
    textoMinusculo.includes("entrega");
}

function renderizarLista() {
  lista.innerHTML = "";

  if (tarefas.length === 0) {
    const itemVazio = document.createElement("li");
    itemVazio.className = "vazia";
    itemVazio.textContent = "Adicione uma tarefa para comecar.";
    lista.appendChild(itemVazio);
    atualizarResumo();
    return;
  }

  tarefas.forEach(function (tarefa) {
    const item = document.createElement("li");

    if (tarefa.concluida) {
      item.classList.add("concluida");
    }

    if (tarefa.urgente) {
      item.classList.add("urgente");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "marcar";
    checkbox.checked = tarefa.concluida;
    checkbox.addEventListener("change", function () {
      tarefa.concluida = checkbox.checked;
      mensagem.textContent = tarefa.concluida
        ? "Tarefa concluida!"
        : "Tarefa voltou para pendente.";
      renderizarLista();
    });

    const texto = document.createElement("span");
    texto.className = "texto";
    texto.textContent = tarefa.texto;

    item.appendChild(checkbox);
    item.appendChild(texto);

    if (tarefa.urgente) {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = "Urgente";
      item.appendChild(tag);
    }

    lista.appendChild(item);
  });

  atualizarResumo();
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const texto = input.value.trim();

  if (texto === "") {
    mensagem.textContent = "Digite o nome da tarefa.";
    input.focus();
    return;
  }

  tarefas.push({
    texto: texto,
    concluida: false,
    urgente: verificarUrgencia(texto)
  });

  input.value = "";
  mensagem.textContent = "Tarefa adicionada.";
  renderizarLista();
});

botaoLimpar.addEventListener("click", function () {
  tarefas = tarefas.filter(function (tarefa) {
    return !tarefa.concluida;
  });

  mensagem.textContent = "Tarefas concluidas foram removidas.";
  renderizarLista();
});

renderizarLista();
