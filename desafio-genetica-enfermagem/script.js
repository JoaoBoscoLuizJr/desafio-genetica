const bank = {
punnett: [
 {type:"QUADRADO DE PUNNETT",q:"Em uma característica hipotética, o alelo A é dominante e o alelo a é recessivo. Dois pais heterozigotos (Aa) têm um filho. Qual é a chance de ele apresentar o genótipo aa?",visual:"<div class='punnett'><span>A × a</span><span>Gametas de cada genitor: A ou a</span></div>",a:["0%","25%","50%","75%"],c:1,h:"Monte mentalmente: AA, Aa, Aa e aa. Apenas uma das quatro combinações é aa.",e:"No cruzamento Aa × Aa, as combinações são AA, Aa, Aa e aa. Portanto, 1 em 4, ou 25%, será aa. Lembre-se: genótipo é a combinação de alelos."},
 {type:"DOMINÂNCIA",q:"Uma pessoa apresenta genótipo Aa. Sabendo que A é dominante sobre a, qual característica será expressa?",a:["A característica recessiva","A característica dominante","As duas características obrigatoriamente","Nenhuma característica"],c:1,h:"Basta uma cópia do alelo dominante para que ele se manifeste no modelo de dominância completa.",e:"Em dominância completa, o alelo dominante A se expressa tanto em AA quanto em Aa. O alelo recessivo só aparece no fenótipo quando está em aa."},
 {type:"GENÓTIPO × FENÓTIPO",q:"Qual alternativa explica corretamente a diferença entre genótipo e fenótipo?",a:["Genótipo é o conjunto de características observáveis; fenótipo é o DNA.","Genótipo é a composição genética; fenótipo são características observáveis influenciadas por genes e ambiente.","São palavras com o mesmo significado.","Fenótipo é sempre determinado apenas pelo ambiente."],c:1,h:"Pense: tipo de genes que a pessoa carrega versus o que pode ser observado.",e:"Genótipo é a constituição genética. Fenótipo é o conjunto de características observáveis, resultante da interação entre genótipo e ambiente."},
 {type:"HOMOZIGOTO",q:"No modelo de um único gene, qual dos genótipos abaixo é homozigoto recessivo?",a:["AA","Aa","aA","aa"],c:3,h:"Homo significa igual. Procure duas cópias iguais do alelo recessivo.",e:"aa é homozigoto recessivo: possui dois alelos recessivos iguais. Aa é heterozigoto."},
 {type:"APLICAÇÃO",q:"Em uma condição autossômica recessiva, dois pais portadores (Aa) não apresentam a condição. Qual é a chance de cada gestação resultar em uma criança aa?",a:["0%","25%","50%","100%"],c:1,h:"É o mesmo cruzamento Aa × Aa. Cada gestação é um evento independente.",e:"A chance é de 25% em cada gestação. O resultado de uma gravidez não altera matematicamente a probabilidade da próxima."}
],
pedigree: [
 {type:"HEREDOGRAMA",q:"Em um heredograma, qual símbolo tradicionalmente representa uma mulher?",a:["Quadrado","Círculo","Losango preenchido","Linha horizontal"],c:1,h:"O heredograma usa formas geométricas para representar sexo no modelo tradicional.",e:"Tradicionalmente, círculo representa mulher e quadrado representa homem. Símbolos preenchidos indicam indivíduos que manifestam a característica estudada."},
 {type:"HERANÇA AUTOSSÔMICA DOMINANTE",q:"Uma condição autossômica dominante costuma apresentar qual padrão no heredograma?",a:["Aparece apenas em homens","Pode aparecer em gerações sucessivas e afetar ambos os sexos","Só aparece quando os dois pais são afetados","É transmitida exclusivamente pela mãe"],c:1,h:"Dominante: uma cópia do alelo pode ser suficiente. Autossômica: não está restrita aos cromossomos sexuais.",e:"Uma condição autossômica dominante pode afetar homens e mulheres e frequentemente aparece em gerações sucessivas. Existem exceções, como penetrância reduzida e novas variantes."},
 {type:"HERANÇA LIGADA AO X",q:"Uma característica recessiva ligada ao cromossomo X tende a ser mais frequente em indivíduos XY porque:",a:["Possuem dois cromossomos X","Possuem apenas um cromossomo X, então uma variante recessiva nele pode se manifestar","Não possuem genes","O cromossomo Y sempre transmite a condição"],c:1,h:"Quem tem apenas uma cópia do X não possui outro X para mascarar uma variante recessiva.",e:"Indivíduos XY têm apenas um cromossomo X. Uma variante recessiva nesse X pode se manifestar. O padrão depende da condição e da herança envolvida."},
 {type:"LEITURA FAMILIAR",q:"Uma mulher afetada por uma condição autossômica recessiva (aa) tem filhos com um homem não afetado e não portador (AA). Qual será o genótipo dos filhos?",a:["Todos aa","Todos AA","Todos Aa, portadores sem manifestar a condição nesse modelo","Metade aa e metade AA"],c:2,h:"A mãe só pode fornecer o alelo a. O pai só pode fornecer A.",e:"Todos os filhos serão Aa nesse cruzamento. Serão portadores, mas não manifestarão a condição recessiva no modelo simplificado."},
 {type:"CONCEITO",q:"Em um heredograma, o que significa um indivíduo representado por um quadrado preenchido?",a:["Homem que manifesta a característica estudada","Mulher portadora obrigatoriamente","Homem sem a característica","Pessoa falecida obrigatoriamente"],c:0,h:"Quadrado = homem; preenchido = manifesta a característica representada.",e:"No padrão tradicional, quadrado indica homem e preenchimento indica que a pessoa manifesta a característica estudada. Símbolos adicionais podem indicar outras informações."}
],
probability: [
 {type:"PROBABILIDADE",q:"Em um cruzamento Aa × Aa, qual é a probabilidade de nascer uma criança com genótipo heterozigoto Aa?",a:["25%","50%","75%","100%"],c:1,h:"As quatro combinações são AA, Aa, Aa e aa.",e:"Duas das quatro combinações são Aa. Logo, 2/4 = 50%."},
 {type:"EVENTOS INDEPENDENTES",q:"Um casal tem uma criança sem uma condição recessiva. Isso muda a chance de 25% de a próxima criança ser aa, considerando pais Aa × Aa?",a:["Sim, cai para 0%","Sim, sobe para 50%","Não, continua 25% em cada gestação","Sim, passa para 75%"],c:2,h:"Cada gestação é um novo evento. O resultado anterior não altera a combinação genética possível na próxima.",e:"A probabilidade permanece 25% em cada gestação, assumindo o mesmo cruzamento e as mesmas condições. Eventos reprodutivos são tratados como independentes nesse cálculo."},
 {type:"RISCO GENÉTICO",q:"Dois portadores de uma condição autossômica recessiva (Aa × Aa) perguntam sobre a chance de uma criança ser portadora heterozigota. Qual resposta é correta?",a:["25%","50%","75%","100%"],c:1,h:"Duas das quatro combinações possíveis são Aa.",e:"A chance de heterozigose Aa é 50%. A chance de aa é 25% e de AA é 25%."},
 {type:"CÁLCULO",q:"Em um modelo de dominância completa, Aa × aa. Qual a chance de um descendente apresentar o fenótipo recessivo?",a:["0%","25%","50%","100%"],c:2,h:"O primeiro genitor fornece A ou a. O segundo sempre fornece a.",e:"As combinações são Aa e aa em proporções iguais. Portanto, 50% terão fenótipo recessivo."},
 {type:"RACIOCÍNIO",q:"Se a chance de um evento genético em cada gestação é de 1/4, qual é essa probabilidade em porcentagem?",a:["4%","20%","25%","40%"],c:2,h:"Divida 1 por 4 e multiplique por 100.",e:"1 ÷ 4 = 0,25. Multiplicando por 100, temos 25%."}
],
cytogenetics: [
 {type:"CITOGENÉTICA",q:"A trissomia 21 está associada a qual condição?",a:["Síndrome de Turner","Síndrome de Down","Síndrome de Klinefelter","Síndrome do X frágil"],c:1,h:"O número 21 indica o cromossomo que aparece em três cópias nessa condição.",e:"A síndrome de Down está associada à presença de material extra do cromossomo 21, frequentemente uma cópia adicional completa (trissomia 21)."},
 {type:"CARIÓTIPO",q:"Qual é o número típico de cromossomos em uma célula somática humana?",a:["23","44","46","48"],c:2,h:"São 23 pares de cromossomos.",e:"Células somáticas humanas geralmente possuem 46 cromossomos, organizados em 23 pares. Gametas geralmente possuem 23."},
 {type:"ALTERAÇÃO CROMOSSÔMICA",q:"A monossomia é caracterizada por:",a:["Um cromossomo a mais em um par","Ausência de um cromossomo de um par","Duplicação de todos os cromossomos","Troca de bases em um gene"],c:1,h:"Mono significa um: pense em apenas uma cópia onde normalmente haveria um par.",e:"Monossomia é a perda de um dos cromossomos de um par. É uma alteração numérica cromossômica."},
 {type:"SÍNDROME DE TURNER",q:"Qual cariótipo é classicamente associado à síndrome de Turner?",a:["47,XXY","47,XXX","45,X","47,+21"],c:2,h:"É uma condição associada à ausência total ou parcial de um cromossomo sexual; o cariótipo clássico tem 45 cromossomos.",e:"O cariótipo clássico é 45,X. Existem variantes e mosaicismos, então a avaliação citogenética é importante."},
 {type:"MUTAÇÃO",q:"Qual alternativa descreve melhor uma mutação gênica?",a:["Uma alteração na sequência de DNA","A presença de dois núcleos na célula","A divisão normal da célula","A produção de anticorpos"],c:0,h:"Gene é um segmento de DNA. Uma mutação pode alterar a sequência de suas bases.",e:"Mutação gênica é uma alteração na sequência de DNA. Seus efeitos variam: pode não ter efeito perceptível, alterar uma proteína ou contribuir para uma condição."}
],
clinical: [
 {type:"CASO CLÍNICO",q:"Durante o aconselhamento, um casal relata que ambos são portadores de uma condição autossômica recessiva. Qual orientação inicial é mais adequada?",a:["Garantir que todos os filhos terão a condição","Explicar que, em cada gestação, há 25% de chance de aa no modelo clássico e oferecer encaminhamento para aconselhamento genético","Dizer que não existe risco porque os pais não apresentam sintomas","Afirmar que apenas filhos homens serão afetados"],c:1,h:"Pais portadores podem não manifestar a condição. Use o cruzamento Aa × Aa e explique as probabilidades sem prometer resultados.",e:"No cruzamento Aa × Aa, a chance de aa é 25% em cada gestação. A equipe deve comunicar riscos com clareza e respeitar decisões informadas. O aconselhamento genético deve ser realizado por profissionais habilitados."},
 {type:"TRIAGEM E DIAGNÓSTICO",q:"Qual é a diferença geral entre um teste de triagem e um teste diagnóstico?",a:["São sempre iguais","A triagem estima risco e identifica quem pode precisar de avaliação; o diagnóstico busca confirmar ou excluir uma condição","A triagem confirma definitivamente qualquer doença","O diagnóstico serve apenas para escolher o sexo do bebê"],c:1,h:"Triagem aponta possibilidade/risco; diagnóstico investiga para confirmar ou afastar.",e:"Testes de triagem identificam pessoas com maior probabilidade de uma condição, mas não confirmam sozinhos. Testes diagnósticos são usados para confirmar ou excluir, conforme o contexto clínico."},
 {type:"ÉTICA EM SAÚDE",q:"Um paciente recebe um resultado genético e demonstra preocupação. Qual atitude da equipe de enfermagem é mais apropriada?",a:["Divulgar o resultado à família sem autorização","Julgar as escolhas do paciente","Acolher, preservar a confidencialidade e encaminhar para orientação especializada quando necessário","Prometer que a condição não terá consequências"],c:2,h:"Pense nos princípios de acolhimento, privacidade, autonomia e atuação dentro das competências profissionais.",e:"A equipe deve acolher sem julgamento, proteger a confidencialidade, respeitar a autonomia e encaminhar para profissionais habilitados quando necessário."},
 {type:"ACONSELHAMENTO",q:"Uma gestante pergunta se um resultado de triagem alterado significa que o bebê certamente tem uma condição genética. Qual resposta é mais adequada?",a:["Sim, o resultado sempre confirma","Não necessariamente; é preciso avaliação e, quando indicado, teste diagnóstico","Não existe possibilidade de alteração","O resultado deve ser ignorado"],c:1,h:"Resultado de triagem alterado indica necessidade de avaliação, não uma confirmação automática.",e:"Um resultado de triagem alterado não confirma por si só uma condição. É necessário explicar limitações, avaliar o contexto e discutir exames confirmatórios com a equipe responsável."},
 {type:"CUIDADO DE ENFERMAGEM",q:"Ao registrar informações sobre histórico familiar relevante para uma suspeita genética, a enfermagem deve:",a:["Registrar dados pertinentes com clareza e manter sigilo","Compartilhar em redes sociais para pedir opiniões","Registrar apenas se o paciente autorizar a divulgação pública","Omitir sempre o histórico familiar"],c:0,h:"O registro clínico deve ser pertinente, claro, seguro e protegido pelo sigilo profissional.",e:"Informações familiares relevantes devem ser registradas de forma objetiva, conforme protocolos e normas profissionais, preservando a privacidade e a confidencialidade."}
]
};

