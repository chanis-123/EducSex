# EducSex Villa Victoria

Sitio web académico de orientación sobre salud sexual y reproductiva, embarazo adolescente, derechos, fuentes oficiales y redes de apoyo.

## Contenido
- `index.html`: estructura y módulos del sitio.
- `assets/style.css`: diseño responsivo y estilos personalizados.
- `assets/app.js`: mitos y realidades, cuestionario automático, chat demostrativo y login opcional y paneles diferenciados por rol (administrador, profesor y estudiante).
- `assets/config.js`: URL y clave pública de Supabase.
- `supabase/schema.sql`: tablas, relaciones y políticas RLS iniciales.

## Cómo abrir
1. Descarga y descomprime el ZIP.
2. Abre la carpeta en Visual Studio Code.
3. Abre `index.html` con Live Server (o usa un servidor local).
4. Necesitas conexión a internet para Bootstrap, Google Fonts y el SDK opcional de Supabase.

## Configurar Supabase
1. Crea un proyecto en https://supabase.com/.
2. En SQL Editor ejecuta `supabase/schema.sql`.
3. En Project Settings > API copia Project URL y la clave pública `anon`/publishable.
4. Pega esos valores en `assets/config.js`.
5. En Authentication habilita Email/Password y crea cuentas de prueba.
6. Crea el perfil correspondiente en `public.profiles` para cada usuario. El rol administrador debe asignarlo el propietario desde un entorno seguro; nunca desde el formulario público.
7. Configura políticas adicionales antes de almacenar información real.

**Importante:** la pantalla de acceso se conecta a Supabase Auth al configurar las credenciales. El proyecto entregado no incluye credenciales reales ni una cuenta administradora. El panel de administración y las operaciones CRUD deben completarse con políticas y vistas protegidas antes de usarlo en producción.

## Personalizar datos locales
La consigna solicita cifras oficiales de embarazo adolescente para Villa Victoria y centros de salud locales. No se inventaron estadísticas, domicilios, teléfonos ni horarios. Añade datos solo después de verificarlos en INEGI, Secretaría de Salud del Estado de México e IMSS-Bienestar. Incluye año, definición, fuente y enlace.

El botón de mapa abre una búsqueda de centros de salud en Villa Victoria; el mapa no afirma que los resultados estén verificados por el proyecto.

## Chat
El chat incluido es una demostración con respuestas predefinidas en JavaScript. No es un chatbot de IA, no guarda mensajes y no sustituye atención médica. No solicites ni escribas datos personales en él.

## Seguridad y privacidad
- No publiques la clave `service_role` en frontend.
- Mantén RLS activado y prueba las políticas con cuentas distintas.
- No recolectes datos sensibles de menores.
- Publica avisos de privacidad y revisa requisitos legales antes de desplegar.
- La información educativa no sustituye consulta médica ni atención de emergencia.

## Publicar en GitHub Pages
1. Crea un repositorio en GitHub y sube todos los archivos.
2. En Settings > Pages selecciona la rama principal y la carpeta raíz (`/`).
3. Guarda y espera a que GitHub genere la URL.
4. Recuerda que GitHub Pages publica el frontend; Supabase debe configurarse por separado.

## Tecnologías
HTML5, CSS3, JavaScript, Bootstrap 5.3 y Supabase (Auth/PostgreSQL opcional).


## Roles y paneles
El inicio de sesión consulta el campo `role` de `public.profiles` y muestra un panel distinto:
- `admin`: gestión de usuarios, contenido, centros y resultados (estructura visual inicial).
- `profesor`: materiales, evaluaciones, seguimiento y fuentes.
- `estudiante`: recursos, mitos y realidades, cuestionario y red de apoyo.

Crea usuarios en Supabase Authentication y agrega su perfil en `public.profiles` con el mismo UUID. El rol se asigna desde un entorno seguro del administrador, nunca desde el formulario público. Los paneles son una interfaz inicial; las operaciones administrativas y reportes deben conectarse a consultas protegidas con RLS antes de producción.
