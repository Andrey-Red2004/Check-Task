# Informe técnico: Check Task

---

**Institución:** Universidad Técnica Nacional.

**Título del informe:** Desarrollo del Sistema de Gestión de Tareas "Check task".

**Autores:** Andrey Araya Quirós y Valeria Villalobos Pérez.

**Fecha de entrega:** 14 de marzo de 2025

---

## Resumen ejecutivo

Con este informe queremos cumplir el objetivo de dar a conocer todo el proceso de la creación de Check Task, como las tecnologías utilizadas y sus funciones que ayudarán al usuario.

Check Task es una aplicación diseñada para mejorar la organización y gestión de tareas tanto en actividades del trabajo como personales y de más. Su objetivo principal es permitir a los usuarios registrar, modificar y hacer seguimiento de sus actividades, asegurando una mejor distribución del tiempo.

El sistema se basa en un enfoque simple fácil de usar para el usuario, proporcionando funcionalidades clave como la creación de tareas con categorías y etiquetas, la asignación de prioridades, la definición de fechas límite y el seguimiento del estado de cada tarea (pendiente, en progreso o completada). Además, cuenta con una interfaz fácil de usar, optimizada para la productividad.

Para su desarrollo, se utilizó un enfoque orientado a objetos con tecnologías modernas, incluyendo lenguaje de programación, framework, y base de datos, asegurando escalabilidad y eficiencia, durante las pruebas se evaluó el desempeño del sistema y su facilidad de uso, logrando buenos resultados en funcionalidad y experiencia del usuario.

Check Task representa una solución práctica para mejorar la organización y el cumplimiento de actividades, ofreciendo una herramienta efectiva para individuos y equipos que buscan optimizar su gestión del tiempo y productividad.

## Índice

1. Portada
2. Resumen ejecutivo
3. Índice
4. Introducción
   - 4.1 Contextualización del problema
   - 4.2 Objetivos
5. Introducción
   - 5.1 Alcance
6. Marco Teórico
   - 6.1 Conceptos clave
   - 6.2 Tecnologías utilizadas
   - 6.3 Metodologías aplicadas
7. Metodología
   - 7.1 Descripción del enfoque
   - 7.2 Herramientas
   - 7.3 Procedimiento
8. Metodología
   - 8.1 Procedimiento
   - 8.2 Criterios de evaluación
9. Desarrollo de Resultados
   - 9.1 Pruebas realizadas
10. Desarrollo de Resultados
    - 10.1 Pruebas realizadas
    - 10.2 Funciones del sistema y evaluación de resultados
11. Conclusiones y Recomendaciones
12. Referencias

## Introducción

Para el desarrollo de Check Task esta como objetivo proporcionar una solución eficaz para la gestión y organización de tareas, mejorando la productividad personal mediante el uso de tecnologías avanzadas y un diseño intuitivo. En este informe se detalla el proceso de desarrollo de la aplicación, desde la concepción de la idea hasta su implementación final, explicando las metodologías empleadas, las tecnologías utilizadas y los resultados obtenidos tras las pruebas realizadas.

En este documento, se presentan los conceptos clave que fundamentan la aplicación, como la gestión de tareas, la experiencia del usuario y la seguridad de la información. Además, se describen las herramientas y lenguajes de programación seleccionados para garantizar un rendimiento óptimo y una experiencia satisfactoria para los usuarios. El informe también aborda la metodología de desarrollo empleada, en la cual se utilizaron los enfoques de Scrum y Agile para asegurar que la aplicación evolucionara de acuerdo con las necesidades cambiantes y los comentarios de los usuarios.

El propósito de este informe es ofrecer una visión detallada del proceso de creación de Check Task, evaluando su eficacia, desempeño y las mejoras futuras que se planean implementar para maximizar su utilidad en la gestión de tareas y organización personal.

### 4.1 Contextualización del problema

En la actualidad, la gestión eficiente de tareas es muy importante, tanto en el ámbito personal como profesional, se necesita una herramienta capaz de organizar pendientes por nivel de importancia, al igual que evidenciar si la tarea está sin realizar, en proceso o completada, esto abriría muchas oportunidades para organizar el tiempo y actividades de las personas. Fue por esa necesidad que decidimos crear Check Task, esta aplicación busca dar solución al problema de la organización ineficiente de tareas, bridando una herramienta fácil de manejar y accesible para todas las personas. Este informe explica el desarrollo de la aplicación, describiendo sus funcionalidades y el impacto esperado.

### 4.2 Objetivos

• Diseñar una aplicación que permita gestionar tareas de manera eficiente.
• Implementar categorías y estados de tareas para mejorar la organización.
• Garantizar una interfaz intuitiva y accesible.

### 5.1 Alcance

