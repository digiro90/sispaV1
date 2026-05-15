import { User } from '../types';

export interface UmssSubject {
    teacherSisCode: string;
    career: string;
    subject: string;
    group: string;
    sigla: string;
    level: string;
    prerequisites: string;
    workload: string; // Carga horaria
    
    // Contact info specific to this entry in the doc
    email: string;
    phone: string; // Teléfono
    cellphone: string; // Celular
    address: string; // Dirección

    objectives: string; // General Objectives
    specificObjectives: string; // Specific Objectives / Purposes
}

// 1. TEACHERS LIST (User = SIS, Pass = SIS)
export const UMSS_TEACHERS: User[] = [
    { name: "FRANCISCO JAVIER TAPIA CASTELLÓN", code: "199600023", email: "f.tapia@umss.edu", password: "199600023", recoveryCode: "199600023" },
    { name: "MOISES ANTURIANO URTADO", code: "200900176", email: "moisesanturiano@gmail.com", password: "200900176", recoveryCode: "200900176" },
    { name: "DIEGO FERNANDO FERRERYRA COLQUE", code: "201100364", email: "d.ferreyra@umss.edu", password: "201100364", recoveryCode: "201100364" },
    { name: "A. MARCIA VARGAS TORRICO", code: "200000329", email: "Ana.vargas@umss.edu", password: "200000329", recoveryCode: "200000329" },
    { name: "SONIA ELIZABETH JIMENES CLAROS", code: "198500020", email: "Soniajimenez777@gmail.com", password: "198500020", recoveryCode: "198500020" },
    { name: "SHIRLEY PATRICIA SABA LOBO", code: "201100164", email: "sh.saba@umss.bo", password: "201100164", recoveryCode: "201100164" },
    { name: "MARCELA E. AGUILAR CHAVARRIA", code: "199800052", email: "m.aguilar@umss.edu", password: "199800052", recoveryCode: "199800052" },
    { name: "WILLY JAVIER ROCABADO AÜE", code: "201100073", email: "wi.rocabado@umss.edu", password: "201100073", recoveryCode: "201100073" },
    { name: "FREDDY JALDIN A", code: "199800055", email: "freddy.jaldin@umss.edu", password: "199800055", recoveryCode: "199800055" },
    { name: "WILLIAM PETER CAMACHO ROJAS", code: "200900177", email: "williamcamacho.arq@gmail.com", password: "200900177", recoveryCode: "200900177" },
    { name: "GONZALO RONALD CRESPO ZAPATA", code: "200000311", email: "go.crespo@umss.edu.bo", password: "200000311", recoveryCode: "200000311" },
    { name: "ALEX FERNANDO HINOJOSA LUIZAGA", code: "201200240", email: "alexfh9911@hotmail.com", password: "201200240", recoveryCode: "201200240" },
    { name: "PAUL PINEDA GAMARRA", code: "199800103", email: "p.pineda@umss.edu", password: "199800103", recoveryCode: "199800103" },
    { name: "VLADIMIR AGUILAR MONTAÑO", code: "198000026", email: "vl.aguilar@umss.edu", password: "198000026", recoveryCode: "198000026" },
    { name: "HUGO EDWIN MAGNE SOTOMAYOR", code: "198000012", email: "hemagnes@gmail.com", password: "198000012", recoveryCode: "198000012" },
    { name: "MARCO ANTONIO MACIAS ABASTO", code: "200400153", email: "m.macias@umss.edu", password: "200400153", recoveryCode: "200400153" },
    { name: "MIGUEL ALEJANDRO FLORES RIOJA", code: "200900178", email: "mig.flores@umss.edu.bo", password: "200900178", recoveryCode: "200900178" },
    { name: "DIEGO RENATO ECHEVERS TORREZ", code: "200000312", email: "dieg.echevers@umss.edu", password: "200000312", recoveryCode: "200000312" },
    { name: "CÉSAR A. ESTRADA E.", code: "198700029", email: "estradius@hotmail.com", password: "198700029", recoveryCode: "198700029" },
    { name: "FEDERICO MARCELO LEONI MERCADO", code: "200600083", email: "f.leoni@umss.edu", password: "200600083", recoveryCode: "200600083" },
    { name: "MICAEL ADONAI GUZMAN VEGA", code: "200100409", email: "mi.guzman@umss.edu.bo", password: "200100409", recoveryCode: "200100409" },
    { name: "JOSÉ LUIS ALMARAZ CABALLERO", code: "198000033", email: "jos.almaraz@umss.edu.bo", password: "198000033", recoveryCode: "198000033" },
    { name: "JUAN CARLOS SOTO PAREJA", code: "200500253", email: "jsotopareja@yahoo.com", password: "200500253", recoveryCode: "200500253" },
    { name: "JORGE FERNANDO ZERAÍN ABECIA", code: "200900319", email: "jo.zerain@umss.edu", password: "200900319", recoveryCode: "200900319" },
    { name: "PATRICIA DUERI", code: "199800054", email: "p.dueri@umss.edu", password: "199800054", recoveryCode: "199800054" },
    { name: "JAIME ALZÉRRECA PÉREZ", code: "200300090", email: "j.alzerreca@umss.edu", password: "200300090", recoveryCode: "200300090" },
    { name: "ANDRÉS MILTON COCA CARASILA", code: "201000098", email: "m.coca@umss.edu", password: "201000098", recoveryCode: "201000098" },
    { name: "JORGE EDGAR CAMACHO SAAVEDRA", code: "200300087", email: "j.camacho@umss.edu.bo", password: "200300087", recoveryCode: "200300087" },
    { name: "JORGE PABLO FAJARDO POZO", code: "200100375", email: "j.fajardo@umss.edu", password: "200100375", recoveryCode: "200100375" },
    { name: "FRANCISCO CORTÉS ARCE", code: "201100072", email: "francisco.cortes@umss.edu", password: "201100072", recoveryCode: "201100072" },
    { name: "ANDRÉS MARIO LANZA REYNOLDS", code: "201600347", email: "a.lanza@umss.edu", password: "201600347", recoveryCode: "201600347" },
    { name: "ORLANDO DAVID ARRATIA JIMÉNEZ", code: "200400076", email: "orlandoarratia@umss.edu", password: "200400076", recoveryCode: "200400076" },
    { name: "RAMIRO JOSE IGLESIAS PEREZ", code: "200400418", email: "RJIGLESIAS@GMAIL.COM", password: "200400418", recoveryCode: "200400418" },
    { name: "BESSIE DANIELA PACHECO TEJERINA", code: "201800060", email: "b.pacheco@umss.edu", password: "201800060", recoveryCode: "201800060" },
    { name: "CARLOS ERNESTO PARAVICINI ZARATE", code: "201900236", email: "c.paravicini@umss.edu.bo", password: "201900236", recoveryCode: "201900236" },
    { name: "JUAN CARLOS PRUDENCIO CAMACHO", code: "198000340", email: "juca.pru@gmail.com", password: "198000340", recoveryCode: "198000340" },
    { name: "GONZALO JAVIER TÉLLEZ LIENDO", code: "200800150", email: "g.tellez@umss.edu", password: "200800150", recoveryCode: "200800150" }
];

