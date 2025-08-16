//este codigo se ejecuta cuando la pagina termina de cargar

document.addEventListener("DOMContentLoaded", function() {
    const sendBtn = document.getElementById("sendBtn");
    const input = document.getElementById("messagesInput");
    const messages = document.getElementById("messages");

//diccionario con prop. CSS
const propiedadesCSS = {
    css: "css es el lenguaje de programacion encargado de darle un estilo a nuestra pagina web. ",
        color: "La propiedad 'color' cambia el color del texto.",
        margin: "La propiedad 'margin' agrega espacio/margen alrededor de un elemeto.",
        padding: "La propiedad 'padding' agrega epacio dentro de un elemento",
        color: "Define el color del texto",
        fontsize: "Define el tamaño de la fuente.",
        widthheight: "Definen el ancho y alto de un elemento",
        marginypadding: "Definen los márgenes externos e internos de un elemento, respectivamente.",
        border: "Define el borde de un elemento, incluyendo su estilo, color y grosor.",
        backgroundcolor: "Define el color de fondo de un elemento.",
        fontfamily: "Define la familia tipográfica.",
        display: "Define cómo se muestra un elemento (por ejemplo, como bloque, línea, o ninguno)",
        textalign: "la propiedad 'text-align' alinea el texto (izquierda, centro o derecha).",
       fontsize: "la propiedad 'font-size' cambia el tamaño del texto.",
       gap: "la propiedad 'gap' agrega espacio entre elementos dentro de un contenedor con display:flex o grid."
};

//funcion que permite agg el msj del usuario al chat

    function agregarMensaje(texto, clase) {
        const msg = document.createElement("div"); //crea un nuevo elemento
        msg.classList.add("message", clase); //asignar clases
        msg.textContent = texto; //asignar el texto al div
        messages.appendChild(msg); //agregar el mensaje al area del chat
        messages.scrollTop = messages.scrollHeight; //mandar al final del chat
        }

       //funcion que analiza lo que escribio el usuario para generar una respuesta
       function analizarMensaje(texto) {
            const textoRecibido = texto.toLowerCase(); //convierte todo a minusculas

            //buscar si el mensaje contiene una propiedad css del diccionario
            for (const propiedad in propiedadesCSS) {
                if(textoRecibido.includes(propiedad)) {
                    return propiedadesCSS[propiedad]; //Devolver la resp. Encontrada
                }
            }

            //Si no encuentra nada
            return `"${texto}" No tiene una respuesta en el diccionario CSS. Por lo tanto, no sabria responder a tu duda. Lo siento.`;
       }

      //enviar mensaje

      function enviarMensaje() {
        const texto = input.value.trim(); //obtener el texto sin espacios
        if(texto === "") return;

        agregarMensaje(texto, "user"); //mostrar el mensaje del usuario
        input.value = "";
        input.focus();
      

      //Esperar 0.5 seg antes de mostrar la respuesta del bot
      setTimeout(function () {
        const respuesta = analizarMensaje(texto); //obtener la repsuesta del bot
        agregarMensaje(respuesta, "bot");
      }, 500);
    }

//capturar eventos
    sendBtn.addEventListener("click", enviarMensaje);

    input.addEventListener("keypress", function (e) {
        if(e.key === "Enter") {
            enviarMensaje();
        }
    });
});