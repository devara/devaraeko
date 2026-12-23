export type Locale = 'en' | 'id';

export interface Stat {
	value: number;
	suffix: string;
	label: string;
}

export interface ExperienceItem {
	company: string;
	role: string;
	period: string;
	location: string;
	current?: boolean;
	tags: string[];
	highlights: string[];
}

export interface SkillGroup {
	label: string;
	items: string[];
}

export interface EducationItem {
	school: string;
	degree: string;
	period: string;
}

export interface ProfileContent {
	meta: {
		title: string;
		description: string;
	};
	hero: {
		greeting: string;
		role: string;
		tagline: string;
		focus: string[];
	};
	about: {
		heading: string;
		body: string[];
	};
	experience: {
		heading: string;
		subheading: string;
		items: ExperienceItem[];
	};
	skills: {
		heading: string;
		subheading: string;
		groups: SkillGroup[];
	};
	education: {
		heading: string;
		items: EducationItem[];
	};
	contact: {
		heading: string;
		subheading: string;
	};
	stats: Stat[];
}

export const profile = {
	links: {
		email: 'devaraekokm@gmail.com',
		linkedin: 'https://linkedin.com/in/devaraeko',
		website: 'https://devaraeko.com',
		cv: 'cv/devara-eko-katon-mahardika-cv-2026.pdf'
	}
} as const;

