import type { FaqItem } from '@/types'

export const faqItems: FaqItem[] = [
  {
    id: 'presupuesto',
    index: '[ 01 ]',
    question: '¿Cómo se define el presupuesto y cómo puedo pagar desde mi país?',
    answer:
      'El presupuesto depende del alcance, las funcionalidades y los entregables. Antes de empezar, acordamos la moneda, los hitos y un medio de pago disponible entre ambos países.',
  },
  {
    id: 'plazos',
    index: '[ 02 ]',
    question: '¿Cuánto tarda una web o un proyecto de UI/UX?',
    answer:
      'El plazo varía según la complejidad y el contenido disponible. La propuesta incluye un cronograma con etapas de diseño, desarrollo y revisión para que sepas qué esperar en cada momento.',
  },
  {
    id: 'remoto',
    index: '[ 03 ]',
    question: '¿Cómo trabajamos a distancia y revisamos el diseño?',
    answer:
      'Coordinamos la comunicación según nuestras zonas horarias y compartimos avances en Figma. Las reuniones, las rondas de revisión y los ajustes incluidos se definen desde el inicio.',
  },
  {
    id: 'entrega',
    index: '[ 04 ]',
    question: '¿Qué pasa después de la entrega?',
    answer:
      'La propuesta detalla los archivos, accesos y documentación que recibirás. También podemos acordar soporte, mantenimiento o mejoras posteriores, con su alcance y costo definidos por separado.',
  },
]