**Características que cubre:**
• Crear, editar y eliminar tareas fácilmente.
• Organizar las tareas por categorías (ej. trabajo, estudio, personal, nivel de importancia).
• Marcar tareas como pendientes, en progreso o completadas.
• Asignar fechas límite para llevar un mejor control.
• Notificaciones dentro de la aplicación para recordar tareas.
• Un diseño fácil de usar para cualquier persona.

**Características que no cubre por ahora:**
• No se conecta con otras aplicaciones como Google Calendar.
• No permite trabajo en equipo dentro de la plataforma.

## Marco teórico

Para este trabajo se tomaron en cuenta los puntos de los conceptos claves, las tecnologías y metodologías que se han utilizado. Todo lo que seleccionamos fue así porque que son las herramientas que mejor se adaptan a la aplicación.

### 6.1 Conceptos clave

El desarrollo de Check Task se basa en diversos conceptos y enfoques teóricos relacionados con la gestión de tareas y el desarrollo de software, entre otros. En esta sección se presentan los fundamentos clave que sustentan el proyecto.

• **Gestión de tareas:** Es la organización y administración de actividades que se realizan para mejorar la productividad.
• **Productividad:** Es la eficiencia en el uso del tiempo y recursos para completar tareas.
• **Interfaz del usuario:** Es el diseño visual y experiencia de uso de la aplicación.
• **Experiencia del usuario:** Facilidad con la que los usuarios pueden interactuar con Check Task.
• **Base de datos:** Es el sistema de almacenamiento de la información estructurada.
• **Desarrollo web:** Es la creación de aplicaciones accesibles en distintos dispositivos.
• **Automatización de tareas:** Son las funcionalidades que facilitan la ejecución de tareas.
• **Seguridad de la información:** Es la protección que se le brinda a los datos almacenados en la aplicación.

### 6.2 Tecnologías utilizadas

Para el desarrollo de Check Task se utilizaron tecnologías que garantizan la eficacia y el rendimiento de la aplicación para así ofrecer una mejor experiencia a los usuarios.

**Base de datos:** Para el desarrollo de Check Task se utilizaron los sistemas de base de datos MySQL y FireBase porque son sistemas que ofrecen muchas ventajas como la confiabilidad de uso, estabilidad, confiabilidad, rendimiento y seguridad.

**Lenguajes de programación**

**Java:** Fue utilizado porque ayuda mucho en el rendimiento de la estabilidad de los programas, su sistema de desarrollo de software es muy útil y seguro y también por su buen rendimiento para crear aplicaciones dinámicas e interactivas.

**SQL:** Fue utilizado porque es bastante bueno a la hora de manipular y acceder a las bases de datos, por lo que se hizo bastante eficaz para la creación de base de datos.

### 6.3 Metodologías utilizadas

**Scrum:** Metodología en la que se divide el trabajo en pedazos pequeños (sprints) y se revisa constantemente para mejorarlo.

**Agile:** En esta metodología se trabaja por partes y se mejora poco a poco con la opinión de los usuarios.

## Metodología

Para el desarrollo de Check Task, se utilizó la metodología Agile junto con Scrum. Agile permite un enfoque flexible y adaptativo, mientras que Scrum organiza el trabajo en sprints cortos para asegurar entregas frecuentes y mejoras continuas.

Se emplearon herramientas como Jira para la gestión del proyecto, GitHub para el control de versiones y Selenium para pruebas automatizadas. Este enfoque permitió desarrollar la aplicación de forma eficiente, asegurando calidad y cumplimiento de las necesidades del usuario.

### 7.1 Descripción del enfoque

Para crear y mejorar Check Task, se usó la metodología Agile junto con Scrum, ya que es perfecto para proyectos que van cambiando y mejorando con el tiempo. Esto permitió ir ajustando la aplicación y adaptándola a nuevas tecnologías según lo que se necesitaba.

### 7.2 Herramientas

• **Gestión de proyectos:** Para esta área se utilizó el programa de gestión de proyectos Jira por ser un equipo muy ágil y con un buen desarrollo en el software.

• **Desarrollo:** Para esta parte se utilizó Java y Python por ser lenguajes de programación bastante seguros, muy desarrollados y con un buen control de base de datos.

• **Control de versiones:** Se utilizó GitHub por ser un programa que acepta todos son los lenguajes de programación sin ningún tipo de inconveniente, por lo que esto facilita darles un buen mantenimiento a las aplicaciones de software.

• **Pruebas:** El sistema que fue utilizado fue Selenium porque es compatible con la mayoría de los navegadores, además de ser un sistema abierto que lo hace muy sencillo de trabajar, también es fácil de integrar con herramientas como frameworks de prueba automatizada.

• **Despliegue:** Se usaron los sistemas Google Play y GitLab, por ser de los sistemas más utilizados en todo el mundo y también por ser gratuitos, por lo que los hace de libre acceso para todo el público.