export const content: Record<Locale, ProfileContent> = {
	en: {
		meta: {
			title: 'Devara Eko Katon Mahardika — Software Engineer',
			description:
				'Software Engineer with 8+ years of experience designing and building scalable software across healthcare, digital identity, e-commerce, and SaaS.'
		},
		hero: {
			greeting: "Hi, I'm",
			role: 'Software Engineer',
			tagline:
				'8+ years of building scalable software across healthcare, digital identity, e-commerce, and SaaS — with a soft spot for maintainable architecture, reusable systems, and engineering quality.',
			focus: ['Architecture', 'Reusable Systems', 'Engineering Quality']
		},
		about: {
			heading: 'About me',
			body: [
				'I am a Software Engineer with 8+ years of experience designing and building scalable software across healthcare, digital identity, e-commerce, and SaaS. I care deeply about maintainable software architectures, reusable engineering foundations, and modern web applications built to scale for the long term.',
				'I specialize in frontend engineering while actively contributing to backend services, API integrations, databases, and engineering standards. My daily toolkit centers on TypeScript, JavaScript, Node.js, Laravel, and modern web technologies.',
				'I love building software that is maintainable, scalable, and genuinely enjoyable for engineers to extend — with a strong focus on code quality, developer experience, and continuous improvement.'
			]
		},
		experience: {
			heading: 'Experience',
			subheading: 'Seven years of shipping products, systems, and engineering foundations.',
			items: [
				{
					company: 'PT Tokoplas E-Commerce Indonesia',
					role: 'Software Engineer',
					period: 'Jun 2026 — Present',
					location: 'Indonesia',
					current: true,
					tags: ['Vue.js', 'Nuxt.js'],
					highlights: [
						'Developed and maintained frontend features for Tokoplas’ B2B platform using Vue.js and Nuxt.js.',
						'Contributed to frontend development and ongoing improvements across the platform, collaborating with the engineering team to deliver product features and enhancements.'
					]
				},
				{
					company: 'PT Ekosistem Kesehatan Indonesia (Nexmedis)',
					role: 'Frontend Engineer (Lead Role)',
					period: 'Jan 2025 — Apr 2026',
					location: 'Indonesia',
					tags: ['Vue.js', 'Design System', 'Vitest', 'Architecture'],
					highlights: [
						'Led engineering initiatives to modernize legacy healthcare applications into modular, scalable architectures, improving maintainability and accelerating feature delivery.',
						'Designed and maintained a reusable Design System and shared component libraries across multiple applications.',
						'Implemented comprehensive unit testing for shared components and utilities using Vitest.',
						'Defined engineering standards, reusable patterns, and shared utilities to reduce duplicated effort and improve consistency.',
						'Implemented performance optimizations — lazy loading, dynamic imports, and efficient state management — to improve responsiveness and user experience.',
						'Mentored frontend engineers through code reviews, technical discussions, and architecture alignment, and participated in technical decision-making on architecture, scalability, and developer experience.'
					]
				},
				{
					company: 'PT Privy Identitas Digital',
					role: 'Frontend Engineer',
					period: 'Jan 2023 — Nov 2024',
					location: 'Indonesia',
					tags: ['Vue.js', 'Firebase', 'Design System', 'Testing'],
					highlights: [
						'Contributed to the modernization of Privy Sign Enterprise, improving architecture and long-term maintainability for enterprise-scale document signing workflows.',
						'Developed complex document processing workflows: document upload, recipient configuration, action placement, and multi-step signing processes.',
						'Built interactive document workflows supporting signing, reviewing, sealing, and stamping across enterprise document management use cases.',
						'Contributed to reusable Design System components and implemented unit testing for shared components and critical application flows.',
						'Implemented real-time e-Meterai integration with external services using Firebase.',
						'Collaborated cross-functionally with Product, Backend, and QA, and participated in architecture improvements and codebase standardization initiatives.'
					]
				},
				{
					company: 'Paperlust',
					role: 'Software Developer',
					period: 'Jan 2019 — Jan 2023',
					location: 'Australia',
					tags: ['Node.js', 'Fabric.js', 'Laravel', 'MongoDB', 'AWS S3'],
					highlights: [
						'Developed and maintained an interactive template editor using Fabric.js for processing and manipulating SVG-based design assets.',
						'Built product browsing services with Node.js and MongoDB supporting template discovery, filtering, sorting, and asset management.',
						'Contributed to backend development using Laravel across internal services and application features.',
						'Integrated and optimized AWS S3 asset handling processes to improve rendering performance and delivery efficiency.',
						'Worked with MongoDB, MySQL, and PostgreSQL across services, collaborating remotely with a distributed Australia-based team.'
					]
				},
				{
					company: 'PT Krafthaus',
					role: 'Software Developer',
					period: 'Sep 2018 — Dec 2022',
					location: 'Indonesia',
					tags: ['Laravel', 'CodeIgniter', 'WordPress'],
					highlights: [
						'Developed and maintained web applications across multiple client projects using WordPress, CodeIgniter, and Laravel.',
						'Translated UI/UX designs into responsive, reusable user interfaces with consistent experiences across projects.',
						'Delivered feature development, bug fixing, and ongoing maintenance across projects with diverse requirements and timelines.'
					]
				},
				{
					company: 'Universitas Proklamasi 45 Yogyakarta',
					role: 'Web Developer',
					period: 'Sep 2017 — Aug 2018',
					location: 'Yogyakarta, Indonesia',
					tags: ['PHP', 'CMS', 'SEO'],
					highlights: [
						'Developed and maintained internal CMS features to support operational processes and content management workflows.',
						'Redesigned and enhanced the student admission system to improve usability and accessibility for prospective students.',
						'Improved website user experience and SEO performance to enhance accessibility and user engagement.'
					]
				},
				{
					company: 'Penerbit Genesis',
					role: 'Web Developer',
					period: 'Jun 2016 — Jul 2017',
					location: 'Indonesia',
					tags: ['PHP', 'SEO'],
					highlights: [
						'Developed and maintained web applications with a focus on performance and usability.',
						'Implemented SEO optimization strategies using Google tools to improve search visibility.',
						'Developed digital design assets to strengthen brand consistency across digital platforms.'
					]
				}
			]
		},
		skills: {
			heading: 'Technical expertise',
			subheading: 'The tools I reach for to design, build, and ship maintainable software.',
			groups: [
				{
					label: 'Languages',
					items: ['TypeScript', 'JavaScript (ES6+)', 'PHP']
				},
				{
					label: 'Frontend Engineering',
					items: ['Vue.js', 'Nuxt.js', 'React', 'Component Architecture', 'SSR', 'Responsive Web']
				},
				{
					label: 'Software Engineering',
					items: [
						'Software Architecture',
						'Design Systems',
						'Modular Architecture',
						'Reusable Component Libraries',
						'Performance Optimization',
						'API Integration',
						'Developer Experience'
					]
				},
				{
					label: 'Testing & Quality',
					items: ['Unit Testing', 'Component Testing', 'Vitest', 'Jest']
				},
				{
					label: 'Backend & Database',
					items: ['Node.js', 'Laravel', 'MongoDB', 'MySQL', 'PostgreSQL']
				},
				{
					label: 'Engineering Tools',
					items: ['Git', 'TurboRepo', 'Docker', 'AWS', 'CI/CD', 'Agile Development']
				}
			]
		},
		education: {
			heading: 'Education',
			items: [
				{
					school: 'UIN Sunan Kalijaga Yogyakarta',
					degree: 'Bachelor of Engineering — Computer Engineering',
					period: '2013 — 2018'
				}
			]
		},
		contact: {
			heading: 'Let’s build something great together.',
			subheading:
				'I’m open to conversations about engineering, architecture, or new opportunities. Drop a line — I’d love to hear from you.'
		},
		stats: [
			{ value: 8, suffix: '+', label: 'Years of experience' },
			{ value: 7, suffix: '', label: 'Companies & teams' },
			{ value: 4, suffix: '', label: 'Core industries' }
		]
	},
	id: {
		meta: {
			title: 'Devara Eko Katon Mahardika — Software Engineer',
			description:
				'Software Engineer dengan 8+ tahun pengalaman merancang dan membangun software scalable di industri healthcare, digital identity, e-commerce, dan SaaS.'
		},
		hero: {
			greeting: 'Halo, saya',
			role: 'Software Engineer',
			tagline:
				'7 tahun membangun software scalable di healthcare, digital identity, e-commerce, dan SaaS — dengan fokus pada arsitektur yang maintainable, sistem yang reusable, dan kualitas engineering.',
			focus: ['Arsitektur', 'Sistem Reusable', 'Kualitas Engineering']
		},
		about: {
			heading: 'Tentang saya',
			body: [
				'Saya Software Engineer dengan 7 tahun pengalaman merancang dan membangun software scalable di industri healthcare, digital identity, e-commerce, dan SaaS. Saya sangat peduli pada arsitektur software yang maintainable, fondasi engineering yang reusable, dan aplikasi web modern yang dirancang untuk tumbuh dalam jangka panjang.',
				'Saya spesialis di frontend engineering sekaligus aktif berkontribusi pada backend service, integrasi API, database, dan standar engineering. Toolkit harian saya berpusat pada TypeScript, JavaScript, Node.js, Laravel, dan teknologi web modern.',
				'Saya senang membangun software yang maintainable, scalable, dan menyenangkan bagi engineer lain untuk mengembangkannya — dengan fokus kuat pada kualitas kode, developer experience, dan perbaikan berkelanjutan.'
			]
		},
		experience: {
			heading: 'Pengalaman',
			subheading: 'Tujuh tahun mengirim produk, sistem, dan fondasi engineering ke produksi.',
			items: [
				{
					company: 'PT Tokoplas E-Commerce Indonesia',
					role: 'Software Engineer',
					period: 'Jun 2026 — Sekarang',
					location: 'Indonesia',
					current: true,
					tags: ['Vue.js', 'Nuxt.js'],
					highlights: [
						'Mengembangkan dan memelihara fitur frontend untuk platform B2B Tokoplas menggunakan Vue.js dan Nuxt.js.',
						'Berkontribusi pada pengembangan frontend dan peningkatan berkelanjutan di seluruh platform, berkolaborasi dengan tim engineering untuk mengirim fitur dan enhancement produk.'
					]
				},
				{
					company: 'PT Ekosistem Kesehatan Indonesia (Nexmedis)',
					role: 'Frontend Engineer (Lead Role)',
					period: 'Jan 2025 — Apr 2026',
					location: 'Indonesia',
					tags: ['Vue.js', 'Design System', 'Vitest', 'Arsitektur'],
					highlights: [
						'Memimpin inisiatif engineering untuk memodernisasi aplikasi healthcare legacy menjadi arsitektur modular dan scalable, meningkatkan maintainability serta mempercepat delivery fitur.',
						'Merancang dan memelihara Design System serta shared component library yang reusable di berbagai aplikasi.',
						'Menerapkan unit testing komprehensif untuk shared component dan utility menggunakan Vitest.',
						'Mendefinisikan standar engineering, pola reusable, dan shared utility untuk mengurangi duplikasi pekerjaan serta meningkatkan konsistensi.',
						'Menerapkan strategi performance optimization — lazy loading, dynamic import, dan state management yang efisien — untuk meningkatkan responsivitas dan user experience.',
						'Membimbing frontend engineer melalui code review, diskusi teknis, dan penyelarasan arsitektur, serta berperan dalam pengambilan keputusan teknis terkait arsitektur, skalabilitas, dan developer experience.'
					]
				},
				{
					company: 'PT Privy Identitas Digital',
					role: 'Frontend Engineer',
					period: 'Jan 2023 — Nov 2024',
					location: 'Indonesia',
					tags: ['Vue.js', 'Firebase', 'Design System', 'Testing'],
					highlights: [
						'Berkontribusi pada modernisasi Privy Sign Enterprise, meningkatkan arsitektur dan maintainability jangka panjang untuk alur document signing skala enterprise.',
						'Mengembangkan alur pemrosesan dokumen yang kompleks: upload dokumen, konfigurasi penerima, penempatan aksi, dan proses signing multi-step.',
						'Membangun workflow dokumen interaktif yang mendukung signing, reviewing, sealing, dan stamping di berbagai use case manajemen dokumen enterprise.',
						'Berkontribusi pada komponen Design System yang reusable serta menerapkan unit testing untuk shared component dan alur aplikasi kritis.',
						'Menerapkan integrasi e-Meterai real-time dengan layanan eksternal menggunakan Firebase.',
						'Berkolaborasi lintas fungsi dengan Product, Backend, dan QA, serta berpartisipasi dalam peningkatan arsitektur dan inisiatif standardisasi codebase.'
					]
				},
				{
					company: 'Paperlust',
					role: 'Software Developer',
					period: 'Jan 2019 — Jan 2023',
					location: 'Australia',
					tags: ['Node.js', 'Fabric.js', 'Laravel', 'MongoDB', 'AWS S3'],
					highlights: [
						'Mengembangkan dan memelihara interactive template editor menggunakan Fabric.js untuk memproses dan memanipulasi aset desain berbasis SVG.',
						'Membangun layanan product browsing dengan Node.js dan MongoDB yang mendukung discovery, filtering, sorting, dan manajemen aset template.',
						'Berkontribusi pada pengembangan backend menggunakan Laravel di berbagai internal service dan fitur aplikasi.',
						'Mengintegrasikan dan mengoptimalkan pengelolaan aset AWS S3 untuk meningkatkan performa rendering dan efisiensi delivery aset.',
						'Bekerja dengan MongoDB, MySQL, dan PostgreSQL di berbagai service, serta berkolaborasi remote dengan tim engineering terdistribusi di Australia.'
					]
				},
				{
					company: 'PT Krafthaus',
					role: 'Software Developer',
					period: 'Sep 2018 — Des 2022',
					location: 'Indonesia',
					tags: ['Laravel', 'CodeIgniter', 'WordPress'],
					highlights: [
						'Mengembangkan dan memelihara aplikasi web untuk berbagai proyek klien menggunakan WordPress, CodeIgniter, dan Laravel.',
						'Menerjemahkan desain UI/UX menjadi antarmuka yang responsif dan reusable dengan pengalaman yang konsisten di berbagai proyek.',
						'Mengerjakan pengembangan fitur, perbaikan bug, dan maintenance berkelanjutan untuk proyek dengan kebutuhan dan timeline yang beragam.'
					]
				},
				{
					company: 'Universitas Proklamasi 45 Yogyakarta',
					role: 'Web Developer',
					period: 'Sep 2017 — Agu 2018',
					location: 'Yogyakarta, Indonesia',
					tags: ['PHP', 'CMS', 'SEO'],
					highlights: [
						'Mengembangkan dan memelihara fitur CMS internal untuk mendukung proses operasional dan alur content management.',
						'Mendesain ulang dan meningkatkan sistem penerimaan mahasiswa baru untuk memperbaiki usability dan aksesibilitas bagi calon mahasiswa.',
						'Meningkatkan user experience dan performa SEO website untuk memperluas jangkauan dan engagement pengguna.'
					]
				},
				{
					company: 'Penerbit Genesis',
					role: 'Web Developer',
					period: 'Jun 2016 — Jul 2017',
					location: 'Indonesia',
					tags: ['PHP', 'SEO'],
					highlights: [
						'Mengembangkan dan memelihara aplikasi web dengan fokus pada performa dan usability.',
						'Menerapkan strategi optimasi SEO menggunakan tool Google untuk meningkatkan visibilitas di mesin pencari.',
						'Mengembangkan aset desain digital untuk memperkuat konsistensi brand di berbagai platform digital.'
					]
				}
			]
		},
		skills: {
			heading: 'Keahlian teknis',
			subheading:
				'Tools yang saya andalkan untuk merancang, membangun, dan mengirim software yang maintainable.',
			groups: [
				{
					label: 'Bahasa Pemrograman',
					items: ['TypeScript', 'JavaScript (ES6+)', 'PHP']
				},
				{
					label: 'Frontend Engineering',
					items: ['Vue.js', 'Nuxt.js', 'React', 'Component Architecture', 'SSR', 'Responsive Web']
				},
				{
					label: 'Software Engineering',
					items: [
						'Software Architecture',
						'Design System',
						'Arsitektur Modular',
						'Reusable Component Library',
						'Performance Optimization',
						'Integrasi API',
						'Developer Experience'
					]
				},
				{
					label: 'Testing & Kualitas',
					items: ['Unit Testing', 'Component Testing', 'Vitest', 'Jest']
				},
				{
					label: 'Backend & Database',
					items: ['Node.js', 'Laravel', 'MongoDB', 'MySQL', 'PostgreSQL']
				},
				{
					label: 'Tools Engineering',
					items: ['Git', 'TurboRepo', 'Docker', 'AWS', 'CI/CD', 'Agile Development']
				}
			]
		},
		education: {
			heading: 'Pendidikan',
			items: [
				{
					school: 'UIN Sunan Kalijaga Yogyakarta',
					degree: 'Sarjana Teknik — Teknik Komputer',
					period: '2013 — 2018'
				}
			]
		},
		contact: {
			heading: 'Yuk, bangun sesuatu yang keren bareng.',
			subheading:
				'Saya terbuka untuk diskusi seputar engineering, arsitektur, atau peluang baru. Kirim pesan — saya senang mendengarnya.'
		},
		stats: [
			{ value: 7, suffix: '+', label: 'Tahun pengalaman' },
			{ value: 7, suffix: '', label: 'Perusahaan & tim' },
			{ value: 4, suffix: '', label: 'Industri inti' }
		]
	}
};
