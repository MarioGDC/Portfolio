
$(document).ready(function () {

    var scrollLink = $('.nav-list .scroll');
    
    // Active link switching
    $(window).scroll(function () {
        var scrollbarLocation = $(this).scrollTop();
        var lastSection = scrollLink.last(); // Ultimo enlace/seccion

        scrollLink.each(function () {

            if ($(this.hash).length) {
                var sectionOffset = $(this.hash).offset().top -50;
            }

            // Agregar un margen de tolerancia para evitar parpadeos en la animacion
            var tolerance = 10; 

            // Comprueba si la posición actual del scroll (scrollbarLocation) está dentro del rango vertical de la sección:
            // - Desde el inicio de la sección (sectionOffset - tolerance)
            // - Hasta el final de la sección (sectionOffset + altura de la seccion - tolerance)
            if (sectionOffset - tolerance <= scrollbarLocation && scrollbarLocation < sectionOffset + $(this.hash).outerHeight() - tolerance) {
                $(this).parent().addClass('active');
                $(this).parent().siblings().removeClass('active');
            }
        })

        const maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (scrollbarLocation >= maxScroll - 1) { // -1 de tolerancia
            // Aplicar la clase 'active' al último enlace
            lastSection.parent().addClass('active');
            lastSection.parent().siblings().removeClass('active');
        }
    });
});


function copyText() {
    // Encontrar el elemento y su texto
    const textElement = document.getElementById("copy-text");
    const textToCopy = textElement.innerText;

    const tooltip = document.querySelector(".copy-anchor .custom-tooltip-icon");
    // Copiar al portapapeles
    navigator.clipboard.writeText(textToCopy)
        .then(() => {
            // Se ha copiado al portapapeles
            tooltip.classList.add('show'); // Mostrar tooltip
            setTimeout(() => {
                tooltip.classList.remove("show");
            }, 1500);
        })
        .catch(err => {
            alert("Error al copiar.");
        });
}

function openResume() {
    // La ruta es relativa a la carpeta raíz (wwwroot) de tu proyecto.
    const pdfPath = '/documents/Mario_García_del_Castillo.pdf';

    // Abre el archivo PDF en una nueva pestaña
    window.open(pdfPath, '_blank');
}