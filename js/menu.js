const hamburguesa = document.getElementById("hambur");
const nav = document.getElementById("nava");

if (hamburguesa && nav) {
    const icono = hamburguesa.querySelector("i");

    const setOpen = (abierto) => {
        nav.classList.toggle("is-open", abierto);
        hamburguesa.setAttribute("aria-expanded", String(abierto));
        hamburguesa.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");

        if (icono) {
            icono.classList.toggle("fa-bars", !abierto);
            icono.classList.toggle("fa-xmark", abierto);
        }
    };

    hamburguesa.addEventListener("click", () => {
        setOpen(!nav.classList.contains("is-open"));
    });

    nav.querySelectorAll("a").forEach((enlace) => {
        enlace.addEventListener("click", () => setOpen(false));
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) {
            setOpen(false);
        }
    });

    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape") {
            setOpen(false);
        }
    });
}
