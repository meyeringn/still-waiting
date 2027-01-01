/* Curated facts and plain-language text. Bill facts live in js/bills.js (generated).
   Every proposal has a source URL. `verified` is the day the sources were last read. */
(function (root) {
  "use strict";
  var M = "https://www.palegis.us/";
  var memo = function (chamber, id) { return M + chamber + "/co-sponsorship/memo?memoID=" + id; };

  var DATA = {
    verified: "2026-12-26",
    sessions: ["2015-16", "2017-18", "2019-20", "2021-22", "2023-24", "2025-26"],
    nextSession: "2027-28",
    dataUrl: "https://github.com/phila-urban-future/pa-legislature",
    findLegislator: M + "find-my-legislator",

    proposals: [
      { id: "office", group: "disability",
        title: { en: "Make the state's disability office permanent", es: "Hacer permanente la oficina estatal para personas con discapacidad" },
        would: { en: "Write an Office for People with Disabilities into state law, inside the Governor's Office. The sponsor's memo says the office now exists only by executive order.",
          es: "Establecer por ley una Oficina para Personas con Discapacidad dentro de la Oficina del Gobernador. Según el memorando, hoy existe solo por orden ejecutiva." },
        source: memo("senate", 44764), next: null },
      { id: "civil-service", group: "disability",
        title: { en: "Extra points for Disabled applicants on state job exams", es: "Puntos adicionales para solicitantes con discapacidad en exámenes de empleo estatal" },
        would: { en: "Give Disabled applicants additional points when state civil service exams are graded, for hiring and promotion.",
          es: "Dar puntos adicionales a solicitantes con discapacidad en los exámenes del servicio civil estatal, para contratación y ascensos." },
        source: memo("senate", 44762), next: null },
      { id: "braille-ballots", group: "disability",
        title: { en: "Braille absentee ballots", es: "Boletas de voto en ausencia en braille" },
        would: { en: "Require the state to provide absentee ballots in braille to qualified voters who ask in writing.",
          es: "Exigir que el estado ofrezca boletas de voto en ausencia en braille a votantes que cumplan los requisitos y las pidan por escrito." },
        source: memo("house", 44838), next: [{ url: memo("house", 51062), date: "2026-12-17", chamber: "house" }] },
      { id: "hearing-aids", group: "disability",
        title: { en: "Insurance coverage for hearing aids", es: "Cobertura de seguro para audífonos" },
        would: { en: "Require health insurance policies to cover hearing aids.", es: "Exigir que las pólizas de seguro de salud cubran los audífonos." },
        source: memo("house", 49881), next: [{ url: memo("house", 49881), date: "2026-12-01", chamber: "house" }] },
      { id: "dsp-rates", group: "disability",
        title: { en: "Yearly rate updates for disability support services", es: "Actualización anual de tarifas para servicios de apoyo" },
        would: { en: "Tie state payment rates for intellectual disability and autism services to a national market index, updated every year. The sponsors say this would help stabilize the direct support workforce.",
          es: "Vincular las tarifas estatales de los servicios para discapacidad intelectual y autismo a un índice nacional de mercado, con actualización anual. Según las patrocinadoras, ayudaría a estabilizar al personal de apoyo directo." },
        source: memo("senate", 49923), next: [{ url: memo("senate", 49923), date: "2026-12-01", chamber: "senate" }] },
      { id: "placard-words", group: "disability",
        title: { en: "Take \"handicapped\" out of the parking placard law", es: "Quitar la palabra \"handicapped\" de la ley de permisos de estacionamiento" },
        would: { en: "Replace the word \"handicapped\" with \"accessibility\" in the state law on disability parking placards.",
          es: "Reemplazar la palabra \"handicapped\" por \"accessibility\" (accesibilidad) en la ley estatal sobre permisos de estacionamiento." },
        source: memo("house", 45382), next: null },
      { id: "wheelchair-care", group: "disability",
        title: { en: "Two covered wheelchair checkups a year", es: "Dos revisiones anuales cubiertas para sillas de ruedas" },
        would: { en: "Require public and private insurance to cover two wheelchair maintenance visits a year, and tell wheelchair users about that right every year.",
          es: "Exigir que los seguros públicos y privados cubran dos visitas de mantenimiento al año para sillas de ruedas, y que avisen cada año de ese derecho a quienes las usan." },
        source: memo("senate", 44879), next: null },
      { id: "interrogation", group: "disability",
        title: { en: "No deceptive questioning of people with intellectual disabilities or autism", es: "Prohibir el engaño al interrogar a personas con discapacidad intelectual o autismo" },
        would: { en: "Bar deceptive police tactics during custodial questioning. A confession obtained that way could not be used in court unless the state proves it was voluntary.",
          es: "Prohibir tácticas engañosas durante interrogatorios bajo custodia. Una confesión obtenida así no podría usarse en la corte, salvo que el estado demuestre que fue voluntaria." },
        source: memo("house", 45912), next: null,
        related: { url: memo("house", 50563), date: "2026-12-07", text: {
          en: "Related, not counted here: a new House memo proposes banning deceptive interrogation of any suspect. It doesn't mention disability.",
          es: "Relacionado, no se cuenta aquí: un nuevo memorando de la Cámara propone prohibir el engaño al interrogar a cualquier sospechoso. No menciona la discapacidad." } } },
      { id: "vet-pensions", group: "veterans",
        title: { en: "Raise pensions for blind, amputee and paralyzed veterans", es: "Aumentar la pensión de veteranos ciegos, amputados y paralizados" },
        would: { en: "Raise a state pension that pays $150 a month. Sponsors say it hasn't gone up since 1999. One new Senate memo proposes $180. A new House memo and a second Senate memo propose $200, and that Senate memo adds a yearly cost-of-living increase.",
          es: "Aumentar una pensión estatal de $150 al mes. Según los patrocinadores, no ha subido desde 1999. Un nuevo memorando del Senado propone $180. Uno de la Cámara y un segundo del Senado proponen $200, y este último agrega un ajuste anual por costo de vida." },
        source: memo("senate", 51082), next: [{ url: memo("house", 50550), date: "2026-12-07", chamber: "house" }, { url: memo("senate", 51082), date: "2026-12-17", chamber: "senate" }, { url: memo("senate", 51273), date: "2026-12-28", chamber: "senate" }] },
      { id: "vet-licenses", group: "veterans",
        title: { en: "Honor Disabled veterans' hunting and fishing licenses across state lines", es: "Reconocer entre estados las licencias de caza y pesca de veteranos con discapacidad" },
        would: { en: "Let Pennsylvania make agreements with other states so Disabled veterans' licenses count as resident licenses in both. Bills since 2017 also cover active-duty military members.",
          es: "Permitir acuerdos con otros estados para que las licencias de veteranos con discapacidad valgan como licencias de residente en ambos. Desde 2017, los proyectos también incluyen a militares en servicio activo." },
        source: memo("house", 49491), next: [{ url: memo("house", 49491), date: "2026-12-01", chamber: "house" }] }
    ],

    /* New-session sponsor memos. `former` is the earlier bill number the memo itself names. */
    coming: [
      { id: 51063, chamber: "house", date: "2026-12-17", group: "disability", text: { en: "A right to accessible state and local government websites", es: "Derecho a sitios web accesibles del gobierno estatal y local" } },
      { id: 51155, chamber: "house", date: "2026-12-21", group: "disability", former: "HB 2102", text: { en: "A \"Purple Alert\" when someone with a cognitive, intellectual or developmental disability goes missing", es: "Una \"Alerta Púrpura\" cuando desaparece una persona con discapacidad cognitiva, intelectual o del desarrollo" } },
      { id: 51205, chamber: "senate", date: "2026-12-22", group: "disability", former: "SB 636", text: { en: "No sales tax on care and supplies for service dogs", es: "Sin impuesto de venta en cuidados y productos para perros de servicio" } },
      { id: 51032, chamber: "house", date: "2026-12-16", group: "disability", text: { en: "An optional communication barrier note on driver's licenses", es: "Una nota opcional sobre barreras de comunicación en la licencia de conducir" } },
      { id: 50982, chamber: "senate", date: "2026-12-15", group: "disability", former: "SB 414", text: { en: "Temporary parking placards from legislators' local offices", es: "Permisos temporales de estacionamiento en las oficinas locales de legisladores" } },
      { id: 50939, chamber: "house", date: "2026-12-14", group: "disability", text: { en: "Schools, not parents, carry the burden of proof in special education hearings", es: "Que la carga de la prueba en audiencias de educación especial recaiga en la escuela, no en la familia" } },
      { id: 50875, chamber: "house", date: "2026-12-11", group: "disability", text: { en: "Temporary parking placards from more health care facilities", es: "Permisos temporales de estacionamiento en más centros de salud" } },
      { id: 50856, chamber: "house", date: "2026-12-10", group: "disability", text: { en: "More time for schools to finish a child's IEP evaluation", es: "Más tiempo para que las escuelas terminen la evaluación del IEP" } },
      { id: 50839, chamber: "house", date: "2026-12-10", group: "disability", former: "HB 1592", text: { en: "An accessible parking space at every public electric vehicle charging station", es: "Un espacio accesible en cada estación pública de carga para vehículos eléctricos" } },
      { id: 50762, chamber: "house", date: "2026-12-09", group: "disability", former: "HB 2585", text: { en: "End pay below minimum wage for Disabled workers", es: "Eliminar el pago por debajo del salario mínimo a trabajadores con discapacidad" } },
      { id: 50629, chamber: "house", date: "2026-12-08", group: "disability", text: { en: "Coverage for orthotic and prosthetic devices, including for physical activity", es: "Cobertura de aparatos ortopédicos y prótesis, también para actividad física" } },
      { id: 50026, chamber: "house", date: "2026-12-02", group: "disability", text: { en: "A state right for people on Medical Assistance to live, work and get services in the community", es: "Derecho estatal a vivir, trabajar y recibir servicios en la comunidad con Medical Assistance" } },
      { id: 50098, chamber: "senate", date: "2026-12-02", group: "disability", text: { en: "Two elevators in new residential buildings over three stories", es: "Dos ascensores en edificios residenciales nuevos de más de tres pisos" } },
      { id: 50002, chamber: "house", date: "2026-12-02", group: "disability", former: "HB 826", text: { en: "Fair admission prices for people who bring a personal care attendant", es: "Precios de entrada justos para quienes van con asistente de cuidado personal" } },
      { id: 50086, chamber: "house", date: "2026-12-02", group: "disability", text: { en: "A study of the state's services for blind and low-vision people (resolution)", es: "Un estudio de los servicios estatales para personas ciegas o con baja visión (resolución)" } },
      { id: 49963, chamber: "house", date: "2026-12-01", group: "disability", former: "HB 824", text: { en: "Priority in state grants for accessible playgrounds", es: "Prioridad en fondos estatales para parques infantiles accesibles" } },
      { id: 49958, chamber: "house", date: "2026-12-01", group: "disability", text: { en: "A voluntary disability registry for 911 and first responders", es: "Un registro voluntario de discapacidad para el 911 y equipos de emergencia" } },
      { id: 49460, chamber: "house", date: "2026-12-01", group: "disability", text: { en: "Don't count retirement savings against Disabled workers' Medical Assistance (MAWD)", es: "No contar los ahorros de jubilación para la asistencia médica de trabajadores con discapacidad (MAWD)" } },
      { id: 49886, chamber: "house", date: "2026-12-01", group: "disability", text: { en: "Keep public officials' disability accommodation notes out of public records requests", es: "Excluir de las solicitudes de registros públicos las notas de ajustes por discapacidad de funcionarios" } },
      { id: 50400, chamber: "house", date: "2026-12-04", group: "disability", former: "HB 2536", text: { en: "A tax credit for direct support professionals", es: "Un crédito fiscal para profesionales de apoyo directo" } },
      { id: 49665, chamber: "house", date: "2026-12-01", group: "disability", text: { en: "Renew a driver's license or ID with the photo on file, for people with certain conditions", es: "Renovar la licencia o identificación con la foto archivada, para personas con ciertas condiciones" } },
      { id: 51193, chamber: "senate", date: "2026-12-22", group: "veterans", former: "SB 797", text: { en: "Lower vehicle registration cost for some Disabled veterans", es: "Menor costo de registro vehicular para algunos veteranos con discapacidad" } },
      { id: 51133, chamber: "house", date: "2026-12-18", group: "veterans", text: { en: "Permits and fee waivers for Disabled veterans' hunting events (House version)", es: "Permisos y exención de tarifas para eventos de caza de veteranos con discapacidad (versión de la Cámara)" } },
      { id: 51096, chamber: "house", date: "2026-12-17", group: "veterans", former: "HB 230", text: { en: "An optional front license plate for severely Disabled veterans", es: "Una placa delantera opcional para veteranos con discapacidad grave" } },
      { id: 50178, chamber: "house", date: "2026-12-03", group: "veterans", text: { en: "Pre-approval for the Disabled veterans' property tax exemption", es: "Aprobación previa para la exención del impuesto a la propiedad de veteranos con discapacidad" } },
      { id: 49666, chamber: "senate", date: "2026-12-01", group: "veterans", text: { en: "Drop the wartime rule for Disabled veterans' property tax relief (constitutional amendment)", es: "Eliminar el requisito de guerra para el alivio del impuesto a la propiedad de veteranos (enmienda constitucional)" } },
      { id: 50469, chamber: "senate", date: "2026-12-07", group: "veterans", former: "SB 1020", text: { en: "Free hunting licenses for veterans disabled outside of wartime", es: "Licencias de caza gratuitas para veteranos con discapacidad adquirida fuera de guerra" } },
      { id: 50333, chamber: "senate", date: "2026-12-04", group: "veterans", former: "SB 133", text: { en: "Wider property tax relief for Disabled veterans (constitutional amendment)", es: "Más alivio del impuesto a la propiedad para veteranos con discapacidad (enmienda constitucional)" } },
      { id: 50293, chamber: "house", date: "2026-12-03", group: "veterans", former: "HB 1257", text: { en: "Property tax relief for veterans rated less than 100% disabled", es: "Alivio del impuesto a la propiedad para veteranos con menos del 100% de discapacidad" } },
      { id: 49946, chamber: "house", date: "2026-12-01", group: "veterans", text: { en: "Count mental illness toward Disabled veterans' property tax exemption", es: "Incluir las enfermedades mentales en la exención del impuesto a la propiedad para veteranos" } },
      { id: 49632, chamber: "senate", date: "2026-12-01", group: "veterans", former: "SB 533", text: { en: "Permits and fee waivers for Disabled veterans' hunting events", es: "Permisos y exención de tarifas para eventos de caza de veteranos con discapacidad" } }
    ].map(function (c) { c.url = memo(c.chamber, c.id); return c; }).sort(function (a, b) { return b.date < a.date ? -1 : b.date > a.date ? 1 : b.id - a.id; })
  };
  if (typeof module !== "undefined" && module.exports) module.exports = DATA;
  else root.SW_DATA = DATA;
})(this);
