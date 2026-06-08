let etapa = -2; 
let pontos = 0; 
let jogoAtivo = false;
let elementos = [];
let nuvens = [];
let feedback = "";
let tempoRestante = 30; 
let inicioJogo = 0;

let macasPegas = 0;
let arvoresPegas = 0;
let jogoFinalizado = false; // nova flag para mostrar página final

function setup() {
  createCanvas(700, 450);
  textAlign(CENTER, CENTER);
  textSize(18);

  for (let i = 0; i < 4; i++) {
    nuvens.push({x: random(width), y: random(50, 120), vel: random(0.2, 0.5)});
  }
}

function draw() {
  if (etapa === -2) {
    painelCinza();
  } else if (etapa === -1) {
    painelEntrada();
  } else if (etapa < 3) {
    desenharFundo();
    mostrarPergunta();
  } else if (!jogoAtivo && !jogoFinalizado) {
    desenharFundo();
    iniciarJogo();
  } else if (jogoAtivo) {
    desenharFundo();
    jogar();
    desenharCesta(mouseX, height - 50);
    mostrarTempo();
    mostrarIndicadores();
  } else if (jogoFinalizado) {
    mostrarMensagemFinal();
  }
}

function painelCinza() {
  for (let y = 0; y < height; y++) {
    let inter = map(y, 0, height, 0, 1);
    let c = lerpColor(color(200), color(100), inter);
    stroke(c);
    line(0, y, width, y);
  }
  fill(255);
  textSize(28);
  text("Bem-vindo(a) ao site", width/2, height/2 - 20);
  textSize(18);
  text("Clique para continuar", width/2, height/2 + 40);
}

function painelEntrada() {
  background(230);
  fill(34, 139, 34);
  textSize(26);
  text("Agro forte, futuro sustentável", width/2, height/2 - 60);
  textSize(18);
  fill(0);
  text("Equilíbrio entre produção e meio ambiente", width/2, height/2 - 20);
  text("Clique para começar", width/2, height/2 + 40);
}

function mousePressed() {
  if (etapa === -2) {
    etapa = -1;
  } else if (etapa === -1) {
    etapa = 0;
  } else if (etapa < 3) {
    verificarResposta(mouseX < width/2);
    etapa++;
  } else if (!jogoAtivo && !jogoFinalizado) {
    jogoAtivo = true;
    pontos = 0;
    macasPegas = 0;
    arvoresPegas = 0;
    inicioJogo = millis();
    tempoRestante = 30;
  }
}

function desenharFundo() {
  background(135, 206, 235);
  fill(34, 139, 34);
  rect(0, height - 50, width, 50);

  for (let n of nuvens) {
    fill(255);
    noStroke();
    ellipse(n.x, n.y, 50, 30);
    ellipse(n.x + 20, n.y + 10, 40, 25);
    ellipse(n.x - 20, n.y + 10, 40, 25);
    n.x += n.vel;
    if (n.x > width + 40) {
      n.x = -40;
      n.y = random(50, 120);
    }
  }
}

function mostrarPergunta() {
  let perguntas = [
    {q: "1. Plantar árvores ajuda o meio ambiente?", correta: true},
    {q: "2. Usar agrotóxicos sem controle é sustentável?", correta: false},
    {q: "3. Reciclar resíduos agrícolas é positivo?", correta: true}
  ];

  fill(0);
  text(perguntas[etapa].q, width/2, height/2 - 40);
  text("Clique: ESQUERDA = Sim | DIREITA = Não", width/2, height/2 + 10);
  text("Pontuação: " + pontos, width/2, 30);

  if (feedback !== "") {
    text(feedback, width/2, height/2 + 60);
  }
}

function verificarResposta(resposta) {
  let perguntas = [
    {correta: true},
    {correta: false},
    {correta: true}
  ];
  if (resposta === perguntas[etapa].correta) {
    pontos += 2;
    feedback = "✅ Acertou!";
  } else {
    pontos -= 1;
    feedback = "❌ Errou!";
  }
}

function iniciarJogo() {
  fill(0);
  text("Mini Jogo: colete frutas e árvores!", width/2, height/2 - 40);
  text("Você terá 30 segundos!", width/2, height/2);
  text("Clique para começar", width/2, height/2 + 40);
}

function jogar() {
  tempoRestante = 30 - int((millis() - inicioJogo) / 1000);

  if (tempoRestante <= 0) {
    jogoAtivo = false;
    jogoFinalizado = true;
    return;
  }

  if (frameCount % 60 === 0) {
    let tipo = random(1) < 0.5 ? "fruta" : "arvore";
    elementos.push({x: random(width), y: 0, tipo: tipo});
  }

  for (let i = elementos.length - 1; i >= 0; i--) {
    if (elementos[i].tipo === "fruta") {
      fill(255, 0, 0);
      ellipse(elementos[i].x, elementos[i].y, 20, 20);
    } else {
      fill(139, 69, 19);
      rect(elementos[i].x, elementos[i].y + 10, 10, 20);
      fill(34, 139, 34);
      ellipse(elementos[i].x + 5, elementos[i].y, 30, 30);
    }
    elementos[i].y += 3;

    if (elementos[i].y > height - 70 && abs(elementos[i].x - mouseX) < 40) {
      pontos++;
      if (elementos[i].tipo === "fruta") {
        macasPegas++;
      } else {
        arvoresPegas++;
      }
      elementos.splice(i, 1);
    }
  }

  fill(0);
  text("Pontuação: " + pontos, width/2, 30);
}

function mostrarTempo() {
  fill(0);
  text("Tempo restante: " + tempoRestante + "s", width/2, 60);
}

function mostrarIndicadores() {
  fill(0);
  text("Maçãs: " + macasPegas, width/4, 90);
  text("Árvores: " + arvoresPegas, 3*width/4, 90);
}

function desenharCesta(x, y) {
  fill(139, 69, 19);
  rect(x - 40, y, 80, 30);
  fill(160, 82, 45);
  rect(x - 40, y - 10, 80, 10);
}

function mostrarMensagemFinal() {
  background(220);
  textSize(20);
  text("Fim do jogo!", width/2, height/2 - 100);
  text("Pontuação final: " + pontos, width/2, height/2 - 70);
  text("Maçãs coletadas: " + macasPegas, width/2, height/2 - 40);
  text("Árvores coletadas: " + arvoresPegas, width/2, height/2 - 10);

  textSize(18);
  text("Mensagem:", width/2, height/2 + 30);
  text("Respeitar o meio ambiente e cuidar das árvores", width/2, height/2 + 60);
  text("melhora a vida na Terra e garante um futuro sustentável.", width/2, height/2 + 90);
}