// 2. SUBJECTS LIST (Linked to Teachers)
export const UMSS_SUBJECTS: UmssSubject[] = [
    {
        teacherSisCode: "199600023",
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TALLER I", group: "A1", sigla: "", level: "PRIMER AÑO", prerequisites: "Examen de ingreso", workload: "10",
        email: "f.tapia@umss.edu", phone: "4720763", cellphone: "", address: "Urbanización El Castillo, núcleo: F-88",
        objectives: "Cada estudiante será capaz de: Promover habilidades para la concreción de ideas conceptuales innovadoras que permitan desarrollar propuestas funcionales creativas ligadas al contexto social.",
        specificObjectives: "• Diseñar piezas gráficas originales con valor estético y funcional.\n• Aplicar el lenguaje visual (imágenes, formas, color, textura, tipografía, composición) a través de prácticas continuas.\n• Comunicar a través de conocimientos, habilidades y destrezas adquiridas piezas gráficas con valor estético."
    },
    {
        teacherSisCode: "200900176", // Moises
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TALLER I", group: "B2", sigla: "", level: "PRIMER AÑO", prerequisites: "Examen de ingreso", workload: "10",
        email: "moisesanturiano@gmail.com", phone: "", cellphone: "71409190", address: "",
        objectives: "Que la/el estudiante: Sea consciente que el diseño, es parte inherente de su talento natural; así como también, una manifestación propia de su naturaleza expresiva y creativa.",
        specificObjectives: "Desarrolle el diseño identificando y valorando los pasos del proceso creativo... Observe con ojos de diseñador/a... Analice modelos reales... Mayor consciencia de lo que ve..."
    },
    {
        teacherSisCode: "200900176", // Moises (Subject 2)
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "DIBUJO I", group: "C1", sigla: "", level: "PRIMER AÑO", prerequisites: "Examen de ingreso", workload: "6",
        email: "moisesanturiano@gmail.com", phone: "", cellphone: "71409190", address: "",
        objectives: "Que la/el estudiante: Sea consciente que el dibujo, es parte inherente de su talento natural; así como también, una manifestación propia de su naturaleza expresiva y creativa.",
        specificObjectives: "Desarrolle dibujos identificando y valorando en el proceso cognitivo los siguientes pasos: la observación, la investigación, la conceptualización... Observación y lectura."
    },
    {
        teacherSisCode: "200900176", // Moises (Subject 3)
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TEORÍA Y MANEJO DEL COLOR", group: "B2", sigla: "", level: "PRIMER AÑO", prerequisites: "Examen de ingreso", workload: "5",
        email: "moisesanturiano@gmail.com", phone: "", cellphone: "71409190", address: "",
        objectives: "En la comunicación visual: el acierto del color, la legibilidad y la lecturabilidad de los signos, además de, la comprensión del mensaje de la imagen.",
        specificObjectives: "1.- El color, visibiliza la imagen... 2.- Los signos son las líneas y manchas coloreadas... 3.- El mensaje, es el comprendido que obtenemos..."
    },
    {
        teacherSisCode: "201100364", // Diego Ferreyra
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TALLER I", group: "C3", sigla: "", level: "PRIMER AÑO", prerequisites: "Examen de ingreso", workload: "10",
        email: "d.ferreyra@umss.edu", phone: "", cellphone: "72784572", address: "Plazuela Cala – Cala",
        objectives: "Cada estudiante será capaz de: Promover habilidades para la concreción de ideas conceptuales innovadoras que permitan desarrollar propuestas funcionales creativas.",
        specificObjectives: "• Diseñar piezas gráficas originales con valor estético y funcional.\n• Aplicar el lenguaje visual (imágenes, formas, color, textura, tipografía)."
    },
    {
        teacherSisCode: "200000329", // A. Marcia Vargas
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TEORÍA I", group: "C1", sigla: "", level: "PRIMER AÑO", prerequisites: "Examen de ingreso", workload: "6",
        email: "Ana.vargas@umss.edu", phone: "", cellphone: "70737291", address: "Av. Circunvalación N° 3509",
        objectives: "Introducir al estudiante al conocimiento de conceptos y contenidos teóricos, que sentarán las bases de proyectos para ejecutarlos a través de la práctica.",
        specificObjectives: "Coadyuvar en la formación de profesionales para que estos obtengan los conocimientos y el dominio de las habilidades que son propias de la manera de pensar y trabajar de los diseñadores."
    },
    {
        teacherSisCode: "198500020", // Sonia Elizabeth
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "HISTORIA I", group: "A1", sigla: "", level: "PRIMER AÑO", prerequisites: "Examen de ingreso", workload: "6",
        email: "Soniajimenez777@gmail.com", phone: "4280052", cellphone: "70783570", address: "Calle bartolomé de las Casas 1344",
        objectives: "El objetivo general de la asignatura de Historia I es el conocimiento de la evolución histórica de la comunicación visual y del diseño gráfico desde los tiempos prehistóricos hasta fines del siglo XX.",
        specificObjectives: ""
    },
    {
        teacherSisCode: "201100164", // Shirley Saba
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "EXPRESIÓN ORAL Y ESCRITA", group: "1A", sigla: "", level: "PRIMER AÑO", prerequisites: "Examen de ingreso", workload: "4",
        email: "sh.saba@umss.bo", phone: "", cellphone: "", address: "",
        objectives: "Proporcionar recursos teórico-conceptuales, en el área de la comunicación escrita y verbal.",
        specificObjectives: "Incentivar al estudiante a desarrollar una comunicación escrita y oral que sea correcta y precisa. Facilitar el desenvolvimiento personal."
    },
    {
        teacherSisCode: "199800052", // Marcela E. Aguilar
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "EXPRESIÓN ORAL Y ESCRITA", group: "B", sigla: "", level: "PRIMER AÑO", prerequisites: "Examen de ingreso", workload: "4",
        email: "m.aguilar@umss.edu", phone: "", cellphone: "77923789", address: "Colcapirhu pasaje Horneros s/n",
        objectives: "Obtener herramientas necesarias y suficientes para realizar el uso preciso del idioma. Adquirir diferentes aspectos del castellano, acceder a conocimientos actualizados.",
        specificObjectives: "Aplicar los recursos teóricos conceptuales, metodológicos y operativos, siendo capaces de responder a las distintas situaciones emergentes."
    },
    {
        teacherSisCode: "201100073", // Willy Javier Rocabado
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "EXPRESIÓN ORAL Y ESCRITA", group: "C3", sigla: "", level: "PRIMER AÑO", prerequisites: "Examen de ingreso", workload: "4",
        email: "wi.rocabado@umss.edu", phone: "", cellphone: "70713782", address: "Calle Felipe Beltrán N° 71",
        objectives: "Redactar, con apego a las normas ortográficas, gramaticales y de estilo, textos para comunicar mensajes específicos.",
        specificObjectives: ""
    },
    {
        teacherSisCode: "201100073", // Willy Javier Rocabado (Subject 2)
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TEORÍA Y COMUNICACIÓN III", group: "C3", sigla: "", level: "CUARTO AÑO", prerequisites: "TEORÍA Y COMUNICACIÓN II", workload: "4",
        email: "wi.rocabado@umss.edu", phone: "", cellphone: "70713782", address: "Calle Felipe Beltrán N° 71",
        objectives: "Encarar cualquier proceso de análisis y construcción de mensajes comunicacionales.",
        specificObjectives: "Utilizar de manera correcta las diferentes gramáticas comunicacionales de manera efectiva y ética."
    },
    {
        teacherSisCode: "199800055", // Freddy Jaldin
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "DIBUJO I", group: "", sigla: "", level: "PRIMER AÑO", prerequisites: "Examen de ingreso", workload: "6",
        email: "freddy.jaldin@umss.edu", phone: "", cellphone: "", address: "",
        objectives: "Conocer el dibujo artístico y sus elementos fundamentales como la técnica, la composición, la proporción y valoración tonal.",
        specificObjectives: "Desarrollar la capacidad de observar, la percepción, la abstracción y representación. Conocer y practicar las propiedades de la forma."
    },
    {
        teacherSisCode: "199800055", // Freddy Jaldin (Subject 2)
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TEORÍA Y MANEJO DEL COLOR", group: "", sigla: "", level: "PRIMER AÑO", prerequisites: "Examen de ingreso", workload: "5",
        email: "freddy.jaldin@umss.edu", phone: "", cellphone: "", address: "",
        objectives: "Conocer la teoría del color y sus elementos fundamentales. Conocer la psicología y simbología del color.",
        specificObjectives: "Desarrollar la creatividad aplicando la teoría y las técnicas del manejo de color en el mensaje visual."
    },
    {
        teacherSisCode: "199800055", // Freddy Jaldin (Subject 3 - Dibujo Artistico)
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "DIBUJO ARTÍSTICO", group: "", sigla: "", level: "SEGUNDO AÑO", prerequisites: "DIBUJO I", workload: "5",
        email: "freddy.jaldin@umss.edu", phone: "", cellphone: "", address: "",
        objectives: "Conocer el dibujo artístico y sus elementos fundamentales como la técnica, la composición, la proporción y valoración tonal.",
        specificObjectives: "Desarrollar la capacidad de observar, la percepción, la abstracción y representación."
    },
    {
        teacherSisCode: "200900177", // William Peter Camacho
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "DIBUJO I", group: "A1", sigla: "", level: "PRIMER AÑO", prerequisites: "Examen de ingreso", workload: "6",
        email: "williamcamacho.arq@gmail.com", phone: "4722576", cellphone: "774993556", address: "Calle México S/N Urb San Pedro Magisterio (zon El Castillo)",
        objectives: "Que el estudiante conozca los elementos fundamentales del dibujo y los recursos de expresión gráfica con los que cuenta el diseñador.",
        specificObjectives: "Representar gráficamente las ideas y conceptos que se van generando en el proceso de diseño. Pueda representar abstrayendo las ideas, conceptos, pensamientos."
    },
    {
        teacherSisCode: "200900177", // William Peter Camacho (Subject 2)
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "DIBUJO ARTÍSTICO", group: "B2", sigla: "", level: "SEGUNDO AÑO", prerequisites: "DIBUJO I", workload: "5",
        email: "williamcamacho.arq@gmail.com", phone: "4722576", cellphone: "774993556", address: "Calle México S/N Urb San Pedro Magisterio (zon El Castillo)",
        objectives: "Conocer conceptos y fundamentos del dibujo artístico como también el manejo de las diferentes técnicas de expresión gráfica.",
        specificObjectives: "Aplicación en el campo del diseño gráfico en su etapa de observación, representación tanto real como abstracta."
    },
    {
        teacherSisCode: "200000311", // Gonzalo Ronald Crespo
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "GEOMETRÍA DESCRIPTIVA", group: "B1", sigla: "", level: "PRIMER AÑO", prerequisites: "Examen de ingreso", workload: "6",
        email: "go.crespo@umss.edu.bo", phone: "", cellphone: "70372854", address: "AV. Pando N° 2023",
        objectives: "Aplicar los conceptos, herramientas y procesos de la Geometría Descriptiva en el razonamiento geométrico en el plano y el espacio.",
        specificObjectives: "1. Manejar correctamente los instrumentos de precisión. 2. Aplicar las normas del dibujo técnico. 3. Comprender y manejar la teoría de las proyecciones."
    },
    {
        teacherSisCode: "201200240", // Alex Fernando Hinojosa
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "GEOMETRÍA DESCRIPTIVA", group: "B6", sigla: "", level: "PRIMER AÑO", prerequisites: "Examen de ingreso", workload: "6",
        email: "alexfh9911@hotmail.com", phone: "4265135", cellphone: "77917778", address: "Calle Calama N° 515 Quillacollo",
        objectives: "El estudiante incorporará en su estructura mental, en su práctica académica y profesional la destreza en el manejo y entendimiento profundo del espacio tridimensional.",
        specificObjectives: "Adquirirá destrezas en los elementos básicos del dibujo técnico. Optará por un razonamiento creativo frente al discernimiento del espacio tridimensional cartesiano."
    },
    {
        teacherSisCode: "199800103", // Paul Pineda
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "COMPUTACIÓN BÁSICA", group: "3", sigla: "", level: "PRIMER AÑO", prerequisites: "Examen de ingreso", workload: "",
        email: "p.pineda@umss.edu", phone: "4231197", cellphone: "", address: "Calle Francisco Prada N° 1178",
        objectives: "Los objetivos de la asignatura serán satisfechos cuando los estudiantes sean capaces de conocer la teoría del color y sus elementos fundamentales.",
        specificObjectives: "Utilizar las técnicas de expresión gráfica y comunicación visual, en primeros años las técnicas tradicionales y posteriormente las digitales."
    },
    {
        teacherSisCode: "198000026", // Vladimir Aguilar
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TEORÍA Y MANEJO DEL COLOR", group: "A1", sigla: "", level: "PRIMER AÑO", prerequisites: "Examen de ingreso", workload: "5",
        email: "vl.aguilar@umss.edu", phone: "", cellphone: "70794857", address: "Calle Waldo Ballivian S/N Edificio Terra Mía",
        objectives: "Establecer una base conceptual fundamental, desarrollando en los estudiantes además la capacidad de resolver problemas de tipo comunicacional.",
        specificObjectives: "Utilizando el recurso del color de manera eficaz, eficiente y pertinente."
    },
    {
        teacherSisCode: "198000012", // Hugo Edwin Magne
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TALLER II", group: "B1", sigla: "", level: "SEGUNDO AÑO", prerequisites: "TALLER I", workload: "10",
        email: "hemagnes@gmail.com", phone: "4312367", cellphone: "72711008", address: "Condominio “Buganvillas” Antofagasta (Zona Molle Molle )",
        objectives: "Diseño Bidimensional: Conceptos y elementos del diseño bidimensional. Diseño Identidad Corporativa: Diseñar Identidad corporativa.",
        specificObjectives: "Diseño Editorial: Aplicar criterios de selección, edición, organización e interrelación de los elementos constitutivos de un contenido."
    },
    {
        teacherSisCode: "200400153", // Marco Antonio Macias
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "HISTORIA II", group: "A1", sigla: "", level: "SEGUNDO AÑO", prerequisites: "HISTORIA I", workload: "6",
        email: "m.macias@umss.edu", phone: "4244737", cellphone: "72200073", address: "Av. Anicero Padilla 0530 (Recolecta)",
        objectives: "Desarrollar en los estudiantes conocimientos sobre la evolución de la disciplina del Diseño Gráfico y la comunicación visual.",
        specificObjectives: "Recopilación de la producción gráfica del pasado. Construir una Historiografía del Diseño Gráfico y la comunicación visual nacional y local."
    },
    {
        teacherSisCode: "200900178", // Miguel Alejandro Flores
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TEORÍA Y METODOLOGÍA APLICADA AL DISEÑO I", group: "1A", sigla: "", level: "SEGUNDO AÑO", prerequisites: "", workload: "4",
        email: "mig.flores@umss.edu.bo", phone: "4441974", cellphone: "77977781", address: "CALLE ANDRES MUÑOZ Nº 37 BARRIO QUIJARRO",
        objectives: "Comprender los procesos y lógicas de la comunicación visual, por medio de métodos de análisis y estudio de los conceptos de retórica, hermenéutica, semiótica.",
        specificObjectives: "Que el Estudiante adquiera los conocimientos teóricos y metodológicos básicos. Desarrollar en el Estudiante, las habilidades necesarias."
    },
    {
        teacherSisCode: "200000312", // Diego Renato Echevers
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TEORÍA Y METODOLOGÍA APLICADA AL DISEÑO I", group: "B2", sigla: "", level: "SEGUNDO AÑO", prerequisites: "", workload: "4",
        email: "dieg.echevers@umss.edu", phone: "", cellphone: "72285464", address: "Calle Luis Uría No.229 esquina Pasaje La Paz",
        objectives: "Comprender los procesos, sistemas y lógicas del diseño gráfico, así como de la comunicación visual.",
        specificObjectives: "Involucrar a los estudiantes con la realidad nacional y cultural del país. Promover la reflexión teórica en temas de comunicación visual. Instrumentar y potenciar sus aptitudes."
    },
    {
        teacherSisCode: "200000312", // Diego Renato Echevers (Subject 2)
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TALLER III", group: "A1", sigla: "", level: "TERCER AÑO", prerequisites: "TALLER II", workload: "10",
        email: "dieg.echevers@umss.edu", phone: "", cellphone: "72285464", address: "Calle Luis Uría No.229 esquina Pasaje La Paz",
        objectives: "Comprender los procesos y lógicas del diseño gráfico y la comunicación visual en el marco de la elaboración estratégica de proyectos de apoyo a la comunidad.",
        specificObjectives: "Involucrar a los estudiantes con la realidad nacional. Promover la investigación en temas de comunicación visual. Instrumentar y potenciar sus aptitudes."
    },
    {
        teacherSisCode: "198700029", // Cesar A. Estrada
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TEORÍA Y COMUNICACIÓN I", group: "1", sigla: "", level: "SEGUNDO AÑO", prerequisites: "", workload: "",
        email: "estradius@hotmail.com", phone: "", cellphone: "77984949", address: "C/ Martínez 1099",
        objectives: "Concebir el diseño gráfico como proceso y producto comunicacional.",
        specificObjectives: "Analizar la percepción como un recurso del diseñador. Interpretar la composición y estética implícita en el diseño. Emplear la investigación científica."
    },
    {
        teacherSisCode: "200600083", // Federico Marcelo Leoni
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TEORÍA Y COMUNICACIÓN I", group: "", sigla: "", level: "SEGUNDO AÑO", prerequisites: "", workload: "",
        email: "f.leoni@umss.edu", phone: "", cellphone: "", address: "",
        objectives: "Los objetivos serán plateados de manera que expresen, lo que el aprendiz será capaz de hacer.",
        specificObjectives: "Proponer soluciones gráficas, de alto impacto visual con el empleo de tecnología gráfica."
    },
    {
        teacherSisCode: "200100409", // Micael Adonai Guzman
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "GRÁFICA COMPUTACIONAL I", group: "B2", sigla: "", level: "SEGUNDO AÑO", prerequisites: "COMPUTACIÓN BÁSICA", workload: "",
        email: "mi.guzman@umss.edu.bo", phone: "", cellphone: "71795251", address: "",
        objectives: "Proponer soluciones gráficas, de alto impacto visual con el empleo de tecnología gráfica para la diagramación y maquetación electrónica.",
        specificObjectives: "Crear para este fin originales digitales de alta calidad y estandarizados."
    },
    {
        teacherSisCode: "200100409", // Micael Adonai Guzman (Subject 2)
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "GRÁFICA COMPUTACIONAL II", group: "A1", sigla: "", level: "TERCER AÑO", prerequisites: "", workload: "",
        email: "mi.guzman@umss.edu.bo", phone: "", cellphone: "71795251", address: "",
        objectives: "Elaborar contenido animado bidimensional, realidad aumentada para web, multimedia.",
        specificObjectives: "Editar códigos HTML5, CSS para la creación de interfaz web, con escenarios inmersivos."
    },
    {
        teacherSisCode: "198000033", // Jose Luis Almaraz
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "GRÁFICA COMPUTACIONAL I", group: "A1", sigla: "", level: "SEGUNDO AÑO", prerequisites: "COMPUTACIÓN BÁSICA", workload: "",
        email: "jos.almaraz@umss.edu.bo", phone: "", cellphone: "71798113", address: "",
        objectives: "Proponer soluciones gráficas, de alto impacto visual con el empleo de tecnología gráfica para la diagramación y maquetación electrónica.",
        specificObjectives: "Crear para este fin originales digitales de alta calidad y estandarizados."
    },
    {
        teacherSisCode: "200500253", // Juan Carlos Soto Pareja
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "FOTOGRAFÍA", group: "1", sigla: "", level: "SEGUNDO AÑO", prerequisites: "TEORÍA Y MANEJO DEL COLOR", workload: "",
        email: "jsotopareja@yahoo.com", phone: "", cellphone: "61618095", address: "",
        objectives: "Transmitir efectivamente la información necesaria eligiendo a la fotografía, para representar los contenidos particulares.",
        specificObjectives: "Reconocer la importancia del diseñador gráfico. Reconocer el surgimiento y desarrollo de la fotografía. Manejar las cámaras fotográficas."
    },
    {
        teacherSisCode: "200500253", // Juan Carlos Soto Pareja (Subject 2)
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TECNOLOGÍA PARA EL DISEÑO II", group: "", sigla: "", level: "TERCER AÑO", prerequisites: "", workload: "",
        email: "jsotopareja@yahoo.com", phone: "", cellphone: "61618095", address: "",
        objectives: "Contribuir a la formación del profesional en diseño gráfico a través del desarrollo de habilidades y destrezas apoyadas en las capacidades analíticas.",
        specificObjectives: ""
    },
    {
        teacherSisCode: "200900319", // Jorge Fernando Zerain
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "FOTOGRAFÍA", group: "2", sigla: "", level: "SEGUNDO AÑO", prerequisites: "TEORÍA Y MANEJO DEL COLOR", workload: "",
        email: "jo.zerain@umss.edu", phone: "", cellphone: "72703372", address: "",
        objectives: "Transmitir efectivamente la información necesaria eligiendo a la fotografía, para representar los contenidos particulares.",
        specificObjectives: "Reconocer la importancia del diseñador gráfico. Reconocer el surgimiento y desarrollo de la fotografía. Manejar las cámaras fotográficas."
    },
    {
        teacherSisCode: "200300090", // Jaime Alzerreca
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TALLER III", group: "B", sigla: "", level: "TERCER AÑO", prerequisites: "TALLER II", workload: "10",
        email: "j.alzerreca@umss.edu", phone: "", cellphone: "", address: "",
        objectives: "Diseñar elementos significativos en identidad visual para dos grupos, el personal y el de lugar.",
        specificObjectives: ""
    },
    {
        teacherSisCode: "201000098", // Andres Milton Coca
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "PUBLICIDAD Y MARKETING", group: "1", sigla: "", level: "TERCER AÑO", prerequisites: "", workload: "4",
        email: "m.coca@umss.edu", phone: "", cellphone: "71100560", address: "Calle Pachamama 2255",
        objectives: "Al finalizar la asignatura el estudiante debe: Conocer y reconocer la importancia de la publicidad y el marketing en el diseño gráfico.",
        specificObjectives: "Aplicar los principios básicos de la publicidad en los trabajos y talleres. Aplicar los principios básicos del marketing."
    },
    {
        teacherSisCode: "200300087", // Jorge Edgar Camacho
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "DISEÑO Y MEDIO AMBIENTE", group: "A1", sigla: "", level: "TERCER AÑO", prerequisites: "", workload: "2",
        email: "j.camacho@umss.edu.bo", phone: "", cellphone: "60365578", address: "AV: Knaudt s/n. Tiquipaya",
        objectives: "Conocer la historia del Medio Ambiente y el pensamiento ambiental a partir de la década de los años 70 hasta el presente.",
        specificObjectives: "En su respectivo marco político, social y tecnológico."
    },
    {
        teacherSisCode: "200300087", // Jorge Edgar Camacho (Group 1B)
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "DISEÑO Y MEDIO AMBIENTE", group: "1B", sigla: "", level: "TERCER AÑO", prerequisites: "", workload: "2",
        email: "j.camacho@umss.edu.bo", phone: "", cellphone: "60365579", address: "AV: Knaudt s/n. Tiquipaya",
        objectives: "Conocer la historia del Medio Ambiente y el pensamiento ambiental a partir de la década de los años 70 hasta el presente.",
        specificObjectives: "En su respectivo marco político, social y tecnológico."
    },
    {
        teacherSisCode: "200100375", // Jorge Pablo Fajardo
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TEORÍA Y COMUNICACIÓN II", group: "", sigla: "", level: "TERCER AÑO", prerequisites: "", workload: "",
        email: "j.fajardo@umss.edu", phone: "", cellphone: "", address: "",
        objectives: "Contribuir a la formación del profesional en diseño gráfico.",
        specificObjectives: ""
    },
    {
        teacherSisCode: "200100375", // Jorge Pablo Fajardo (Subject 2)
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "GESTIÓN DE PROYECTOS", group: "", sigla: "", level: "CUARTO AÑO", prerequisites: "", workload: "",
        email: "j.fajardo@umss.edu", phone: "", cellphone: "", address: "",
        objectives: "",
        specificObjectives: ""
    },
    {
        teacherSisCode: "201100072", // Francisco Cortes
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TALLER IV", group: "A1", sigla: "", level: "CUARTO AÑO", prerequisites: "TALLER III Y DIBUJO ARTÍSTICO", workload: "10",
        email: "francisco.cortes@umss.edu", phone: "76403100", cellphone: "", address: "Av. Bilbao Rioja s/n",
        objectives: "Contribuir a la formación del profesional en diseño gráfico a través del desarrollo de habilidades y destrezas apoyadas en las capacidades analíticas y de investigación.",
        specificObjectives: "Comprender los motivos y proceso de diseño. Comprender las bases metodológicas para el desarrollo de proyectos. Conocer la teoría que sirve de base para el desarrollo de proyectos de diseño."
    },
    {
        teacherSisCode: "201100072", // Francisco Cortes (Subject 2)
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TALLER V", group: "A1", sigla: "", level: "QUINTO AÑO", prerequisites: "", workload: "10",
        email: "francisco.cortes@umss.edu", phone: "76403100", cellphone: "", address: "Bilbao Rioja s/n",
        objectives: "Contribuir a la culminación exitosa de la formación profesional del licenciado en Diseño Gráfico.",
        specificObjectives: "Gestionar procesos de diseño. Identificar la o las metodologías adecuadas. Conocer la teoría que sirve de sustento para la realización de procesos investigativos."
    },
    {
        teacherSisCode: "201100072", // Francisco Cortes (Subject 3)
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TALLER V", group: "B1", sigla: "", level: "QUINTO AÑO", prerequisites: "", workload: "10",
        email: "francisco.cortes@umss.edu", phone: "76403100", cellphone: "", address: "Bilbao Rioja s/n",
        objectives: "Contribuir a la culminación exitosa de la formación profesional del licenciado en Diseño Gráfico.",
        specificObjectives: "Gestionar procesos de diseño. Identificar la o las metodologías adecuadas. Conocer la teoría que sirve de sustento."
    },
    {
        teacherSisCode: "201600347", // Andres Mario Lanza
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TALLER IV", group: "B1", sigla: "", level: "CUARTO AÑO", prerequisites: "TALLER III Y DIBUJO ARTÍSTICO", workload: "10",
        email: "a.lanza@umss.edu", phone: "", cellphone: "79734109", address: "Pasaje G.Reynolds 189",
        objectives: "Gestionar la identidad corporativa de emprendimientos, organizaciones, instituciones, empresas considerando principios de branding.",
        specificObjectives: "Permitan la identificación, diferenciación y posicionamiento en el mercado local, nacional y/o internacional."
    },
    {
        teacherSisCode: "200400076", // Orlando David Arratia
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TEORÍA Y METODOLOGÍA APLICADA AL DISEÑO III", group: "B2", sigla: "", level: "CUARTO AÑO", prerequisites: "", workload: "4",
        email: "orlandoarratia@umss.edu", phone: "4310558", cellphone: "67407812", address: "c. Raymundo Phillips s/n Villa Esperanza – Tiquipaya",
        objectives: "El estudiante analiza y aplica reflexiva y críticamente teorías para comprender y crear productos gráficos pertinentes a temática, contexto.",
        specificObjectives: "Desarrolla estrategias metodológicas que facilitan el trabajo creativo en el marco de la especificidad y naturaleza de los proyectos de diseño."
    },
    {
        teacherSisCode: "200400418", // Ramiro Jose Iglesias
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "PSICOLOGÍA DEL MENSAJE VISUAL", group: "1", sigla: "", level: "CUARTO AÑO", prerequisites: "TEORÍA Y MANEJO DEL COLOR", workload: "4",
        email: "RJIGLESIAS@GMAIL.COM", phone: "", cellphone: "783019062", address: "Av. Ferrocarril s/n Quillacollo",
        objectives: "Al concluir el proceso de Enseñanza – Aprendizaje en la materia puedan los estudiantes: Reconocer la importancia de la psicología en la comunicación visual.",
        specificObjectives: "Reconocer la intencionalidad psicológica de la estructura conceptual y compositiva del mensaje gráfico."
    },
    {
        teacherSisCode: "201800060", // Bessie Daniela Pacheco
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TALLER V", group: "D1", sigla: "", level: "QUINTO AÑO", prerequisites: "", workload: "10",
        email: "b.pacheco@umss.edu", phone: "", cellphone: "70342692", address: "Calle Mariano Mendez #1945",
        objectives: "Entregar al estudiante herramientas que permitan el desarrollo óptimo de su proyecto de investigación en diseño.",
        specificObjectives: "Desarrollar el sentido del trabajo Proyectual. Desarrollar proyectos con una base teórica, investigativa y sobre todo conceptual."
    },
    {
        teacherSisCode: "201900236", // Carlos Ernesto Paravicini
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TALLER V", group: "C1", sigla: "", level: "QUINTO AÑO", prerequisites: "", workload: "10",
        email: "c.paravicini@umss.edu.bo", phone: "", cellphone: "68508261", address: "Pasaje Audiencia de Charcas #1187",
        objectives: "Al finalizar Taller de Diseño V el estudiante alcanzara los siguientes objetivos: Identificar en la realidad social aquellas necesidades que a través de proyectos de diseño gráfico pueden ser satisfechas.",
        specificObjectives: "Aplicar la o las teorías que servirán de fundamento en el desarrollo del trabajo de grado. Elegir la metodología para la organización."
    },
    {
        teacherSisCode: "198000340", // Juan Carlos Prudencio
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TECNOLOGÍA PARA EL DISEÑO I", group: "B2", sigla: "", level: "SEGUNDO AÑO", prerequisites: "COMPUTACIÓN BÁSICA", workload: "4",
        email: "juca.pru@gmail.com", phone: "4258129", cellphone: "79981182", address: "Calle Colombia E - 0832 casi calle 16 de Julio",
        objectives: "Comprender el rol del papel como el soporte más utilizado dentro el campo de las artes gráficas y el diseño.",
        specificObjectives: "Identificar las diferentes tecnologías que asisten a la profesión del diseñador gráfico. Estimular la creatividad, la innovación, la responsabilidad."
    },
    {
        teacherSisCode: "200800150", // Gonzalo Javier Tellez
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TECNOLOGÍA PARA EL DISEÑO I", group: "A1", sigla: "", level: "SEGUNDO AÑO", prerequisites: "COMPUTACIÓN BÁSICA", workload: "4",
        email: "docente6@umss.edu", phone: "", cellphone: "", address: "",
        objectives: "Conocer la evolución de cada uno de los sistemas de impresión. Conocer los procesos de fabricación de materiales.",
        specificObjectives: "Conocer los requerimientos básicos para la producción de originales y producción misma de piezas propias del trabajo del diseñador gráfico."
    },
    {
        teacherSisCode: "200800150", // Gonzalo Javier Tellez (Subject 2)
        career: "DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",
        subject: "TALLER II", group: "", sigla: "", level: "SEGUNDO AÑO", prerequisites: "TALLER I", workload: "10",
        email: "docente6@umss.edu", phone: "", cellphone: "", address: "",
        objectives: "Desarrollar e incorporar en el estudiante el pensamiento sistémico.",
        specificObjectives: "Entendiendo por este, la relación entre varios elementos gráficos como parte de un mismo sistema."
    }
];
