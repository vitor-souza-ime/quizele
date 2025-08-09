import React, { useState, useEffect } from "react";

const QUESTIONS = [
  {
    question: "Qual a unidade de resistência elétrica?",
    options: ["Ohm", "Volt", "Ampere", "Watt", "Henry"],
    answerIndex: 0
  },
  {
    question: "Qual fórmula representa a Lei de Ohm?",
    options: ["V = R / I", "I = V * R", "V = I * R", "P = V / I", "I = P * R"],
    answerIndex: 2
  },
  {
    question: "Qual é a unidade de potência elétrica?",
    options: ["Watt", "Volt", "Ampere", "Ohm", "Joule"],
    answerIndex: 0
  },
  {
    question: "O que é um capacitor?",
    options: [
      "Armazena energia em campo elétrico",
      "Armazena energia em campo magnético",
      "Resiste à passagem de corrente",
      "Fonte de energia",
      "Condutor perfeito"
    ],
    answerIndex: 0
  },
  {
    question: "Qual é a frequência da rede elétrica no Brasil?",
    options: ["50 Hz", "60 Hz", "100 Hz", "120 Hz", "110 V"],
    answerIndex: 1
  },
  {
    question: "O que representa a letra 'I' em circuitos elétricos?",
    options: ["Tensão", "Resistência", "Corrente elétrica", "Potência", "Capacitância"],
    answerIndex: 2
  },
  {
    question: "O que é um indutor?",
    options: [
      "Dispositivo que armazena energia em campo magnético",
      "Dispositivo que armazena energia em campo elétrico",
      "Resistência variável",
      "Gerador de tensão",
      "Condutor ideal"
    ],
    answerIndex: 0
  },
  {
    question: "Qual a unidade de capacitância?",
    options: ["Farad", "Henry", "Ohm", "Watt", "Volt"],
    answerIndex: 0
  },
  {
    question: "Qual componente elétrico oferece resistência à passagem de corrente?",
    options: ["Resistor", "Capacitor", "Indutor", "Transformador", "Diodo"],
    answerIndex: 0
  },
  {
    question: "Qual a unidade de corrente elétrica?",
    options: ["Ampere", "Volt", "Ohm", "Watt", "Henry"],
    answerIndex: 0
  },
  {
    question: "O que é tensão elétrica?",
    options: [
      "Diferença de potencial elétrico",
      "Fluxo de elétrons",
      "Resistência ao fluxo de corrente",
      "Energia armazenada",
      "Potência dissipada"
    ],
    answerIndex: 0
  },
  {
    question: "Qual é a função do transformador?",
    options: [
      "Alterar os níveis de tensão",
      "Armazenar energia elétrica",
      "Controlar a corrente elétrica",
      "Converter energia elétrica em mecânica",
      "Gerar energia elétrica"
    ],
    answerIndex: 0
  },
  {
    question: "Qual é a fórmula da potência elétrica em corrente contínua?",
    options: ["P = V * I", "P = V / I", "P = I / V", "P = V + I", "P = V - I"],
    answerIndex: 0
  },
  {
    question: "O que faz um diodo?",
    options: [
      "Permite passagem de corrente em um só sentido",
      "Armazena carga elétrica",
      "Altera a resistência",
      "Gera energia elétrica",
      "Amplifica sinal"
    ],
    answerIndex: 0
  },
  {
    question: "Qual componente é usado para armazenar energia magnética?",
    options: ["Indutor", "Resistor", "Capacitor", "Diodo", "Transistor"],
    answerIndex: 0
  },
  {
    question: "O que é corrente alternada (CA)?",
    options: [
      "Corrente que muda de direção periodicamente",
      "Corrente que sempre flui em um único sentido",
      "Corrente contínua com variação de tensão",
      "Corrente com alta resistência",
      "Corrente usada somente em circuitos digitais"
    ],
    answerIndex: 0
  },
  {
    question: "Qual é a função do relé em um circuito elétrico?",
    options: [
      "Interruptor acionado eletricamente",
      "Fonte de energia",
      "Dissipador de calor",
      "Condutor de alta tensão",
      "Sensor de corrente"
    ],
    answerIndex: 0
  },
  {
    question: "Qual a unidade de frequência?",
    options: ["Hertz", "Ohm", "Ampere", "Volt", "Farad"],
    answerIndex: 0
  },
  {
    question: "O que é um curto-circuito?",
    options: [
      "Caminho de baixa resistência causando alta corrente",
      "Circuito aberto sem corrente",
      "Circuito com resistência alta",
      "Circuito que gera energia",
      "Circuito com tensão zero"
    ],
    answerIndex: 0
  },
  {
    question: "Qual a função de um resistor variável (potenciômetro)?",
    options: [
      "Ajustar a resistência no circuito",
      "Armazenar energia",
      "Amplificar sinais",
      "Converter corrente",
      "Gerar tensão"
    ],
    answerIndex: 0
  },
  {
    question: "O que é um transistor?",
    options: [
      "Componente que pode amplificar ou chavear sinais",
      "Componente que armazena carga",
      "Gerador de energia",
      "Resistor variável",
      "Sensor de temperatura"
    ],
    answerIndex: 0
  },
  {
    question: "O que significa o símbolo 'Ω' em elétrica?",
    options: [
      "Ohm, unidade de resistência",
      "Ampere, unidade de corrente",
      "Volt, unidade de tensão",
      "Watt, unidade de potência",
      "Henry, unidade de indutância"
    ],
    answerIndex: 0
  },
  {
    question: "O que é a potência aparente em circuitos AC?",
    options: [
      "Produto da tensão eficaz pela corrente eficaz",
      "Potência dissipada em calor",
      "Potência ativa multiplicada pelo fator de potência",
      "Energia armazenada no circuito",
      "Potência usada somente em resistores"
    ],
    answerIndex: 0
  },
  {
    question: "Qual a função do capacitor em filtros eletrônicos?",
    options: [
      "Bloquear sinais DC e passar sinais AC",
      "Bloquear sinais AC e passar sinais DC",
      "Aumentar a resistência do circuito",
      "Gerar sinais elétricos",
      "Armazenar energia mecânica"
    ],
    answerIndex: 0
  },
  {
    question: "O que é um circuito integrado (CI)?",
    options: [
      "Conjunto de componentes eletrônicos miniaturizados",
      "Fonte de energia elétrica",
      "Diodo especial",
      "Componente mecânico",
      "Resistor com alta potência"
    ],
    answerIndex: 0
  },
  {
    question: "Qual o efeito da capacitância em um circuito AC?",
    options: [
      "Causa atraso na corrente em relação à tensão",
      "Aumenta a resistência do circuito",
      "Gera potência ativa",
      "Diminui a frequência do circuito",
      "Gera corrente contínua"
    ],
    answerIndex: 0
  },
  {
    question: "Qual é a função de um fusível?",
    options: [
      "Proteger o circuito contra sobrecorrente",
      "Armazenar energia elétrica",
      "Amplificar sinais",
      "Converter corrente alternada em contínua",
      "Medir tensão"
    ],
    answerIndex: 0
  },
  {
    question: "O que significa o fator de potência?",
    options: [
      "Relação entre potência ativa e aparente",
      "Relação entre tensão e corrente",
      "Medição de resistência",
      "Medição de capacitância",
      "Medição de frequência"
    ],
    answerIndex: 0
  },
  {
    question: "Qual é o componente básico para controlar corrente em circuitos eletrônicos?",
    options: [
      "Transistor",
      "Capacitor",
      "Diodo",
      "Resistor",
      "Indutor"
    ],
    answerIndex: 0
  },
  {
    question: "O que é a impedância em circuitos AC?",
    options: [
      "Resistência total que inclui resistência e reatância",
      "Somente a resistência elétrica",
      "Somente a capacitância",
      "Somente a indutância",
      "Tensão máxima suportada"
    ],
    answerIndex: 0
  },
  {
    question: "O que significa o termo 'reatância'?",
    options: [
      "Resistência ao fluxo de corrente alternada causada por capacitores ou indutores",
      "Resistência ao fluxo de corrente contínua",
      "Potência dissipada",
      "Tensão elétrica",
      "Corrente elétrica"
    ],
    answerIndex: 0
  },
  {
    question: "Qual é a função do transformador de corrente?",
    options: [
      "Reduzir corrente para níveis medidos",
      "Aumentar tensão",
      "Armazenar energia",
      "Gerar corrente elétrica",
      "Controlar resistência"
    ],
    answerIndex: 0
  },
  {
    question: "O que é um gerador síncrono?",
    options: [
      "Gerador que mantém frequência constante em sincronismo com a rede",
      "Gerador de corrente contínua",
      "Dispositivo que armazena energia",
      "Transformador especial",
      "Motor elétrico"
    ],
    answerIndex: 0
  },
  {
    question: "Qual a função do aterramento em instalações elétricas?",
    options: [
      "Proteção contra choques elétricos",
      "Aumentar a tensão da rede",
      "Melhorar a eficiência do motor",
      "Armazenar energia",
      "Amplificar sinais"
    ],
    answerIndex: 0
  },
  {
    question: "O que é um circuito RC?",
    options: [
      "Circuito com resistor e capacitor",
      "Circuito com resistor e indutor",
      "Circuito com resistor e diodo",
      "Circuito com capacitor e indutor",
      "Circuito com diodo e transistor"
    ],
    answerIndex: 0
  },
  {
    question: "Qual a unidade de indutância?",
    options: ["Henry", "Farad", "Ohm", "Volt", "Ampere"],
    answerIndex: 0
  },
  {
    question: "O que é um circuito RLC?",
    options: [
      "Circuito com resistor, indutor e capacitor",
      "Circuito com resistor e capacitor",
      "Circuito com indutor e diodo",
      "Circuito com capacitor e transistor",
      "Circuito com resistor e diodo"
    ],
    answerIndex: 0
  },
  {
    question: "Qual a função do diodo Zener?",
    options: [
      "Regulação de tensão",
      "Amplificação de sinal",
      "Armazenamento de energia",
      "Conversão de corrente",
      "Proteção contra sobrecorrente"
    ],
    answerIndex: 0
  },
  {
    question: "O que é um circuito em série?",
    options: [
      "Componentes ligados um após o outro",
      "Componentes ligados em paralelo",
      "Circuito com apenas um componente",
      "Circuito aberto",
      "Circuito com curto-circuito"
    ],
    answerIndex: 0
  },
  {
    question: "O que é um circuito paralelo?",
    options: [
      "Componentes ligados em ramos independentes",
      "Componentes ligados em série",
      "Circuito com apenas um componente",
      "Circuito aberto",
      "Circuito com curto-circuito"
    ],
    answerIndex: 0
  },
  {
    question: "Qual a característica da corrente contínua (CC)?",
    options: [
      "Fluxo constante em um só sentido",
      "Corrente que muda de sentido",
      "Corrente que varia em forma de seno",
      "Corrente com frequência alta",
      "Corrente intermitente"
    ],
    answerIndex: 0
  },
  {
    question: "O que é a potência ativa em circuitos AC?",
    options: [
      "Potência realmente consumida pelo circuito",
      "Potência aparente",
      "Potência reativa",
      "Energia armazenada",
      "Potência perdida"
    ],
    answerIndex: 0
  },
  {
    question: "O que é um multímetro?",
    options: [
      "Instrumento para medir grandezas elétricas",
      "Fonte de energia",
      "Componente eletrônico",
      "Dispositivo para armazenar energia",
      "Acessório para motores"
    ],
    answerIndex: 0
  },
  {
    question: "Qual é o efeito Joule?",
    options: [
      "Transformação de energia elétrica em calor",
      "Transformação de energia elétrica em luz",
      "Transformação de energia elétrica em movimento",
      "Produção de campo magnético",
      "Armazenamento de energia"
    ],
    answerIndex: 0
  },
  {
    question: "O que é um transformador trifásico?",
    options: [
      "Transformador para sistemas com três fases elétricas",
      "Transformador para corrente contínua",
      "Dispositivo para gerar energia",
      "Motor elétrico especial",
      "Gerador de frequência"
    ],
    answerIndex: 0
  },
  {
    question: "O que é um circuito aberto?",
    options: [
      "Circuito interrompido, sem passagem de corrente",
      "Circuito com curto-circuito",
      "Circuito com resistência alta",
      "Circuito em série",
      "Circuito em paralelo"
    ],
    answerIndex: 0
  },
  {
    question: "Qual a função do relé térmico?",
    options: [
      "Proteção contra sobrecarga térmica",
      "Gerar energia elétrica",
      "Armazenar energia",
      "Amplificar sinais",
      "Controlar tensão"
    ],
    answerIndex: 0
  },
  {
    question: "O que é um motor síncrono?",
    options: [
      "Motor cuja velocidade é sincronizada com a frequência da rede",
      "Motor de corrente contínua",
      "Motor com velocidade variável",
      "Motor a combustão",
      "Motor assíncrono"
    ],
    answerIndex: 0
  },
  {
    question: "O que é fator de crista?",
    options: [
      "Relação entre valor de pico e valor RMS da onda",
      "Relação entre tensão e corrente",
      "Medição de potência ativa",
      "Valor médio da corrente",
      "Frequência da corrente"
    ],
    answerIndex: 0
  }
];