const modeNames = {punnett:"Quebra-cabeça genético",pedigree:"Investigação familiar",probability:"Desafio da probabilidade",cytogenetics:"Laboratório genético",clinical:"Casos clínicos"};
let currentMode="punnett", questions=[], index=0, score=0, correct=0, answered=false, wrongQuestions=[], reviewMode=false, streak=0, totalAnswered=0, totalCorrect=0;
const $ = id => document.getElementById(id);
function showScreen(id){document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));$(id).classList.add("active");window.scrollTo({top:0,behavior:"smooth"});}
function shuffle(arr){return [...arr].sort(()=>Math.random()-.5);}
function startGame(mode, useReview=false){
 currentMode=mode;reviewMode=useReview;questions=shuffle(useReview?wrongQuestions:bank[mode]);if(!questions.length){alert("Ainda não há questões erradas para revisar. Jogue um módulo primeiro!");return;}
 index=0;score=0;correct=0;showScreen("game-screen");renderQuestion();
}
function renderQuestion(){
 answered=false;const q=questions[index];
 $("game-module").textContent=reviewMode?"REVISÃO INTELIGENTE":"TREINAMENTO • "+String(Object.keys(bank).indexOf(currentMode)+1).padStart(2,"0");
 $("game-title").textContent=reviewMode?"Revisando seus erros":modeNames[currentMode];
 $("question-counter").textContent=`${index+1} / ${questions.length}`;
 $("progress-fill").style.width=`${(index/questions.length)*100}%`;
 $("question-type").textContent=q.type;$("game-points").textContent=score;
 $("question-text").textContent=q.q;$("question-visual").innerHTML=q.visual||"";
 $("feedback").className="feedback hidden";$("feedback").innerHTML="";$("next-btn").disabled=true;$("hint-btn").disabled=false;
 $("answers").innerHTML="";
 q.a.forEach((answer,i)=>{const btn=document.createElement("button");btn.className="answer";btn.innerHTML=`<span class="letter">${String.fromCharCode(65+i)}</span><span>${answer}</span>`;btn.addEventListener("click",()=>chooseAnswer(i));$("answers").appendChild(btn);});
}
function chooseAnswer(choice){
 if(answered)return;answered=true;const q=questions[index],ok=choice===q.c;
 document.querySelectorAll(".answer").forEach((b,i)=>{b.disabled=true;if(i===q.c)b.classList.add("correct");if(i===choice&&!ok)b.classList.add("wrong");});
 const fb=$("feedback");fb.className=`feedback ${ok?"good":"bad"}`;fb.innerHTML=`<strong>${ok?"✓ Muito bem! Resposta correta.":"✕ Quase! Vamos aprender com essa."}</strong>${q.e}`;
 if(ok){score+=100;correct++;streak++;totalCorrect++;}else{streak=0;if(!wrongQuestions.some(x=>x.q===q.q))wrongQuestions.push(q);}
 totalAnswered++;$("game-points").textContent=score;$("header-points").textContent=score;$("header-streak").textContent=streak;
 $("next-btn").disabled=false;$("hint-btn").disabled=true;updateHomeStats();
}
function showHint(){const q=questions[index];const fb=$("feedback");fb.className="feedback";fb.innerHTML=`<strong class="hint-text">💡 Dica</strong>${q.h}`;$("hint-btn").disabled=true;}
function nextQuestion(){if(index<questions.length-1){index++;renderQuestion();}else{finishGame();}}
function finishGame(){
 showScreen("result-screen");const pct=Math.round(correct/questions.length*100);
 $("result-icon").textContent=pct===100?"🏆":pct>=60?"🎉":"💪";
 $("result-title").textContent=pct===100?"Perfeito!":pct>=60?"Muito bem!":"Continue praticando!";
 $("result-message").textContent=pct>=60?"Você está construindo uma ótima base em genética. Continue assim!":"Não desanime. Revise as explicações e tente novamente. É assim que se aprende!";
 $("result-correct").textContent=`${correct}/${questions.length}`;$("result-score").textContent=score;$("result-percent").textContent=pct+"%";
 $("progress-fill").style.width="100%";updateHomeStats();
}
function updateHomeStats(){$("home-performance").textContent=totalAnswered?`${totalCorrect} acertos em ${totalAnswered} respostas (${Math.round(totalCorrect/totalAnswered*100)}% de aproveitamento).`:"Você ainda não respondeu questões.";}
function openReview(){
 showScreen("review-screen");const list=$("review-list");list.innerHTML="";
 if(!wrongQuestions.length){list.innerHTML="<div class='empty-state'>🎉 Nenhuma questão errada por enquanto! Jogue um módulo para começar sua revisão.</div>";$("review-play-btn").disabled=true;return;}
 $("review-play-btn").disabled=false;
 wrongQuestions.forEach(q=>{const item=document.createElement("div");item.className="review-item";item.innerHTML=`<b>${q.q}</b><p><strong>Resposta correta:</strong> ${q.a[q.c]}</p><p>${q.e}</p>`;list.appendChild(item);});
}
document.querySelectorAll(".module-card").forEach(b=>b.addEventListener("click",()=>startGame(b.dataset.mode)));
$("start-btn").addEventListener("click",()=>startGame("punnett"));
$("back-home").addEventListener("click",()=>showScreen("home-screen"));
$("hint-btn").addEventListener("click",showHint);$("next-btn").addEventListener("click",nextQuestion);
$("retry-btn").addEventListener("click",()=>startGame(currentMode,reviewMode));
$("result-home-btn").addEventListener("click",()=>showScreen("home-screen"));
$("review-home-btn").addEventListener("click",openReview);$("review-card").addEventListener("click",openReview);
$("review-back").addEventListener("click",()=>showScreen("home-screen"));
$("review-play-btn").addEventListener("click",()=>startGame(currentMode,true));
updateHomeStats();