### 7.3 Procedimiento

Para el desarrollo de Check Task, se siguió un proceso estructurado que permitió llevar el problema de manera ordenada y eficiente. A continuación, se describen las principales etapas seguidas desde la planificación hasta la ejecución del proyecto:

• **Análisis de requisitos:** Se definen las necesidades del usuario, estableciendo las funciones esenciales que debían incluir en la aplicación, como la creación, edición y organización de tareas.

• **Diseño del sistema:** Se crearon los primeros bocetos y prototipos de la interfaz de usuario, asegurando que la aplicación fuera intuitiva y fácil de usar. También se diseñó la arquitectura del sistema, definiendo la estructura de la base de datos y la comunicación entre los diferentes componentes.

• **Selección de herramientas y tecnologías:** Se eligieron los lenguajes de programación, frameworks y base de datos adecuados para garantizar un desarrollo eficiente y un buen rendimiento del sistema.

• **Implementación:** Se desarrollaron las funcionalidades clave de la aplicación, comenzando con la estructura básica y luego añadiendo características como la clasificación de tareas y la asignación de estados.

• **Pruebas y corrección de errores:** Se realizaron pruebas funcionales y de usabilidad para detectar posibles fallos y optimizar la experiencia del usuario. Esto incluyó la validación del correcto almacenamiento de datos y el rendimiento del sistema.

• **Despliegue y evaluación final:** Una vez completadas las pruebas, se revisó la aplicación en su conjunto para garantizar su correcto funcionamiento antes de su implementación final.

Este enfoque permitió desarrollar un sistema estable, funcional y adaptado a las necesidades de los usuarios, asegurando que Check Task cumpliera con los objetivos planteados desde la fase inicial del proyecto.

### 8.2 Criterios de evaluación

Para la aplicación de Check Task se realizaron pruebas para verificar su eficacia, y según las pruebas realizadas es una aplicación con un buen funcionamiento, rendimiento, seguridad y con buenas funciones. Las pruebas que se realizaron fueron: Pruebas unitarias, funcionales, de carga y rendimiento y de seguridad.

## Desarrollo de resultados

El desarrollo de Check Task siguió un proceso ordenado para conseguir una aplicación funcional y fácil de usar. Aquí se presentan sus principales características y los resultados de las pruebas, asegurándose que cumpliera con sus objetivos.

### 9.1 Pruebas realizadas

El proceso de pruebas es importante para asegurar que Check Task funcione correctamente y brinde una buena experiencia al usuario. Las pruebas se realizan en varias fases del ciclo de vida de la aplicación, desde el desarrollo inicial hasta la fase de producción. El propósito de las pruebas es identificar errores, evaluar la efectividad de las funciones claves y asegurar que la aplicación sea estable, rápida y segura.

**Pruebas unitarias**

Las pruebas unitarias se realizan para verificar que cada módulo o componente individual de la aplicación funcione correctamente, estas pruebas se llevan a cabo principalmente durante la fase de desarrollo y se centraron en las funciones que permiten:
• La creación y edición de tareas.
• El establecimiento de prioridades.
• La configuración de recordatorios y notificaciones.

**Pruebas funcionales**

Las pruebas funcionales se realizan para asegurarse de que la aplicación cumpla con las expectativas y requisitos especificados en términos de funcionalidad, se probó la creación, asignación, edición, eliminación y seguimiento de tareas. También se verifica la correcta sincronización de datos entre diferentes dispositivos.

**Pruebas de carga y rendimiento**

Las pruebas de carga y rendimiento son importantes para asegurar que la aplicación maneje grandes cantidades de datos, como una lista extensa de tareas, se realizan pruebas bajo condiciones de carga elevada para medir la capacidad de respuesta de la aplicación. Su objetivo es asegurar que la aplicación siga siendo eficiente y no tenga ningún tipo de caídas ni retrasos.

**Pruebas de seguridad**

Las pruebas de seguridad se centran en proteger los datos de los usuarios, especialmente en términos de almacenamiento y transmisión de información, se realizan pruebas de vulnerabilidad para verificar que la aplicación esté protegida contra posibles ataques, como inyecciones SQL, accesos no autorizados. Su objetivo es asegurar que los datos de los usuarios estén protegidos y que no haya riesgos de seguridad.

### 10.2 Funciones del sistema y evaluación de resultados

Las pruebas confirmaron que Check Task gestiona tareas de forma eficaz, permitiendo crear, asignar, editar y eliminar sin problemas. Se demostró que las tareas se agregan correctamente y los cambios se guardan de inmediato. Así son las funciones de Check Task:

• **Definición de requisitos:** Se hacen entrevistas y encuestas a los usuarios para crear una recolección de datos, se identifican las características claves de la aplicación y con esto los usuarios pueden crear la rutina que deseen para sus tareas y priorizar las que consideren más importantes.

