// As 15 perguntas do quiz, na ordem da apresentação.
// Tudo aqui sai do que foi mostrado nos slides do Grupo 5.
// `answer` é o índice (0 a 3) da alternativa correta em `options`.

import cloud9 from "../assets/aws/cloud9.svg";
import codebuild from "../assets/aws/codebuild.svg";
import cloudformation from "../assets/aws/cloudformation.svg";
import launchWizard from "../assets/aws/launch-wizard.svg";
import apiGateway from "../assets/aws/api-gateway.svg";
import eventbridge from "../assets/aws/eventbridge.svg";
import sqs from "../assets/aws/sqs.svg";
import sns from "../assets/aws/sns.svg";
import stepFunctions from "../assets/aws/step-functions.svg";
import ses from "../assets/aws/ses.svg";
import personalize from "../assets/aws/personalize.svg";
import healthDashboard from "../assets/aws/health-dashboard.svg";
import computeOptimizer from "../assets/aws/compute-optimizer.svg";

// Etapas do roteiro, com as mesmas cores usadas nos slides
export const STAGES = {
  1: { label: "Etapa 1 · Desenvolvimento", color: "#3D8BD9" },
  2: { label: "Etapa 2 · Implantação da infraestrutura", color: "#D9831C" },
  3: { label: "Etapa 3 · Entrada das requisições", color: "#8E5BD6" },
  4: { label: "Etapa 4 · Processamento e automação", color: "#CF4A80" },
  5: { label: "Etapa 5 · Personalização da experiência", color: "#159C8C" },
  6: { label: "Etapa 6 · Monitoramento e otimização contínuos", color: "#6F8DB5" },
  0: { label: "Visão geral · O caminho de uma aplicação", color: "#E0A020" },
};

