/* El Carnaval (the-carnival.html) — se carga antes de jsx/carnival-section.jsx, que usa T al cargarse. */
const { useState } = React;
const T = (es, en, de) => (<><span data-l="es">{es}</span><span data-l="en">{en}</span><span data-l="de">{de}</span></>);