• **Añadir una tarea:** En el campo de texto, se escribe el nombre de la tarea que se desee agregar y se le da "click" en el botón "Añadir" para agregarla a la lista de tareas pendientes.

• **Marcar tareas como completadas:** Cuando ya este una tarea completada, se le da un "click" en el botón de (check) e inmediatamente la tarea se marcará como completada.

• **Eliminar tareas:** Si alguna tarea ya no es relevante o necesaria simplemente se le da "click" en el botón de "X" que estará al lado de la tarea, luego aceptar si realmente si se quiere eliminar (o cancelar si no se quiere eliminar) y la tarea se eliminará de la lista de tareas.

• **Editar tareas:** Si alguna tarea necesita ser remplazada de función o se agregó incorrectamente se le puede dar "click" en el símbolo de lápiz a la par de la tarea y la "X".

• **Priorizar tareas:** Si una tarea tiene más importancia que otras se le puede dar "click" en el botón que está a la izquierda de la tarea y automáticamente esta tarea de va a fijar en el primer lugar de la lista de tareas.

• **Tiempo límite de las tareas:** Si una tarea requiere tiempo límite para ser realizada, se le puede dar "click" en el botón en de reloj que está en la esquina superior derecha, luego se selecciona la tarea que requiere de tiempo límite y se establece la fecha y hora límite de la tarea.

## Conclusiones y Recomendaciones

El desarrollo de Check Task logró ofrecer una solución eficiente y sencilla para la gestión de tareas, ayudando a los usuarios a organizar mejor sus actividades y mejorar su productividad. La aplicación permite crear, modificar y clasificar tareas por estado y categoría, lo que facilita un mejor control del tiempo y las responsabilidades.

Durante el proceso de desarrollo, descubrimos que una interfaz intuitiva y minimalista mejora por mucho la experiencia del usuario, permitiendo que cualquier persona pueda utilizar la aplicación sin necesidad de conocimientos técnicos. Además, el uso de metodologías ágiles permitió realizar mejoras constantes, asegurando un sistema funcional y estable.

Sin embargo, se identificaron algunas limitaciones en esta primera versión:
• No cuenta con integración con otras aplicaciones como Google Calendar.
• No permite el trabajo colaborativo entre varios usuarios.

Para futuras versiones se propone:
• Integrar la aplicación con herramientas externas como Google Calendar para una mejor sincronización de tareas.
• Expandir las opciones para categorizar las tareas.
• Agregar opciones de personalización en la aplicación, como colores, fondos, entre otras.
• Incluir funciones colaborativas para que los usuarios puedan compartir tareas con otros y editarlas juntos.

Con estas mejoras, Check Task podría convertirse en una herramienta aún más útil y completa para la organización personal y profesional.

## Referencias

Blasco Blanquer, E. (2016). *Desarrollo de aplicaciones iOS con Swift*. Colección Banco de la República | Colombia: Digitalia Hispánica. https://utn-primo.hosted.exlibrisgroup.com/permalink/f/18bcglt/TN_cdi_proquest_ebookcentral_EBC5758931

Castillo Pantoja, H. e. (2024). *Gestión de la programación de tareas para producción en talleres de maquinado con sistemas MOEAs*. Latinoamérica: Dialnet. https://utn-primo.hosted.exlibrisgroup.com/primo-explore/fulldisplay?docid=TN_cdi_dialnet_primary_oai_dialnet_unirioja_es_ART0001664162&context=PC&vid=UTN&lang=es_CR&search_scope=utn_scope&adaptor=primo_central_multiple_fe&tab=utn_tab&query=any,contains,sistemas%20de%20gesti%C3%B3n%20de%20tareas&mode=simple

Leytón-Yela, G.-V. e. (2022). *Desarrollo de aplicaciones iOS con Swift*. Calsas|Colombia: DOAJ. https://utn-primo.hosted.exlibrisgroup.com/primo-explore/fulldisplay?docid=TN_cdi_doaj_primary_oai_doaj_org_article_7ccf56c944e340a2979105a85d541567&context=PC&vid=UTN&lang=es_CR&search_scope=utn_scope&adaptor=primo_central_multiple_fe&tab=utn_tab&query=any,contains,herramientas%20de%20programaci%C3%B3n&offset=0

Knight, B. &. (2007). *Expert SQL Server 2005 Integration Services*. Estados Unidos: Hoboken: Wrox. https://utn-primo.hosted.exlibrisgroup.com/primo-explore/fulldisplay?docid=TN_cdi_skillsoft_books24x7_bks00020555&context=PC&vid=UTN&lang=es_CR&search_scope=utn_scope&adaptor=primo_central_multiple_fe&tab=utn_tab&query=any,contains,baase%20de%20datos&mode=simple