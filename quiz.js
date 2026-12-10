"use strict";
/** Cuestionario sin identificación ni persistencia. Todas las respuestas residen en el navegador.
 * Adaptado del Google Forms del Paseo Filosófico aportado por el profesor y de la pregunta
 * del río Esgueva recuperada de la web histórica. No se envían datos a ningún servidor.
 * El nombre de la concejala es propio de la edición 2026 y habrá que cambiarlo otros años.
 */
const QUIZ_QUESTIONS = [
 {id:'ayto', q:'¿Quién nos recibió en el Ayuntamiento de Valladolid?', options:['D.ª Carolina del Bosque Peón','D. Óscar Puente','D.ª Irene Carvajal Crusat','D. Jesús Julio Carnero','D.ª M.ª Teresa Martínez Jiménez'], correct:0, explanation:'La visita de esta edición corresponde a la concejala de Juventud, D.ª Carolina del Bosque Peón.'},
 {id:'columna', q:'La Plaza Mayor de Valladolid esconde un secreto en sus columnas. ¿Cuál es?', options:['Una columna está construida a partir de una antigua columna romana','Una columna es de metal','Una columna tiene una pequeña inscripción con referencia a una leyenda','Una columna sirvió para atar a los prisioneros durante la Inquisición'], correct:1, explanation:'Una de las columnas es un soporte metálico revestido de piedra para armonizar con las demás.'},
 {id:'coso', q:'Plaza del Viejo Coso. ¿Cuál fue la función inicial de esta plaza?', options:['Plaza de toros','Mercado','Patio interior de viviendas','Parque privado'],correct:0,explanation:'El recinto fue una plaza de toros antes de su transformación en viviendas. No es una visita obligatoria; se puede investigar.'},
 {id:'pasaje',q:'Pasaje Gutiérrez. ¿Quién fue su arquitecto?',options:['Jerónimo Ortiz de Urbina','Jacobo Romo','Gutiérrez Prieto','Alfonso Fungairiño'],correct:0,explanation:'Jerónimo Ortiz de Urbina diseñó el pasaje comercial a finales del siglo XIX.'},
 {id:'tabas',q:'Patio de las Tabas, en Las Francesas. ¿Qué son las tabas del suelo?',options:['Huesos del antiguo cementerio de las monjas','Huesos de animales','Piedras de río','Mármol blanco de Carrara'],correct:1,explanation:'Las tabas son huesos de animales, concretamente astrágalos, utilizados en el pavimento.'},
 {id:'rio',q:'¿En qué calle estaba el antiguo puente de la Puerta del Campo o de la Mancebía, sobre el Esgueva?',options:['Calle Santiago','Calle Platerías','Calle Angustias','Calle Mantería'],correct:0,explanation:'En la CALLE SANTIAGO se conservan baldosas de distinto color que recuerdan el trazado del viejo puente. No hay que ir a buscar el cauce actual del Esgueva.'},
 {id:'zorrilla',q:'Plaza de Zorrilla. Para la cara de la estatua de José Zorrilla utilizaron…',options:['Un retrato del autor','Una imagen de Gustavo Adolfo Bécquer','Una imagen de su hijo, dado que no había imágenes del autor','La máscara mortuoria del autor'],correct:3,explanation:'Para modelar el rostro del poeta se utilizó su máscara mortuoria.'}
];
(function(){
 const $=id=>document.getElementById(id);
 const form=$('local-quiz'); if(!form)return;
 let step=0, answers=Array(QUIZ_QUESTIONS.length).fill(null), done=false;
 function render(){
  const q=QUIZ_QUESTIONS[step]; $('quiz-progress-label').textContent=`Pregunta ${step+1} de ${QUIZ_QUESTIONS.length}`;
  $('quiz-progress').setAttribute('aria-valuenow',String(step+1));
  $('quiz-progress-fill').style.width=`${100*(step+1)/QUIZ_QUESTIONS.length}%`;
  $('quiz-prompt').textContent=q.q;
  const wrap=$('quiz-options');wrap.replaceChildren();
  q.options.forEach((v,i)=>{const label=document.createElement('label');label.className='quiz-choice';const radio=document.createElement('input');radio.type='radio';radio.name='answer';radio.value=String(i);radio.checked=answers[step]===i;const text=document.createElement('span');text.textContent=v;label.append(radio,text);wrap.append(label);radio.addEventListener('change',()=>{answers[step]=i;$('quiz-next').disabled=false;$('quiz-hint').textContent='';});});
  $('quiz-prev').disabled=step===0;
  $('quiz-next').disabled=answers[step]===null;
  $('quiz-next').textContent=step===QUIZ_QUESTIONS.length-1?'Corregir test':'Siguiente →';
  $('quiz-hint').textContent='';
 }
 function result(){
  done=true; const count=QUIZ_QUESTIONS.reduce((sum,q,i)=>sum+(answers[i]===q.correct?1:0),0), grade=Math.round(count/QUIZ_QUESTIONS.length*100)/10;
  form.hidden=true;$('quiz-result').hidden=false;
  $('quiz-score').textContent=`${count} / 7`;
  $('quiz-grade').textContent=`${grade.toLocaleString('es-ES',{maximumFractionDigits:1})} sobre 10`;
  $('quiz-feedback').textContent=count===7?'Has descubierto todos los secretos':count>=5?'Buen trabajo de investigación':count>=3?'Aún quedan secretos por descubrir':'La ciudad te invita a mirar otra vez';
  $('quiz-result-description').textContent=count===7?'Has prestado atención a los detalles que suelen pasar desapercibidos.':count>=5?'Un par de detalles se te han escapado. Vuelve a observar el recorrido.':count>=3?'Has aprendido parte de la historia de Valladolid. Sigue investigando.':'Repasa las pistas del paseo y prueba de nuevo.';
 }
 $('quiz-prev').addEventListener('click',()=>{if(step>0){step--;render();}});
 $('quiz-next').addEventListener('click',()=>{if(answers[step]===null){$('quiz-hint').textContent='Elige una respuesta antes de continuar.';return;}if(step===QUIZ_QUESTIONS.length-1){result();return;}step++;render();});
 $('quiz-retry').addEventListener('click',()=>{step=0;answers.fill(null);done=false;$('quiz-result').hidden=true;form.hidden=false;render();});
 render();
})();