export const QUESTIONS = [
  {
    stage: 1,
    service: "AWS Cloud9",
    icon: cloud9,
    question: "O que é o AWS Cloud9?",
    options: [
      "Um serviço de filas de mensagens",
      "Uma IDE completa que roda 100% na nuvem, direto do navegador",
      "Um serviço de envio de e-mails",
      "Um painel que mostra a saúde dos serviços da AWS",
    ],
    answer: 1,
    hint: "Ele resolve o famoso “no meu computador funciona”.",
    explanation:
      "O Cloud9 entrega editor de código, depurador e terminal prontos no navegador, iguais para todo o time.",
  },
  {
    stage: 1,
    service: "AWS CodeBuild",
    icon: codebuild,
    question: "Qual é o papel do AWS CodeBuild?",
    options: [
      "Compilar o código, rodar os testes automatizados e gerar o artefato",
      "Recomendar produtos para cada cliente",
      "Receber as requisições de sites e aplicativos",
      "Enviar notificações por SMS",
    ],
    answer: 0,
    hint: "Na analogia, ele é a esteira de controle de qualidade e embalagem da fábrica.",
    explanation:
      "O CodeBuild é a Integração Contínua (CI) da AWS: compila, testa e empacota o sistema, sem servidor para gerenciar.",
  },
  {
    stage: 2,
    service: "AWS CloudFormation",
    icon: cloudformation,
    question:
      "No CloudFormation, a infraestrutura é descrita em um arquivo chamado template. Em quais formatos ele é escrito?",
    options: ["HTML ou CSS", "Word ou PDF", "YAML ou JSON", "MP3 ou MP4"],
    answer: 2,
    hint: "É Infraestrutura como Código: um arquivo de texto que a AWS lê para criar os recursos.",
    explanation:
      "O template em YAML ou JSON descreve os recursos, e o CloudFormation cria a stack com todos eles.",
  },
  {
    stage: 2,
    service: "AWS Launch Wizard",
    icon: launchWizard,
    question: "O AWS Launch Wizard é melhor descrito como:",
    options: [
      "Uma fila que guarda mensagens",
      "Um editor de código no navegador",
      "Um serviço de recomendação de filmes",
      "Um assistente guiado para implantar soluções específicas na AWS",
    ],
    answer: 3,
    hint: "Parece um formulário com etapas, mas também recomenda recursos e estima custos.",
    explanation:
      "O Launch Wizard orienta o dimensionamento, a configuração e a implantação de soluções como o Microsoft SQL Server.",
  },
  {
    stage: 3,
    service: "Amazon API Gateway",
    icon: apiGateway,
    question:
      "Qual serviço funciona como a “porta de entrada” entre os clientes (sites e aplicativos) e os serviços de backend?",
    options: ["Amazon SES", "Amazon API Gateway", "AWS Compute Optimizer", "AWS Cloud9"],
    answer: 1,
    hint: "Ele permite criar, publicar, proteger e monitorar APIs.",
    explanation:
      "O API Gateway recebe a requisição do cliente e a encaminha para o backend, por exemplo uma função AWS Lambda.",
  },
  {
    stage: 4,
    service: "Amazon EventBridge",
    icon: eventbridge,
    question:
      "O Amazon EventBridge permite a comunicação entre aplicações e serviços por meio de quê?",
    options: ["Templates em YAML", "Máquinas virtuais", "Eventos", "Planilhas"],
    answer: 2,
    hint: "Ele recebe, analisa com base em regras e encaminha automaticamente.",
    explanation:
      "O EventBridge é uma central de eventos: recebe o que aconteceu e aciona os serviços responsáveis.",
  },
  {
    stage: 4,
    service: "Amazon SQS",
    icon: sqs,
    question: "No Amazon SQS, o que acontece com a mensagem enviada pelo produtor?",
    options: [
      "Fica guardada na fila até o consumidor receber e processar",
      "É apagada se o consumidor não estiver disponível na hora",
      "É enviada por e-mail para a equipe",
      "Vira um template do CloudFormation",
    ],
    answer: 0,
    hint: "Produtor e consumidor não precisam estar disponíveis ao mesmo tempo.",
    explanation:
      "O SQS é um serviço de filas: a mensagem fica armazenada, e a comunicação é assíncrona e desacoplada.",
  },
  {
    stage: 4,
    service: "Amazon SQS",
    icon: sqs,
    question:
      "Qual tipo de fila do SQS garante que as mensagens saiam na mesma ordem em que entraram?",
    options: ["Standard", "Express", "Pub/Sub", "FIFO"],
    answer: 3,
    hint: "O nome vem de “First In, First Out”.",
    explanation:
      "Na fila FIFO, a primeira mensagem a entrar é a primeira a sair. A Standard não garante a ordem.",
  },
  {
    stage: 4,
    service: "Amazon SNS",
    icon: sns,
    question: "O Amazon SNS foi comparado a um canal do YouTube. Por quê?",
    options: [
      "Porque ele serve para armazenar vídeos",
      "Porque quem assina o tópico é avisado assim que uma mensagem é publicada",
      "Porque ele recomenda conteúdos para cada usuário",
      "Porque ele só funciona pelo navegador",
    ],
    answer: 1,
    hint: "É o modelo Pub/Sub: um publica, vários assinantes recebem.",
    explanation:
      "No SNS, o publicador envia a mensagem a um tópico e todos os assinantes recebem ao mesmo tempo.",
  },
  {
    stage: 4,
    service: "AWS Step Functions",
    icon: stepFunctions,
    question:
      "Qual serviço coordena vários serviços da AWS em um fluxo de trabalho, como no exemplo do pedido de pizza por aplicativo?",
    options: ["AWS Step Functions", "Amazon SES", "AWS Launch Wizard", "AWS Health Dashboard"],
    answer: 0,
    hint: "Na apresentação, ele é o “cérebro do fluxo”, o orquestrador.",
    explanation:
      "O Step Functions orquestra o processo como uma máquina de estados: cada etapa só começa quando a anterior termina.",
  },
  {
    stage: 4,
    service: "Amazon SES",
    icon: ses,
    question:
      "Uma loja virtual precisa enviar o e-mail de confirmação do pedido e o código de recuperação de senha. Qual serviço faz isso?",
    options: ["Amazon SQS", "AWS CodeBuild", "Amazon SES", "Amazon Personalize"],
    answer: 2,
    hint: "A sigla significa Simple Email Service.",
    explanation:
      "O SES é o serviço de e-mail em nuvem da AWS: envia e recebe e-mails em grande volume e com baixo custo.",
  },
  {
    stage: 5,
    service: "Amazon Personalize",
    icon: personalize,
    question:
      "“Recomendados pra você” e “quem viu este também viu” são exemplos de uso de qual serviço?",
    options: ["Amazon EventBridge", "Amazon Personalize", "AWS CloudFormation", "Amazon SNS"],
    answer: 1,
    hint: "Ele usa machine learning sobre os dados dos usuários.",
    explanation:
      "O Personalize gera recomendações personalizadas de acordo com o histórico de cada pessoa.",
  },
  {
    stage: 6,
    service: "AWS Health Dashboard",
    icon: healthDashboard,
    question: "O que o AWS Health Dashboard mostra?",
    options: [
      "O código-fonte da aplicação",
      "A lista de e-mails enviados aos clientes",
      "As recomendações de produtos de cada cliente",
      "O estado dos serviços da AWS e os eventos que podem afetar os seus recursos",
    ],
    answer: 3,
    hint: "É o “painel de saúde” da AWS e da sua conta.",
    explanation:
      "Ele avisa sobre falhas, manutenções programadas e mudanças importantes, e é gratuito em toda conta AWS.",
  },
  {
    stage: 6,
    service: "AWS Compute Optimizer",
    icon: computeOptimizer,
    question: "O AWS Compute Optimizer foi comparado a um alfaiate. O que ele faz?",
    options: [
      "Analisa o uso real dos recursos e recomenda o tamanho ideal",
      "Costura o código de vários desenvolvedores",
      "Envia mensagens para vários assinantes",
      "Cria a infraestrutura a partir de um template",
    ],
    answer: 0,
    hint: "A palavra-chave é rightsizing: nem grande demais, nem pequeno demais.",
    explanation:
      "Ele usa machine learning sobre o histórico de uso para ajustar o recurso “sob medida” e evitar pagar a mais.",
  },
  {
    stage: 0,
    service: "O caminho de uma aplicação na AWS",
    icon: null,
    question:
      "No roteiro apresentado, qual etapa acompanha todas as outras, o tempo todo?",
    options: [
      "Desenvolvimento",
      "Entrada das requisições",
      "Monitoramento e otimização contínuos",
      "Personalização da experiência",
    ],
    answer: 2,
    hint: "É a etapa do Health Dashboard e do Compute Optimizer.",
    explanation:
      "O monitoramento não fica no fim da fila: Health Dashboard e Compute Optimizer rodam em paralelo com todas as etapas.",
  },
];

// Quanto cada pergunta vale. Acertando as 15, a soma dá 1.000.000 de pontos.
export const POINTS = [
  1000, 1000, 1000, 2000, 5000, 10000, 10000, 20000, 50000, 100000, 100000, 100000, 100000,
  250000, 250000,
];

// Total acumulado em cada degrau (o que aparece na escada de pontos)
export const LADDER = POINTS.reduce((acc, value) => {
  acc.push((acc[acc.length - 1] ?? 0) + value);
  return acc;
}, []);
