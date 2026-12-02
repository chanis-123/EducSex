// EducSex: interacciones del frontend y conexión opcional a Supabase.
const mythAnswer = document.getElementById('mythAnswer');
document.querySelectorAll('.myth-card').forEach(card => {
  card.addEventListener('click', () => {
    mythAnswer.textContent = card.dataset.answer;
    document.querySelectorAll('.myth-card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
  });
});

const questions = [
 {q:'¿Cuál es una fuente adecuada para consultar estadísticas oficiales?',a:['Un rumor en redes sociales','INEGI y dependencias de salud','Un comentario anónimo'],correct:1,why:'INEGI y las instituciones de salud publican información oficial. Revisa siempre el año y la metodología.'},
 {q:'¿Qué debes hacer si tienes una duda sobre salud sexual?',a:['Buscar orientación en personal de salud','Confiar en cualquier publicación','No preguntar nunca'],correct:0,why:'El personal de salud puede brindar orientación basada en evidencia y explicar los servicios disponibles.'},
 {q:'¿Qué significa recibir atención sin discriminación?',a:['Que todas las personas merecen respeto','Que solo algunas personas pueden preguntar','Que no puedes expresar dudas'],correct:0,why:'La atención debe ser respetuosa y sin discriminación.'},
 {q:'¿Qué ayuda a distinguir un mito de un dato confiable?',a:['Que muchas personas lo compartan','Que tenga fuente verificable y actualizada','Que aparezca en una imagen'],correct:1,why:'Busca instituciones responsables, fecha, metodología y datos que puedan verificarse.'}
];
let qIndex=0, score=0, answered=false;
const questionText=document.getElementById('questionText'), answers=document.getElementById('answers');
const feedback=document.getElementById('feedback'), next=document.getElementById('nextQuestion');
function renderQuestion(){
 const q=questions[qIndex]; answered=false;
 document.getElementById('questionCount').textContent=`Pregunta ${qIndex+1} de ${questions.length}`;
 document.getElementById('progressBar').style.width=`${(qIndex+1)/questions.length*100}%`;
 questionText.textContent=q.q; feedback.textContent=''; next.disabled=true;
 next.textContent=qIndex===questions.length-1?'Ver resultado':'Siguiente pregunta →';
 answers.innerHTML='';
 q.a.forEach((option,i)=>{const b=document.createElement('button');b.className='answer-option';b.textContent=option;b.type='button';b.addEventListener('click',()=>selectAnswer(i,b));answers.appendChild(b)});
}
function selectAnswer(index,button){
 if(answered)return; answered=true; const q=questions[qIndex];
 [...answers.children].forEach(b=>b.disabled=true);
 if(index===q.correct){score++;button.classList.add('selected');feedback.textContent='¡Correcto! '+q.why;feedback.style.color='#398b6d'}
 else{button.classList.add('selected');feedback.textContent='Aún puedes aprender. '+q.why;feedback.style.color='#a36a50';answers.children[q.correct].classList.add('selected')}
 next.disabled=false;
}
next.addEventListener('click',()=>{if(!answered)return;if(qIndex<questions.length-1){qIndex++;renderQuestion()}else{document.getElementById('quiz').classList.add('d-none');const result=document.getElementById('quizResult');result.classList.remove('d-none');result.innerHTML=`<span class="section-kicker">EVALUACIÓN COMPLETADA</span><h3>¡Gracias por participar!</h3><strong>${score}/${questions.length}</strong><p>Respuestas correctas. ${score===questions.length?'¡Excelente trabajo!':'Sigue explorando los módulos para reforzar lo aprendido.'}</p><button class="btn btn-brand" id="retryQuiz">Volver a intentar</button>`;document.getElementById('retryQuiz').addEventListener('click',()=>{qIndex=0;score=0;document.getElementById('quiz').classList.remove('d-none');result.classList.add('d-none');renderQuestion()})}});
renderQuestion();

// Chat demostrativo: no es IA ni almacena conversaciones.
const chatForm=document.getElementById('chatForm'), chatInput=document.getElementById('chatInput'), chatMessages=document.getElementById('chatMessages');
function botReply(message){
 const m=message.toLowerCase();
 if(/embaraz|retraso|prueba/.test(m))return 'Si existe la posibilidad de embarazo o tienes un retraso, acude a un centro de salud para recibir orientación y conocer cuándo realizar una prueba. No puedo diagnosticarte por chat.';
 if(/cond[oó]n|anticoncept|preven/.test(m))return 'El personal de salud puede explicarte los métodos anticonceptivos, su uso y cuál se adapta a tus necesidades. Los condones también ayudan a reducir el riesgo de ITS cuando se usan correctamente.';
 if(/derecho|privacidad|confiden/.test(m))return 'Tienes derecho a recibir información y trato respetuoso. Pregunta directamente en el servicio de salud cómo manejan la confidencialidad y sus límites legales.';
 if(/centro|cl[ií]nica|salud|ayuda/.test(m))return 'Puedes localizar unidades médicas desde la sección “Centros de apoyo”. Confirma dirección, horario y servicios directamente con la institución.';
 if(/mito|realidad/.test(m))return 'Revisa el módulo “Mitos y realidades”. Contrasta siempre la información con fuentes oficiales o personal de salud.';
 return 'Gracias por tu pregunta. Puedo orientar de forma general sobre prevención, derechos, embarazo adolescente y centros de apoyo. Para una situación personal, habla con personal de salud de confianza.';
}
chatForm.addEventListener('submit',e=>{
 e.preventDefault();const msg=chatInput.value.trim();if(!msg)return;
 if(msg.length>250)return;
 const user=document.createElement('div');user.className='user-message';user.textContent=msg;chatMessages.appendChild(user);
 const reply=document.createElement('div');reply.className='bot-message';reply.textContent=botReply(msg);chatMessages.appendChild(reply);
 chatInput.value='';chatMessages.scrollTop=chatMessages.scrollHeight;
});

// Login real opcional: requiere configurar Supabase y habilitar Auth.
// Se carga el SDK de forma dinámica solo si hay configuración válida.
async function initSupabase(){
 const cfg=window.EDUSEX_CONFIG||{};
 if(!cfg.SUPABASE_URL||!cfg.SUPABASE_ANON_KEY||cfg.SUPABASE_URL.includes('TU-PROYECTO')||cfg.SUPABASE_ANON_KEY.includes('TU-CLAVE'))return null;
 try{
  await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';s.onload=resolve;s.onerror=reject;document.head.appendChild(s)});
  return window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY);
 }catch(e){console.error('No se pudo cargar Supabase',e);return null}
}
let supabaseClient=null;initSupabase().then(client=>supabaseClient=client);
document.getElementById('loginForm').addEventListener('submit',async e=>{
 e.preventDefault();const msg=document.getElementById('loginMessage');msg.classList.remove('d-none','alert-danger','alert-success');
 if(!supabaseClient){msg.classList.add('alert-warning');msg.textContent='Modo demostración: configura SUPABASE_URL y SUPABASE_ANON_KEY en assets/config.js para activar el inicio de sesión real.';msg.classList.remove('alert-warning');msg.classList.add('alert-info');return}
 const {data,error}=await supabaseClient.auth.signInWithPassword({email:document.getElementById('email').value,password:document.getElementById('password').value});
 if(error){msg.classList.add('alert-danger');msg.textContent='No fue posible iniciar sesión. Verifica tus datos o consulta al administrador.';return}
 msg.classList.add('alert-success');msg.textContent='Sesión iniciada. Bienvenido/a.';
 const {data:profile,error:profileError}=await supabaseClient.from('profiles').select('role,full_name').eq('id',data.user.id).maybeSingle()
       console.log("ID del usuario:", data.user.id);
       console.log("Perfil encontrado:", profile);
       console.log("Error del perfil:", profileError);
 if(profileError || !profile || !['admin','profesor','estudiante'].includes(profile.role)){
   msg.classList.remove('alert-success');msg.classList.add('alert-warning');
   msg.textContent='Tu cuenta no tiene un perfil o rol válido. Solicita al administrador que configure tu perfil.';
   await supabaseClient.auth.signOut();return;
 }
 showRoleDashboard(profile.role, profile.full_name || data.user.email);
 bootstrap.Modal.getInstance(document.getElementById('loginModal'))?.hide();
 const toast=new bootstrap.Toast(document.getElementById('appToast'));document.getElementById('toastText').textContent='Sesión iniciada como '+roleLabel(profile.role)+'.';toast.show();
});


