import type { LegalDoc } from '../types'

export default {
  title: 'Política de privacidad',
  description: 'Cómo trata {brand} tus datos personales.',
  updated: 'Última actualización: 17 de diciembre de 2026',
  blocks: [
    { h: 'Quiénes somos' },
    {
      p: '{brand} está gestionado por {operator}, empresario individual, Oudelandstraat 60, 3312 JS Dordrecht, Países Bajos, inscrito en la Cámara de Comercio de los Países Bajos (KvK) con el número {kvk}. Somos el responsable del tratamiento de los datos personales que se describen a continuación. Para cualquier pregunta o solicitud sobre privacidad, escribe a {email}.',
    },

    { h: 'Qué datos recogemos y por qué' },
    {
      p: '<strong>Solicitudes de presupuesto.</strong> Cuando envías el formulario de presupuesto recibimos tu nombre, correo electrónico, empresa, teléfono, país, el teclado y la cantidad que te interesan, tus comentarios y el idioma que usaste en el sitio. Los usamos para responder a tu solicitud y preparar una oferta. El formulario llega a nuestra bandeja de entrada a través de un servicio de formularios que lo trata en nuestro nombre.',
    },
    {
      p: '<strong>Pedidos.</strong> Cuando haces un pedido usamos tu nombre, correo electrónico, dirección de facturación y de entrega, datos de empresa e IVA (si los hay) y los detalles del pedido para entregarlo, enviar la factura y gestionar devoluciones y reclamaciones de garantía. Los pagos los procesa nuestro proveedor de pagos, Stripe. No vemos ni guardamos los datos completos de tu tarjeta.',
    },
    {
      p: '<strong>Correos electrónicos.</strong> Cuando nos escribes, guardamos la correspondencia para responderte y dejar constancia de lo acordado.',
    },
    {
      p: 'Tratamos estos datos porque es necesario para responder a tu solicitud o ejecutar el contrato contigo y, en el caso de facturas y datos de pedidos, porque la ley nos obliga a conservarlos.',
    },

    { h: 'Cookies y seguimiento' },
    {
      p: 'No usamos cookies analíticas ni publicitarias. El sitio guarda tu elección de idioma, y si has cerrado el aviso de cookies, en el almacenamiento local de tu navegador para recordarlos en tu próxima visita. Esta información nunca sale de tu dispositivo.',
    },
    {
      p: 'La sección de opiniones de la página de inicio carga un widget de WiserReview. Al cargarlo se envían tu dirección IP y los datos de tu navegador a WiserReview, que puede instalar sus propias cookies y trata estos datos según su propia política de privacidad. El sitio está alojado en GitHub Pages, que puede registrar tu dirección IP para la seguridad y el funcionamiento del servicio.',
    },

    { h: 'Con quién los compartimos' },
    {
      p: 'Solo compartimos datos personales con quienes los necesitan para prestar nuestro servicio: nuestro proveedor de pagos, nuestros proveedores de formularios y correo electrónico, y el transportista que envía tu pedido (nombre, dirección y teléfono). No vendemos tus datos ni los usamos para publicidad. Algunos de estos proveedores están fuera del Espacio Económico Europeo; en ese caso, las transferencias están cubiertas por las garantías que exige el RGPD, como las cláusulas contractuales tipo de la UE.',
    },

    { h: 'Cuánto tiempo los conservamos' },
    {
      p: 'Las solicitudes de presupuesto y los correos que no dan lugar a un pedido se eliminan en un plazo de dos años. Las facturas y los datos de pedidos se conservan siete años, como exige la legislación fiscal neerlandesa.',
    },

    { h: 'Tus derechos' },
    {
      p: 'Puedes pedirnos acceder a tus datos personales, rectificarlos o suprimirlos, limitar su tratamiento u oponerte a él, o recibirlos en un formato portable. Escribe a {email} y te responderemos en el plazo de un mes. Si no estás satisfecho con cómo tratamos tus datos, puedes presentar una reclamación ante la autoridad neerlandesa de protección de datos (Autoriteit Persoonsgegevens) o ante la autoridad de tu país, como la AEPD en España.',
    },

    { h: 'Cambios' },
    {
      p: 'Podemos actualizar esta política. La fecha de arriba indica cuándo se modificó por última vez.',
    },
  ],
} satisfies LegalDoc
