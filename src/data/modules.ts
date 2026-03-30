import { Activity, Wind, Stethoscope, Brain, Droplets, Bone, Skull, Baby } from 'lucide-react';

export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
};

export type ClinicalCase = {
  scenario: string;
  options: { text: string; isCorrect: boolean; feedback: string }[];
};

export type ModuleData = {
  id: string;
  title: string;
  icon: any;
  color: string;
  description: string;
  content: {
    explanation: string;
    checklist: string[];
    algorithm: { step: string; action: string }[];
  };
  clinicalCase: ClinicalCase;
  quiz: QuizQuestion[];
};

export const modules: ModuleData[] = [
  {
    id: 'abcde',
    title: 'Evaluación Primaria (ABCDE)',
    icon: Activity,
    color: 'bg-blue-500',
    description: 'El protocolo estándar para identificar y tratar lesiones que amenazan la vida de forma inmediata.',
    content: {
      explanation: 'La evaluación primaria ABCDE es el pilar de la atención prehospitalaria. Su objetivo es identificar y tratar rápidamente las condiciones que ponen en peligro la vida del paciente en los primeros minutos. No se avanza a la siguiente letra sin haber resuelto los problemas de la actual.',
      checklist: [
        'Asegurar la escena antes de acercarse.',
        'Usar equipo de protección personal (EPP).',
        'Impresión general del paciente (¿Se ve grave?).',
        'Evaluar nivel de consciencia (AVDI).',
        'Identificar hemorragias exanguinantes (X-ABCDE si aplica).'
      ],
      algorithm: [
        { step: 'A (Airway)', action: 'Vía aérea permeable y control cervical. Usar maniobra frente-mentón o tracción mandibular.' },
        { step: 'B (Breathing)', action: 'Ventilación y oxigenación. Evaluar frecuencia, profundidad y esfuerzo. Administrar O2 si es necesario.' },
        { step: 'C (Circulation)', action: 'Circulación y control de hemorragias. Evaluar pulso, color, temperatura y llenado capilar.' },
        { step: 'D (Disability)', action: 'Déficit neurológico. Escala de Glasgow, pupilas y glucosa (si es posible).' },
        { step: 'E (Exposure)', action: 'Exposición y control ambiental. Desvestir para buscar lesiones ocultas y prevenir hipotermia.' }
      ]
    },
    clinicalCase: {
      scenario: 'Llegas a un accidente de tráfico. El conductor está inconsciente sobre el volante. La escena es segura. Al acercarte, notas que tiene sangre en la boca y hace un sonido de "gorgoteo" al respirar. ¿Cuál es tu primera acción prioritaria?',
      options: [
        { text: 'Tomar el pulso radial para evaluar la circulación (C).', isCorrect: false, feedback: 'Incorrecto. Debes seguir el orden ABCDE. El gorgoteo indica un problema en la vía aérea (A).' },
        { text: 'Abrir la vía aérea con tracción mandibular y aspirar secreciones, manteniendo control cervical.', isCorrect: true, feedback: '¡Correcto! El gorgoteo indica líquido en la vía aérea (A). Al ser trauma, usas tracción mandibular y aspiras para evitar broncoaspiración.' },
        { text: 'Colocar un collarín cervical inmediatamente.', isCorrect: false, feedback: 'Incorrecto. Aunque el control cervical es parte de "A", la prioridad inmediata es despejar la vía aérea obstruida por la sangre.' }
      ]
    },
    quiz: [
      {
        question: '¿Qué significa la letra "B" en la evaluación primaria?',
        options: ['Blood (Sangre)', 'Breathing (Ventilación)', 'Brain (Cerebro)', 'Body (Cuerpo)'],
        correctAnswerIndex: 1,
        explanation: 'B significa Breathing (Ventilación). Se evalúa la calidad, frecuencia y profundidad de la respiración.'
      },
      {
        question: 'Si encuentras una hemorragia arterial masiva en una extremidad al llegar a la escena, ¿en qué momento la tratas?',
        options: ['En la letra C (Circulación)', 'Antes de la A (Protocolo X-ABCDE)', 'En la evaluación secundaria', 'Después de poner oxígeno'],
        correctAnswerIndex: 1,
        explanation: 'Las hemorragias exanguinantes se tratan primero (X) antes de la vía aérea, ya que el paciente puede desangrarse en segundos.'
      },
      {
        question: '¿Qué maniobra se usa para abrir la vía aérea en un paciente con sospecha de trauma cervical?',
        options: ['Frente-mentón', 'Hiperextensión del cuello', 'Tracción mandibular', 'Posición de recuperación'],
        correctAnswerIndex: 2,
        explanation: 'La tracción mandibular (jaw thrust) abre la vía aérea minimizando el movimiento de la columna cervical.'
      },
      {
        question: '¿Qué evalúa la mnemotecnia AVDI en la letra D?',
        options: ['Alergias, Vómito, Dolor, Inconsciencia', 'Alerta, Verbal, Dolor, Inconsciente', 'Vía Aérea, Ventilación, Déficit, Intervención', 'Ninguna de las anteriores'],
        correctAnswerIndex: 1,
        explanation: 'AVDI evalúa el nivel de consciencia: Alerta, responde a estímulo Verbal, responde a Dolor, o está Inconsciente.'
      },
      {
        question: '¿Por qué es importante la "E" (Exposición)?',
        options: ['Para enfriar al paciente', 'Para buscar lesiones ocultas bajo la ropa', 'Para aplicar medicamentos tópicos', 'Para tomar la presión arterial'],
        correctAnswerIndex: 1,
        explanation: 'Exponer al paciente permite descubrir lesiones que la ropa oculta, pero siempre se debe prevenir la hipotermia cubriéndolo después.'
      }
    ]
  },
  {
    id: 'via-aerea',
    title: 'Vía Aérea y Ventilación',
    icon: Wind,
    color: 'bg-teal-500',
    description: 'Manejo básico y avanzado de la vía aérea, uso de dispositivos y oxigenoterapia.',
    content: {
      explanation: 'El manejo de la vía aérea es la habilidad más crítica. Sin oxígeno, el cerebro sufre daño irreversible en minutos. El manejo básico incluye maniobras manuales y cánulas, mientras que la ventilación efectiva requiere una técnica adecuada con la bolsa-válvula-mascarilla (BVM).',
      checklist: [
        'Evaluar permeabilidad: ¿El paciente habla normal?',
        'Identificar ruidos anormales: Estridor, ronquidos, gorgoteo.',
        'Tener equipo de aspiración listo.',
        'Seleccionar el tamaño correcto de cánula (OPA/NPA).',
        'Sellar correctamente la mascarilla BVM (técnica C-E).'
      ],
      algorithm: [
        { step: 'Apertura Manual', action: 'Maniobra frente-mentón (clínico) o tracción mandibular (trauma).' },
        { step: 'Limpieza', action: 'Aspirar secreciones (máximo 10-15 segundos por vez).' },
        { step: 'Dispositivos Básicos', action: 'Insertar Cánula Orofaríngea (OPA) si no hay reflejo nauseoso, o Nasofaríngea (NPA) si lo hay.' },
        { step: 'Ventilación', action: 'Usar BVM a 10-12 ventilaciones por minuto (1 cada 5-6 segundos) en adultos.' },
        { step: 'Oxigenoterapia', action: 'Conectar BVM a fuente de O2 a 15 lpm.' }
      ]
    },
    clinicalCase: {
      scenario: 'Paciente masculino de 50 años, inconsciente en el suelo tras un síncope (sin trauma). Respira con dificultad, se escuchan ronquidos fuertes. Tiene reflejo nauseoso intacto al intentar abrir su boca. ¿Qué dispositivo básico de vía aérea es el más indicado?',
      options: [
        { text: 'Cánula Orofaríngea (OPA o Guedel).', isCorrect: false, feedback: 'Incorrecto. La OPA está contraindicada si el paciente tiene reflejo nauseoso, ya que puede provocar vómito y broncoaspiración.' },
        { text: 'Cánula Nasofaríngea (NPA).', isCorrect: true, feedback: '¡Correcto! La NPA es tolerada por pacientes con reflejo nauseoso intacto y ayuda a mantener la lengua separada de la pared posterior de la faringe.' },
        { text: 'Intubación endotraqueal inmediata.', isCorrect: false, feedback: 'Incorrecto. Es un procedimiento avanzado. Se debe empezar siempre por el manejo básico.' }
      ]
    },
    quiz: [
      {
        question: '¿Cómo se mide correctamente una cánula orofaríngea (OPA)?',
        options: ['De la nariz al lóbulo de la oreja', 'De la comisura de la boca al ángulo de la mandíbula', 'Del mentón a la manzana de Adán', 'Es tamaño universal'],
        correctAnswerIndex: 1,
        explanation: 'La OPA se mide desde la comisura labial hasta el ángulo de la mandíbula (o lóbulo de la oreja).'
      },
      {
        question: '¿Cuál es la frecuencia de ventilación de rescate para un adulto con pulso pero que no respira?',
        options: ['1 ventilación cada 3 segundos', '1 ventilación cada 5-6 segundos', '2 ventilaciones cada 15 segundos', '30 ventilaciones por minuto'],
        correctAnswerIndex: 1,
        explanation: 'Para un adulto, se da 1 ventilación cada 5 a 6 segundos (10-12 ventilaciones por minuto).'
      },
      {
        question: '¿Qué técnica de manos se usa para sellar la mascarilla del BVM usando una sola persona?',
        options: ['Técnica de los pulgares cruzados', 'Técnica C-E', 'Técnica de presión palmar', 'Técnica V-W'],
        correctAnswerIndex: 1,
        explanation: 'La técnica C-E: el pulgar y el índice forman una "C" sobre la mascarilla, y los otros tres dedos forman una "E" levantando la mandíbula.'
      },
      {
        question: '¿Cuál es el tiempo máximo recomendado para aspirar la vía aérea de un adulto?',
        options: ['5 segundos', '10 a 15 segundos', '30 segundos', 'Hasta que esté limpia'],
        correctAnswerIndex: 1,
        explanation: 'No se debe aspirar por más de 10-15 segundos para evitar la hipoxia.'
      },
      {
        question: '¿Qué contraindicación absoluta tiene la cánula nasofaríngea (NPA)?',
        options: ['Reflejo nauseoso intacto', 'Sospecha de fractura de base de cráneo', 'Paciente pediátrico', 'Intoxicación por alcohol'],
        correctAnswerIndex: 1,
        explanation: 'Si hay sospecha de fractura de base de cráneo (ej. trauma facial grave, líquido cefalorraquídeo por nariz), la NPA podría introducirse en la cavidad craneal.'
      }
    ]
  },
  {
    id: 'shock',
    title: 'Shock y Control de Hemorragias',
    icon: Droplets,
    color: 'bg-red-600',
    description: 'Identificación de los tipos de shock y técnicas de control de sangrado masivo.',
    content: {
      explanation: 'El shock es la perfusión tisular inadecuada. En trauma, asume que es shock hipovolémico (hemorrágico) hasta demostrar lo contrario. El control de hemorragias exanguinantes es la prioridad absoluta (X en X-ABCDE).',
      checklist: [
        'Identificar signos tempranos de shock: taquicardia, piel pálida/fría/sudorosa, ansiedad.',
        'Buscar sangrado externo activo.',
        'Tener torniquetes comerciales accesibles.',
        'Prevenir la hipotermia (el frío empeora la coagulación).',
        'Transporte rápido (Load and Go).'
      ],
      algorithm: [
        { step: 'Presión Directa', action: 'Aplicar presión firme y directa sobre la herida con gasas limpias.' },
        { step: 'Torniquete', action: 'Si la presión directa falla o es una hemorragia masiva en extremidad, aplicar torniquete 5-7 cm por encima de la herida.' },
        { step: 'Empaquetamiento', action: 'Para heridas en zonas de unión (axilas, ingles), empaquetar con gasa hemostática y aplicar presión 3 min.' },
        { step: 'Posición', action: 'Colocar al paciente en decúbito supino. Mantener temperatura corporal.' },
        { step: 'Oxígeno', action: 'Administrar O2 de alto flujo.' }
      ]
    },
    clinicalCase: {
      scenario: 'Trabajador de construcción sufre amputación parcial del brazo derecho por maquinaria. Hay un charco de sangre creciendo rápidamente y sangre roja brillante saliendo a chorros. El paciente está pálido y confundido. ¿Cuál es tu primera acción?',
      options: [
        { text: 'Aplicar presión directa con un apósito estéril.', isCorrect: false, feedback: 'Incorrecto. En una amputación con sangrado arterial a chorros, la presión directa probablemente fallará y perderás tiempo valioso.' },
        { text: 'Aplicar un torniquete lo más alto y apretado posible en el brazo derecho.', isCorrect: true, feedback: '¡Correcto! Es una hemorragia exanguinante (X). Requiere un torniquete inmediato ("High and Tight" si no ves bien el origen, o 5-7cm arriba de la herida).' },
        { text: 'Administrar oxígeno y evaluar la vía aérea.', isCorrect: false, feedback: 'Incorrecto. El paciente morirá desangrado antes de que la falta de oxígeno sea el problema principal. Primero la X, luego la A.' }
      ]
    },
    quiz: [
      {
        question: '¿Cuál es el primer signo vital que suele alterarse en el shock compensado?',
        options: ['Presión arterial (baja)', 'Frecuencia cardíaca (taquicardia)', 'Frecuencia respiratoria (bradipnea)', 'Temperatura (fiebre)'],
        correctAnswerIndex: 1,
        explanation: 'La taquicardia es el primer mecanismo compensatorio del cuerpo para mantener el gasto cardíaco ante la pérdida de volumen.'
      },
      {
        question: '¿Cuándo se debe retirar un torniquete en el ámbito prehospitalario?',
        options: ['Cada 15 minutos para que el tejido respire', 'Cuando el sangrado se detiene', 'Nunca, solo un médico en el hospital debe retirarlo', 'Después de 2 horas'],
        correctAnswerIndex: 2,
        explanation: 'En el ámbito prehospitalario, un torniquete aplicado NUNCA debe aflojarse o retirarse, ya que puede liberar toxinas y reanudar el sangrado.'
      },
      {
        question: '¿Qué es el empaquetamiento de heridas (wound packing)?',
        options: ['Envolver la herida por fuera con muchas vendas', 'Introducir gasa dentro de la cavidad de la herida hasta llenarla y hacer presión', 'Poner hielo sobre la herida', 'Coser la herida en el campo'],
        correctAnswerIndex: 1,
        explanation: 'Consiste en rellenar la cavidad de la herida con gasa (idealmente hemostática) para hacer presión directa sobre el vaso sangrante desde adentro.'
      },
      {
        question: '¿En qué zonas NO se debe aplicar un torniquete?',
        options: ['Brazos', 'Piernas', 'Cuello, axilas e ingles (zonas de unión)', 'Antebrazos'],
        correctAnswerIndex: 2,
        explanation: 'Los torniquetes solo funcionan en extremidades. En cuello, tórax, abdomen o zonas de unión (axilas/ingles) se usan otras técnicas como empaquetamiento o parches.'
      },
      {
        question: '¿Por qué es crucial mantener caliente a un paciente en shock traumático?',
        options: ['Para que esté cómodo', 'La hipotermia altera la cascada de coagulación y empeora el sangrado', 'Para evitar infecciones', 'Para subir la presión arterial directamente'],
        correctAnswerIndex: 1,
        explanation: 'La hipotermia, acidosis y coagulopatía forman la "Tríada de la Muerte" en trauma. El frío impide que la sangre coagule correctamente.'
      }
    ]
  },
  {
    id: 'trauma',
    title: 'Trauma',
    icon: Bone,
    color: 'bg-orange-500',
    description: 'Cinemática del trauma, inmovilización espinal y manejo de fracturas.',
    content: {
      explanation: 'El manejo del trauma requiere entender la cinemática (mecanismo de lesión) para sospechar lesiones internas. El principio "Load and Go" (Cargar y Llevar) aplica a pacientes críticos, minimizando el tiempo en escena a menos de 10 minutos (Hora Dorada).',
      checklist: [
        'Evaluar cinemática: velocidad, deformidad del vehículo, altura de caída.',
        'Restricción de movimiento espinal (RME) si hay mecanismo de riesgo.',
        'Exponer para buscar lesiones, cubrir para evitar hipotermia.',
        'Férulas en fracturas solo si el paciente está estable (secundario).',
        'Decisión de transporte rápido.'
      ],
      algorithm: [
        { step: 'Evaluación de la Escena', action: 'Seguridad, número de pacientes, mecanismo de lesión.' },
        { step: 'X-ABCDE', action: 'Evaluación primaria rápida. Control cervical manual desde el inicio.' },
        { step: 'Decisión de Transporte', action: '¿Paciente crítico? (Alteración ABC, Glasgow < 14). Si sí, transporte inmediato.' },
        { step: 'Inmovilización', action: 'Collarín cervical y tabla espinal/camilla cuchara según protocolo local.' },
        { step: 'Evaluación Secundaria', action: 'En ruta al hospital: examen cefalocaudal, signos vitales, SAMPLE.' }
      ]
    },
    clinicalCase: {
      scenario: 'Motociclista derrapa a alta velocidad sin casco. Está tirado en la calle, gimiendo. Al evaluar ABCDE, notas que su pierna derecha tiene una deformidad obvia (posible fractura de fémur), pero también respira rápido (30 rpm), está pálido y su pulso es débil y rápido (120 lpm).',
      options: [
        { text: 'Aplicar una férula de tracción en la pierna antes de moverlo.', isCorrect: false, feedback: 'Incorrecto. El paciente está inestable (shock). Poner una férula toma tiempo. Es un paciente "Load and Go".' },
        { text: 'Inmovilizar en tabla espinal, cargar a la ambulancia e iniciar transporte. Tratar el shock en ruta.', isCorrect: true, feedback: '¡Correcto! Los signos indican shock (posible hemorragia interna). La prioridad es el transporte rápido a un centro de trauma. Las fracturas se inmovilizan de forma básica (ej. atando las piernas juntas) para no retrasar el traslado.' },
        { text: 'Sentarlo para que respire mejor y esperar a que se calme.', isCorrect: false, feedback: 'Incorrecto. Hay sospecha de trauma espinal y shock. Sentarlo puede agravar ambas condiciones.' }
      ]
    },
    quiz: [
      {
        question: '¿Cuál es el objetivo de la "Hora Dorada" en trauma?',
        options: ['Llegar a la escena en menos de una hora', 'Que el paciente reciba atención quirúrgica definitiva dentro de la primera hora del accidente', 'Hacer una evaluación de una hora en la escena', 'Esperar una hora antes de mover al paciente'],
        correctAnswerIndex: 1,
        explanation: 'La Hora Dorada se refiere al tiempo desde el accidente hasta la cirugía definitiva. Por eso el tiempo en escena debe ser mínimo (<10 min).'
      },
      {
        question: 'En un trauma cerrado de tórax, ¿qué signo indica un posible Neumotórax a Tensión?',
        options: ['Bradicardia', 'Desviación de la tráquea y distensión venosa yugular (DVY)', 'Pupilas dilatadas', 'Abdomen rígido'],
        correctAnswerIndex: 1,
        explanation: 'El neumotórax a tensión acumula aire a presión, empujando el mediastino (desviación traqueal) y dificultando el retorno venoso (DVY).'
      },
      {
        question: '¿Qué es el signo de Battle?',
        options: ['Equimosis (moretón) detrás de la oreja, indica fractura de base de cráneo', 'Sangrado por la nariz', 'Pupilas desiguales', 'Rigidez en el cuello'],
        correctAnswerIndex: 0,
        explanation: 'El signo de Battle (equimosis retroauricular) y los "ojos de mapache" son signos tardíos de fractura de base de cráneo.'
      },
      {
        question: '¿Cuándo está contraindicado alinear una fractura angulada?',
        options: ['Siempre se debe alinear', 'Cuando hay resistencia, dolor extremo o crepitación severa', 'Solo si es una fractura abierta', 'Si el paciente está inconsciente'],
        correctAnswerIndex: 1,
        explanation: 'Si al intentar alinear una extremidad encuentras resistencia anatómica o aumenta drásticamente el dolor, debes ferular en la posición encontrada.'
      },
      {
        question: '¿Qué evalúa la escala de Coma de Glasgow (SCG)?',
        options: ['Respiración, Pulso, Presión', 'Apertura ocular, Respuesta verbal, Respuesta motora', 'Dolor, Temperatura, Color', 'Vía aérea, Ventilación, Circulación'],
        correctAnswerIndex: 1,
        explanation: 'La SCG evalúa la respuesta Ocular (4), Verbal (5) y Motora (6), con un máximo de 15 y un mínimo de 3.'
      }
    ]
  },
  {
    id: 'respiratorias',
    title: 'Emergencias Respiratorias',
    icon: Stethoscope,
    color: 'bg-cyan-500',
    description: 'Reconocimiento y manejo de asma, EPOC, anafilaxia y otras causas de disnea.',
    content: {
      explanation: 'Las emergencias respiratorias son comunes y pueden deteriorarse rápidamente. Identificar la causa subyacente (broncoconstricción, edema, infección) es clave para el tratamiento prehospitalario, como la administración de broncodilatadores o epinefrina.',
      checklist: [
        'Evaluar el trabajo respiratorio: uso de músculos accesorios, aleteo nasal.',
        'Auscultar campos pulmonares: sibilancias, estertores, estridor.',
        'Medir saturación de oxígeno (SpO2).',
        'Preguntar por antecedentes (asma, EPOC, alergias).',
        'Posicionar al paciente (generalmente sentado/Fowler).'
      ],
      algorithm: [
        { step: 'Evaluación ABC', action: 'Asegurar vía aérea. Administrar O2 para mantener SpO2 > 94% (88-92% en EPOC).' },
        { step: 'Identificar Causa', action: '¿Sibilancias? (Asma/EPOC). ¿Estridor/Ronchas? (Anafilaxia). ¿Estertores? (Edema pulmonar).' },
        { step: 'Tratamiento Específico', action: 'Asistir con inhalador de rescate (Salbutamol) si está prescrito y el protocolo lo permite.' },
        { step: 'Anafilaxia', action: 'Si hay compromiso respiratorio severo por alergia, asistir con autoinyector de Epinefrina.' },
        { step: 'Transporte', action: 'Trasladar reevaluando ABC cada 5 minutos.' }
      ]
    },
    clinicalCase: {
      scenario: 'Joven de 20 años en un parque. Tiene dificultad severa para respirar, sibilancias audibles a distancia y habla con frases de 2 palabras. Está muy ansioso. Su amigo dice que tiene asma pero olvidó su inhalador.',
      options: [
        { text: 'Acostarlo boca arriba y darle agua.', isCorrect: false, feedback: 'Incorrecto. Acostarlo empeorará su dificultad respiratoria. Debe estar sentado.' },
        { text: 'Sentarlo, administrar oxígeno a alto flujo y contactar dirección médica para uso de broncodilatador (si está en protocolo).', isCorrect: true, feedback: '¡Correcto! La posición Fowler ayuda a respirar. El oxígeno es vital, y requiere un broncodilatador urgente según tu protocolo local.' },
        { text: 'Hacerlo respirar en una bolsa de papel.', isCorrect: false, feedback: 'Incorrecto. Eso es para hiperventilación por ansiedad. Este paciente tiene un broncoespasmo real y necesita oxígeno.' }
      ]
    },
    quiz: [
      {
        question: '¿Qué sonido pulmonar es característico del asma?',
        options: ['Estertores (crepitantes)', 'Sibilancias', 'Estridor', 'Roncus'],
        correctAnswerIndex: 1,
        explanation: 'Las sibilancias son sonidos agudos causados por el paso del aire a través de bronquios estrechados (broncoconstricción).'
      },
      {
        question: '¿Cuál es el tratamiento de primera línea para una anafilaxia severa?',
        options: ['Antihistamínicos (Alergical)', 'Salbutamol', 'Epinefrina (Adrenalina) intramuscular', 'Oxígeno solamente'],
        correctAnswerIndex: 2,
        explanation: 'La epinefrina es el único medicamento que revierte rápidamente el edema de vía aérea y el shock anafiláctico.'
      },
      {
        question: 'En un paciente con EPOC conocido, ¿cuál es la meta de saturación de oxígeno (SpO2)?',
        options: ['100%', '98-100%', '88-92%', 'Menos de 85%'],
        correctAnswerIndex: 2,
        explanation: 'En pacientes con EPOC, el impulso respiratorio puede depender de la hipoxia. Demasiado oxígeno puede deprimir su respiración. La meta es 88-92%.'
      },
      {
        question: '¿Qué indica el estridor?',
        options: ['Líquido en los pulmones', 'Obstrucción de la vía aérea superior (laringe/tráquea)', 'Ataque de asma', 'Neumonía'],
        correctAnswerIndex: 1,
        explanation: 'El estridor es un sonido agudo inspiratorio que indica un bloqueo o inflamación en la vía aérea superior (ej. atragantamiento, crup, anafilaxia).'
      },
      {
        question: '¿Qué posición es generalmente más cómoda para un paciente con disnea?',
        options: ['Decúbito supino (boca arriba)', 'Posición de Trendelenburg', 'Posición Fowler (sentado)', 'Decúbito prono (boca abajo)'],
        correctAnswerIndex: 2,
        explanation: 'La posición sentada (Fowler o semi-Fowler) permite la máxima expansión del diafragma y facilita la respiración.'
      }
    ]
  },
  {
    id: 'neurologicas',
    title: 'Emergencias Neurológicas',
    icon: Brain,
    color: 'bg-purple-500',
    description: 'Evaluación y manejo de ACV (Ictus), convulsiones y alteración del estado mental.',
    content: {
      explanation: 'El tiempo es cerebro. Identificar rápidamente un Accidente Cerebrovascular (ACV) y trasladar a un centro adecuado puede salvar la vida y la función del paciente. Las convulsiones requieren protección del paciente y soporte de la vía aérea.',
      checklist: [
        'Evaluar nivel de consciencia (AVDI / Glasgow).',
        'Realizar escala prehospitalaria de ACV (ej. Cincinnati).',
        'Medir glucosa capilar (descartar hipoglucemia).',
        'Proteger al paciente durante una convulsión (no meter nada en la boca).',
        'Determinar la hora de inicio de los síntomas (Última vez visto normal).'
      ],
      algorithm: [
        { step: 'ABC', action: 'Asegurar vía aérea. En convulsiones, poner en posición de recuperación tras el evento.' },
        { step: 'Glucosa', action: 'Medir glucosa. Si < 60 mg/dL y paciente consciente, dar glucosa oral.' },
        { step: 'Escala ACV', action: 'Cincinnati: Parálisis facial, caída del brazo, habla anormal.' },
        { step: 'Tiempo', action: 'Establecer "Hora Cero" (última vez visto normal). Crítico para trombolisis.' },
        { step: 'Transporte', action: 'Traslado rápido a centro de ACV si la escala es positiva.' }
      ]
    },
    clinicalCase: {
      scenario: 'Hombre de 65 años. Su esposa dice que de repente empezó a hablar "enredado" y no puede mover el brazo derecho. Al evaluarlo, notas que la mitad derecha de su cara está caída. Su glucosa es de 110 mg/dL.',
      options: [
        { text: 'Darle una aspirina inmediatamente.', isCorrect: false, feedback: 'Incorrecto. No debes dar aspirina en el campo para un ACV, ya que podría ser un ACV hemorrágico y la aspirina lo empeoraría.' },
        { text: 'Preguntar a qué hora empezaron los síntomas exactamente y trasladar rápido a un hospital con unidad de ACV.', isCorrect: true, feedback: '¡Correcto! Es un ACV (Cincinnati positivo). La glucosa es normal. La "Hora Cero" es vital para que el hospital decida si puede usar medicamentos para disolver el coágulo.' },
        { text: 'Esperar 15 minutos en escena para ver si los síntomas mejoran (Ataque Isquémico Transitorio).', isCorrect: false, feedback: 'Incorrecto. "El tiempo es cerebro". Nunca retrases el transporte esperando mejoría.' }
      ]
    },
    quiz: [
      {
        question: '¿Cuáles son los 3 componentes de la Escala Prehospitalaria de Cincinnati?',
        options: ['Pupilas, Pulso, Presión', 'Parálisis facial, Debilidad del brazo, Alteración del habla', 'Glucosa, Glasgow, Temperatura', 'Dolor de cabeza, Vómito, Mareo'],
        correctAnswerIndex: 1,
        explanation: 'Cincinnati evalúa: asimetría facial (sonrisa), claudicación de extremidad superior (brazos al frente) y habla anormal (repetir una frase).'
      },
      {
        question: '¿Qué NO debes hacer durante una convulsión tónico-clónica activa?',
        options: ['Proteger la cabeza del paciente', 'Alejar objetos peligrosos', 'Introducir un abatelenguas en la boca para que no se muerda la lengua', 'Aflojar la ropa ajustada'],
        correctAnswerIndex: 2,
        explanation: 'NUNCA se debe introducir nada en la boca de un paciente convulsionando. Puede romperle los dientes, causar obstrucción o morderte los dedos.'
      },
      {
        question: '¿Qué condición médica puede simular perfectamente un ACV (Ictus)?',
        options: ['Hipertensión', 'Hipoglucemia', 'Ataque de pánico', 'Asma'],
        correctAnswerIndex: 1,
        explanation: 'La hipoglucemia severa puede causar déficits neurológicos focales (como parálisis de un lado) que imitan un ACV. Siempre revisa la glucosa.'
      },
      {
        question: '¿Qué es el estado postictal?',
        options: ['El aura antes de una convulsión', 'El período de confusión y letargo inmediatamente después de una convulsión', 'Un tipo de ACV', 'Una infección cerebral'],
        correctAnswerIndex: 1,
        explanation: 'Es la fase de recuperación del cerebro tras una convulsión. El paciente suele estar confundido, cansado y puede tardar minutos u horas en volver a la normalidad.'
      },
      {
        question: '¿Por qué es vital saber la "Última vez visto normal" en un ACV?',
        options: ['Para el reporte policial', 'Porque los medicamentos trombolíticos (que disuelven coágulos) solo se pueden dar en una ventana de tiempo estricta (ej. 3 a 4.5 horas)', 'Para saber si comió', 'Para calcular la dosis de oxígeno'],
        correctAnswerIndex: 1,
        explanation: 'Los tratamientos definitivos para el ACV isquémico tienen una ventana de tiempo muy corta. Si se pasa ese tiempo, el riesgo de sangrado cerebral supera el beneficio.'
      }
    ]
  },
  {
    id: 'intoxicaciones',
    title: 'Intoxicaciones',
    icon: Skull,
    color: 'bg-green-600',
    description: 'Manejo de sobredosis, envenenamientos y exposición a materiales peligrosos.',
    content: {
      explanation: 'Las intoxicaciones pueden ocurrir por ingestión, inhalación, inyección o absorción. La seguridad de la escena es primordial (especialmente en gases o químicos). Identificar el toxíndrome ayuda a guiar el tratamiento.',
      checklist: [
        'Seguridad de la escena (¿Hay olores raros? ¿Múltiples víctimas?).',
        'Identificar la sustancia, cantidad y tiempo de exposición.',
        'Llevar envases o frascos al hospital (de forma segura).',
        'Contactar al Centro de Control de Envenenamientos si es necesario.',
        'No inducir el vómito rutinariamente.'
      ],
      algorithm: [
        { step: 'Seguridad', action: 'No entrar si hay riesgo químico sin equipo adecuado (HAZMAT).' },
        { step: 'ABCDE', action: 'Manejo de soporte. Vía aérea y ventilación son prioridad en sobredosis de depresores.' },
        { step: 'Descontaminación', action: 'Quitar ropa contaminada. Lavar con agua (si es polvo, cepillar primero).' },
        { step: 'Antídotos', action: 'Administrar Naloxona (Narcan) en sospecha de sobredosis de opioides con depresión respiratoria.' },
        { step: 'Transporte', action: 'Monitorización continua. El paciente puede deteriorarse súbitamente.' }
      ]
    },
    clinicalCase: {
      scenario: 'Llegas a un domicilio. Un joven de 25 años está inconsciente en el suelo. Su respiración es muy lenta (4 rpm) y superficial. Sus pupilas están puntiformes (miosis). Hay una jeringa cerca.',
      options: [
        { text: 'Iniciar RCP inmediatamente.', isCorrect: false, feedback: 'Incorrecto. El paciente tiene pulso (aunque respira lento). Necesita ventilación, no compresiones.' },
        { text: 'Ventilar con BVM y administrar Naloxona (Narcan) intranasal o IM.', isCorrect: true, feedback: '¡Correcto! La tríada de inconsciencia, depresión respiratoria y pupilas puntiformes indica sobredosis de opioides. La Naloxona revierte esto, pero la ventilación con BVM es la prioridad inmediata.' },
        { text: 'Inducir el vómito para sacar la droga.', isCorrect: false, feedback: 'Incorrecto. El paciente está inconsciente, vomitar causará broncoaspiración fatal. Además, la droga fue inyectada, no ingerida.' }
      ]
    },
    quiz: [
      {
        question: '¿Cuál es la tríada clásica de la sobredosis por opioides (ej. fentanilo, heroína)?',
        options: ['Taquicardia, pupilas dilatadas, agitación', 'Depresión respiratoria, pupilas puntiformes (miosis), inconsciencia', 'Fiebre, rigidez muscular, sudoración', 'Vómito, diarrea, lagrimeo'],
        correctAnswerIndex: 1,
        explanation: 'Los opioides deprimen el sistema nervioso central, causando respiración lenta/ausente, miosis y coma.'
      },
      {
        question: '¿Qué debes hacer primero si un paciente se derramó un químico en polvo seco sobre la piel?',
        options: ['Echarle mucha agua inmediatamente', 'Cepillar el polvo seco con un paño o cepillo antes de usar agua', 'Ponerle una crema neutralizante', 'Cubrirlo con una manta'],
        correctAnswerIndex: 1,
        explanation: 'Algunos químicos reaccionan violentamente con el agua. Siempre se debe cepillar el polvo seco primero, y luego lavar con abundante agua.'
      },
      {
        question: '¿Por qué ya NO se recomienda el uso rutinario de Jarabe de Ipecacuana para inducir el vómito?',
        options: ['Porque es muy caro', 'Porque no elimina suficiente toxina y aumenta el riesgo de broncoaspiración', 'Porque causa ataques al corazón', 'Porque sabe mal'],
        correctAnswerIndex: 1,
        explanation: 'Inducir el vómito es peligroso si el paciente pierde la consciencia, o si ingirió cáusticos (queman al entrar y al salir). Ya no se usa en prehospitalario.'
      },
      {
        question: '¿Qué toxíndrome se caracteriza por "Ciego como murciélago, loco como sombrerero, rojo como remolacha, caliente como liebre, seco como hueso"?',
        options: ['Síndrome Colinérgico', 'Síndrome Anticolinérgico', 'Sobredosis de Opioides', 'Sobredosis de Simpaticomiméticos'],
        correctAnswerIndex: 1,
        explanation: 'Es la mnemotecnia clásica del síndrome anticolinérgico (ej. sobredosis de antihistamínicos o antidepresivos tricíclicos): midriasis, delirio, rubor, fiebre y sequedad.'
      },
      {
        question: '¿Cuál es el tratamiento prehospitalario principal para la intoxicación por Monóxido de Carbono (CO)?',
        options: ['Naloxona', 'Carbón activado', 'Oxígeno al 100% con mascarilla de no reinhalación', 'Epinefrina'],
        correctAnswerIndex: 2,
        explanation: 'El CO se une a la hemoglobina 200 veces más fuerte que el oxígeno. El tratamiento es desplazarlo usando oxígeno a la máxima concentración posible.'
      }
    ]
  },
  {
    id: 'obstetricas',
    title: 'Emergencias Obstétricas',
    icon: Baby,
    color: 'bg-pink-500',
    description: 'Atención del parto inminente en campo y complicaciones del embarazo.',
    content: {
      explanation: 'La mayoría de los partos son procesos naturales que requieren poca intervención, solo apoyo. Sin embargo, debes estar preparado para reconocer un parto inminente y manejar complicaciones como la hemorragia posparto o la preeclampsia.',
      checklist: [
        'Preguntar: Semanas de gestación, número de embarazos previos, si rompió fuente.',
        'Evaluar contracciones: frecuencia y duración.',
        'Inspeccionar si hay "coronamiento" (se ve la cabeza del bebé).',
        'Preparar kit de parto (campos limpios, pinzas, tijeras, perilla).',
        'Mantener la privacidad y calmar a la madre.'
      ],
      algorithm: [
        { step: 'Decisión Transporte vs Quedarse', action: 'Si hay coronamiento o contracciones cada 2 min, prepárate para el parto en escena.' },
        { step: 'Nacimiento', action: 'Sostener la cabeza del bebé suavemente para evitar salida explosiva. No jalar.' },
        { step: 'Cuidado del Neonato', action: 'Secar, estimular, abrigar. Evaluar APGAR al minuto 1 y 5.' },
        { step: 'Cordón Umbilical', action: 'Pinzar a 10cm y 15cm del bebé cuando deje de latir, y cortar en medio.' },
        { step: 'Placenta y Hemorragia', action: 'No jalar el cordón. Masaje uterino si hay sangrado excesivo tras la salida de la placenta.' }
      ]
    },
    clinicalCase: {
      scenario: 'Mujer de 39 semanas de gestación. Es su tercer hijo. Tiene contracciones fuertes cada 2 minutos. Al inspeccionar, ves la cabeza del bebé abombando el perineo (coronamiento).',
      options: [
        { text: 'Subirla a la ambulancia y conducir rápido al hospital con sirenas.', isCorrect: false, feedback: 'Incorrecto. Con coronamiento y siendo su tercer hijo, el parto es inminente. Nacerá en la ambulancia en movimiento, lo cual es peligroso.' },
        { text: 'Pedirle que cierre las piernas y no puje para retrasar el parto.', isCorrect: false, feedback: 'Incorrecto. NUNCA se debe intentar retrasar un parto físicamente. Puede causar lesiones graves a la madre y al bebé.' },
        { text: 'Preparar el equipo de parto, posicionar a la madre y prepararse para asistir el nacimiento en el lugar.', isCorrect: true, feedback: '¡Correcto! El parto es inminente. Es más seguro asistir el parto en un ambiente controlado en la escena que en una ambulancia en movimiento.' }
      ]
    },
    quiz: [
      {
        question: '¿Qué signo indica que el parto es inminente y no hay tiempo de llegar al hospital?',
        options: ['Ruptura de membranas (romper fuente)', 'Contracciones cada 10 minutos', 'Coronamiento (se ve la parte de la cabeza del bebé)', 'Dolor de espalda'],
        correctAnswerIndex: 2,
        explanation: 'El coronamiento significa que el bebé está pasando por el canal de parto y nacerá en los próximos minutos.'
      },
      {
        question: '¿Qué debes hacer inmediatamente después de que nace el bebé?',
        options: ['Bañarlo con agua', 'Secarlo vigorosamente y abrigarlo', 'Cortar el cordón umbilical en el primer segundo', 'Darle palmadas fuertes en la espalda'],
        correctAnswerIndex: 1,
        explanation: 'Secar y abrigar al bebé previene la hipotermia y proporciona estimulación táctil para que empiece a respirar/llorar.'
      },
      {
        question: '¿Qué es la preeclampsia?',
        options: ['Un parto prematuro', 'Presión arterial alta inducida por el embarazo, con riesgo de convulsiones', 'Sangrado vaginal en el primer trimestre', 'Diabetes gestacional'],
        correctAnswerIndex: 1,
        explanation: 'La preeclampsia es una complicación grave caracterizada por hipertensión. Si progresa a convulsiones, se llama eclampsia.'
      },
      {
        question: '¿En qué posición se debe transportar a una mujer embarazada en su tercer trimestre si no está en labor de parto?',
        options: ['Decúbito supino (boca arriba) plano', 'Decúbito lateral izquierdo', 'Decúbito prono (boca abajo)', 'Posición de Trendelenburg'],
        correctAnswerIndex: 1,
        explanation: 'El decúbito lateral izquierdo evita que el peso del útero comprima la vena cava inferior, mejorando el retorno venoso y la presión arterial (evita el síndrome de hipotensión supina).'
      },
      {
        question: 'Si el saco amniótico no se ha roto y el bebé nace envuelto en él, ¿qué debes hacer?',
        options: ['Dejarlo así hasta llegar al hospital', 'Romper el saco con los dedos para liberar la cara del bebé', 'Cortar el cordón umbilical a través del saco', 'Sumergirlo en agua'],
        correctAnswerIndex: 1,
        explanation: 'Debes rasgar el saco amniótico con los dedos inmediatamente para liberar la cara y la vía aérea del bebé y permitirle respirar.'
      }
    ]
  }
];
