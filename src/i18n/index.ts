export const locales = ['en', 'es'] as const;
export type Locale = (typeof locales)[number];

/** Turns an English path such as `/projects/x/` into the path for `locale`. */
export function localePath(locale: Locale, path: string): string {
	return locale === 'en' ? path : `/${locale}${path}`;
}

export const otherLocale = (locale: Locale): Locale => (locale === 'en' ? 'es' : 'en');

const en = {
	ogLocale: 'en_US',
	languageName: 'English',
	skip: 'Skip to content',
	navLabel: 'Main',
	work: 'Work',
	about: 'About',
	contact: 'Contact',
	footerTitle: 'Next stop: your team?',

	homeTitle: 'lkzMini: DevOps and IT support',
	homeDescription:
		'DevOps and IT support. Three systems built and run by Mini: a desktop editor, a phone remote for the PC and a home server.',
	heroTitle: 'DevOps and IT support, from the commit to the living room.',
	heroLead:
		'I’m Mini. These are three systems I built and run. Follow a line to see how each one works. Remote, UTC−3.',
	caseStudy: 'Case study',
	alsoTitle: 'Also running in a browser near you',
	openSite: 'open the site',
	also: {
		warCouncil: {
			alt: 'War Council start screen',
			text: 'Age of Empires II match statistics. No backend.',
		},
		dalbit: { alt: 'Dalbit home screen', text: 'Daily Korean practice, from the alphabet up.' },
		quietSignal: {
			alt: 'Quiet Signal title screen',
			text: 'A narrative survival game in three languages.',
		},
	},
	aboutTitle: 'Support taught me what breaks. DevOps, how to stop it.',
	aboutText: [
		'For three years I was an IT technician at a hospital. I repaired and set up its computers, and kept its network and intranet running.',
		'After that I moved into freelance DevOps. I trained in DevOps and cybersecurity, and I have worked with AWS.',
		'I build with AI coding agents every day. I set the direction, review the decisions and test the result on real devices.',
		'Spanish is my first language. I read and write English comfortably.',
	],

	stationsTitle: 'The line',
	decisions: 'Technical decisions',
	limits: 'Known limits',
	screenshots: 'Screenshots',
	links: 'Links',
	allProjects: 'All projects',

	notFoundTitle: 'Page not found',
	notFoundText: 'This line has no station here. The address may be wrong or the page may have moved.',
	notFoundHome: 'Back to the home page',
};

const es: typeof en = {
	ogLocale: 'es_LA',
	languageName: 'Español',
	skip: 'Saltar al contenido',
	navLabel: 'Principal',
	work: 'Proyectos',
	about: 'Sobre mí',
	contact: 'Contacto',
	footerTitle: 'Próxima estación: ¿tu equipo?',

	homeTitle: 'lkzMini: DevOps y soporte IT',
	homeDescription:
		'DevOps y soporte IT. Tres sistemas que Mini armó y mantiene: un editor de escritorio, un control remoto para la PC y un servidor casero.',
	heroTitle: 'DevOps y soporte IT, del commit al living.',
	heroLead:
		'Soy Mini. Estos son tres sistemas que armé y mantengo funcionando. Seguí una línea para ver cómo funciona cada uno. Remoto, UTC−3.',
	caseStudy: 'Ver el caso',
	alsoTitle: 'También andan en tu navegador',
	openSite: 'abrir el sitio',
	also: {
		warCouncil: {
			alt: 'Pantalla de inicio de War Council',
			text: 'Estadísticas de partidas de Age of Empires II. Sin backend.',
		},
		dalbit: {
			alt: 'Pantalla principal de Dalbit',
			text: 'Práctica diaria de coreano, desde el alfabeto.',
		},
		quietSignal: {
			alt: 'Pantalla de título de Quiet Signal',
			text: 'Un juego narrativo de supervivencia en tres idiomas.',
		},
	},
	aboutTitle: 'El soporte me enseñó qué se rompe. DevOps, cómo evitarlo.',
	aboutText: [
		'Durante tres años trabajé en soporte técnico en un hospital. Reparaba y configuraba sus computadoras, y mantenía funcionando la red y la intranet.',
		'Después pasé a hacer DevOps freelance. Me formé en DevOps y ciberseguridad, y trabajé con AWS.',
		'Todos los días desarrollo con agentes de IA que programan. Yo marco el rumbo, reviso las decisiones y pruebo el resultado en dispositivos reales.',
		'Mi lengua materna es el español. Leo y escribo en inglés con comodidad.',
	],

	stationsTitle: 'El recorrido',
	decisions: 'Decisiones técnicas',
	limits: 'Límites conocidos',
	screenshots: 'Capturas',
	links: 'Enlaces',
	allProjects: 'Todos los proyectos',

	notFoundTitle: 'Página no encontrada',
	notFoundText: 'Esta línea no tiene estación acá. La dirección puede estar mal o la página se movió.',
	notFoundHome: 'Volver al inicio',
};

export const ui = { en, es };