function getRandomQuestions(arr, n) {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, n);
}

export default function Quiz() {
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  const [showScore, setShowScore] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (started) {
      const fiveQuestions = getRandomQuestions(QUESTIONS, 5);
      setQuizQuestions(fiveQuestions);
      setCurrentQIndex(0);
      setSelectedAnswers([]);
      setShowScore(false);
    }
  }, [started]);

  function handleAnswer(index) {
    const newSelected = [...selectedAnswers];
    newSelected[currentQIndex] = index;
    setSelectedAnswers(newSelected);

    if (currentQIndex + 1 < quizQuestions.length) {
      setCurrentQIndex(currentQIndex + 1);
    } else {
      setShowScore(true);
    }
  }

  const containerStyle = {
    maxWidth: 700,
    margin: "40px auto",
    padding: "30px 25px",
    backgroundColor: "#282c34",
    borderRadius: 12,
    color: "#eee",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    boxShadow: "0 8px 16px rgba(0,0,0,0.3)",
    textAlign: "center",

    maxHeight: "90vh", // limita altura do container para ativar rolagem
    overflowY: "auto", // barra de rolagem vertical ativada
    boxSizing: "border-box",
  };

  const btnStyle = {
    backgroundColor: "#61dafb",
    color: "#282c34",
    border: "none",
    padding: "12px 24px",
    fontSize: 16,
    borderRadius: 8,
    cursor: "pointer",
    marginTop: 20,
    transition: "background-color 0.3s ease",
  };

  const btnOptionStyle = {
    width: "100%",
    padding: "14px 20px",
    margin: "10px 0",
    fontSize: 16,
    borderRadius: 8,
    border: "2px solid #61dafb",
    backgroundColor: "transparent",
    color: "#61dafb",
    cursor: "pointer",
    transition: "all 0.3s ease",
    textAlign: "left",
  };

  const btnOptionHoverStyle = {
    backgroundColor: "#61dafb",
    color: "#282c34",
  };

  const OptionButton = ({ children, onClick }) => {
    const [hover, setHover] = useState(false);
    return (
      <button
        style={hover ? { ...btnOptionStyle, ...btnOptionHoverStyle } : btnOptionStyle}
        onClick={onClick}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        type="button"
      >
        {children}
      </button>
    );
  };

  if (!started) {
    return (
      <div style={containerStyle}>
        <h1 style={{ fontSize: 36, marginBottom: 10 }}>Quiz de Engenharia Elétrica</h1>
        <p style={{ fontSize: 18, lineHeight: 1.5 }}>
          Teste seus conhecimentos em Engenharia Elétrica com um quiz de perguntas técnicas.
          <br />
          Você responderá 5 perguntas escolhidas aleatoriamente.
        </p>
        <button style={btnStyle} onClick={() => setStarted(true)}>
          Jogar
        </button>
      </div>
    );
  }

  if (quizQuestions.length === 0) return <div style={containerStyle}>Carregando perguntas...</div>;

  if (showScore) {
    const score = quizQuestions.reduce(
      (acc, q, idx) => acc + (selectedAnswers[idx] === q.answerIndex ? 1 : 0),
      0
    );

    return (
      <div style={containerStyle}>
        <h2 style={{ fontSize: 28, marginBottom: 20 }}>Resultado do Quiz</h2>
        <p style={{ fontSize: 20 }}>
          Você acertou <strong>{score}</strong> de <strong>{quizQuestions.length}</strong> perguntas.
        </p>
        <button style={btnStyle} onClick={() => setStarted(false)}>
          Voltar para Tela Inicial
        </button>
        <button
          style={{ ...btnStyle, marginLeft: 15 }}
          onClick={() => {
            setQuizQuestions(getRandomQuestions(QUESTIONS, 5));
            setSelectedAnswers([]);
            setCurrentQIndex(0);
            setShowScore(false);
          }}
        >
          Jogar Novamente
        </button>
      </div>
    );
  }

  const question = quizQuestions[currentQIndex];

  return (
    <div style={containerStyle}>
      <h2 style={{ fontSize: 24, marginBottom: 10 }}>
        Pergunta {currentQIndex + 1} de {quizQuestions.length}
      </h2>
      <h3 style={{ fontWeight: "normal", marginBottom: 30 }}>{question.question}</h3>

      <div>
        {question.options.map((option, idx) => (
          <OptionButton key={idx} onClick={() => handleAnswer(idx)}>
            {option}
          </OptionButton>
        ))}
      </div>
    </div>
  );
}
