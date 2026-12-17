import type { LegalDoc } from '../types'

export default {
  title: 'Política de devoluciones',
  description: 'Cómo devolver un teclado de {brand} y cómo funcionan las reparaciones en garantía.',
  updated: 'Última actualización: 17 de diciembre de 2026',
  blocks: [
    { h: 'Devolución en 30 días' },
    {
      p: 'Puedes devolver un teclado en los 30 días siguientes a recibirlo, sin dar ningún motivo. Es más que el plazo de desistimiento de 14 días que la ley de la UE concede a los consumidores, y también se aplica a los pedidos de empresas.',
    },

    { h: 'Cómo devolverlo' },
    {
      steps: [
        'Escribe a {email} en los 30 días siguientes a la entrega con tu número de pedido. Te responderemos con la dirección de devolución y las instrucciones.',
        'Embala el teclado con todo lo que venía incluido (cable, soportes de inclinación, keycaps y cualquier accesorio), en su embalaje original si es posible.',
        'Envíalo con un servicio con seguimiento. Los gastos de devolución corren de tu cuenta.',
      ],
    },

    { h: 'Estado del producto' },
    {
      p: 'Puedes probar el teclado como lo harías en una tienda. Si vuelve dañado, modificado o con piezas que faltan, podemos descontar la pérdida de valor del reembolso.',
    },

    { h: 'Reembolsos' },
    {
      p: 'Reembolsamos el precio que pagaste, incluidos los gastos de envío estándar originales, en los 14 días siguientes a recibir la devolución, con el mismo método de pago que usaste en el pedido.',
    },

    { h: 'Excepciones' },
    {
      p: 'Los teclados fabricados según tus propias especificaciones, como con switches personalizados u otras opciones fuera de nuestra gama estándar, no se pueden devolver. Te lo indicamos antes del pedido si es el caso.',
    },

    { h: 'Defectos y garantía' },
    {
      p: 'Si algo llega dañado o no es lo que pediste, escríbenos en los 5 días hábiles siguientes a la entrega con una foto. Los defectos que aparezcan después están cubiertos por nuestra garantía de 3 años en piezas y reparaciones: escríbenos y repararemos o sustituiremos el teclado y pagaremos el envío. El desgaste normal, los daños por mal uso y los cambios hechos sin nuestro acuerdo no están cubiertos.',
    },
    {
      p: 'Todos los detalles están en nuestras <a class="link" href="/terms/">condiciones generales</a>. Tus derechos legales como consumidor no se ven afectados.',
    },
  ],
} satisfies LegalDoc