// Paneles diferenciados por rol. Los permisos reales también deben validarse en Supabase (RLS).
function roleLabel(role){return role==='admin'?'Administrador':role==='profesor'?'Profesor':'Estudiante';}
function showRoleDashboard(role,name){
 const section=document.getElementById('roleDashboard'),title=document.getElementById('dashboardTitle'),intro=document.getElementById('dashboardIntro'),content=document.getElementById('dashboardContent');
 const panels={
  admin:{title:'Panel de administrador',intro:`Hola, ${name}. Desde aquí puedes supervisar y organizar el contenido de EducSex.`,cards:[['Gestión de usuarios','Revisar cuentas y asignar roles de profesor o estudiante.','Usuarios'],['Contenido educativo','Administrar recursos, mitos, derechos y avisos publicados.','Recursos'],['Centros de apoyo','Revisar y actualizar centros médicos verificados.','Centros'],['Resultados','Consultar resultados generales de las evaluaciones.','Estadísticas']]},
  profesor:{title:'Panel de profesor',intro:`Bienvenido/a, ${name}. Aquí puedes acompañar el aprendizaje del grupo.`,cards:[['Material educativo','Consultar los módulos de derechos, prevención y mitos.','Material'],['Evaluaciones','Revisar el cuestionario y orientar a tus estudiantes.','Cuestionarios'],['Seguimiento académico','Consultar resultados de actividades cuando estén habilitados.','Seguimiento'],['Fuentes confiables','Compartir enlaces oficiales de salud y estadísticas.','Fuentes']]},
  estudiante:{title:'Panel de estudiante',intro:`¡Hola, ${name}! Aprende a tu ritmo y explora los recursos disponibles.`,cards:[['Aprender','Explorar información sobre salud sexual y reproductiva.','Explorar'],['Mitos y realidades','Identificar información confiable y aclarar dudas.','Conocer'],['Mi evaluación','Resolver el cuestionario interactivo.','Evaluarme'],['Red de apoyo','Localizar servicios de salud y orientación.','Buscar apoyo']]}
 };
 const data=panels[role];if(!data)return;title.textContent=data.title;intro.textContent=data.intro;content.innerHTML='';
 data.cards.forEach((item,i)=>{const col=document.createElement('div');col.className='col-md-6 col-xl-3';const card=document.createElement('div');card.className='role-card h-100';const n=document.createElement('span');n.className='role-card-number';n.textContent=String(i+1).padStart(2,'0');const h=document.createElement('h3');h.textContent=item[0];const p=document.createElement('p');p.textContent=item[1];const a=document.createElement('a');a.href=role==='estudiante'&&i===2?'#evaluacion':role==='estudiante'&&i===3?'#apoyo':role==='profesor'&&i===0?'#conoce':role==='profesor'&&i===3?'#estadisticas':role==='admin'&&i===2?'#apoyo':'#'+(role==='admin'?'estadisticas':'conoce');a.className='role-card-link';a.textContent=item[2]+' →';card.append(n,h,p,a);col.appendChild(card);content.appendChild(col);});
 section.classList.remove('d-none');section.scrollIntoView({behavior:'smooth'});
}
document.getElementById('logoutButton')?.addEventListener('click',async()=>{if(supabaseClient)await supabaseClient.auth.signOut();document.getElementById('roleDashboard').classList.add('d-none');document.getElementById('loginMessage').classList.add('d-none');document.getElementById('inicio').scrollIntoView({behavior:'smooth'});});
