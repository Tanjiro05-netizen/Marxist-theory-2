export const CATEGORY_LABELS = {
    revolution: 'Revolution',
    organization: 'Organization',
    publication: 'Publication',
    historical: 'Historical',
    war: 'War',
    biography: 'Biography',
    economic: 'Economic',
};
export const ERA_CHAPTERS = [
    {
        id: 'prehistory',
        roman: 'I',
        title: 'Pre-History & Birth of Theory',
        shortTitle: 'Pre-History',
        span: '1649–1847',
        startYear: 1649,
        endYear: 1847,
        thesis: 'From the English, French, and Haitian revolutions to the Silk Weavers’ revolt, Marx and Engels’ meeting in Paris, and the founding of the Communist League.',
        ambientAccent: 'rgba(200, 35, 26, 0.06)',
    },
    {
        id: 'manifesto',
        roman: 'II',
        title: 'Manifesto & First International',
        shortTitle: '1848–1875',
        span: '1848–1875',
        startYear: 1848,
        endYear: 1875,
        thesis: 'The Communist Manifesto, the 1848 revolutions, the First International, Capital Volume I, the seventy-two days of the Paris Commune, and the Hague and Gotha congresses.',
        ambientAccent: 'rgba(200, 35, 26, 0.085)',
    },
    {
        id: 'imperialism',
        roman: 'III',
        title: 'Imperialism & Second International',
        shortTitle: '1882–1913',
        span: '1882–1913',
        startYear: 1882,
        endYear: 1913,
        thesis: 'Mass workers’ parties, Haymarket and May Day, Second International congresses from Paris to Basel, the Bolshevik–Menshevik split, and the 1905 Russian Revolution.',
        ambientAccent: 'rgba(200, 35, 26, 0.075)',
    },
    {
        id: 'rupture',
        roman: 'IV',
        title: 'The Great Rupture & Comintern',
        shortTitle: '1914–1923',
        span: '1914–1923',
        startYear: 1914,
        endYear: 1923,
        thesis: 'World War I and Zimmerwald, the October Revolution, the German, Finnish, and Hungarian uprisings, the Comintern, the Italian Left, and the founding of the CPC in Shanghai.',
        ambientAccent: 'rgba(200, 35, 26, 0.115)',
    },
    {
        id: 'counterrev',
        roman: 'V',
        title: 'Counter-Revolution, China & World War II',
        shortTitle: '1924–1949',
        span: '1924–1949',
        startYear: 1924,
        endYear: 1949,
        thesis: 'After Lenin: factional struggles in Moscow and Italy, the Shanghai Massacre, the Long March and Zunyi, the Spanish Civil War, Stalingrad, and the 1949 Chinese Revolution.',
        ambientAccent: 'rgba(200, 35, 26, 0.10)',
    },
    {
        id: 'postwar',
        roman: 'VI',
        title: 'Post-War & Late Twentieth Century',
        shortTitle: '1952–1991',
        span: '1952–1991',
        startYear: 1952,
        endYear: 1991,
        thesis: 'Hungary 1956, the Cuban Revolution, anti-colonial struggles in Congo, Vietnam, and Burkina Faso, the Cultural Revolution, May ’68, and the dissolution of the USSR.',
        ambientAccent: 'rgba(200, 35, 26, 0.08)',
    },
];
export const TIMELINE_EVENTS = [
    {
        "id": "1649-execution-of-charles-i",
        "plateNumber": "001",
        "year": 1649,
        "month": 1,
        "day": 30,
        "yearDisplay": "1649",
        "exactDate": "30 January 1649",
        "eraId": "prehistory",
        "region": "Europe",
        "category": "revolution",
        "importance": "critical",
        "title": "Execution of Charles I",
        "subtitle": "The English Revolution beheads the divine right of kings",
        "location": "Whitehall, London",
        "coordinates": [
            -0.1263,
            51.5045
        ],
        "coordinatesLabel": "51.50° N, 0.13° W",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/The_execution_of_King_Charles_I_from_NPG.jpg/960px-The_execution_of_King_Charles_I_from_NPG.jpg",
            "caption": "Execution of Charles I — The English Revolution beheads the divine right of kings",
            "provenance": "Whitehall, London · 30 January 1649",
            "yearLabel": "1649"
        },
        "summary": "The English Revolution beheads the divine right of kings",
        "essay": [
            "The English Revolution (Cromwell) beheads the divine right of kings, establishing the supremacy of Parliament. The Diggers led by Gerrard Winstanley occupy St. George's Hill, demanding common ownership of land (\"The Earth is a Common Treasury\"), prefiguring communism."
        ],
        "keyFigures": [
            "Oliver Cromwell",
            "Charles I",
            "Gerrard Winstanley"
        ],
        "tags": [
            "english-revolution",
            "bourgeois-revolution",
            "diggers"
        ]
    },
    {
        "id": "1789-storming-of-the-bastille",
        "plateNumber": "002",
        "year": 1789,
        "month": 7,
        "day": 14,
        "yearDisplay": "1789",
        "exactDate": "14 July 1789",
        "eraId": "prehistory",
        "region": "Europe",
        "category": "revolution",
        "importance": "critical",
        "title": "Storming of the Bastille",
        "subtitle": "The French Revolution begins",
        "location": "Paris, France",
        "coordinates": [
            2.3522,
            48.8566
        ],
        "coordinatesLabel": "48.86° N, 2.35° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Anonymous_-_Prise_de_la_Bastille.jpg/960px-Anonymous_-_Prise_de_la_Bastille.jpg",
            "caption": "Storming of the Bastille — The French Revolution begins",
            "provenance": "Paris, France · 14 July 1789",
            "yearLabel": "1789"
        },
        "summary": "The French Revolution begins",
        "essay": [
            "The urban poor (sans-culottes) provide the shock troops for the bourgeois National Assembly. The fall of the Bastille marks the symbolic beginning of the French Revolution."
        ],
        "keyFigures": [
            "Louis XVI"
        ],
        "tags": [
            "french-revolution",
            "bastille",
            "sans-culottes"
        ]
    },
    {
        "id": "1791-haitian-revolution-begins",
        "plateNumber": "003",
        "year": 1791,
        "month": 8,
        "day": null,
        "yearDisplay": "1791",
        "exactDate": "August 1791",
        "eraId": "prehistory",
        "region": "Americas & Africa",
        "category": "revolution",
        "importance": "critical",
        "title": "Haitian Revolution Begins",
        "subtitle": "The only successful slave revolt in history",
        "location": "Saint-Domingue (Haiti)",
        "coordinates": [
            -72.3074,
            18.5944
        ],
        "coordinatesLabel": "18.59° N, 72.31° W",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Incendie_de_la_Plaine_du_Cap._Massacre_des_Blancs_par_les_esclaves_noirs_r%C3%A9volt%C3%A9s._France_militaire._Martinet_et_Masson.jpg/960px-Incendie_de_la_Plaine_du_Cap._Massacre_des_Blancs_par_les_esclaves_noirs_r%C3%A9volt%C3%A9s._France_militaire._Martinet_et_Masson.jpg",
            "caption": "Haitian Revolution Begins — The only successful slave revolt in history",
            "provenance": "Saint-Domingue (Haiti) · August 1791",
            "yearLabel": "1791"
        },
        "summary": "The only successful slave revolt in history",
        "essay": [
            "Toussaint Louverture leads the only successful slave revolt in history, forcing the Enlightenment to confront its racial hypocrisy. Establishes that \"Rights of Man\" must include the Black slave."
        ],
        "keyFigures": [
            "Toussaint Louverture"
        ],
        "tags": [
            "haiti",
            "slave-revolt",
            "anti-colonialism"
        ]
    },
    {
        "id": "1793-execution-of-louis-xvi",
        "plateNumber": "004",
        "year": 1793,
        "month": 1,
        "day": 21,
        "yearDisplay": "1793",
        "exactDate": "21 January 1793",
        "eraId": "prehistory",
        "region": "Europe",
        "category": "revolution",
        "importance": "major",
        "title": "Execution of Louis XVI",
        "subtitle": "The Jacobin Terror begins under Robespierre",
        "location": "Paris, France",
        "coordinates": [
            2.3522,
            48.8566
        ],
        "coordinatesLabel": "48.86° N, 2.35° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Execution_of_Louis_XVI.jpg/960px-Execution_of_Louis_XVI.jpg",
            "caption": "Execution of Louis XVI — The Jacobin Terror begins under Robespierre",
            "provenance": "Paris, France · 21 January 1793",
            "yearLabel": "1793"
        },
        "summary": "The Jacobin Terror begins under Robespierre",
        "essay": [
            "The \"Committee of Public Safety\" centralizes power to defend the revolution against feudal Europe. The execution marks the radicalization of the revolution."
        ],
        "keyFigures": [
            "Louis XVI",
            "Maximilien Robespierre"
        ],
        "tags": [
            "french-revolution",
            "jacobin",
            "terror"
        ]
    },
    {
        "id": "1796-conspiracy-of-equals",
        "plateNumber": "005",
        "year": 1796,
        "month": null,
        "day": null,
        "yearDisplay": "1796",
        "exactDate": "1796",
        "eraId": "prehistory",
        "region": "Europe",
        "category": "revolution",
        "importance": "major",
        "title": "Conspiracy of Equals",
        "subtitle": "First explicitly communist conspiracy",
        "location": "Paris, France",
        "coordinates": [
            2.3522,
            48.8566
        ],
        "coordinatesLabel": "48.86° N, 2.35° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Conjuration_des_%C3%A9gaux.JPEG/960px-Conjuration_des_%C3%A9gaux.JPEG",
            "caption": "Conspiracy of Equals — First explicitly communist conspiracy",
            "provenance": "Paris, France · 1796",
            "yearLabel": "1796"
        },
        "summary": "First explicitly communist conspiracy",
        "essay": [
            "Gracchus Babeuf and Sylvain Maréchal organize the first communist conspiracy, demanding abolition of private property. Babeuf executed in 1797."
        ],
        "keyFigures": [
            "Gracchus Babeuf",
            "Sylvain Maréchal"
        ],
        "tags": [
            "babeuf",
            "conspiracy-of-equals",
            "proto-communism"
        ]
    },
    {
        "id": "1804-independence-of-haiti",
        "plateNumber": "006",
        "year": 1804,
        "month": 1,
        "day": 1,
        "yearDisplay": "1804",
        "exactDate": "1 January 1804",
        "eraId": "prehistory",
        "region": "Americas & Africa",
        "category": "revolution",
        "importance": "critical",
        "title": "Independence of Haiti",
        "subtitle": "The first Black Republic is declared",
        "location": "Haiti",
        "coordinates": [
            -72.3074,
            18.5944
        ],
        "coordinatesLabel": "18.59° N, 72.31° W",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/0/0b/Deklarasyon_Endepandans_Ayiti.jpg",
            "caption": "Independence of Haiti — The first Black Republic is declared",
            "provenance": "Haiti · 1 January 1804",
            "yearLabel": "1804"
        },
        "summary": "The first Black Republic is declared",
        "essay": [
            "Jean-Jacques Dessalines rips the white stripe from the French tricolor. Haiti becomes the first independent Black republic."
        ],
        "keyFigures": [
            "Jean-Jacques Dessalines",
            "Toussaint Louverture"
        ],
        "tags": [
            "haiti",
            "independence",
            "abolition"
        ]
    },
    {
        "id": "1815-defeat-of-napoleon-at-waterloo",
        "plateNumber": "007",
        "year": 1815,
        "month": 6,
        "day": 18,
        "yearDisplay": "1815",
        "exactDate": "18 June 1815",
        "eraId": "prehistory",
        "region": "Europe",
        "category": "historical",
        "importance": "major",
        "title": "Defeat of Napoleon at Waterloo",
        "subtitle": "The Bourbon Restoration begins",
        "location": "Waterloo, Belgium",
        "coordinates": [
            4.3991,
            50.7147
        ],
        "coordinatesLabel": "50.71° N, 4.40° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Battle_of_Waterloo_1815.PNG/960px-Battle_of_Waterloo_1815.PNG",
            "caption": "Defeat of Napoleon at Waterloo — The Bourbon Restoration begins",
            "provenance": "Waterloo, Belgium · 18 June 1815",
            "yearLabel": "1815"
        },
        "summary": "The Bourbon Restoration begins",
        "essay": [
            "The Congress of Vienna tries to freeze history, but the Napoleonic Code remains, embedding bourgeois property relations across Europe."
        ],
        "keyFigures": [
            "Napoleon Bonaparte"
        ],
        "tags": [
            "napoleon",
            "waterloo",
            "restoration"
        ]
    },
    {
        "id": "1818-birth-of-karl-marx",
        "plateNumber": "008",
        "year": 1818,
        "month": 5,
        "day": 5,
        "yearDisplay": "1818",
        "exactDate": "5 May 1818",
        "eraId": "prehistory",
        "region": "Russia & USSR",
        "category": "biography",
        "importance": "critical",
        "title": "Birth of Karl Marx",
        "subtitle": "Karl Marx is born in Trier, Prussia",
        "location": "Trier, Prussia",
        "coordinates": [
            6.6439,
            49.7596
        ],
        "coordinatesLabel": "49.76° N, 6.64° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "/assets/events/1818-marx-birth.jpg",
            "caption": "Birth of Karl Marx — Karl Marx is born in Trier, Prussia",
            "provenance": "Trier, Prussia · 5 May 1818",
            "yearLabel": "1818"
        },
        "summary": "Karl Marx is born in Trier, Prussia",
        "essay": [
            "Karl Heinrich Marx was born into a middle-class family in Trier, in the Prussian Rhineland."
        ],
        "keyFigures": [
            "Karl Marx"
        ],
        "tags": [
            "marx",
            "birth"
        ]
    },
    {
        "id": "1820-birth-of-friedrich-engels",
        "plateNumber": "009",
        "year": 1820,
        "month": 11,
        "day": 28,
        "yearDisplay": "1820",
        "exactDate": "28 November 1820",
        "eraId": "prehistory",
        "region": "Russia & USSR",
        "category": "biography",
        "importance": "critical",
        "title": "Birth of Friedrich Engels",
        "subtitle": "Friedrich Engels is born in Barmen, Prussia",
        "location": "Barmen, Prussia",
        "coordinates": [
            7.1855,
            51.2703
        ],
        "coordinatesLabel": "51.27° N, 7.19° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/2/21/Friedrich_Engels_portrait_%28cropped%29.jpg",
            "caption": "Birth of Friedrich Engels — Friedrich Engels is born in Barmen, Prussia",
            "provenance": "Barmen, Prussia · 28 November 1820",
            "yearLabel": "1820"
        },
        "summary": "Friedrich Engels is born in Barmen, Prussia",
        "essay": [
            "Engels was born into a wealthy textile manufacturing family. He would become Marx's closest collaborator."
        ],
        "keyFigures": [
            "Friedrich Engels"
        ],
        "tags": [
            "engels",
            "birth"
        ]
    },
    {
        "id": "1831-silk-weavers-revolt-canuts",
        "plateNumber": "010",
        "year": 1831,
        "month": 11,
        "day": null,
        "yearDisplay": "1831",
        "exactDate": "November 1831",
        "eraId": "prehistory",
        "region": "Europe",
        "category": "revolution",
        "importance": "major",
        "title": "Silk Weavers' Revolt (Canuts)",
        "subtitle": "First independent working class uprising",
        "location": "Lyon, France",
        "coordinates": [
            4.8357,
            45.764
        ],
        "coordinatesLabel": "45.76° N, 4.84° E",
        "layoutVariant": "portrait",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Horrible_Massacre_%C3%A0_Lyon_-_1834.jpg/960px-Horrible_Massacre_%C3%A0_Lyon_-_1834.jpg",
            "caption": "Silk Weavers' Revolt (Canuts) — First independent working class uprising",
            "provenance": "Lyon, France · November 1831",
            "yearLabel": "1831"
        },
        "summary": "First independent working class uprising",
        "essay": [
            "Lyon silk weavers seize the city: \"Live working or die fighting.\" The black flag is flown for the first time as a symbol of proletarian hunger."
        ],
        "keyFigures": [],
        "tags": [
            "canuts",
            "lyon",
            "workers-uprising",
            "black-flag"
        ]
    },
    {
        "id": "1844-marx-and-engels-meet-in-paris",
        "plateNumber": "011",
        "year": 1844,
        "month": 8,
        "day": null,
        "yearDisplay": "1844",
        "exactDate": "August 1844",
        "eraId": "prehistory",
        "region": "Europe",
        "category": "biography",
        "importance": "critical",
        "title": "Marx and Engels Meet in Paris",
        "subtitle": "The partnership begins",
        "location": "Paris, France",
        "coordinates": [
            2.3522,
            48.8566
        ],
        "coordinatesLabel": "48.86° N, 2.35° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "/assets/events/1844-manchester.jpg",
            "caption": "Marx and Engels Meet in Paris — The partnership begins",
            "provenance": "Paris, France · August 1844",
            "yearLabel": "1844"
        },
        "summary": "The partnership begins",
        "essay": [
            "Marx and Engels meet at the Café de la Régence. They discover they arrived at the same conclusions independently. The most important intellectual partnership begins."
        ],
        "keyFigures": [
            "Karl Marx",
            "Friedrich Engels"
        ],
        "tags": [
            "marx",
            "engels",
            "partnership"
        ]
    },
    {
        "id": "1845-marx-writes-the-german-ideology",
        "plateNumber": "012",
        "year": 1845,
        "month": null,
        "day": null,
        "yearDisplay": "1845",
        "exactDate": "1845",
        "eraId": "prehistory",
        "region": "Europe",
        "category": "publication",
        "importance": "major",
        "title": "Marx Writes The German Ideology",
        "subtitle": "Materialist conception of history formulated",
        "location": "Brussels, Belgium",
        "coordinates": [
            4.3517,
            50.8503
        ],
        "coordinatesLabel": "50.85° N, 4.35° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/The_German_Ideology_1932_title_page.jpg/960px-The_German_Ideology_1932_title_page.jpg",
            "caption": "Marx Writes The German Ideology — Materialist conception of history formulated",
            "provenance": "Brussels, Belgium · 1845",
            "yearLabel": "1845"
        },
        "summary": "Materialist conception of history formulated",
        "essay": [
            "\"The ruling ideas of each age have ever been the ideas of its ruling class.\" Unpublished in his lifetime."
        ],
        "keyFigures": [
            "Karl Marx",
            "Friedrich Engels"
        ],
        "tags": [
            "german-ideology",
            "historical-materialism"
        ]
    },
    {
        "id": "1847-communist-league-founded",
        "plateNumber": "013",
        "year": 1847,
        "month": 6,
        "day": null,
        "yearDisplay": "1847",
        "exactDate": "June 1847",
        "eraId": "prehistory",
        "region": "Europe",
        "category": "organization",
        "importance": "major",
        "title": "Communist League Founded",
        "subtitle": "Working Men of All Countries, Unite!",
        "location": "London, England",
        "coordinates": [
            -0.1278,
            51.5074
        ],
        "coordinatesLabel": "51.51° N, 0.13° W",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Karl_Marx_by_John_Jabez_Edwin_Mayall_1875_-_Restored.png/960px-Karl_Marx_by_John_Jabez_Edwin_Mayall_1875_-_Restored.png",
            "caption": "Communist League Founded — Working Men of All Countries, Unite!",
            "provenance": "London, England · June 1847",
            "yearLabel": "1847"
        },
        "summary": "Working Men of All Countries, Unite!",
        "essay": [
            "The League of the Just becomes the Communist League, adopting \"Working Men of All Countries, Unite!\""
        ],
        "keyFigures": [
            "Karl Marx",
            "Friedrich Engels"
        ],
        "tags": [
            "communist-league",
            "international"
        ]
    },
    {
        "id": "1848-communist-manifesto-published",
        "plateNumber": "014",
        "year": 1848,
        "month": 2,
        "day": 21,
        "yearDisplay": "1848",
        "exactDate": "21 February 1848",
        "eraId": "manifesto",
        "region": "Europe",
        "category": "publication",
        "importance": "critical",
        "title": "Communist Manifesto Published",
        "subtitle": "The most influential political pamphlet in history",
        "location": "London, England",
        "coordinates": [
            -0.1278,
            51.5074
        ],
        "coordinatesLabel": "51.51° N, 0.13° W",
        "layoutVariant": "monumental",
        "image": {
            "src": "/assets/events/1848-manifesto-cover.jpg",
            "caption": "Communist Manifesto Published — The most influential political pamphlet in history",
            "provenance": "London, England · 21 February 1848",
            "yearLabel": "1848"
        },
        "summary": "The most influential political pamphlet in history",
        "essay": [
            "\"A spectre is haunting Europe—the spectre of communism.\" Published days before revolution erupts in Paris."
        ],
        "keyFigures": [
            "Karl Marx",
            "Friedrich Engels"
        ],
        "tags": [
            "manifesto",
            "communism",
            "1848"
        ],
        "secondaryPlate": {
            "src": "/assets/events/1848-manifesto.jpg",
            "caption": "Archival companion plate — Communist Manifesto Published (1848).",
            "provenance": "Public Domain Archive · 1848",
            "yearLabel": "1848"
        }
    },
    {
        "id": "1848-the-springtime-of-nations",
        "plateNumber": "015",
        "year": 1848,
        "month": 3,
        "day": null,
        "yearDisplay": "1848",
        "exactDate": "March 1848",
        "eraId": "manifesto",
        "region": "Europe",
        "category": "revolution",
        "importance": "critical",
        "title": "The Springtime of Nations",
        "subtitle": "Revolutions erupt across Europe",
        "location": "Europe",
        "coordinates": [
            10.4515,
            50.1109
        ],
        "coordinatesLabel": "50.11° N, 10.45° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Horace_Vernet-Barricade_rue_Soufflot.jpg/960px-Horace_Vernet-Barricade_rue_Soufflot.jpg",
            "caption": "The Springtime of Nations — Revolutions erupt across Europe",
            "provenance": "Europe · March 1848",
            "yearLabel": "1848"
        },
        "summary": "Revolutions erupt across Europe",
        "essay": [
            "Revolutions across Europe. Marx and Engels edit the Neue Rheinische Zeitung in Cologne as the extreme left wing of democracy."
        ],
        "keyFigures": [
            "Karl Marx",
            "Friedrich Engels"
        ],
        "tags": [
            "1848",
            "revolution",
            "springtime-of-nations"
        ]
    },
    {
        "id": "1848-june-days-uprising",
        "plateNumber": "016",
        "year": 1848,
        "month": 6,
        "day": null,
        "yearDisplay": "1848",
        "exactDate": "June 1848",
        "eraId": "manifesto",
        "region": "Europe",
        "category": "revolution",
        "importance": "critical",
        "title": "June Days Uprising",
        "subtitle": "Definitive split between bourgeoisie and proletariat",
        "location": "Paris, France",
        "coordinates": [
            2.3522,
            48.8566
        ],
        "coordinatesLabel": "48.86° N, 2.35° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "/assets/events/1848-manifesto.jpg",
            "caption": "June Days Uprising — Definitive split between bourgeoisie and proletariat",
            "provenance": "Paris, France · June 1848",
            "yearLabel": "1848"
        },
        "summary": "Definitive split between bourgeoisie and proletariat",
        "essay": [
            "Paris workers rise against the bourgeois republic. 3,000 slaughtered. The bourgeoisie and proletariat part ways definitively."
        ],
        "keyFigures": [],
        "tags": [
            "june-days",
            "1848",
            "class-struggle"
        ],
        "secondaryPlate": {
            "src": "/assets/events/1848-manifesto-cover.jpg",
            "caption": "Archival companion plate — June Days Uprising (1848).",
            "provenance": "Public Domain Archive · 1848",
            "yearLabel": "1848"
        }
    },
    {
        "id": "1852-the-eighteenth-brumaire",
        "plateNumber": "017",
        "year": 1852,
        "month": null,
        "day": null,
        "yearDisplay": "1852",
        "exactDate": "1852",
        "eraId": "manifesto",
        "region": "Europe",
        "category": "publication",
        "importance": "major",
        "title": "The Eighteenth Brumaire",
        "subtitle": "Analysis of 1848's failure",
        "location": "London, England",
        "coordinates": [
            -0.1278,
            51.5074
        ],
        "coordinatesLabel": "51.51° N, 0.13° W",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Marx_EighteenthBrumaire.JPG",
            "caption": "The Eighteenth Brumaire — Analysis of 1848's failure",
            "provenance": "London, England · 1852",
            "yearLabel": "1852"
        },
        "summary": "Analysis of 1848's failure",
        "essay": [
            "Marx analyzes 1848 and introduces \"dictatorship of the proletariat.\" \"History repeats itself, first as tragedy, then as farce.\""
        ],
        "keyFigures": [
            "Karl Marx"
        ],
        "tags": [
            "eighteenth-brumaire",
            "class-analysis"
        ]
    },
    {
        "id": "1864-first-international-founded",
        "plateNumber": "018",
        "year": 1864,
        "month": 9,
        "day": 28,
        "yearDisplay": "1864",
        "exactDate": "28 September 1864",
        "eraId": "manifesto",
        "region": "Europe",
        "category": "organization",
        "importance": "critical",
        "title": "First International Founded",
        "subtitle": "IWA established at St. Martin's Hall",
        "location": "London, England",
        "coordinates": [
            -0.1278,
            51.5074
        ],
        "coordinatesLabel": "51.51° N, 0.13° W",
        "layoutVariant": "monumental",
        "image": {
            "src": "/assets/events/1864-first-international.jpg",
            "caption": "First International Founded — IWA established at St. Martin's Hall",
            "provenance": "London, England · 28 September 1864",
            "yearLabel": "1864"
        },
        "summary": "IWA established at St. Martin's Hall",
        "essay": [
            "Marx delivers the Inaugural Address: \"The emancipation of the working classes must be conquered by the working classes themselves.\""
        ],
        "keyFigures": [
            "Karl Marx"
        ],
        "tags": [
            "first-international",
            "iwma"
        ]
    },
    {
        "id": "1867-capital-volume-i-published",
        "plateNumber": "019",
        "year": 1867,
        "month": 9,
        "day": 14,
        "yearDisplay": "1867",
        "exactDate": "14 September 1867",
        "eraId": "manifesto",
        "region": "Europe",
        "category": "publication",
        "importance": "critical",
        "title": "Capital Volume I Published",
        "subtitle": "The most terrible missile hurled at the bourgeoisie",
        "location": "Hamburg, Germany",
        "coordinates": [
            9.9937,
            53.5511
        ],
        "coordinatesLabel": "53.55° N, 9.99° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "/assets/events/1867-das-kapital.jpg",
            "caption": "Capital Volume I Published — The most terrible missile hurled at the bourgeoisie",
            "provenance": "Hamburg, Germany · 14 September 1867",
            "yearLabel": "1867"
        },
        "summary": "The most terrible missile hurled at the bourgeoisie",
        "essay": [
            "Published in Hamburg. Marx: \"the most terrible missile that has yet been hurled at the heads of the bourgeoisie.\""
        ],
        "keyFigures": [
            "Karl Marx"
        ],
        "tags": [
            "capital",
            "das-kapital",
            "surplus-value"
        ]
    },
    {
        "id": "1869-sdap-founded-in-eisenach",
        "plateNumber": "020",
        "year": 1869,
        "month": null,
        "day": null,
        "yearDisplay": "1869",
        "exactDate": "1869",
        "eraId": "manifesto",
        "region": "Europe",
        "category": "organization",
        "importance": "major",
        "title": "SDAP Founded in Eisenach",
        "subtitle": "First mass Marxist party",
        "location": "Eisenach, Germany",
        "coordinates": [
            10.3158,
            50.9803
        ],
        "coordinatesLabel": "50.98° N, 10.32° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/2/2b/August_Bebel_c1900.jpg",
            "caption": "SDAP Founded in Eisenach — First mass Marxist party",
            "provenance": "Eisenach, Germany · 1869",
            "yearLabel": "1869"
        },
        "summary": "First mass Marxist party",
        "essay": [
            "August Bebel and Wilhelm Liebknecht found the Social Democratic Workers' Party - the first mass Marxist party."
        ],
        "keyFigures": [
            "August Bebel",
            "Wilhelm Liebknecht"
        ],
        "tags": [
            "sdap",
            "german-socialism"
        ]
    },
    {
        "id": "1870-birth-of-vladimir-lenin",
        "plateNumber": "021",
        "year": 1870,
        "month": 4,
        "day": 22,
        "yearDisplay": "1870",
        "exactDate": "22 April 1870",
        "eraId": "manifesto",
        "region": "Russia & USSR",
        "category": "biography",
        "importance": "critical",
        "title": "Birth of Vladimir Lenin",
        "subtitle": "Lenin is born in Simbirsk",
        "location": "Simbirsk, Russia",
        "coordinates": [
            48.3866,
            54.3142
        ],
        "coordinatesLabel": "54.31° N, 48.39° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Lenin_in_1920_%28cropped%29.jpg/960px-Lenin_in_1920_%28cropped%29.jpg",
            "caption": "Birth of Vladimir Lenin — Lenin is born in Simbirsk",
            "provenance": "Simbirsk, Russia · 22 April 1870",
            "yearLabel": "1870"
        },
        "summary": "Lenin is born in Simbirsk",
        "essay": [
            "Vladimir Ilyich Ulyanov born into a middle-class family. His brother Alexander executed in 1887 for plotting against the Tsar."
        ],
        "keyFigures": [
            "Vladimir Lenin"
        ],
        "tags": [
            "lenin",
            "birth"
        ]
    },
    {
        "id": "1871-the-paris-commune-begins",
        "plateNumber": "022",
        "year": 1871,
        "month": 3,
        "day": 18,
        "yearDisplay": "1871",
        "exactDate": "18 March 1871",
        "eraId": "manifesto",
        "region": "Europe",
        "category": "revolution",
        "importance": "critical",
        "title": "The Paris Commune Begins",
        "subtitle": "First workers' government in history",
        "location": "Paris, France",
        "coordinates": [
            2.3522,
            48.8566
        ],
        "coordinatesLabel": "48.86° N, 2.35° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "/assets/events/1871-paris-commune.jpg",
            "caption": "The Paris Commune Begins — First workers' government in history",
            "provenance": "Paris, France · 18 March 1871",
            "yearLabel": "1871"
        },
        "summary": "First workers' government in history",
        "essay": [
            "Workers seize power in Paris. They abolish the standing army and separate church from state. Marx: \"The working class cannot simply lay hold of the ready-made state machinery.\""
        ],
        "keyFigures": [
            "Karl Marx"
        ],
        "tags": [
            "paris-commune",
            "workers-government"
        ],
        "secondaryPlate": {
            "src": "/assets/events/1871-paris-commune-b.jpg",
            "caption": "Archival companion plate — The Paris Commune Begins (1871).",
            "provenance": "Public Domain Archive · 1871",
            "yearLabel": "1871"
        }
    },
    {
        "id": "1871-fall-of-the-paris-commune",
        "plateNumber": "023",
        "year": 1871,
        "month": 5,
        "day": 28,
        "yearDisplay": "1871",
        "exactDate": "28 May 1871",
        "eraId": "manifesto",
        "region": "Europe",
        "category": "revolution",
        "importance": "critical",
        "title": "Fall of the Paris Commune",
        "subtitle": "Bloody Week - 20,000 executed",
        "location": "Paris, France",
        "coordinates": [
            2.3522,
            48.8566
        ],
        "coordinatesLabel": "48.86° N, 2.35° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "/assets/events/1871-paris-commune-b.jpg",
            "caption": "Fall of the Paris Commune — Bloody Week - 20,000 executed",
            "provenance": "Paris, France · 28 May 1871",
            "yearLabel": "1871"
        },
        "summary": "Bloody Week - 20,000 executed",
        "essay": [
            "The Commune crushed during Semaine Sanglante. 20,000 workers executed by Versailles forces."
        ],
        "keyFigures": [],
        "tags": [
            "paris-commune",
            "bloody-week",
            "martyrs"
        ],
        "secondaryPlate": {
            "src": "/assets/events/1871-paris-commune.jpg",
            "caption": "Archival companion plate — Fall of the Paris Commune (1871).",
            "provenance": "Public Domain Archive · 1871",
            "yearLabel": "1871"
        }
    },
    {
        "id": "1872-hague-congress-of-the-first-international",
        "plateNumber": "024",
        "year": 1872,
        "month": 9,
        "day": null,
        "yearDisplay": "1872",
        "exactDate": "September 1872",
        "eraId": "manifesto",
        "region": "Europe",
        "category": "organization",
        "importance": "major",
        "title": "Hague Congress of the First International",
        "subtitle": "General Council relocated to New York; anarchist faction expelled",
        "location": "The Hague, Netherlands",
        "coordinates": [
            4.3007,
            52.0705
        ],
        "coordinatesLabel": "52.07° N, 4.30° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Hague_Congress_in_L%27Illustration.jpg/960px-Hague_Congress_in_L%27Illustration.jpg",
            "caption": "Hague Congress of the First International — General Council relocated to New York; anarchist faction expelled",
            "provenance": "The Hague, Netherlands · September 1872",
            "yearLabel": "1872"
        },
        "summary": "General Council relocated to New York; anarchist faction expelled",
        "essay": [
            "The Hague Congress of the International Workingmen's Association voted to transfer the General Council to New York and expelled the anarchist faction led by Mikhail Bakunin. The congress deepened the split between Marxists and anarchists over the question of political action and the role of the state."
        ],
        "keyFigures": [
            "Karl Marx",
            "Mikhail Bakunin",
            "Friedrich Engels"
        ],
        "tags": [
            "first-international",
            "hague-congress",
            "anarchism",
            "bakunin"
        ]
    },
    {
        "id": "1875-gotha-congress",
        "plateNumber": "025",
        "year": 1875,
        "month": null,
        "day": null,
        "yearDisplay": "1875",
        "exactDate": "1875",
        "eraId": "manifesto",
        "region": "Europe",
        "category": "organization",
        "importance": "major",
        "title": "Gotha Congress",
        "subtitle": "Marx attacks reformist slogans",
        "location": "Gotha, Germany",
        "coordinates": [
            10.7019,
            50.9482
        ],
        "coordinatesLabel": "50.95° N, 10.70° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Karl_Marx._On_the_Critique_of_the_Social_Democratic_Party_Platform.png/960px-Karl_Marx._On_the_Critique_of_the_Social_Democratic_Party_Platform.png",
            "caption": "Gotha Congress — Marx attacks reformist slogans",
            "provenance": "Gotha, Germany · 1875",
            "yearLabel": "1875"
        },
        "summary": "Marx attacks reformist slogans",
        "essay": [
            "Marxists merge with Lassalleans to form SAPD (later SPD). Marx writes Critique of the Gotha Programme."
        ],
        "keyFigures": [
            "Karl Marx",
            "Ferdinand Lassalle"
        ],
        "tags": [
            "gotha",
            "spd",
            "critique"
        ]
    },
    {
        "id": "1876-first-international-dissolved",
        "plateNumber": "026",
        "year": 1876,
        "month": 7,
        "day": 15,
        "yearDisplay": "1876",
        "exactDate": "15 July 1876",
        "eraId": "imperialism",
        "region": "Americas & Africa",
        "category": "organization",
        "importance": "major",
        "title": "First International Dissolved",
        "subtitle": "IWA formally dissolved at Philadelphia Conference",
        "location": "Philadelphia, USA",
        "coordinates": [
            -75.1652,
            39.9526
        ],
        "coordinatesLabel": "39.95° N, 75.17° W",
        "layoutVariant": "portrait",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Geneva_Congress_of_the_First_International%2C_1866.jpg/960px-Geneva_Congress_of_the_First_International%2C_1866.jpg",
            "caption": "First International Dissolved — IWA formally dissolved at Philadelphia Conference",
            "provenance": "Philadelphia, USA · 15 July 1876",
            "yearLabel": "1876"
        },
        "summary": "IWA formally dissolved at Philadelphia Conference",
        "essay": [
            "The International Workingmen's Association was formally dissolved at the Philadelphia Conference. With the General Council relocated to New York and the European sections weakened, the First International had ceased to function as an effective organization."
        ],
        "keyFigures": [
            "Karl Marx",
            "Friedrich Engels"
        ],
        "tags": [
            "first-international",
            "dissolution",
            "philadelphia"
        ]
    },
    {
        "id": "1882-first-russian-translation-of-manifesto",
        "plateNumber": "027",
        "year": 1882,
        "month": null,
        "day": null,
        "yearDisplay": "1882",
        "exactDate": "1882",
        "eraId": "imperialism",
        "region": "Europe",
        "category": "publication",
        "importance": "normal",
        "title": "First Russian Translation of Manifesto",
        "subtitle": "Plekhanov translates the Manifesto",
        "location": "Geneva, Switzerland",
        "coordinates": [
            6.1432,
            46.2044
        ],
        "coordinatesLabel": "46.20° N, 6.14° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Georgi_Plekhanov_seated_portrait_%28cropped%29.jpg/960px-Georgi_Plekhanov_seated_portrait_%28cropped%29.jpg",
            "caption": "First Russian Translation of Manifesto — Plekhanov translates the Manifesto",
            "provenance": "Geneva, Switzerland · 1882",
            "yearLabel": "1882"
        },
        "summary": "Plekhanov translates the Manifesto",
        "essay": [
            "Marx speculates if Russian Obshchina can skip capitalism - yes, if supported by Western revolution."
        ],
        "keyFigures": [
            "Georgi Plekhanov",
            "Karl Marx"
        ],
        "tags": [
            "manifesto",
            "translation",
            "russia"
        ]
    },
    {
        "id": "1883-death-of-karl-marx",
        "plateNumber": "028",
        "year": 1883,
        "month": 3,
        "day": 14,
        "yearDisplay": "1883",
        "exactDate": "14 March 1883",
        "eraId": "imperialism",
        "region": "Europe",
        "category": "biography",
        "importance": "critical",
        "title": "Death of Karl Marx",
        "subtitle": "The founder of scientific socialism dies",
        "location": "London, England",
        "coordinates": [
            -0.1278,
            51.5074
        ],
        "coordinatesLabel": "51.51° N, 0.13° W",
        "layoutVariant": "monumental",
        "image": {
            "src": "/assets/events/1883-marx-portrait.jpg",
            "caption": "Death of Karl Marx — The founder of scientific socialism dies",
            "provenance": "London, England · 14 March 1883",
            "yearLabel": "1883"
        },
        "summary": "The founder of scientific socialism dies",
        "essay": [
            "Marx dies in London at age 64. Buried at Highgate Cemetery. Engels: \"His name will endure through the ages.\""
        ],
        "keyFigures": [
            "Karl Marx",
            "Friedrich Engels"
        ],
        "tags": [
            "marx",
            "death",
            "highgate"
        ]
    },
    {
        "id": "1886-haymarket-affair",
        "plateNumber": "029",
        "year": 1886,
        "month": 5,
        "day": 4,
        "yearDisplay": "1886",
        "exactDate": "4 May 1886",
        "eraId": "imperialism",
        "region": "Americas & Africa",
        "category": "historical",
        "importance": "major",
        "title": "Haymarket Affair",
        "subtitle": "Origin of May Day",
        "location": "Chicago, USA",
        "coordinates": [
            -87.6298,
            41.8781
        ],
        "coordinatesLabel": "41.88° N, 87.63° W",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/HaymarketRiot-Harpers.jpg/960px-HaymarketRiot-Harpers.jpg",
            "caption": "Haymarket Affair — Origin of May Day",
            "provenance": "Chicago, USA · 4 May 1886",
            "yearLabel": "1886"
        },
        "summary": "Origin of May Day",
        "essay": [
            "Anarchist bombing and police riot lead to execution of labor leaders. Becomes origin of International Workers' Day."
        ],
        "keyFigures": [
            "Albert Parsons",
            "August Spies"
        ],
        "tags": [
            "haymarket",
            "may-day",
            "labor"
        ]
    },
    {
        "id": "1887-first-english-capital",
        "plateNumber": "030",
        "year": 1887,
        "month": null,
        "day": null,
        "yearDisplay": "1887",
        "exactDate": "1887",
        "eraId": "imperialism",
        "region": "Europe",
        "category": "publication",
        "importance": "normal",
        "title": "First English Capital",
        "subtitle": "Moore/Aveling translation",
        "location": "London, England",
        "coordinates": [
            -0.1278,
            51.5074
        ],
        "coordinatesLabel": "51.51° N, 0.13° W",
        "layoutVariant": "portrait",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Zentralbibliothek_Z%C3%BCrich_Das_Kapital_Marx_1867.jpg/960px-Zentralbibliothek_Z%C3%BCrich_Das_Kapital_Marx_1867.jpg",
            "caption": "First English Capital — Moore/Aveling translation",
            "provenance": "London, England · 1887",
            "yearLabel": "1887"
        },
        "summary": "Moore/Aveling translation",
        "essay": [
            "First English translation of Capital Vol I, supervised by Engels. Marx's critique reaches the Anglophone world."
        ],
        "keyFigures": [
            "Karl Marx",
            "Friedrich Engels"
        ],
        "tags": [
            "capital",
            "translation"
        ]
    },
    {
        "id": "1889-second-international-founded",
        "plateNumber": "031",
        "year": 1889,
        "month": 7,
        "day": 14,
        "yearDisplay": "1889",
        "exactDate": "14 July 1889",
        "eraId": "imperialism",
        "region": "Europe",
        "category": "organization",
        "importance": "major",
        "title": "Second International Founded",
        "subtitle": "Socialist parties unite globally",
        "location": "Paris, France",
        "coordinates": [
            2.3522,
            48.8566
        ],
        "coordinatesLabel": "48.86° N, 2.35° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "/assets/events/1889-second-international.jpg",
            "caption": "Second International Founded — Socialist parties unite globally",
            "provenance": "Paris, France · 14 July 1889",
            "yearLabel": "1889"
        },
        "summary": "Socialist parties unite globally",
        "essay": [
            "Founded on the centenary of the French Revolution. Adopts May 1st as global demonstration day."
        ],
        "keyFigures": [
            "Friedrich Engels"
        ],
        "tags": [
            "second-international",
            "may-day"
        ]
    },
    {
        "id": "1891-erfurt-program",
        "plateNumber": "032",
        "year": 1891,
        "month": null,
        "day": null,
        "yearDisplay": "1891",
        "exactDate": "1891",
        "eraId": "imperialism",
        "region": "Europe",
        "category": "organization",
        "importance": "normal",
        "title": "Erfurt Program",
        "subtitle": "SPD adopts Marxist program",
        "location": "Erfurt, Germany",
        "coordinates": [
            11.0299,
            50.9848
        ],
        "coordinatesLabel": "50.98° N, 11.03° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/0/0e/Protokoll_des_Parteitages_der_SPD_in_Erfurt_%2814._bis_20._Oktober_1891%29.jpg",
            "caption": "Erfurt Program — SPD adopts Marxist program",
            "provenance": "Erfurt, Germany · 1891",
            "yearLabel": "1891"
        },
        "summary": "SPD adopts Marxist program",
        "essay": [
            "Written by Kautsky, but separates \"maximum program\" (revolution) from \"minimum program\" (reforms), seeding future betrayal."
        ],
        "keyFigures": [
            "Karl Kautsky"
        ],
        "tags": [
            "erfurt",
            "spd",
            "program"
        ]
    },
    {
        "id": "1891-second-international-brussels-congress",
        "plateNumber": "033",
        "year": 1891,
        "month": 8,
        "day": 3,
        "yearDisplay": "1891",
        "exactDate": "3 August 1891",
        "eraId": "imperialism",
        "region": "Europe",
        "category": "organization",
        "importance": "normal",
        "title": "Second International Brussels Congress",
        "subtitle": "Resolution on political action adopted",
        "location": "Brussels, Belgium",
        "coordinates": [
            4.3517,
            50.8503
        ],
        "coordinatesLabel": "50.85° N, 4.35° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Congresso_Socialdem_1910.jpg/960px-Congresso_Socialdem_1910.jpg",
            "caption": "Second International Brussels Congress — Resolution on political action adopted",
            "provenance": "Brussels, Belgium · 3 August 1891",
            "yearLabel": "1891"
        },
        "summary": "Resolution on political action adopted",
        "essay": [
            "The Brussels Congress of the Second International adopted a resolution affirming the necessity of political action by the working class, marking a further consolidation of parliamentary socialist strategy across Europe."
        ],
        "keyFigures": [
            "Friedrich Engels"
        ],
        "tags": [
            "second-international",
            "brussels",
            "political-action"
        ]
    },
    {
        "id": "1893-second-international-zurich-congress",
        "plateNumber": "034",
        "year": 1893,
        "month": 8,
        "day": 9,
        "yearDisplay": "1893",
        "exactDate": "9 August 1893",
        "eraId": "imperialism",
        "region": "Europe",
        "category": "organization",
        "importance": "normal",
        "title": "Second International Zurich Congress",
        "subtitle": "Resolution excluding anarchists adopted",
        "location": "Zurich, Switzerland",
        "coordinates": [
            8.5417,
            47.3769
        ],
        "coordinatesLabel": "47.38° N, 8.54° E",
        "layoutVariant": "portrait",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Congresso_Socialdem_1910.jpg/960px-Congresso_Socialdem_1910.jpg",
            "caption": "Second International Zurich Congress — Resolution excluding anarchists adopted",
            "provenance": "Zurich, Switzerland · 9 August 1893",
            "yearLabel": "1893"
        },
        "summary": "Resolution excluding anarchists adopted",
        "essay": [
            "The Zurich Congress of the Second International adopted a resolution formally excluding anarchists from participation, cementing the organization's commitment to political party organization and parliamentary action."
        ],
        "keyFigures": [
            "Friedrich Engels"
        ],
        "tags": [
            "second-international",
            "zurich",
            "anarchism"
        ]
    },
    {
        "id": "1895-death-of-friedrich-engels",
        "plateNumber": "035",
        "year": 1895,
        "month": 8,
        "day": 5,
        "yearDisplay": "1895",
        "exactDate": "5 August 1895",
        "eraId": "imperialism",
        "region": "Europe",
        "category": "biography",
        "importance": "major",
        "title": "Death of Friedrich Engels",
        "subtitle": "Engels dies in London",
        "location": "London, England",
        "coordinates": [
            -0.1278,
            51.5074
        ],
        "coordinatesLabel": "51.51° N, 0.13° W",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/2/21/Friedrich_Engels_portrait_%28cropped%29.jpg",
            "caption": "Death of Friedrich Engels — Engels dies in London",
            "provenance": "London, England · 5 August 1895",
            "yearLabel": "1895"
        },
        "summary": "Engels dies in London",
        "essay": [
            "Engels dies of throat cancer at age 74. Left estate to Marx daughters."
        ],
        "keyFigures": [
            "Friedrich Engels"
        ],
        "tags": [
            "engels",
            "death"
        ]
    },
    {
        "id": "1898-rsdlp-founded",
        "plateNumber": "036",
        "year": 1898,
        "month": null,
        "day": null,
        "yearDisplay": "1898",
        "exactDate": "1898",
        "eraId": "imperialism",
        "region": "Russia & USSR",
        "category": "organization",
        "importance": "major",
        "title": "RSDLP Founded",
        "subtitle": "Russian Social Democratic Labour Party",
        "location": "Minsk, Russian Empire",
        "coordinates": [
            27.5615,
            53.9006
        ],
        "coordinatesLabel": "53.90° N, 27.56° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Georgi_Plekhanov_seated_portrait_%28cropped%29.jpg/960px-Georgi_Plekhanov_seated_portrait_%28cropped%29.jpg",
            "caption": "RSDLP Founded — Russian Social Democratic Labour Party",
            "provenance": "Minsk, Russian Empire · 1898",
            "yearLabel": "1898"
        },
        "summary": "Russian Social Democratic Labour Party",
        "essay": [
            "Founded in Minsk in a small wooden house. Most delegates arrested shortly after."
        ],
        "keyFigures": [
            "Vladimir Lenin"
        ],
        "tags": [
            "rsdlp",
            "russia"
        ]
    },
    {
        "id": "1902-what-is-to-be-done",
        "plateNumber": "037",
        "year": 1902,
        "month": null,
        "day": null,
        "yearDisplay": "1902",
        "exactDate": "1902",
        "eraId": "imperialism",
        "region": "Europe",
        "category": "publication",
        "importance": "critical",
        "title": "What Is To Be Done?",
        "subtitle": "Theory of the vanguard party",
        "location": "Stuttgart, Germany",
        "coordinates": [
            9.1829,
            48.7758
        ],
        "coordinatesLabel": "48.78° N, 9.18° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Lenin_book_1902.jpg/960px-Lenin_book_1902.jpg",
            "caption": "What Is To Be Done? — Theory of the vanguard party",
            "provenance": "Stuttgart, Germany · 1902",
            "yearLabel": "1902"
        },
        "summary": "Theory of the vanguard party",
        "essay": [
            "Lenin argues against Economism. Revolutionary consciousness must be brought to the class by a vanguard party."
        ],
        "keyFigures": [
            "Vladimir Lenin"
        ],
        "tags": [
            "lenin",
            "vanguard",
            "party"
        ]
    },
    {
        "id": "1903-bolshevik-menshevik-split",
        "plateNumber": "038",
        "year": 1903,
        "month": 7,
        "day": null,
        "yearDisplay": "1903",
        "exactDate": "July 1903",
        "eraId": "imperialism",
        "region": "Europe",
        "category": "organization",
        "importance": "critical",
        "title": "Bolshevik-Menshevik Split",
        "subtitle": "Split over party organization",
        "location": "London/Brussels",
        "coordinates": [
            2.0,
            51.18
        ],
        "coordinatesLabel": "51.18° N, 2.00° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/%D0%90%D0%BB%D1%8C%D0%B1%D0%BE%D0%BC_%D0%BF%D0%BE_%D0%B8%D1%81%D1%82%D0%BE%D1%80%D0%B8%D0%B8_%D0%92%D0%9A%D0%9F%28%D0%B1%29_%281926%29.pdf/page1-960px-%D0%90%D0%BB%D1%8C%D0%B1%D0%BE%D0%BC_%D0%BF%D0%BE_%D0%B8%D1%81%D1%82%D0%BE%D1%80%D0%B8%D0%B8_%D0%92%D0%9A%D0%9F%28%D0%B1%29_%281926%29.pdf.jpg",
            "caption": "Bolshevik-Menshevik Split — Split over party organization",
            "provenance": "London/Brussels · July 1903",
            "yearLabel": "1903"
        },
        "summary": "Split over party organization",
        "essay": [
            "At the Second Congress, party splits between Bolsheviks (Lenin) and Mensheviks (Martov)."
        ],
        "keyFigures": [
            "Vladimir Lenin",
            "Julius Martov"
        ],
        "tags": [
            "bolshevik",
            "menshevik",
            "split"
        ]
    },
    {
        "id": "1904-second-international-amsterdam-congress",
        "plateNumber": "039",
        "year": 1904,
        "month": 8,
        "day": 14,
        "yearDisplay": "1904",
        "exactDate": "14 August 1904",
        "eraId": "imperialism",
        "region": "Europe",
        "category": "organization",
        "importance": "normal",
        "title": "Second International Amsterdam Congress",
        "subtitle": "Debate on ministerialism and class collaboration",
        "location": "Amsterdam, Netherlands",
        "coordinates": [
            4.9041,
            52.3676
        ],
        "coordinatesLabel": "52.37° N, 4.90° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Congresso_Socialdem_1910.jpg/960px-Congresso_Socialdem_1910.jpg",
            "caption": "Second International Amsterdam Congress — Debate on ministerialism and class collaboration",
            "provenance": "Amsterdam, Netherlands · 14 August 1904",
            "yearLabel": "1904"
        },
        "summary": "Debate on ministerialism and class collaboration",
        "essay": [
            "The Amsterdam Congress featured a major debate on ministerialism — whether socialists should participate in bourgeois governments. The congress adopted a resolution against socialist participation in capitalist ministries, directed particularly against the French case of Alexandre Millerand."
        ],
        "keyFigures": [
            "Jean Jaurès",
            "August Bebel"
        ],
        "tags": [
            "second-international",
            "amsterdam",
            "ministerialism"
        ]
    },
    {
        "id": "1905-first-russian-revolution",
        "plateNumber": "040",
        "year": 1905,
        "month": 1,
        "day": null,
        "yearDisplay": "1905",
        "exactDate": "January 1905",
        "eraId": "imperialism",
        "region": "Russia & USSR",
        "category": "revolution",
        "importance": "critical",
        "title": "First Russian Revolution",
        "subtitle": "Bloody Sunday triggers revolution",
        "location": "St. Petersburg, Russia",
        "coordinates": [
            30.3351,
            59.9343
        ],
        "coordinatesLabel": "59.93° N, 30.34° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "/assets/events/1905-bloody-sunday.jpg",
            "caption": "First Russian Revolution — Bloody Sunday triggers revolution",
            "provenance": "St. Petersburg, Russia · January 1905",
            "yearLabel": "1905"
        },
        "summary": "Bloody Sunday triggers revolution",
        "essay": [
            "Workers spontaneously form the Soviet of Workers' Deputies. Trotsky elected chairman."
        ],
        "keyFigures": [
            "Vladimir Lenin",
            "Leon Trotsky"
        ],
        "tags": [
            "1905",
            "soviet",
            "bloody-sunday"
        ]
    },
    {
        "id": "1906-first-japanese-translation-of-manifesto",
        "plateNumber": "041",
        "year": 1906,
        "month": null,
        "day": null,
        "yearDisplay": "1906",
        "exactDate": "1906",
        "eraId": "imperialism",
        "region": "East & SE Asia",
        "category": "publication",
        "importance": "normal",
        "title": "First Japanese Translation of Manifesto",
        "subtitle": "Sakai and Kotoku translate",
        "location": "Japan",
        "coordinates": [
            139.6917,
            35.6895
        ],
        "coordinatesLabel": "35.69° N, 139.69° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Toshihiko-Sakai-1.jpg",
            "caption": "First Japanese Translation of Manifesto — Sakai and Kotoku translate",
            "provenance": "Japan · 1906",
            "yearLabel": "1906"
        },
        "summary": "Sakai and Kotoku translate",
        "essay": [
            "Marxism reaches Japan via the Heimin Shimbun."
        ],
        "keyFigures": [
            "Sakai Toshihiko",
            "Kotoku Shusui"
        ],
        "tags": [
            "manifesto",
            "translation",
            "japan"
        ]
    },
    {
        "id": "1907-second-international-stuttgart-congress",
        "plateNumber": "042",
        "year": 1907,
        "month": 8,
        "day": 18,
        "yearDisplay": "1907",
        "exactDate": "18 August 1907",
        "eraId": "imperialism",
        "region": "Europe",
        "category": "organization",
        "importance": "major",
        "title": "Second International Stuttgart Congress",
        "subtitle": "Anti-militarism resolution adopted",
        "location": "Stuttgart, Germany",
        "coordinates": [
            9.1829,
            48.7758
        ],
        "coordinatesLabel": "48.78° N, 9.18° E",
        "layoutVariant": "portrait",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/en/b/ba/Stuttgart-Liederhalle.jpg",
            "caption": "Second International Stuttgart Congress — Anti-militarism resolution adopted",
            "provenance": "Stuttgart, Germany · 18 August 1907",
            "yearLabel": "1907"
        },
        "summary": "Anti-militarism resolution adopted",
        "essay": [
            "The Stuttgart Congress adopted an anti-militarism resolution declaring war an inherent part of capitalism and calling on socialists to utilize any war crisis to hasten the overthrow of bourgeois rule. Rosa Luxemburg and Lenin successfully amended the resolution to include this revolutionary clause."
        ],
        "keyFigures": [
            "Rosa Luxemburg",
            "Vladimir Lenin",
            "August Bebel"
        ],
        "tags": [
            "second-international",
            "stuttgart",
            "anti-militarism",
            "war"
        ]
    },
    {
        "id": "1910-second-international-copenhagen-congress",
        "plateNumber": "043",
        "year": 1910,
        "month": 8,
        "day": 28,
        "yearDisplay": "1910",
        "exactDate": "28 August 1910",
        "eraId": "imperialism",
        "region": "Europe",
        "category": "organization",
        "importance": "normal",
        "title": "Second International Copenhagen Congress",
        "subtitle": "International Women's Day proposed",
        "location": "Copenhagen, Denmark",
        "coordinates": [
            12.5683,
            55.6761
        ],
        "coordinatesLabel": "55.68° N, 12.57° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/1/10/C_Zetkin_1.jpg",
            "caption": "Second International Copenhagen Congress — International Women's Day proposed",
            "provenance": "Copenhagen, Denmark · 28 August 1910",
            "yearLabel": "1910"
        },
        "summary": "International Women's Day proposed",
        "essay": [
            "The Copenhagen Congress of the Second International continued debates on disarmament and anti-war strategy. Clara Zetkin proposed the establishment of an International Women's Day, which was adopted by the congress."
        ],
        "keyFigures": [
            "Clara Zetkin"
        ],
        "tags": [
            "second-international",
            "copenhagen",
            "womens-day"
        ]
    },
    {
        "id": "1912-bordiga-founds-circolo-carlo-marx",
        "plateNumber": "044",
        "year": 1912,
        "month": null,
        "day": null,
        "yearDisplay": "1912",
        "exactDate": "1912",
        "eraId": "imperialism",
        "region": "Europe",
        "category": "organization",
        "importance": "normal",
        "title": "Bordiga Founds Circolo Carlo Marx",
        "subtitle": "Opposition to Italian reformism",
        "location": "Naples, Italy",
        "coordinates": [
            14.2681,
            40.8518
        ],
        "coordinatesLabel": "40.85° N, 14.27° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/9/99/Amadeo_Bordiga_Russian_Archives_Crop.png",
            "caption": "Bordiga Founds Circolo Carlo Marx — Opposition to Italian reformism",
            "provenance": "Naples, Italy · 1912",
            "yearLabel": "1912"
        },
        "summary": "Opposition to Italian reformism",
        "essay": [
            "Amadeo Bordiga opposes PSI reformism and its support for the colonial war in Libya."
        ],
        "keyFigures": [
            "Amadeo Bordiga"
        ],
        "tags": [
            "bordiga",
            "italy",
            "left-communism"
        ]
    },
    {
        "id": "1912-psi-reggio-emilia-congress",
        "plateNumber": "045",
        "year": 1912,
        "month": null,
        "day": null,
        "yearDisplay": "1912",
        "exactDate": "1912",
        "eraId": "imperialism",
        "region": "Europe",
        "category": "organization",
        "importance": "normal",
        "title": "PSI Reggio Emilia Congress",
        "subtitle": "Intransigent Revolutionary Fraction formed within Italian Socialist Party",
        "location": "Reggio Emilia, Italy",
        "coordinates": [
            10.6305,
            44.6989
        ],
        "coordinatesLabel": "44.70° N, 10.63° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Mussolini_mezzobusto.jpg",
            "caption": "PSI Reggio Emilia Congress — Intransigent Revolutionary Fraction formed within Italian Socialist Party",
            "provenance": "Reggio Emilia, Italy · 1912",
            "yearLabel": "1912"
        },
        "summary": "Intransigent Revolutionary Fraction formed within Italian Socialist Party",
        "essay": [
            "At the Reggio Emilia Congress of the Italian Socialist Party, the Intransigent Revolutionary Fraction was established as an organized tendency opposed to reformism and parliamentary collaboration. This current represented the earliest organized left opposition within the PSI."
        ],
        "keyFigures": [
            "Amadeo Bordiga",
            "Benito Mussolini"
        ],
        "tags": [
            "psi",
            "italy",
            "intransigent-fraction"
        ]
    },
    {
        "id": "1912-prague-conference",
        "plateNumber": "046",
        "year": 1912,
        "month": 1,
        "day": null,
        "yearDisplay": "1912",
        "exactDate": "January 1912",
        "eraId": "imperialism",
        "region": "Europe",
        "category": "organization",
        "importance": "major",
        "title": "Prague Conference",
        "subtitle": "Bolsheviks break with Mensheviks",
        "location": "Prague, Austria-Hungary",
        "coordinates": [
            14.4378,
            50.0755
        ],
        "coordinatesLabel": "50.08° N, 14.44° E",
        "layoutVariant": "portrait",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Lenin_in_1920_%28cropped%29.jpg/960px-Lenin_in_1920_%28cropped%29.jpg",
            "caption": "Prague Conference — Bolsheviks break with Mensheviks",
            "provenance": "Prague, Austria-Hungary · January 1912",
            "yearLabel": "1912"
        },
        "summary": "Bolsheviks break with Mensheviks",
        "essay": [
            "Bolsheviks formally constitute themselves as an independent party."
        ],
        "keyFigures": [
            "Vladimir Lenin"
        ],
        "tags": [
            "bolshevik",
            "prague"
        ]
    },
    {
        "id": "1912-second-international-basel-extraordinary-c",
        "plateNumber": "047",
        "year": 1912,
        "month": 11,
        "day": 24,
        "yearDisplay": "1912",
        "exactDate": "24 November 1912",
        "eraId": "imperialism",
        "region": "Europe",
        "category": "organization",
        "importance": "major",
        "title": "Second International Basel Extraordinary Congress",
        "subtitle": "Manifesto against imperialist war issued",
        "location": "Basel, Switzerland",
        "coordinates": [
            7.5886,
            47.5596
        ],
        "coordinatesLabel": "47.56° N, 7.59° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Basler_-_Basler_M%C3%BCnster_Westfassade.jpg/960px-Basler_-_Basler_M%C3%BCnster_Westfassade.jpg",
            "caption": "Second International Basel Extraordinary Congress — Manifesto against imperialist war issued",
            "provenance": "Basel, Switzerland · 24 November 1912",
            "yearLabel": "1912"
        },
        "summary": "Manifesto against imperialist war issued",
        "essay": [
            "Convened as an emergency congress in response to the Balkan Wars and the growing threat of a general European war. The Basel Manifesto declared the determination of the international proletariat to prevent war by all means and to use any conflict to accelerate the fall of capitalism."
        ],
        "keyFigures": [
            "Jean Jaurès",
            "Rosa Luxemburg"
        ],
        "tags": [
            "second-international",
            "basel",
            "anti-war",
            "manifesto"
        ]
    },
    {
        "id": "1913-marxism-and-the-national-question",
        "plateNumber": "048",
        "year": 1913,
        "month": null,
        "day": null,
        "yearDisplay": "1913",
        "exactDate": "1913",
        "eraId": "imperialism",
        "region": "Europe",
        "category": "publication",
        "importance": "normal",
        "title": "Marxism and the National Question",
        "subtitle": "Stalin in Vienna",
        "location": "Vienna, Austria-Hungary",
        "coordinates": [
            16.3738,
            48.2082
        ],
        "coordinatesLabel": "48.21° N, 16.37° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/en/thumb/2/2e/35-stalin-marxismandnationalquestion-russiandj.jpg/960px-35-stalin-marxismandnationalquestion-russiandj.jpg",
            "caption": "Marxism and the National Question — Stalin in Vienna",
            "provenance": "Vienna, Austria-Hungary · 1913",
            "yearLabel": "1913"
        },
        "summary": "Stalin in Vienna",
        "essay": [
            "Stalin writes Marxism and the National Question commissioned by Lenin. Trotsky and Bukharin also in Vienna."
        ],
        "keyFigures": [
            "Joseph Stalin",
            "Vladimir Lenin"
        ],
        "tags": [
            "stalin",
            "national-question"
        ]
    },
    {
        "id": "1913-psi-milan-congress",
        "plateNumber": "049",
        "year": 1913,
        "month": null,
        "day": null,
        "yearDisplay": "1913",
        "exactDate": "1913",
        "eraId": "imperialism",
        "region": "Europe",
        "category": "organization",
        "importance": "normal",
        "title": "PSI Milan Congress",
        "subtitle": "Left tendency opposes parliamentary alliances",
        "location": "Milan, Italy",
        "coordinates": [
            9.19,
            45.4642
        ],
        "coordinatesLabel": "45.46° N, 9.19° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/9/99/Amadeo_Bordiga_Russian_Archives_Crop.png",
            "caption": "PSI Milan Congress — Left tendency opposes parliamentary alliances",
            "provenance": "Milan, Italy · 1913",
            "yearLabel": "1913"
        },
        "summary": "Left tendency opposes parliamentary alliances",
        "essay": [
            "At the Milan Congress of the Italian Socialist Party, the left tendency led by Lazzaro and Mussolini opposed parliamentary alliances with bourgeois parties, continuing the factional struggle between reformists and revolutionaries within Italian socialism."
        ],
        "keyFigures": [
            "Amadeo Bordiga"
        ],
        "tags": [
            "psi",
            "milan",
            "italy",
            "anti-parliamentarism"
        ]
    },
    {
        "id": "1914-world-war-i-begins",
        "plateNumber": "050",
        "year": 1914,
        "month": 7,
        "day": 28,
        "yearDisplay": "1914",
        "exactDate": "28 July 1914",
        "eraId": "rupture",
        "region": "Europe",
        "category": "war",
        "importance": "critical",
        "title": "World War I Begins",
        "subtitle": "Austria-Hungary declares war on Serbia",
        "location": "Europe",
        "coordinates": [
            10.4515,
            50.1109
        ],
        "coordinatesLabel": "50.11° N, 10.45° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Bataille_de_Verdun_1916.jpg/960px-Bataille_de_Verdun_1916.jpg",
            "caption": "World War I Begins — Austria-Hungary declares war on Serbia",
            "provenance": "Europe · 28 July 1914",
            "yearLabel": "1914"
        },
        "summary": "Austria-Hungary declares war on Serbia",
        "essay": [
            "The assassination of Archduke Franz Ferdinand on June 28 triggered a chain of alliance obligations that plunged Europe into the most devastating war in history to that point. The conflict would kill over 17 million people and destroy four empires."
        ],
        "keyFigures": [],
        "tags": [
            "world-war-i",
            "imperialism",
            "militarism"
        ]
    },
    {
        "id": "1914-the-great-betrayal",
        "plateNumber": "051",
        "year": 1914,
        "month": 8,
        "day": 4,
        "yearDisplay": "1914",
        "exactDate": "4 August 1914",
        "eraId": "rupture",
        "region": "Europe",
        "category": "historical",
        "importance": "critical",
        "title": "The Great Betrayal",
        "subtitle": "SPD votes for War Credits",
        "location": "Berlin, Germany",
        "coordinates": [
            13.405,
            52.52
        ],
        "coordinatesLabel": "52.52° N, 13.40° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Karl_Kautsky_High_Res.jpg/960px-Karl_Kautsky_High_Res.jpg",
            "caption": "The Great Betrayal — SPD votes for War Credits",
            "provenance": "Berlin, Germany · 4 August 1914",
            "yearLabel": "1914"
        },
        "summary": "SPD votes for War Credits",
        "essay": [
            "SPD votes to fund the Kaiser's war. Second International collapses. Lenin: \"From now on, I am not a Social Democrat, I am a Communist.\""
        ],
        "keyFigures": [
            "Vladimir Lenin",
            "Karl Kautsky"
        ],
        "tags": [
            "betrayal",
            "war-credits",
            "spd"
        ]
    },
    {
        "id": "1915-zimmerwald-conference",
        "plateNumber": "052",
        "year": 1915,
        "month": 9,
        "day": null,
        "yearDisplay": "1915",
        "exactDate": "September 1915",
        "eraId": "rupture",
        "region": "Europe",
        "category": "organization",
        "importance": "major",
        "title": "Zimmerwald Conference",
        "subtitle": "Anti-war socialists meet",
        "location": "Zimmerwald, Switzerland",
        "coordinates": [
            7.4728,
            46.8831
        ],
        "coordinatesLabel": "46.88° N, 7.47° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/9/93/Zimmerwald_1864.jpg",
            "caption": "Zimmerwald Conference — Anti-war socialists meet",
            "provenance": "Zimmerwald, Switzerland · September 1915",
            "yearLabel": "1915"
        },
        "summary": "Anti-war socialists meet",
        "essay": [
            "Lenin organizes the Zimmerwald Left: \"Turn the imperialist war into civil war.\""
        ],
        "keyFigures": [
            "Vladimir Lenin",
            "Leon Trotsky"
        ],
        "tags": [
            "zimmerwald",
            "anti-war",
            "internationalism"
        ]
    },
    {
        "id": "1916-easter-rising",
        "plateNumber": "053",
        "year": 1916,
        "month": 4,
        "day": null,
        "yearDisplay": "1916",
        "exactDate": "April 1916",
        "eraId": "rupture",
        "region": "Europe",
        "category": "revolution",
        "importance": "major",
        "title": "Easter Rising",
        "subtitle": "James Connolly leads insurrection",
        "location": "Dublin, Ireland",
        "coordinates": [
            -6.2603,
            53.3498
        ],
        "coordinatesLabel": "53.35° N, 6.26° W",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/The_shell_of_the_G.P.O._on_Sackville_Street_after_the_Easter_Rising_%286937669789%29.jpg/960px-The_shell_of_the_G.P.O._on_Sackville_Street_after_the_Easter_Rising_%286937669789%29.jpg",
            "caption": "Easter Rising — James Connolly leads insurrection",
            "provenance": "Dublin, Ireland · April 1916",
            "yearLabel": "1916"
        },
        "summary": "James Connolly leads insurrection",
        "essay": [
            "Irish Citizen Army rises against British rule. Connolly executed by firing squad."
        ],
        "keyFigures": [
            "James Connolly"
        ],
        "tags": [
            "ireland",
            "easter-rising",
            "connolly"
        ]
    },
    {
        "id": "1916-kienthal-conference",
        "plateNumber": "054",
        "year": 1916,
        "month": 4,
        "day": 24,
        "yearDisplay": "1916",
        "exactDate": "24 April 1916",
        "eraId": "rupture",
        "region": "Europe",
        "category": "organization",
        "importance": "major",
        "title": "Kienthal Conference",
        "subtitle": "Anti-war manifesto adopted by internationalists",
        "location": "Kienthal, Switzerland",
        "coordinates": [
            7.7219,
            46.5441
        ],
        "coordinatesLabel": "46.54° N, 7.72° E",
        "layoutVariant": "portrait",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/9/93/Zimmerwald_1864.jpg",
            "caption": "Kienthal Conference — Anti-war manifesto adopted by internationalists",
            "provenance": "Kienthal, Switzerland · 24 April 1916",
            "yearLabel": "1916"
        },
        "summary": "Anti-war manifesto adopted by internationalists",
        "essay": [
            "The second conference of the Zimmerwald movement, held in Kienthal, Switzerland, produced a more militant manifesto than Zimmerwald, explicitly calling on socialist deputies to vote against war credits and break with national unity governments. The conference demonstrated growing radicalization within the anti-war movement."
        ],
        "keyFigures": [
            "Vladimir Lenin",
            "Robert Grimm"
        ],
        "tags": [
            "kienthal",
            "zimmerwald",
            "anti-war",
            "internationalism"
        ]
    },
    {
        "id": "1917-february-revolution",
        "plateNumber": "055",
        "year": 1917,
        "month": 2,
        "day": null,
        "yearDisplay": "1917",
        "exactDate": "February 1917",
        "eraId": "rupture",
        "region": "Russia & USSR",
        "category": "revolution",
        "importance": "critical",
        "title": "February Revolution",
        "subtitle": "The Tsar abdicates",
        "location": "Petrograd, Russia",
        "coordinates": [
            30.3351,
            59.9343
        ],
        "coordinatesLabel": "59.93° N, 30.34° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Manifestaci%C3%B3nAFavorDeLaRep%C3%BAblicaPetrogrado1917--russiainrevolut00jone.jpg/960px-Manifestaci%C3%B3nAFavorDeLaRep%C3%BAblicaPetrogrado1917--russiainrevolut00jone.jpg",
            "caption": "February Revolution — The Tsar abdicates",
            "provenance": "Petrograd, Russia · February 1917",
            "yearLabel": "1917"
        },
        "summary": "The Tsar abdicates",
        "essay": [
            "Female textile workers strike on International Women's Day. Dual Power emerges: Provisional Government vs Petrograd Soviet."
        ],
        "keyFigures": [
            "Nicholas II"
        ],
        "tags": [
            "february",
            "1917",
            "dual-power"
        ]
    },
    {
        "id": "1917-lenin-returns-april-theses",
        "plateNumber": "056",
        "year": 1917,
        "month": 4,
        "day": null,
        "yearDisplay": "1917",
        "exactDate": "April 1917",
        "eraId": "rupture",
        "region": "Russia & USSR",
        "category": "historical",
        "importance": "critical",
        "title": "Lenin Returns - April Theses",
        "subtitle": "All Power to the Soviets",
        "location": "Petrograd, Russia",
        "coordinates": [
            30.3351,
            59.9343
        ],
        "coordinatesLabel": "59.93° N, 30.34° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Manifestation_of_war_veterans_and_invalids_in_Petrograd_on_Apr_17_1917_against_Lenin_arrival.jpg",
            "caption": "Lenin Returns - April Theses — All Power to the Soviets",
            "provenance": "Petrograd, Russia · April 1917",
            "yearLabel": "1917"
        },
        "summary": "All Power to the Soviets",
        "essay": [
            "Lenin returns in the sealed train. Issues April Theses at Finland Station: \"No support for the Provisional Government.\""
        ],
        "keyFigures": [
            "Vladimir Lenin"
        ],
        "tags": [
            "april-theses",
            "sealed-train",
            "finland-station"
        ]
    },
    {
        "id": "1917-july-days-uprising",
        "plateNumber": "057",
        "year": 1917,
        "month": 7,
        "day": 16,
        "yearDisplay": "1917",
        "exactDate": "16 July 1917",
        "eraId": "rupture",
        "region": "Russia & USSR",
        "category": "revolution",
        "importance": "major",
        "title": "July Days Uprising",
        "subtitle": "Spontaneous armed demonstrations in Petrograd",
        "location": "Petrograd, Russia",
        "coordinates": [
            30.3351,
            59.9343
        ],
        "coordinatesLabel": "59.93° N, 30.34° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/19170704_Riot_on_Nevsky_prosp_Petrograd.jpg/960px-19170704_Riot_on_Nevsky_prosp_Petrograd.jpg",
            "caption": "July Days Uprising — Spontaneous armed demonstrations in Petrograd",
            "provenance": "Petrograd, Russia · 16 July 1917",
            "yearLabel": "1917"
        },
        "summary": "Spontaneous armed demonstrations in Petrograd",
        "essay": [
            "Soldiers and workers staged spontaneous armed demonstrations demanding \"All Power to the Soviets.\" The Provisional Government suppressed the uprising, and the Bolshevik leadership was accused of instigating it. Lenin went into hiding in Finland."
        ],
        "keyFigures": [
            "Vladimir Lenin"
        ],
        "tags": [
            "july-days",
            "1917",
            "petrograd",
            "soviets"
        ]
    },
    {
        "id": "1917-kornilov-affair",
        "plateNumber": "058",
        "year": 1917,
        "month": 8,
        "day": null,
        "yearDisplay": "1917",
        "exactDate": "August 1917",
        "eraId": "rupture",
        "region": "Russia & USSR",
        "category": "historical",
        "importance": "major",
        "title": "Kornilov Affair",
        "subtitle": "Right-wing coup fails",
        "location": "Petrograd, Russia",
        "coordinates": [
            30.3351,
            59.9343
        ],
        "coordinatesLabel": "59.93° N, 30.34° E",
        "layoutVariant": "portrait",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/0/08/Kornilov_1917.jpg",
            "caption": "Kornilov Affair — Right-wing coup fails",
            "provenance": "Petrograd, Russia · August 1917",
            "yearLabel": "1917"
        },
        "summary": "Right-wing coup fails",
        "essay": [
            "General Kornilov attempts coup. Bolsheviks organize defense, arming Red Guards."
        ],
        "keyFigures": [
            "Vladimir Lenin",
            "Lavr Kornilov"
        ],
        "tags": [
            "kornilov",
            "red-guards"
        ]
    },
    {
        "id": "1917-the-october-revolution",
        "plateNumber": "059",
        "year": 1917,
        "month": 10,
        "day": 25,
        "yearDisplay": "1917",
        "exactDate": "25 October 1917",
        "eraId": "rupture",
        "region": "Russia & USSR",
        "category": "revolution",
        "importance": "critical",
        "title": "The October Revolution",
        "subtitle": "Dictatorship of the Proletariat established",
        "location": "Petrograd, Russia",
        "coordinates": [
            30.3351,
            59.9343
        ],
        "coordinatesLabel": "59.93° N, 30.34° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "/assets/events/1917-october-revolution.jpg",
            "caption": "The October Revolution — Dictatorship of the Proletariat established",
            "provenance": "Petrograd, Russia · 25 October 1917",
            "yearLabel": "1917"
        },
        "summary": "Dictatorship of the Proletariat established",
        "essay": [
            "Bolsheviks seize Winter Palace. \"We shall now proceed to construct the socialist order.\""
        ],
        "keyFigures": [
            "Vladimir Lenin",
            "Leon Trotsky"
        ],
        "tags": [
            "october",
            "1917",
            "bolshevik"
        ],
        "secondaryPlate": {
            "src": "/assets/events/1917-october-b.jpg",
            "caption": "Archival companion plate — The October Revolution (1917).",
            "provenance": "Public Domain Archive · 1917",
            "yearLabel": "1917"
        }
    },
    {
        "id": "1917-decree-on-peace",
        "plateNumber": "060",
        "year": 1917,
        "month": 11,
        "day": 8,
        "yearDisplay": "1917",
        "exactDate": "8 November 1917",
        "eraId": "rupture",
        "region": "Russia & USSR",
        "category": "historical",
        "importance": "major",
        "title": "Decree on Peace",
        "subtitle": "Bolshevik government calls for immediate armistice",
        "location": "Petrograd, Russia",
        "coordinates": [
            30.3351,
            59.9343
        ],
        "coordinatesLabel": "59.93° N, 30.34° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/a/aa/Dekret_o_mire.png",
            "caption": "Decree on Peace — Bolshevik government calls for immediate armistice",
            "provenance": "Petrograd, Russia · 8 November 1917",
            "yearLabel": "1917"
        },
        "summary": "Bolshevik government calls for immediate armistice",
        "essay": [
            "The Decree on Peace, issued by the new Bolshevik government, called upon all belligerent nations to begin immediate negotiations for a just and democratic peace without annexations or indemnities. It was the first act of the Soviet government."
        ],
        "keyFigures": [
            "Vladimir Lenin"
        ],
        "tags": [
            "decree-on-peace",
            "1917",
            "bolshevik",
            "armistice"
        ]
    },
    {
        "id": "1918-finnish-civil-war",
        "plateNumber": "061",
        "year": 1918,
        "month": 1,
        "day": null,
        "yearDisplay": "1918",
        "exactDate": "January 1918",
        "eraId": "rupture",
        "region": "Russia & USSR",
        "category": "war",
        "importance": "major",
        "title": "Finnish Civil War",
        "subtitle": "Reds slaughtered by Whites",
        "location": "Finland",
        "coordinates": [
            24.9384,
            60.1699
        ],
        "coordinatesLabel": "60.17° N, 24.94° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Tampereen_taistelun_aikana_tuhoutunutta_Tammelan_kaupunginosaa_%2826696844330%29.jpg/960px-Tampereen_taistelun_aikana_tuhoutunutta_Tammelan_kaupunginosaa_%2826696844330%29.jpg",
            "caption": "Finnish Civil War — Reds slaughtered by Whites",
            "provenance": "Finland · January 1918",
            "yearLabel": "1918"
        },
        "summary": "Reds slaughtered by Whites",
        "essay": [
            "Social Democratic Reds crushed by Whites (Mannerheim) with German aid. 30,000 Reds die in camps."
        ],
        "keyFigures": [
            "Carl Gustaf Mannerheim"
        ],
        "tags": [
            "finland",
            "civil-war",
            "white-terror"
        ]
    },
    {
        "id": "1918-constituent-assembly-dissolved",
        "plateNumber": "062",
        "year": 1918,
        "month": 1,
        "day": 5,
        "yearDisplay": "1918",
        "exactDate": "5 January 1918",
        "eraId": "rupture",
        "region": "Russia & USSR",
        "category": "historical",
        "importance": "major",
        "title": "Constituent Assembly Dissolved",
        "subtitle": "Bolsheviks dissolve the elected assembly after one session",
        "location": "Petrograd, Russia",
        "coordinates": [
            30.3351,
            59.9343
        ],
        "coordinatesLabel": "59.93° N, 30.34° E",
        "layoutVariant": "portrait",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/RUS-2016-Aerial-SPB-Tauride_Palace_%28crop%29.jpg/960px-RUS-2016-Aerial-SPB-Tauride_Palace_%28crop%29.jpg",
            "caption": "Constituent Assembly Dissolved — Bolsheviks dissolve the elected assembly after one session",
            "provenance": "Petrograd, Russia · 5 January 1918",
            "yearLabel": "1918"
        },
        "summary": "Bolsheviks dissolve the elected assembly after one session",
        "essay": [
            "The All-Russian Constituent Assembly, elected in November 1917, met for a single session on January 5-6, 1918. The Bolsheviks, having received only 24% of the vote, dissolved the assembly, asserting the superiority of soviet democracy over bourgeois parliamentarism."
        ],
        "keyFigures": [
            "Vladimir Lenin"
        ],
        "tags": [
            "constituent-assembly",
            "1918",
            "bolshevik",
            "parliament"
        ]
    },
    {
        "id": "1918-treaty-of-brest-litovsk",
        "plateNumber": "063",
        "year": 1918,
        "month": 3,
        "day": null,
        "yearDisplay": "1918",
        "exactDate": "March 1918",
        "eraId": "rupture",
        "region": "Russia & USSR",
        "category": "historical",
        "importance": "major",
        "title": "Treaty of Brest-Litovsk",
        "subtitle": "Soviet Russia exits WWI",
        "location": "Brest-Litovsk",
        "coordinates": [
            23.6877,
            52.0976
        ],
        "coordinatesLabel": "52.10° N, 23.69° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Traktat_brzeski_1918.jpg/960px-Traktat_brzeski_1918.jpg",
            "caption": "Treaty of Brest-Litovsk — Soviet Russia exits WWI",
            "provenance": "Brest-Litovsk · March 1918",
            "yearLabel": "1918"
        },
        "summary": "Soviet Russia exits WWI",
        "essay": [
            "Harsh peace with Germany. Lenin argues the revolution needs a \"breathing space.\""
        ],
        "keyFigures": [
            "Vladimir Lenin",
            "Leon Trotsky"
        ],
        "tags": [
            "brest-litovsk",
            "treaty"
        ]
    },
    {
        "id": "1918-german-revolution",
        "plateNumber": "064",
        "year": 1918,
        "month": 11,
        "day": null,
        "yearDisplay": "1918",
        "exactDate": "November 1918",
        "eraId": "rupture",
        "region": "Europe",
        "category": "revolution",
        "importance": "critical",
        "title": "German Revolution",
        "subtitle": "Kaiser falls, Workers' Councils form",
        "location": "Germany",
        "coordinates": [
            13.405,
            52.52
        ],
        "coordinatesLabel": "52.52° N, 13.40° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Proclamation_of_Weimar_Republic_by_Philipp_Scheidemann%2C_9_November_1918_%28cropped%29.jpg/960px-Proclamation_of_Weimar_Republic_by_Philipp_Scheidemann%2C_9_November_1918_%28cropped%29.jpg",
            "caption": "German Revolution — Kaiser falls, Workers' Councils form",
            "provenance": "Germany · November 1918",
            "yearLabel": "1918"
        },
        "summary": "Kaiser falls, Workers' Councils form",
        "essay": [
            "Sailors mutiny in Kiel. Councils form across Germany. SPD takes power to stop the revolution."
        ],
        "keyFigures": [
            "Rosa Luxemburg",
            "Karl Liebknecht",
            "Gustav Noske"
        ],
        "tags": [
            "german-revolution",
            "councils",
            "november"
        ]
    },
    {
        "id": "1918-world-war-i-armistice",
        "plateNumber": "065",
        "year": 1918,
        "month": 11,
        "day": 11,
        "yearDisplay": "1918",
        "exactDate": "11 November 1918",
        "eraId": "rupture",
        "region": "Europe",
        "category": "war",
        "importance": "critical",
        "title": "World War I Armistice",
        "subtitle": "Hostilities cease on the Western Front",
        "location": "Compiègne, France",
        "coordinates": [
            2.8261,
            49.4179
        ],
        "coordinatesLabel": "49.42° N, 2.83° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Armisticetrain_%28slight_crop%29.jpg",
            "caption": "World War I Armistice — Hostilities cease on the Western Front",
            "provenance": "Compiègne, France · 11 November 1918",
            "yearLabel": "1918"
        },
        "summary": "Hostilities cease on the Western Front",
        "essay": [
            "The armistice signed in a railway carriage at Compiègne ended hostilities on the Western Front. The war had killed over 17 million people and left the old European order in ruins, creating the conditions for revolutionary upheaval across the continent."
        ],
        "keyFigures": [],
        "tags": [
            "world-war-i",
            "armistice",
            "compiegne"
        ]
    },
    {
        "id": "1919-bologna-congress-abstentionist-fraction-fo",
        "plateNumber": "066",
        "year": 1919,
        "month": null,
        "day": null,
        "yearDisplay": "1919",
        "exactDate": "1919",
        "eraId": "rupture",
        "region": "Europe",
        "category": "organization",
        "importance": "major",
        "title": "Bologna Congress — Abstentionist Fraction Formed",
        "subtitle": "Bordiga leads abstentionist communist faction within PSI",
        "location": "Bologna, Italy",
        "coordinates": [
            11.3426,
            44.4949
        ],
        "coordinatesLabel": "44.49° N, 11.34° E",
        "layoutVariant": "portrait",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/9/99/Amadeo_Bordiga_Russian_Archives_Crop.png",
            "caption": "Bologna Congress — Abstentionist Fraction Formed — Bordiga leads abstentionist communist faction within PSI",
            "provenance": "Bologna, Italy · 1919",
            "yearLabel": "1919"
        },
        "summary": "Bordiga leads abstentionist communist faction within PSI",
        "essay": [
            "At the Bologna Congress of the Italian Socialist Party, Amadeo Bordiga formed the Abstentionist Communist Fraction, advocating a boycott of bourgeois parliamentary elections and demanding the PSI align itself with the newly founded Communist International."
        ],
        "keyFigures": [
            "Amadeo Bordiga"
        ],
        "tags": [
            "psi",
            "bologna",
            "bordiga",
            "abstentionism"
        ]
    },
    {
        "id": "1919-spartacist-uprising",
        "plateNumber": "067",
        "year": 1919,
        "month": 1,
        "day": null,
        "yearDisplay": "1919",
        "exactDate": "January 1919",
        "eraId": "rupture",
        "region": "Europe",
        "category": "revolution",
        "importance": "critical",
        "title": "Spartacist Uprising",
        "subtitle": "Luxemburg and Liebknecht murdered",
        "location": "Berlin, Germany",
        "coordinates": [
            13.405,
            52.52
        ],
        "coordinatesLabel": "52.52° N, 13.40° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Soldiers_the_Brandenburger_Tor_during_the_Spartacist_uprising_Jan_7_1919.jpg",
            "caption": "Spartacist Uprising — Luxemburg and Liebknecht murdered",
            "provenance": "Berlin, Germany · January 1919",
            "yearLabel": "1919"
        },
        "summary": "Luxemburg and Liebknecht murdered",
        "essay": [
            "KPD attempts insurrection. Rosa Luxemburg and Karl Liebknecht murdered by Freikorps. \"Order reigns in Berlin!\""
        ],
        "keyFigures": [
            "Rosa Luxemburg",
            "Karl Liebknecht",
            "Gustav Noske"
        ],
        "tags": [
            "spartacist",
            "luxemburg",
            "liebknecht"
        ]
    },
    {
        "id": "1919-hungarian-soviet-republic",
        "plateNumber": "068",
        "year": 1919,
        "month": 3,
        "day": null,
        "yearDisplay": "1919",
        "exactDate": "March 1919",
        "eraId": "rupture",
        "region": "Europe",
        "category": "revolution",
        "importance": "major",
        "title": "Hungarian Soviet Republic",
        "subtitle": "133 days of red power",
        "location": "Budapest, Hungary",
        "coordinates": [
            19.0402,
            47.4979
        ],
        "coordinatesLabel": "47.50° N, 19.04° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/1/18/Bela_Kun_%28cropped%29.png",
            "caption": "Hungarian Soviet Republic — 133 days of red power",
            "provenance": "Budapest, Hungary · March 1919",
            "yearLabel": "1919"
        },
        "summary": "133 days of red power",
        "essay": [
            "Béla Kun leads short-lived communist state (March-August). Falls to Romanian invasion."
        ],
        "keyFigures": [
            "Béla Kun"
        ],
        "tags": [
            "hungary",
            "soviet-republic"
        ]
    },
    {
        "id": "1919-third-international-founded",
        "plateNumber": "069",
        "year": 1919,
        "month": 3,
        "day": null,
        "yearDisplay": "1919",
        "exactDate": "March 1919",
        "eraId": "rupture",
        "region": "Russia & USSR",
        "category": "organization",
        "importance": "critical",
        "title": "Third International Founded",
        "subtitle": "Comintern established",
        "location": "Moscow, Soviet Russia",
        "coordinates": [
            37.6173,
            55.7558
        ],
        "coordinatesLabel": "55.76° N, 37.62° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "/assets/events/1919-comintern.jpg",
            "caption": "Third International Founded — Comintern established",
            "provenance": "Moscow, Soviet Russia · March 1919",
            "yearLabel": "1919"
        },
        "summary": "Comintern established",
        "essay": [
            "Lenin founds Communist International in Moscow. The call goes out for world revolution."
        ],
        "keyFigures": [
            "Vladimir Lenin",
            "Grigory Zinoviev"
        ],
        "tags": [
            "comintern",
            "third-international"
        ]
    },
    {
        "id": "1919-may-fourth-movement",
        "plateNumber": "070",
        "year": 1919,
        "month": 5,
        "day": 4,
        "yearDisplay": "1919",
        "exactDate": "4 May 1919",
        "eraId": "rupture",
        "region": "East & SE Asia",
        "category": "revolution",
        "importance": "major",
        "title": "May Fourth Movement",
        "subtitle": "Student demonstrations erupt across China",
        "location": "Beijing, China",
        "coordinates": [
            116.4074,
            39.9042
        ],
        "coordinatesLabel": "39.90° N, 116.41° E",
        "layoutVariant": "portrait",
        "image": {
            "src": "/assets/events/1921-ccp-founding.jpg",
            "caption": "May Fourth Movement — Student demonstrations erupt across China",
            "provenance": "Beijing, China · 4 May 1919",
            "yearLabel": "1919"
        },
        "summary": "Student demonstrations erupt across China",
        "essay": [
            "Students in Beijing demonstrated against the Treaty of Versailles, which transferred German concessions in Shandong to Japan. The movement spread nationwide and catalyzed a broad intellectual and political awakening, creating the conditions for the spread of Marxism in China."
        ],
        "keyFigures": [
            "Chen Duxiu",
            "Li Dazhao"
        ],
        "tags": [
            "may-fourth",
            "china",
            "anti-imperialism",
            "students"
        ]
    },
    {
        "id": "1919-biennio-rosso-begins",
        "plateNumber": "071",
        "year": 1919,
        "month": 9,
        "day": null,
        "yearDisplay": "1919",
        "exactDate": "September 1919",
        "eraId": "rupture",
        "region": "Europe",
        "category": "revolution",
        "importance": "major",
        "title": "Biennio Rosso Begins",
        "subtitle": "Red Years in Italy",
        "location": "Turin, Italy",
        "coordinates": [
            7.6869,
            45.0703
        ],
        "coordinatesLabel": "45.07° N, 7.69° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/en/thumb/2/25/Biennio_rosso_settembre_1920_Milano_operai_armati_occupano_le_fabbriche.jpg/960px-Biennio_rosso_settembre_1920_Milano_operai_armati_occupano_le_fabbriche.jpg",
            "caption": "Biennio Rosso Begins — Red Years in Italy",
            "provenance": "Turin, Italy · September 1919",
            "yearLabel": "1919"
        },
        "summary": "Red Years in Italy",
        "essay": [
            "Turin workers occupy Fiat factories, run them through Factory Councils. Gramsci's L'Ordine Nuovo leads."
        ],
        "keyFigures": [
            "Antonio Gramsci"
        ],
        "tags": [
            "biennio-rosso",
            "factory-councils"
        ]
    },
    {
        "id": "1920-communist-groups-established-across-china",
        "plateNumber": "072",
        "year": 1920,
        "month": null,
        "day": null,
        "yearDisplay": "1920",
        "exactDate": "1920",
        "eraId": "rupture",
        "region": "East & SE Asia",
        "category": "organization",
        "importance": "normal",
        "title": "Communist Groups Established Across China",
        "subtitle": "Marxist study circles form in major Chinese cities",
        "location": "China",
        "coordinates": [
            114.3054,
            30.5928
        ],
        "coordinatesLabel": "30.59° N, 114.31° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Chen_Duxiu4.jpg",
            "caption": "Communist Groups Established Across China — Marxist study circles form in major Chinese cities",
            "provenance": "China · 1920",
            "yearLabel": "1920"
        },
        "summary": "Marxist study circles form in major Chinese cities",
        "essay": [
            "Communist groups were established in Shanghai, Beijing, Wuhan, Changsha, Guangzhou, and among Chinese students in Japan and France. These study circles, influenced by the October Revolution and the May Fourth Movement, formed the organizational basis for the founding of the Chinese Communist Party."
        ],
        "keyFigures": [
            "Chen Duxiu",
            "Li Dazhao",
            "Mao Zedong"
        ],
        "tags": [
            "china",
            "marxism",
            "study-circles",
            "cpc-founding"
        ]
    },
    {
        "id": "1920-manifesto-translated-to-chinese",
        "plateNumber": "073",
        "year": 1920,
        "month": null,
        "day": null,
        "yearDisplay": "1920",
        "exactDate": "1920",
        "eraId": "rupture",
        "region": "East & SE Asia",
        "category": "publication",
        "importance": "major",
        "title": "Manifesto Translated to Chinese",
        "subtitle": "Seed for CPC planted",
        "location": "China",
        "coordinates": [
            114.3054,
            30.5928
        ],
        "coordinatesLabel": "30.59° N, 114.31° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/6/69/Chen_Wangdao.jpg",
            "caption": "Manifesto Translated to Chinese — Seed for CPC planted",
            "provenance": "China · 1920",
            "yearLabel": "1920"
        },
        "summary": "Seed for CPC planted",
        "essay": [
            "Chen Wangdao translates in a cold shed, supposedly eating ink by mistake."
        ],
        "keyFigures": [
            "Chen Wangdao",
            "Chen Duxiu"
        ],
        "tags": [
            "china",
            "manifesto",
            "translation"
        ]
    },
    {
        "id": "1920-second-congress-of-comintern",
        "plateNumber": "074",
        "year": 1920,
        "month": 7,
        "day": null,
        "yearDisplay": "1920",
        "exactDate": "July 1920",
        "eraId": "rupture",
        "region": "Russia & USSR",
        "category": "organization",
        "importance": "major",
        "title": "Second Congress of Comintern",
        "subtitle": "21 Conditions for membership",
        "location": "Moscow, Soviet Russia",
        "coordinates": [
            37.6173,
            55.7558
        ],
        "coordinatesLabel": "55.76° N, 37.62° E",
        "layoutVariant": "portrait",
        "image": {
            "src": "/assets/events/1919-comintern.jpg",
            "caption": "Second Congress of Comintern — 21 Conditions for membership",
            "provenance": "Moscow, Soviet Russia · July 1920",
            "yearLabel": "1920"
        },
        "summary": "21 Conditions for membership",
        "essay": [
            "Lenin presents conditions enforcing split with reformists."
        ],
        "keyFigures": [
            "Vladimir Lenin"
        ],
        "tags": [
            "comintern",
            "21-conditions"
        ]
    },
    {
        "id": "1920-imola-conference-of-the-italian-left",
        "plateNumber": "075",
        "year": 1920,
        "month": 11,
        "day": 28,
        "yearDisplay": "1920",
        "exactDate": "28 November 1920",
        "eraId": "rupture",
        "region": "Europe",
        "category": "organization",
        "importance": "major",
        "title": "Imola Conference of the Italian Left",
        "subtitle": "Unified Communist Fraction formed",
        "location": "Imola, Italy",
        "coordinates": [
            11.7141,
            44.3533
        ],
        "coordinatesLabel": "44.35° N, 11.71° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/9/99/Amadeo_Bordiga_Russian_Archives_Crop.png",
            "caption": "Imola Conference of the Italian Left — Unified Communist Fraction formed",
            "provenance": "Imola, Italy · 28 November 1920",
            "yearLabel": "1920"
        },
        "summary": "Unified Communist Fraction formed",
        "essay": [
            "At the Imola Conference, Bordiga's Abstentionist Fraction merged with other left currents within the PSI to form the Unified Communist Fraction, preparing the ground for the founding of the Communist Party of Italy at Livorno two months later."
        ],
        "keyFigures": [
            "Amadeo Bordiga"
        ],
        "tags": [
            "imola",
            "italy",
            "communist-fraction",
            "pcdi"
        ]
    },
    {
        "id": "1921-communist-party-of-italy-founded",
        "plateNumber": "076",
        "year": 1921,
        "month": 1,
        "day": null,
        "yearDisplay": "1921",
        "exactDate": "January 1921",
        "eraId": "rupture",
        "region": "Europe",
        "category": "organization",
        "importance": "major",
        "title": "Communist Party of Italy Founded",
        "subtitle": "Left splits from PSI at Livorno",
        "location": "Livorno, Italy",
        "coordinates": [
            10.3106,
            43.5485
        ],
        "coordinatesLabel": "43.55° N, 10.31° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Gramsci.png",
            "caption": "Communist Party of Italy Founded — Left splits from PSI at Livorno",
            "provenance": "Livorno, Italy · January 1921",
            "yearLabel": "1921"
        },
        "summary": "Left splits from PSI at Livorno",
        "essay": [
            "Bordiga's faction walks out of PSI congress singing the Internationale."
        ],
        "keyFigures": [
            "Amadeo Bordiga",
            "Antonio Gramsci"
        ],
        "tags": [
            "pcdi",
            "livorno",
            "bordiga"
        ]
    },
    {
        "id": "1921-kronstadt-rebellion",
        "plateNumber": "077",
        "year": 1921,
        "month": 3,
        "day": null,
        "yearDisplay": "1921",
        "exactDate": "March 1921",
        "eraId": "rupture",
        "region": "Russia & USSR",
        "category": "revolution",
        "importance": "major",
        "title": "Kronstadt Rebellion",
        "subtitle": "Soviets without Bolsheviks",
        "location": "Kronstadt, Soviet Russia",
        "coordinates": [
            29.7667,
            59.9958
        ],
        "coordinatesLabel": "60.00° N, 29.77° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/d/d0/Kronstadt_attack.JPG",
            "caption": "Kronstadt Rebellion — Soviets without Bolsheviks",
            "provenance": "Kronstadt, Soviet Russia · March 1921",
            "yearLabel": "1921"
        },
        "summary": "Soviets without Bolsheviks",
        "essay": [
            "Sailors demand \"Soviets without Bolsheviks.\" Suppressed. Exposes contradictions of War Communism."
        ],
        "keyFigures": [
            "Vladimir Lenin",
            "Leon Trotsky"
        ],
        "tags": [
            "kronstadt",
            "sailors"
        ]
    },
    {
        "id": "1921-nep-introduced",
        "plateNumber": "078",
        "year": 1921,
        "month": 3,
        "day": null,
        "yearDisplay": "1921",
        "exactDate": "March 1921",
        "eraId": "rupture",
        "region": "Russia & USSR",
        "category": "economic",
        "importance": "major",
        "title": "NEP Introduced",
        "subtitle": "Retreat from War Communism",
        "location": "Soviet Russia",
        "coordinates": [
            37.6173,
            55.7558
        ],
        "coordinatesLabel": "55.76° N, 37.62° E",
        "layoutVariant": "portrait",
        "image": {
            "src": "/assets/events/1922-ussr-formation.jpg",
            "caption": "NEP Introduced — Retreat from War Communism",
            "provenance": "Soviet Russia · March 1921",
            "yearLabel": "1921"
        },
        "summary": "Retreat from War Communism",
        "essay": [
            "Lenin allows limited market relations: \"One step backward, two steps forward.\""
        ],
        "keyFigures": [
            "Vladimir Lenin"
        ],
        "tags": [
            "nep",
            "war-communism"
        ],
        "secondaryPlate": {
            "src": "/assets/events/1922-ussr-treaty.jpg",
            "caption": "Archival companion plate — NEP Introduced (1921).",
            "provenance": "Public Domain Archive · 1921",
            "yearLabel": "1921"
        }
    },
    {
        "id": "1921-third-congress-of-comintern",
        "plateNumber": "079",
        "year": 1921,
        "month": 6,
        "day": 22,
        "yearDisplay": "1921",
        "exactDate": "22 June 1921",
        "eraId": "rupture",
        "region": "Russia & USSR",
        "category": "organization",
        "importance": "major",
        "title": "Third Congress of Comintern",
        "subtitle": "\"To the masses!\" tactic adopted",
        "location": "Moscow, Soviet Russia",
        "coordinates": [
            37.6173,
            55.7558
        ],
        "coordinatesLabel": "55.76° N, 37.62° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/%D0%92.%D0%98._%D0%9B%D0%B5%D0%BD%D0%B8%D0%BD_%D0%BD%D0%B0_%D0%B2%D1%8B%D1%81%D1%82%D1%83%D0%BF%D0%B0%D0%B5%D1%82_%D0%BD%D0%B0_III_%D0%BA%D0%BE%D0%BD%D0%B3%D1%80%D0%B5%D1%81%D1%81%D0%B5_%D0%9A%D0%BE%D0%BC%D0%BC%D1%83%D0%BD%D0%B8%D1%81%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D0%BD%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%B0%D0%BB%D0%B0.jpg/960px-%D0%92.%D0%98._%D0%9B%D0%B5%D0%BD%D0%B8%D0%BD_%D0%BD%D0%B0_%D0%B2%D1%8B%D1%81%D1%82%D1%83%D0%BF%D0%B0%D0%B5%D1%82_%D0%BD%D0%B0_III_%D0%BA%D0%BE%D0%BD%D0%B3%D1%80%D0%B5%D1%81%D1%81%D0%B5_%D0%9A%D0%BE%D0%BC%D0%BC%D1%83%D0%BD%D0%B8%D1%81%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D0%BD%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%B0%D0%BB%D0%B0.jpg",
            "caption": "Third Congress of Comintern — \"To the masses!\" tactic adopted",
            "provenance": "Moscow, Soviet Russia · 22 June 1921",
            "yearLabel": "1921"
        },
        "summary": "\"To the masses!\" tactic adopted",
        "essay": [
            "The Third Congress repudiated the failed \"theory of the offensive\" exemplified by the disastrous German \"March Action\" and adopted the watchword \"To the masses!\" emphasizing the need for communist parties to win the confidence of the working class before attempting revolutionary action."
        ],
        "keyFigures": [
            "Vladimir Lenin",
            "Leon Trotsky"
        ],
        "tags": [
            "comintern",
            "third-congress",
            "to-the-masses",
            "united-front"
        ]
    },
    {
        "id": "1921-first-national-congress-of-chinese-communi",
        "plateNumber": "080",
        "year": 1921,
        "month": 7,
        "day": 23,
        "yearDisplay": "1921",
        "exactDate": "23 July 1921",
        "eraId": "rupture",
        "region": "East & SE Asia",
        "category": "organization",
        "importance": "critical",
        "title": "First National Congress of Chinese Communist Party",
        "subtitle": "CPC founded in Shanghai with 13 delegates",
        "location": "Shanghai/Jiaxing, China",
        "coordinates": [
            121.4737,
            31.2304
        ],
        "coordinatesLabel": "31.23° N, 121.47° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "/assets/events/1921-ccp-founding.jpg",
            "caption": "First National Congress of Chinese Communist Party — CPC founded in Shanghai with 13 delegates",
            "provenance": "Shanghai/Jiaxing, China · 23 July 1921",
            "yearLabel": "1921"
        },
        "summary": "CPC founded in Shanghai with 13 delegates",
        "essay": [
            "The founding congress of the Chinese Communist Party was held secretly in the French Concession of Shanghai, later moving to a boat on South Lake in Jiaxing to avoid police detection. Thirteen delegates represented approximately 57 party members from across China."
        ],
        "keyFigures": [
            "Mao Zedong",
            "Chen Duxiu",
            "Li Dazhao"
        ],
        "tags": [
            "cpc",
            "founding",
            "shanghai",
            "first-congress"
        ]
    },
    {
        "id": "1921-secretariat-of-chinese-labour-organization",
        "plateNumber": "081",
        "year": 1921,
        "month": 8,
        "day": null,
        "yearDisplay": "1921",
        "exactDate": "August 1921",
        "eraId": "rupture",
        "region": "East & SE Asia",
        "category": "organization",
        "importance": "normal",
        "title": "Secretariat of Chinese Labour Organization",
        "subtitle": "First nationwide labor organizing body established",
        "location": "Shanghai, China",
        "coordinates": [
            121.4737,
            31.2304
        ],
        "coordinatesLabel": "31.23° N, 121.47° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/3/33/Zhang_Guotao3.jpg",
            "caption": "Secretariat of Chinese Labour Organization — First nationwide labor organizing body established",
            "provenance": "Shanghai, China · August 1921",
            "yearLabel": "1921"
        },
        "summary": "First nationwide labor organizing body established",
        "essay": [
            "The Secretariat of the Chinese Labour Organization was established in Shanghai under CPC leadership, marking the beginning of systematic communist-led labor organizing in China."
        ],
        "keyFigures": [
            "Zhang Guotao"
        ],
        "tags": [
            "china",
            "labor",
            "shanghai",
            "workers"
        ]
    },
    {
        "id": "1922-hong-kong-seamen-s-strike",
        "plateNumber": "082",
        "year": 1922,
        "month": 1,
        "day": 12,
        "yearDisplay": "1922",
        "exactDate": "12 January 1922",
        "eraId": "rupture",
        "region": "East & SE Asia",
        "category": "revolution",
        "importance": "normal",
        "title": "Hong Kong Seamen's Strike",
        "subtitle": "Major strike by Chinese maritime workers",
        "location": "Hong Kong, China",
        "coordinates": [
            114.1694,
            22.3193
        ],
        "coordinatesLabel": "22.32° N, 114.17° E",
        "layoutVariant": "portrait",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Sou_Cheu_Ging_Edit.jpg/960px-Sou_Cheu_Ging_Edit.jpg",
            "caption": "Hong Kong Seamen's Strike — Major strike by Chinese maritime workers",
            "provenance": "Hong Kong, China · 12 January 1922",
            "yearLabel": "1922"
        },
        "summary": "Major strike by Chinese maritime workers",
        "essay": [
            "Chinese seamen in Hong Kong launched a major strike demanding wage increases. The strike, which lasted until March, demonstrated the growing militancy of the Chinese working class and the influence of the nascent communist movement on labor organizing."
        ],
        "keyFigures": [],
        "tags": [
            "hong-kong",
            "seamen",
            "strike",
            "china",
            "labor"
        ]
    },
    {
        "id": "1922-first-national-labour-conference",
        "plateNumber": "083",
        "year": 1922,
        "month": 5,
        "day": 1,
        "yearDisplay": "1922",
        "exactDate": "1 May 1922",
        "eraId": "rupture",
        "region": "East & SE Asia",
        "category": "organization",
        "importance": "normal",
        "title": "First National Labour Conference",
        "subtitle": "Chinese labor movement coordinates nationally",
        "location": "Guangzhou, China",
        "coordinates": [
            113.2644,
            23.1291
        ],
        "coordinatesLabel": "23.13° N, 113.26° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/d/d0/Liu_Shaoqi_in_1959.jpg",
            "caption": "First National Labour Conference — Chinese labor movement coordinates nationally",
            "provenance": "Guangzhou, China · 1 May 1922",
            "yearLabel": "1922"
        },
        "summary": "Chinese labor movement coordinates nationally",
        "essay": [
            "The First National Labour Conference, held in Guangzhou, brought together delegates from trade unions across China. It marked the first attempt to coordinate the Chinese labor movement on a national scale under communist influence."
        ],
        "keyFigures": [],
        "tags": [
            "china",
            "labor",
            "guangzhou",
            "trade-unions"
        ]
    },
    {
        "id": "1922-first-congress-of-chinese-socialist-youth-",
        "plateNumber": "084",
        "year": 1922,
        "month": 5,
        "day": 5,
        "yearDisplay": "1922",
        "exactDate": "5 May 1922",
        "eraId": "rupture",
        "region": "East & SE Asia",
        "category": "organization",
        "importance": "normal",
        "title": "First Congress of Chinese Socialist Youth League",
        "subtitle": "Youth wing of communist movement established",
        "location": "Guangzhou, China",
        "coordinates": [
            113.2644,
            23.1291
        ],
        "coordinatesLabel": "23.13° N, 113.26° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/4/4c/1930_Li_Dazhao_Chinese_comintern.jpg",
            "caption": "First Congress of Chinese Socialist Youth League — Youth wing of communist movement established",
            "provenance": "Guangzhou, China · 5 May 1922",
            "yearLabel": "1922"
        },
        "summary": "Youth wing of communist movement established",
        "essay": [
            "The First Congress of the Chinese Socialist Youth League was held in Guangzhou, establishing the organizational framework for recruiting young people into the communist movement in China."
        ],
        "keyFigures": [],
        "tags": [
            "china",
            "youth-league",
            "guangzhou"
        ]
    },
    {
        "id": "1922-second-national-congress-of-cpc",
        "plateNumber": "085",
        "year": 1922,
        "month": 7,
        "day": 16,
        "yearDisplay": "1922",
        "exactDate": "16 July 1922",
        "eraId": "rupture",
        "region": "East & SE Asia",
        "category": "organization",
        "importance": "major",
        "title": "Second National Congress of CPC",
        "subtitle": "Minimum and maximum programmes adopted",
        "location": "Shanghai, China",
        "coordinates": [
            121.4737,
            31.2304
        ],
        "coordinatesLabel": "31.23° N, 121.47° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Zhongguogongchandang_Di%27erci_Quanguodaibiaodahui_Huizhi.JPG/960px-Zhongguogongchandang_Di%27erci_Quanguodaibiaodahui_Huizhi.JPG",
            "caption": "Second National Congress of CPC — Minimum and maximum programmes adopted",
            "provenance": "Shanghai, China · 16 July 1922",
            "yearLabel": "1922"
        },
        "summary": "Minimum and maximum programmes adopted",
        "essay": [
            "The Second National Congress of the CPC, held in Shanghai, adopted a programme distinguishing between minimum objectives (anti-imperialism, anti-feudalism, democratic republic) and maximum objectives (socialism and communism). The congress formally voted to join the Comintern."
        ],
        "keyFigures": [
            "Chen Duxiu"
        ],
        "tags": [
            "cpc",
            "second-congress",
            "shanghai",
            "programme"
        ]
    },
    {
        "id": "1922-fourth-congress-of-comintern",
        "plateNumber": "086",
        "year": 1922,
        "month": 11,
        "day": 5,
        "yearDisplay": "1922",
        "exactDate": "5 November 1922",
        "eraId": "rupture",
        "region": "Russia & USSR",
        "category": "organization",
        "importance": "major",
        "title": "Fourth Congress of Comintern",
        "subtitle": "United Front tactic formally adopted",
        "location": "Moscow, Soviet Russia",
        "coordinates": [
            37.6173,
            55.7558
        ],
        "coordinatesLabel": "55.76° N, 37.62° E",
        "layoutVariant": "portrait",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/%D0%94%D0%B0_%D0%B7%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B5%D1%82_%D0%BF%D1%8F%D1%82%D0%B0%D1%8F_%D0%B3%D0%BE%D0%B4%D0%BE%D0%B2%D1%89%D0%B8%D0%BD%D0%B0_%D0%B2%D0%B5%D0%BB%D0%B8%D0%BA%D0%BE%D0%B9_%D0%BF%D1%80%D0%BE%D0%BB%D0%B5%D1%82%D0%B0%D1%80%D1%81%D0%BA%D0%BE%D0%B9_%D1%80%D0%B5%D0%B2%D0%BE%D0%BB%D1%8E%D1%86%D0%B8%D0%B8_%28%D0%BF%D0%BB%D0%B0%D0%BA%D0%B0%D1%82%29.jpg/960px-%D0%94%D0%B0_%D0%B7%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B5%D1%82_%D0%BF%D1%8F%D1%82%D0%B0%D1%8F_%D0%B3%D0%BE%D0%B4%D0%BE%D0%B2%D1%89%D0%B8%D0%BD%D0%B0_%D0%B2%D0%B5%D0%BB%D0%B8%D0%BA%D0%BE%D0%B9_%D0%BF%D1%80%D0%BE%D0%BB%D0%B5%D1%82%D0%B0%D1%80%D1%81%D0%BA%D0%BE%D0%B9_%D1%80%D0%B5%D0%B2%D0%BE%D0%BB%D1%8E%D1%86%D0%B8%D0%B8_%28%D0%BF%D0%BB%D0%B0%D0%BA%D0%B0%D1%82%29.jpg",
            "caption": "Fourth Congress of Comintern — United Front tactic formally adopted",
            "provenance": "Moscow, Soviet Russia · 5 November 1922",
            "yearLabel": "1922"
        },
        "summary": "United Front tactic formally adopted",
        "essay": [
            "The Fourth Congress formally adopted the United Front tactic, intended to win back workers under the influence of reformist parties by proposing joint action on immediate demands. Bordiga presented a report on fascism in Italy, analyzing its class character and warning of its spread."
        ],
        "keyFigures": [
            "Vladimir Lenin",
            "Amadeo Bordiga",
            "Leon Trotsky"
        ],
        "tags": [
            "comintern",
            "fourth-congress",
            "united-front",
            "fascism"
        ]
    },
    {
        "id": "1923-third-national-congress-of-cpc",
        "plateNumber": "087",
        "year": 1923,
        "month": 6,
        "day": 12,
        "yearDisplay": "1923",
        "exactDate": "12 June 1923",
        "eraId": "rupture",
        "region": "East & SE Asia",
        "category": "organization",
        "importance": "major",
        "title": "Third National Congress of CPC",
        "subtitle": "Decision to cooperate with Kuomintang adopted",
        "location": "Guangzhou, China",
        "coordinates": [
            113.2644,
            23.1291
        ],
        "coordinatesLabel": "23.13° N, 113.26° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Guangzhou_Zhongguo_Gongchandang_Disanci_Quanguo_Daibiao_Dahui_Huizhi_2013.12.15_16-23-07.jpg/960px-Guangzhou_Zhongguo_Gongchandang_Disanci_Quanguo_Daibiao_Dahui_Huizhi_2013.12.15_16-23-07.jpg",
            "caption": "Third National Congress of CPC — Decision to cooperate with Kuomintang adopted",
            "provenance": "Guangzhou, China · 12 June 1923",
            "yearLabel": "1923"
        },
        "summary": "Decision to cooperate with Kuomintang adopted",
        "essay": [
            "The Third National Congress, held in Guangzhou, adopted the decision for CPC members to join the Kuomintang as individuals, forming a united front against imperialism and warlordism. This \"bloc within\" strategy was directed by the Comintern."
        ],
        "keyFigures": [
            "Chen Duxiu",
            "Mao Zedong"
        ],
        "tags": [
            "cpc",
            "third-congress",
            "guangzhou",
            "kuomintang",
            "united-front"
        ]
    },
    {
        "id": "1923-failed-german-october",
        "plateNumber": "088",
        "year": 1923,
        "month": 10,
        "day": null,
        "yearDisplay": "1923",
        "exactDate": "October 1923",
        "eraId": "rupture",
        "region": "Europe",
        "category": "revolution",
        "importance": "major",
        "title": "Failed German October",
        "subtitle": "Hamburg Uprising",
        "location": "Hamburg, Germany",
        "coordinates": [
            9.9937,
            53.5511
        ],
        "coordinatesLabel": "53.55° N, 9.99° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Hamburg_Uprising.jpg/960px-Hamburg_Uprising.jpg",
            "caption": "Failed German October — Hamburg Uprising",
            "provenance": "Hamburg, Germany · October 1923",
            "yearLabel": "1923"
        },
        "summary": "Hamburg Uprising",
        "essay": [
            "KPD plans insurrection, called off last minute. Only Hamburg rises, is suppressed. Revolutionary wave recedes."
        ],
        "keyFigures": [
            "Ernst Thälmann"
        ],
        "tags": [
            "german-october",
            "hamburg"
        ]
    },
    {
        "id": "1924-death-of-lenin",
        "plateNumber": "089",
        "year": 1924,
        "month": 1,
        "day": 21,
        "yearDisplay": "1924",
        "exactDate": "21 January 1924",
        "eraId": "counterrev",
        "region": "Russia & USSR",
        "category": "biography",
        "importance": "critical",
        "title": "Death of Lenin",
        "subtitle": "Power struggle begins",
        "location": "Gorki, Soviet Russia",
        "coordinates": [
            37.7667,
            55.505
        ],
        "coordinatesLabel": "55.51° N, 37.77° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Lenin_in_1920_%28cropped%29.jpg/960px-Lenin_in_1920_%28cropped%29.jpg",
            "caption": "Death of Lenin — Power struggle begins",
            "provenance": "Gorki, Soviet Russia · 21 January 1924",
            "yearLabel": "1924"
        },
        "summary": "Power struggle begins",
        "essay": [
            "Lenin dies at 53. Stalin promotes \"Socialism in One Country,\" breaking with internationalism."
        ],
        "keyFigures": [
            "Vladimir Lenin",
            "Joseph Stalin",
            "Leon Trotsky"
        ],
        "tags": [
            "lenin",
            "death",
            "succession"
        ]
    },
    {
        "id": "1924-como-conference-of-pcd-i",
        "plateNumber": "090",
        "year": 1924,
        "month": 5,
        "day": null,
        "yearDisplay": "1924",
        "exactDate": "May 1924",
        "eraId": "counterrev",
        "region": "Europe",
        "category": "organization",
        "importance": "normal",
        "title": "Como Conference of PCd'I",
        "subtitle": "Italian Left faction wins majority on party direction",
        "location": "Como, Italy",
        "coordinates": [
            9.0852,
            45.8081
        ],
        "coordinatesLabel": "45.81° N, 9.09° E",
        "layoutVariant": "portrait",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/9/99/Amadeo_Bordiga_Russian_Archives_Crop.png",
            "caption": "Como Conference of PCd'I — Italian Left faction wins majority on party direction",
            "provenance": "Como, Italy · May 1924",
            "yearLabel": "1924"
        },
        "summary": "Italian Left faction wins majority on party direction",
        "essay": [
            "At the Como Conference of the Communist Party of Italy, the Left faction led by Bordiga won a majority on questions of party direction, demonstrating continued support for the Italian Left's positions within the party despite Comintern pressure."
        ],
        "keyFigures": [
            "Amadeo Bordiga"
        ],
        "tags": [
            "pcdi",
            "como",
            "italian-left",
            "bordiga"
        ]
    },
    {
        "id": "1924-fifth-congress-of-comintern",
        "plateNumber": "091",
        "year": 1924,
        "month": 6,
        "day": 17,
        "yearDisplay": "1924",
        "exactDate": "17 June 1924",
        "eraId": "counterrev",
        "region": "Russia & USSR",
        "category": "organization",
        "importance": "major",
        "title": "Fifth Congress of Comintern",
        "subtitle": "\"Bolshevisation\" policy adopted",
        "location": "Moscow, Soviet Union",
        "coordinates": [
            37.6173,
            55.7558
        ],
        "coordinatesLabel": "55.76° N, 37.62° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Grigorii_Zinovieff_1920_%28cropped%29%28b%29.jpg/960px-Grigorii_Zinovieff_1920_%28cropped%29%28b%29.jpg",
            "caption": "Fifth Congress of Comintern — \"Bolshevisation\" policy adopted",
            "provenance": "Moscow, Soviet Union · 17 June 1924",
            "yearLabel": "1924"
        },
        "summary": "\"Bolshevisation\" policy adopted",
        "essay": [
            "The Fifth Congress adopted the policy of \"Bolshevisation,\" requiring all member parties to reorganize on the basis of factory cells rather than territorial sections. This policy aimed to make parties more disciplined but was criticized by the Italian Left as a bureaucratic imposition that severed parties from their organic traditions."
        ],
        "keyFigures": [
            "Grigory Zinoviev",
            "Amadeo Bordiga"
        ],
        "tags": [
            "comintern",
            "fifth-congress",
            "bolshevisation"
        ]
    },
    {
        "id": "1925-trotsky-removed-as-military-commissar",
        "plateNumber": "092",
        "year": 1925,
        "month": 1,
        "day": null,
        "yearDisplay": "1925",
        "exactDate": "January 1925",
        "eraId": "counterrev",
        "region": "Russia & USSR",
        "category": "historical",
        "importance": "major",
        "title": "Trotsky Removed as Military Commissar",
        "subtitle": "Trotsky loses his institutional base",
        "location": "Moscow, Soviet Union",
        "coordinates": [
            37.6173,
            55.7558
        ],
        "coordinatesLabel": "55.76° N, 37.62° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Leon_Trotsky_1918_%283x4_rotated_cropped_b%29.jpg/960px-Leon_Trotsky_1918_%283x4_rotated_cropped_b%29.jpg",
            "caption": "Trotsky Removed as Military Commissar — Trotsky loses his institutional base",
            "provenance": "Moscow, Soviet Union · January 1925",
            "yearLabel": "1925"
        },
        "summary": "Trotsky loses his institutional base",
        "essay": [
            "Leon Trotsky was removed from his post as People's Commissar for Military and Naval Affairs, losing his primary institutional base of power. This marked a decisive moment in the internal party struggle following Lenin's death."
        ],
        "keyFigures": [
            "Leon Trotsky",
            "Joseph Stalin"
        ],
        "tags": [
            "trotsky",
            "stalin",
            "power-struggle",
            "left-opposition"
        ]
    },
    {
        "id": "1925-ecci-orders-elimination-of-bordiga-tendenc",
        "plateNumber": "093",
        "year": 1925,
        "month": 3,
        "day": null,
        "yearDisplay": "1925",
        "exactDate": "March 1925",
        "eraId": "counterrev",
        "region": "Russia & USSR",
        "category": "organization",
        "importance": "major",
        "title": "ECCI Orders Elimination of Bordiga Tendency",
        "subtitle": "Comintern moves to suppress Italian Left",
        "location": "Moscow, Soviet Union",
        "coordinates": [
            37.6173,
            55.7558
        ],
        "coordinatesLabel": "55.76° N, 37.62° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/9/99/Amadeo_Bordiga_Russian_Archives_Crop.png",
            "caption": "ECCI Orders Elimination of Bordiga Tendency — Comintern moves to suppress Italian Left",
            "provenance": "Moscow, Soviet Union · March 1925",
            "yearLabel": "1925"
        },
        "summary": "Comintern moves to suppress Italian Left",
        "essay": [
            "The Enlarged Executive of the Communist International ordered the elimination of the Bordiga tendency within the Communist Party of Italy, pressuring the party leadership to marginalize the Italian Left faction that had founded the party."
        ],
        "keyFigures": [
            "Amadeo Bordiga",
            "Grigory Zinoviev"
        ],
        "tags": [
            "comintern",
            "ecci",
            "bordiga",
            "italian-left"
        ]
    },
    {
        "id": "1925-committee-of-intesa-formed",
        "plateNumber": "094",
        "year": 1925,
        "month": 4,
        "day": null,
        "yearDisplay": "1925",
        "exactDate": "April 1925",
        "eraId": "counterrev",
        "region": "Europe",
        "category": "organization",
        "importance": "normal",
        "title": "Committee of Intesa Formed",
        "subtitle": "Italian Left organizes internal opposition",
        "location": "Italy",
        "coordinates": [
            12.4964,
            41.9028
        ],
        "coordinatesLabel": "41.90° N, 12.50° E",
        "layoutVariant": "portrait",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/9/99/Amadeo_Bordiga_Russian_Archives_Crop.png",
            "caption": "Committee of Intesa Formed — Italian Left organizes internal opposition",
            "provenance": "Italy · April 1925",
            "yearLabel": "1925"
        },
        "summary": "Italian Left organizes internal opposition",
        "essay": [
            "The Committee of Intesa was formed by the Italian Left as an internal opposition body within the Communist Party of Italy, coordinating resistance to the Comintern's bolshevisation directives and the transfer of party leadership away from Bordiga's faction."
        ],
        "keyFigures": [
            "Amadeo Bordiga"
        ],
        "tags": [
            "committee-of-intesa",
            "italian-left",
            "pcdi",
            "opposition"
        ]
    },
    {
        "id": "1926-bordiga-s-lyons-theses",
        "plateNumber": "095",
        "year": 1926,
        "month": null,
        "day": null,
        "yearDisplay": "1926",
        "exactDate": "1926",
        "eraId": "counterrev",
        "region": "Europe",
        "category": "publication",
        "importance": "major",
        "title": "Bordiga's Lyons Theses",
        "subtitle": "Formal articulation of the Italian Left position",
        "location": "Italy",
        "coordinates": [
            12.4964,
            41.9028
        ],
        "coordinatesLabel": "41.90° N, 12.50° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/9/99/Amadeo_Bordiga_Russian_Archives_Crop.png",
            "caption": "Bordiga's Lyons Theses — Formal articulation of the Italian Left position",
            "provenance": "Italy · 1926",
            "yearLabel": "1926"
        },
        "summary": "Formal articulation of the Italian Left position",
        "essay": [
            "Bordiga submitted his \"Lyons Theses\" to the Comintern, constituting the most comprehensive formal articulation of the Italian Left Communist position on party organization, the nature of the revolutionary process, and the relationship between the national parties and the International."
        ],
        "keyFigures": [
            "Amadeo Bordiga"
        ],
        "tags": [
            "lyons-theses",
            "italian-left",
            "bordiga",
            "party-theory"
        ]
    },
    {
        "id": "1926-lyon-congress-of-pcd-i",
        "plateNumber": "096",
        "year": 1926,
        "month": 1,
        "day": 20,
        "yearDisplay": "1926",
        "exactDate": "20 January 1926",
        "eraId": "counterrev",
        "region": "Europe",
        "category": "organization",
        "importance": "major",
        "title": "Lyon Congress of PCd'I",
        "subtitle": "Leadership transferred to Gramsci-Togliatti",
        "location": "Lyon, France",
        "coordinates": [
            4.8357,
            45.764
        ],
        "coordinatesLabel": "45.76° N, 4.84° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Gramsci.png",
            "caption": "Lyon Congress of PCd'I — Leadership transferred to Gramsci-Togliatti",
            "provenance": "Lyon, France · 20 January 1926",
            "yearLabel": "1926"
        },
        "summary": "Leadership transferred to Gramsci-Togliatti",
        "essay": [
            "At the Lyon Congress of the Communist Party of Italy, the Italian Left presented its theses but was defeated. Party leadership was transferred from Bordiga's faction to the centre group led by Antonio Gramsci and Palmiro Togliatti, in line with Comintern directives."
        ],
        "keyFigures": [
            "Amadeo Bordiga",
            "Antonio Gramsci",
            "Palmiro Togliatti"
        ],
        "tags": [
            "pcdi",
            "lyon-congress",
            "gramsci",
            "togliatti",
            "italian-left"
        ]
    },
    {
        "id": "1926-bordiga-confronts-stalin",
        "plateNumber": "097",
        "year": 1926,
        "month": 2,
        "day": null,
        "yearDisplay": "1926",
        "exactDate": "February 1926",
        "eraId": "counterrev",
        "region": "Russia & USSR",
        "category": "historical",
        "importance": "major",
        "title": "Bordiga Confronts Stalin",
        "subtitle": "Russian Party must submit to International",
        "location": "Moscow, Soviet Union",
        "coordinates": [
            37.6173,
            55.7558
        ],
        "coordinatesLabel": "55.76° N, 37.62° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/9/99/Amadeo_Bordiga_Russian_Archives_Crop.png",
            "caption": "Bordiga Confronts Stalin — Russian Party must submit to International",
            "provenance": "Moscow, Soviet Union · February 1926",
            "yearLabel": "1926"
        },
        "summary": "Russian Party must submit to International",
        "essay": [
            "At ECCI Sixth Plenum, Bordiga declares Russian Party must be subject to International. Bordiga marginalized."
        ],
        "keyFigures": [
            "Amadeo Bordiga",
            "Joseph Stalin"
        ],
        "tags": [
            "bordiga",
            "stalin",
            "comintern"
        ]
    },
    {
        "id": "1926-seventh-enlarged-plenum-of-ecci",
        "plateNumber": "098",
        "year": 1926,
        "month": 11,
        "day": null,
        "yearDisplay": "1926",
        "exactDate": "November 1926",
        "eraId": "counterrev",
        "region": "Russia & USSR",
        "category": "organization",
        "importance": "critical",
        "title": "Seventh Enlarged Plenum of ECCI",
        "subtitle": "Stalin presents \"Socialism in One Country\"",
        "location": "Moscow, Soviet Union",
        "coordinates": [
            37.6173,
            55.7558
        ],
        "coordinatesLabel": "55.76° N, 37.62° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/%D0%90%D0%BF%D1%81%D0%B8%D1%82._1_%D0%9C%D0%B0%D1%8F.jpg/960px-%D0%90%D0%BF%D1%81%D0%B8%D1%82._1_%D0%9C%D0%B0%D1%8F.jpg",
            "caption": "Seventh Enlarged Plenum of ECCI — Stalin presents \"Socialism in One Country\"",
            "provenance": "Moscow, Soviet Union · November 1926",
            "yearLabel": "1926"
        },
        "summary": "Stalin presents \"Socialism in One Country\"",
        "essay": [
            "The Seventh Enlarged Plenum of the Executive Committee of the Communist International saw Stalin formally present the thesis of \"Socialism in One Country,\" marking a decisive break with the internationalist orientation of the early Comintern. The PCd'I delegation was expelled from Comintern leadership structures."
        ],
        "keyFigures": [
            "Joseph Stalin",
            "Amadeo Bordiga"
        ],
        "tags": [
            "ecci",
            "socialism-in-one-country",
            "stalin",
            "comintern"
        ]
    },
    {
        "id": "1927-italian-left-fraction-formed-in-exile",
        "plateNumber": "099",
        "year": 1927,
        "month": null,
        "day": null,
        "yearDisplay": "1927",
        "exactDate": "1927",
        "eraId": "counterrev",
        "region": "Europe",
        "category": "organization",
        "importance": "major",
        "title": "Italian Left Fraction Formed in Exile",
        "subtitle": "Left Fraction of Communist Party of Italy established",
        "location": "Pantin, France",
        "coordinates": [
            2.4092,
            48.8944
        ],
        "coordinatesLabel": "48.89° N, 2.41° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/9/99/Amadeo_Bordiga_Russian_Archives_Crop.png",
            "caption": "Italian Left Fraction Formed in Exile — Left Fraction of Communist Party of Italy established",
            "provenance": "Pantin, France · 1927",
            "yearLabel": "1927"
        },
        "summary": "Left Fraction of Communist Party of Italy established",
        "essay": [
            "Members of the Italian Communist Left in emigration formed the Left Fraction of the Communist Party of Italy in Pantin, France. The fraction continued to uphold the positions of the Italian Left against the increasingly Stalinized Comintern, publishing theoretical journals and maintaining organizational continuity."
        ],
        "keyFigures": [
            "Amadeo Bordiga"
        ],
        "tags": [
            "italian-left",
            "left-fraction",
            "exile",
            "pantin"
        ]
    },
    {
        "id": "1927-shanghai-massacre",
        "plateNumber": "100",
        "year": 1927,
        "month": 4,
        "day": 12,
        "yearDisplay": "1927",
        "exactDate": "12 April 1927",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "historical",
        "importance": "critical",
        "title": "Shanghai Massacre",
        "subtitle": "Chiang Kai-shek betrays United Front",
        "location": "Shanghai, China",
        "coordinates": [
            121.4737,
            31.2304
        ],
        "coordinatesLabel": "31.23° N, 121.47° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/2/28/Communist_purge.jpg",
            "caption": "Shanghai Massacre — Chiang Kai-shek betrays United Front",
            "provenance": "Shanghai, China · 12 April 1927",
            "yearLabel": "1927"
        },
        "summary": "Chiang Kai-shek betrays United Front",
        "essay": [
            "Thousands of communists slaughtered. Stalin's policy of subordinating CPC to Kuomintang directly responsible."
        ],
        "keyFigures": [
            "Chiang Kai-shek",
            "Joseph Stalin"
        ],
        "tags": [
            "shanghai",
            "massacre",
            "china"
        ]
    },
    {
        "id": "1927-wuhan-kmt-expels-communists",
        "plateNumber": "101",
        "year": 1927,
        "month": 7,
        "day": 15,
        "yearDisplay": "1927",
        "exactDate": "15 July 1927",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "historical",
        "importance": "critical",
        "title": "Wuhan KMT Expels Communists",
        "subtitle": "First United Front collapses completely",
        "location": "Wuhan, China",
        "coordinates": [
            114.3054,
            30.5928
        ],
        "coordinatesLabel": "30.59° N, 114.31° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/%E6%B1%AA%E7%B2%BE%E8%A1%9B%E7%85%A7%E7%89%87.jpg/960px-%E6%B1%AA%E7%B2%BE%E8%A1%9B%E7%85%A7%E7%89%87.jpg",
            "caption": "Wuhan KMT Expels Communists — First United Front collapses completely",
            "provenance": "Wuhan, China · 15 July 1927",
            "yearLabel": "1927"
        },
        "summary": "First United Front collapses completely",
        "essay": [
            "The Wuhan faction of the Kuomintang government formally expelled all communists, completing the collapse of the First United Front that had begun with Chiang Kai-shek's Shanghai purge in April. The CPC was driven underground and into the countryside."
        ],
        "keyFigures": [
            "Wang Jingwei"
        ],
        "tags": [
            "china",
            "kuomintang",
            "united-front",
            "wuhan",
            "purge"
        ]
    },
    {
        "id": "1927-nanchang-uprising",
        "plateNumber": "102",
        "year": 1927,
        "month": 8,
        "day": 1,
        "yearDisplay": "1927",
        "exactDate": "1 August 1927",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "revolution",
        "importance": "critical",
        "title": "Nanchang Uprising",
        "subtitle": "Beginning of CPC armed struggle",
        "location": "Nanchang, China",
        "coordinates": [
            115.8582,
            28.6829
        ],
        "coordinatesLabel": "28.68° N, 115.86° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/China_Soviet_Zones.png/960px-China_Soviet_Zones.png",
            "caption": "Nanchang Uprising — Beginning of CPC armed struggle",
            "provenance": "Nanchang, China · 1 August 1927",
            "yearLabel": "1927"
        },
        "summary": "Beginning of CPC armed struggle",
        "essay": [
            "CPC forces under Zhou Enlai, He Long, and Zhu De launched an armed uprising in Nanchang, Jiangxi province. Though the rebels were forced to retreat within days, the event is celebrated as the founding of the Chinese Red Army. August 1 remains PRC Army Day."
        ],
        "keyFigures": [
            "Zhou Enlai",
            "He Long",
            "Zhu De"
        ],
        "tags": [
            "nanchang",
            "uprising",
            "red-army",
            "china",
            "armed-struggle"
        ]
    },
    {
        "id": "1927-emergency-conference-of-cpc",
        "plateNumber": "103",
        "year": 1927,
        "month": 8,
        "day": 7,
        "yearDisplay": "1927",
        "exactDate": "7 August 1927",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "organization",
        "importance": "major",
        "title": "Emergency Conference of CPC",
        "subtitle": "Mao advocates armed agrarian revolution",
        "location": "Hankou, China",
        "coordinates": [
            114.2734,
            30.5833
        ],
        "coordinatesLabel": "30.58° N, 114.27° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Qu_Qiubai.JPG",
            "caption": "Emergency Conference of CPC — Mao advocates armed agrarian revolution",
            "provenance": "Hankou, China · 7 August 1927",
            "yearLabel": "1927"
        },
        "summary": "Mao advocates armed agrarian revolution",
        "essay": [
            "The Emergency Conference of the CPC Central Committee, held secretly in Hankou, adopted a new line of armed insurrection and agrarian revolution. Mao Zedong argued for mobilizing the peasantry as the main force of the Chinese revolution."
        ],
        "keyFigures": [
            "Mao Zedong",
            "Qu Qiubai"
        ],
        "tags": [
            "cpc",
            "emergency-conference",
            "agrarian-revolution",
            "mao"
        ]
    },
    {
        "id": "1927-autumn-harvest-uprisings",
        "plateNumber": "104",
        "year": 1927,
        "month": 9,
        "day": null,
        "yearDisplay": "1927",
        "exactDate": "September 1927",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "revolution",
        "importance": "major",
        "title": "Autumn Harvest Uprisings",
        "subtitle": "Mao leads peasant insurrections in Hunan",
        "location": "Hunan, China",
        "coordinates": [
            112.9388,
            28.2282
        ],
        "coordinatesLabel": "28.23° N, 112.94° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/5/5e/August_Seventh_Conference_plans_for_insurrection_1927.png",
            "caption": "Autumn Harvest Uprisings — Mao leads peasant insurrections in Hunan",
            "provenance": "Hunan, China · September 1927",
            "yearLabel": "1927"
        },
        "summary": "Mao leads peasant insurrections in Hunan",
        "essay": [
            "Mao Zedong led the Autumn Harvest Uprisings in Hunan province. After the failure of the initial military actions, Mao led the surviving forces to the Jinggang Mountains, establishing the first rural revolutionary base area and pioneering the strategy of peasant guerrilla warfare."
        ],
        "keyFigures": [
            "Mao Zedong"
        ],
        "tags": [
            "autumn-harvest",
            "hunan",
            "peasant-revolution",
            "jinggang"
        ]
    },
    {
        "id": "1928-trotsky-exiled-to-alma-ata",
        "plateNumber": "105",
        "year": 1928,
        "month": null,
        "day": null,
        "yearDisplay": "1928",
        "exactDate": "1928",
        "eraId": "counterrev",
        "region": "Russia & USSR",
        "category": "biography",
        "importance": "major",
        "title": "Trotsky Exiled to Alma-Ata",
        "subtitle": "Left Opposition crushed",
        "location": "Alma-Ata, Kazakhstan",
        "coordinates": [
            76.9286,
            43.222
        ],
        "coordinatesLabel": "43.22° N, 76.93° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Leon_Trotsky_1918_%283x4_rotated_cropped_b%29.jpg/960px-Leon_Trotsky_1918_%283x4_rotated_cropped_b%29.jpg",
            "caption": "Trotsky Exiled to Alma-Ata — Left Opposition crushed",
            "provenance": "Alma-Ata, Kazakhstan · 1928",
            "yearLabel": "1928"
        },
        "summary": "Left Opposition crushed",
        "essay": [
            "Trotsky exiled to Kazakhstan. Left Opposition crushed in USSR."
        ],
        "keyFigures": [
            "Leon Trotsky",
            "Joseph Stalin"
        ],
        "tags": [
            "trotsky",
            "exile",
            "left-opposition"
        ]
    },
    {
        "id": "1928-sixth-congress-of-comintern",
        "plateNumber": "106",
        "year": 1928,
        "month": 6,
        "day": 18,
        "yearDisplay": "1928",
        "exactDate": "18 June 1928",
        "eraId": "counterrev",
        "region": "Russia & USSR",
        "category": "organization",
        "importance": "major",
        "title": "Sixth Congress of Comintern",
        "subtitle": "\"Third Period\" and social-fascism thesis adopted",
        "location": "Moscow, Soviet Union",
        "coordinates": [
            37.6173,
            55.7558
        ],
        "coordinatesLabel": "55.76° N, 37.62° E",
        "layoutVariant": "portrait",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/N.I._Bukharin_%281888-1938%29_Crop.jpg/960px-N.I._Bukharin_%281888-1938%29_Crop.jpg",
            "caption": "Sixth Congress of Comintern — \"Third Period\" and social-fascism thesis adopted",
            "provenance": "Moscow, Soviet Union · 18 June 1928",
            "yearLabel": "1928"
        },
        "summary": "\"Third Period\" and social-fascism thesis adopted",
        "essay": [
            "The Sixth Congress adopted the \"Third Period\" theory, which predicted an imminent revolutionary crisis and characterized social-democratic parties as \"social-fascist\" — the main enemy of the working class. This ultra-left line would prove catastrophic in Germany, where it prevented a united front against Nazism."
        ],
        "keyFigures": [
            "Nikolai Bukharin",
            "Joseph Stalin"
        ],
        "tags": [
            "comintern",
            "sixth-congress",
            "third-period",
            "social-fascism"
        ]
    },
    {
        "id": "1928-sixth-national-congress-of-cpc",
        "plateNumber": "107",
        "year": 1928,
        "month": 7,
        "day": null,
        "yearDisplay": "1928",
        "exactDate": "July 1928",
        "eraId": "counterrev",
        "region": "Russia & USSR",
        "category": "organization",
        "importance": "major",
        "title": "Sixth National Congress of CPC",
        "subtitle": "Peasant-based strategy endorsed",
        "location": "Moscow, Soviet Union",
        "coordinates": [
            37.6173,
            55.7558
        ],
        "coordinatesLabel": "55.76° N, 37.62° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/6th_National_Congress_of_the_Communist_Party_of_China%2C_Moscow%2C_Russia_%2825026967588%29.jpg/960px-6th_National_Congress_of_the_Communist_Party_of_China%2C_Moscow%2C_Russia_%2825026967588%29.jpg",
            "caption": "Sixth National Congress of CPC — Peasant-based strategy endorsed",
            "provenance": "Moscow, Soviet Union · July 1928",
            "yearLabel": "1928"
        },
        "summary": "Peasant-based strategy endorsed",
        "essay": [
            "The Sixth National Congress of the CPC, held in Moscow under Comintern supervision, endorsed a peasant-based revolutionary strategy while formally maintaining the leading role of the proletariat. The congress was the only CPC national congress held outside China."
        ],
        "keyFigures": [
            "Qu Qiubai",
            "Zhou Enlai"
        ],
        "tags": [
            "cpc",
            "sixth-congress",
            "moscow",
            "peasant-strategy"
        ]
    },
    {
        "id": "1929-bukharin-removed",
        "plateNumber": "108",
        "year": 1929,
        "month": null,
        "day": null,
        "yearDisplay": "1929",
        "exactDate": "1929",
        "eraId": "counterrev",
        "region": "Russia & USSR",
        "category": "historical",
        "importance": "major",
        "title": "Bukharin Removed",
        "subtitle": "Right Opposition crushed",
        "location": "Moscow, Soviet Union",
        "coordinates": [
            37.6173,
            55.7558
        ],
        "coordinatesLabel": "55.76° N, 37.62° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/N.I._Bukharin_%281888-1938%29_Crop.jpg/960px-N.I._Bukharin_%281888-1938%29_Crop.jpg",
            "caption": "Bukharin Removed — Right Opposition crushed",
            "provenance": "Moscow, Soviet Union · 1929",
            "yearLabel": "1929"
        },
        "summary": "Right Opposition crushed",
        "essay": [
            "Bukharin removed from Politburo. Stalin begins forced collectivization."
        ],
        "keyFigures": [
            "Nikolai Bukharin",
            "Joseph Stalin"
        ],
        "tags": [
            "bukharin",
            "right-opposition"
        ]
    },
    {
        "id": "1931-eleventh-plenum-of-ecci",
        "plateNumber": "109",
        "year": 1931,
        "month": 3,
        "day": null,
        "yearDisplay": "1931",
        "exactDate": "March 1931",
        "eraId": "counterrev",
        "region": "Russia & USSR",
        "category": "organization",
        "importance": "normal",
        "title": "Eleventh Plenum of ECCI",
        "subtitle": "\"Class against class\" line reinforced",
        "location": "Moscow, Soviet Union",
        "coordinates": [
            37.6173,
            55.7558
        ],
        "coordinatesLabel": "55.76° N, 37.62° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/0/00/%D0%91%D0%A1%D0%AD1._%D0%9C%D0%B0%D0%BD%D1%83%D0%B8%D0%BB%D1%8C%D1%81%D0%BA%D0%B8%D0%B9%2C_%D0%94%D0%BC%D0%B8%D1%82%D1%80%D0%B8%D0%B9_%D0%97%D0%B0%D1%85%D0%B0%D1%80%D0%BE%D0%B2%D0%B8%D1%87.jpg",
            "caption": "Eleventh Plenum of ECCI — \"Class against class\" line reinforced",
            "provenance": "Moscow, Soviet Union · March 1931",
            "yearLabel": "1931"
        },
        "summary": "\"Class against class\" line reinforced",
        "essay": [
            "The Eleventh Plenum of the Executive Committee of the Communist International reinforced the \"class against class\" line, deepening the sectarian orientation that isolated communist parties from potential allies against fascism."
        ],
        "keyFigures": [],
        "tags": [
            "ecci",
            "class-against-class",
            "comintern",
            "sectarianism"
        ]
    },
    {
        "id": "1932-1844-manuscripts-published",
        "plateNumber": "110",
        "year": 1932,
        "month": null,
        "day": null,
        "yearDisplay": "1932",
        "exactDate": "1932",
        "eraId": "counterrev",
        "region": "Russia & USSR",
        "category": "publication",
        "importance": "major",
        "title": "1844 Manuscripts Published",
        "subtitle": "Young Marx enters discourse",
        "location": "Moscow/Berlin",
        "coordinates": [
            37.6173,
            55.7558
        ],
        "coordinatesLabel": "55.76° N, 37.62° E",
        "layoutVariant": "portrait",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Karl_Marx_by_John_Jabez_Edwin_Mayall_1875_-_Restored.png/960px-Karl_Marx_by_John_Jabez_Edwin_Mayall_1875_-_Restored.png",
            "caption": "1844 Manuscripts Published — Young Marx enters discourse",
            "provenance": "Moscow/Berlin · 1932",
            "yearLabel": "1932"
        },
        "summary": "Young Marx enters discourse",
        "essay": [
            "Discovery and publication of Marx's Economic and Philosophic Manuscripts. Influences Frankfurt School."
        ],
        "keyFigures": [
            "Karl Marx"
        ],
        "tags": [
            "1844-manuscripts",
            "alienation",
            "young-marx"
        ]
    },
    {
        "id": "1933-hitler-takes-power",
        "plateNumber": "111",
        "year": 1933,
        "month": 1,
        "day": null,
        "yearDisplay": "1933",
        "exactDate": "January 1933",
        "eraId": "counterrev",
        "region": "Europe",
        "category": "historical",
        "importance": "critical",
        "title": "Hitler Takes Power",
        "subtitle": "KPD destroyed without a shot",
        "location": "Berlin, Germany",
        "coordinates": [
            13.405,
            52.52
        ],
        "coordinatesLabel": "52.52° N, 13.40° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Hitler_as_young_man.jpg/960px-Hitler_as_young_man.jpg",
            "caption": "Hitler Takes Power — KPD destroyed without a shot",
            "provenance": "Berlin, Germany · January 1933",
            "yearLabel": "1933"
        },
        "summary": "KPD destroyed without a shot",
        "essay": [
            "KPD follows \"Third Period\" theory, refuses united front. Strongest CP in Europe destroyed without resistance."
        ],
        "keyFigures": [
            "Adolf Hitler",
            "Ernst Thälmann"
        ],
        "tags": [
            "hitler",
            "fascism",
            "kpd",
            "third-period"
        ]
    },
    {
        "id": "1933-thirteenth-plenum-of-ecci",
        "plateNumber": "112",
        "year": 1933,
        "month": 12,
        "day": null,
        "yearDisplay": "1933",
        "exactDate": "December 1933",
        "eraId": "counterrev",
        "region": "Russia & USSR",
        "category": "organization",
        "importance": "normal",
        "title": "Thirteenth Plenum of ECCI",
        "subtitle": "Analysis of fascism as product of capitalist crisis",
        "location": "Moscow, Soviet Union",
        "coordinates": [
            37.6173,
            55.7558
        ],
        "coordinatesLabel": "55.76° N, 37.62° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Otto_Wille_Kuusinen.jpg/960px-Otto_Wille_Kuusinen.jpg",
            "caption": "Thirteenth Plenum of ECCI — Analysis of fascism as product of capitalist crisis",
            "provenance": "Moscow, Soviet Union · December 1933",
            "yearLabel": "1933"
        },
        "summary": "Analysis of fascism as product of capitalist crisis",
        "essay": [
            "The Thirteenth Plenum of the ECCI produced an analysis of fascism as the \"open terrorist dictatorship of the most reactionary, most chauvinistic and most imperialist elements of finance capital,\" a formulation that would be refined at the Seventh Congress."
        ],
        "keyFigures": [],
        "tags": [
            "ecci",
            "fascism",
            "comintern",
            "analysis"
        ]
    },
    {
        "id": "1934-long-march-begins",
        "plateNumber": "113",
        "year": 1934,
        "month": 10,
        "day": null,
        "yearDisplay": "1934",
        "exactDate": "October 1934",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "war",
        "importance": "critical",
        "title": "Long March Begins",
        "subtitle": "Red Army retreats from Jiangxi Soviet base",
        "location": "Jiangxi, China",
        "coordinates": [
            116.027,
            25.8856
        ],
        "coordinatesLabel": "25.89° N, 116.03° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "/assets/events/1934-long-march.jpg",
            "caption": "Long March Begins — Red Army retreats from Jiangxi Soviet base",
            "provenance": "Jiangxi, China · October 1934",
            "yearLabel": "1934"
        },
        "summary": "Red Army retreats from Jiangxi Soviet base",
        "essay": [
            "Facing encirclement by Nationalist forces in the Fifth Encirclement Campaign, approximately 86,000 soldiers of the Chinese Red Army broke through the blockade and began the Long March from Jiangxi. The march would cover roughly 9,000 kilometers over one year."
        ],
        "keyFigures": [
            "Mao Zedong",
            "Zhou Enlai",
            "Zhu De"
        ],
        "tags": [
            "long-march",
            "red-army",
            "jiangxi",
            "retreat"
        ]
    },
    {
        "id": "1935-zunyi-conference",
        "plateNumber": "114",
        "year": 1935,
        "month": 1,
        "day": null,
        "yearDisplay": "1935",
        "exactDate": "January 1935",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "organization",
        "importance": "critical",
        "title": "Zunyi Conference",
        "subtitle": "Mao Zedong gains leadership of military affairs",
        "location": "Zunyi, China",
        "coordinates": [
            106.9273,
            27.7257
        ],
        "coordinatesLabel": "27.73° N, 106.93° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/ZunyiMeeting.jpg/960px-ZunyiMeeting.jpg",
            "caption": "Zunyi Conference — Mao Zedong gains leadership of military affairs",
            "provenance": "Zunyi, China · January 1935",
            "yearLabel": "1935"
        },
        "summary": "Mao Zedong gains leadership of military affairs",
        "essay": [
            "The Zunyi Conference of the CPC Politburo, held during the Long March, marked a turning point in party history. Mao Zedong gained effective control of military decision-making, displacing the Comintern-backed leadership that had led to the disastrous Fifth Encirclement Campaign defeats."
        ],
        "keyFigures": [
            "Mao Zedong",
            "Zhou Enlai",
            "Wang Jiaxiang"
        ],
        "tags": [
            "zunyi",
            "long-march",
            "mao",
            "leadership",
            "turning-point"
        ]
    },
    {
        "id": "1935-seventh-congress-of-comintern",
        "plateNumber": "115",
        "year": 1935,
        "month": 7,
        "day": 25,
        "yearDisplay": "1935",
        "exactDate": "25 July 1935",
        "eraId": "counterrev",
        "region": "Russia & USSR",
        "category": "organization",
        "importance": "major",
        "title": "Seventh Congress of Comintern",
        "subtitle": "Popular Front policy adopted",
        "location": "Moscow, Soviet Union",
        "coordinates": [
            37.6173,
            55.7558
        ],
        "coordinatesLabel": "55.76° N, 37.62° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Georgiy_Mihaylovich_Dimitrov_TASS_Portrait_Trim_Edit.jpg/960px-Georgiy_Mihaylovich_Dimitrov_TASS_Portrait_Trim_Edit.jpg",
            "caption": "Seventh Congress of Comintern — Popular Front policy adopted",
            "provenance": "Moscow, Soviet Union · 25 July 1935",
            "yearLabel": "1935"
        },
        "summary": "Popular Front policy adopted",
        "essay": [
            "The Seventh and final regular congress of the Communist International adopted the Popular Front policy, endorsing alliances with bourgeois democratic parties and governments to combat fascism. Georgi Dimitrov presented the main report. This represented a dramatic reversal of the Third Period line."
        ],
        "keyFigures": [
            "Georgi Dimitrov",
            "Joseph Stalin"
        ],
        "tags": [
            "comintern",
            "seventh-congress",
            "popular-front",
            "anti-fascism"
        ]
    },
    {
        "id": "1935-long-march-concludes",
        "plateNumber": "116",
        "year": 1935,
        "month": 10,
        "day": null,
        "yearDisplay": "1935",
        "exactDate": "October 1935",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "historical",
        "importance": "major",
        "title": "Long March Concludes",
        "subtitle": "Red Army arrives in Yan'an",
        "location": "Yan'an, China",
        "coordinates": [
            109.4898,
            36.5853
        ],
        "coordinatesLabel": "36.59° N, 109.49° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "/assets/events/1934-long-march.jpg",
            "caption": "Long March Concludes — Red Army arrives in Yan'an",
            "provenance": "Yan'an, China · October 1935",
            "yearLabel": "1935"
        },
        "summary": "Red Army arrives in Yan'an",
        "essay": [
            "The surviving forces of the Long March arrived in Yan'an, Shaanxi province. Of the roughly 86,000 who began the march, only about 8,000 completed it. Yan'an would serve as the CPC's base of operations for the next decade."
        ],
        "keyFigures": [
            "Mao Zedong"
        ],
        "tags": [
            "long-march",
            "yanan",
            "red-army",
            "base-area"
        ]
    },
    {
        "id": "1936-cpc-declaration-on-resisting-japan",
        "plateNumber": "117",
        "year": 1936,
        "month": 2,
        "day": null,
        "yearDisplay": "1936",
        "exactDate": "February 1936",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "publication",
        "importance": "normal",
        "title": "CPC Declaration on Resisting Japan",
        "subtitle": "Call for national united front against Japanese aggression",
        "location": "Yan'an, China",
        "coordinates": [
            109.4898,
            36.5853
        ],
        "coordinatesLabel": "36.59° N, 109.49° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/e/e1/Zhu_De%2C_Commander_of_PLA.jpg",
            "caption": "CPC Declaration on Resisting Japan — Call for national united front against Japanese aggression",
            "provenance": "Yan'an, China · February 1936",
            "yearLabel": "1936"
        },
        "summary": "Call for national united front against Japanese aggression",
        "essay": [
            "The CPC issued its \"Declaration on Resisting Japan and Saving the Nation,\" calling for a broad national united front of all Chinese forces against Japanese imperial aggression, signaling a strategic shift from class war to national defense."
        ],
        "keyFigures": [
            "Mao Zedong"
        ],
        "tags": [
            "china",
            "anti-japan",
            "united-front",
            "declaration"
        ]
    },
    {
        "id": "1936-spanish-civil-war-begins",
        "plateNumber": "118",
        "year": 1936,
        "month": 7,
        "day": null,
        "yearDisplay": "1936",
        "exactDate": "July 1936",
        "eraId": "counterrev",
        "region": "Europe",
        "category": "war",
        "importance": "critical",
        "title": "Spanish Civil War Begins",
        "subtitle": "Workers defeat fascist coup",
        "location": "Spain",
        "coordinates": [
            -3.7038,
            40.4168
        ],
        "coordinatesLabel": "40.42° N, 3.70° W",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/a/a0/%D0%98%D1%81%D0%BF%D0%B0%D0%BD%D1%81%D0%BA%D0%B0%D1%8F_11_%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D0%B1%D1%80%D0%B8%D0%B3%D0%B0%D0%B4%D0%B0_%D0%B2_%D0%B1%D0%BE%D1%8E_%D0%BF%D0%BE%D0%B4_%D0%91%D0%B5%D0%BB%D1%8C%D1%87%D0%B8%D1%82%D0%B5._1937-edit.jpg",
            "caption": "Spanish Civil War Begins — Workers defeat fascist coup",
            "provenance": "Spain · July 1936",
            "yearLabel": "1936"
        },
        "summary": "Workers defeat fascist coup",
        "essay": [
            "Workers defeat Franco's coup in Barcelona and Madrid. Anarchist and POUM militias form. ¡No pasarán!"
        ],
        "keyFigures": [
            "Francisco Franco"
        ],
        "tags": [
            "spain",
            "civil-war",
            "anarchism"
        ]
    },
    {
        "id": "1936-xi-an-incident",
        "plateNumber": "119",
        "year": 1936,
        "month": 12,
        "day": 12,
        "yearDisplay": "1936",
        "exactDate": "12 December 1936",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "historical",
        "importance": "critical",
        "title": "Xi'an Incident",
        "subtitle": "Chiang Kai-shek detained; Second United Front negotiations begin",
        "location": "Xi'an, China",
        "coordinates": [
            108.9398,
            34.3416
        ],
        "coordinatesLabel": "34.34° N, 108.94° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/9/9c/Zhang_Xueliang%2C_Yang_Hucheng_and_Chiang_Kai-shek.jpg",
            "caption": "Xi'an Incident — Chiang Kai-shek detained; Second United Front negotiations begin",
            "provenance": "Xi'an, China · 12 December 1936",
            "yearLabel": "1936"
        },
        "summary": "Chiang Kai-shek detained; Second United Front negotiations begin",
        "essay": [
            "Zhang Xueliang and Yang Hucheng detained Chiang Kai-shek in Xi'an, demanding an end to the civil war against the communists and the formation of a united front against Japan. Zhou Enlai negotiated on behalf of the CPC. Chiang was released after agreeing to cooperate."
        ],
        "keyFigures": [
            "Chiang Kai-shek",
            "Zhang Xueliang",
            "Zhou Enlai"
        ],
        "tags": [
            "xian-incident",
            "china",
            "united-front",
            "kidnapping"
        ]
    },
    {
        "id": "1937-the-great-terror",
        "plateNumber": "120",
        "year": 1937,
        "month": null,
        "day": null,
        "yearDisplay": "1937",
        "exactDate": "1937",
        "eraId": "counterrev",
        "region": "Russia & USSR",
        "category": "historical",
        "importance": "critical",
        "title": "The Great Terror",
        "subtitle": "Old Bolsheviks liquidated",
        "location": "Moscow, Soviet Union",
        "coordinates": [
            37.6173,
            55.7558
        ],
        "coordinatesLabel": "55.76° N, 37.62° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Vinnycia16.jpg",
            "caption": "The Great Terror — Old Bolsheviks liquidated",
            "provenance": "Moscow, Soviet Union · 1937",
            "yearLabel": "1937"
        },
        "summary": "Old Bolsheviks liquidated",
        "essay": [
            "Stalin liquidates Old Bolsheviks. Zinoviev, Kamenev, Bukharin executed after show trials."
        ],
        "keyFigures": [
            "Joseph Stalin",
            "Grigory Zinoviev",
            "Nikolai Bukharin"
        ],
        "tags": [
            "great-terror",
            "moscow-trials",
            "purges"
        ]
    },
    {
        "id": "1937-may-days-in-barcelona",
        "plateNumber": "121",
        "year": 1937,
        "month": 5,
        "day": null,
        "yearDisplay": "1937",
        "exactDate": "May 1937",
        "eraId": "counterrev",
        "region": "Europe",
        "category": "revolution",
        "importance": "major",
        "title": "May Days in Barcelona",
        "subtitle": "Stalinists crush the revolution",
        "location": "Barcelona, Spain",
        "coordinates": [
            2.1734,
            41.3851
        ],
        "coordinatesLabel": "41.39° N, 2.17° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/POUM_FAI.jpg/960px-POUM_FAI.jpg",
            "caption": "May Days in Barcelona — Stalinists crush the revolution",
            "provenance": "Barcelona, Spain · May 1937",
            "yearLabel": "1937"
        },
        "summary": "Stalinists crush the revolution",
        "essay": [
            "PSUC and Republican police crush revolution. Andreu Nin (POUM) tortured and killed by Soviet agents."
        ],
        "keyFigures": [
            "Andreu Nin",
            "George Orwell"
        ],
        "tags": [
            "may-days",
            "barcelona",
            "poum"
        ]
    },
    {
        "id": "1937-marco-polo-bridge-incident",
        "plateNumber": "122",
        "year": 1937,
        "month": 7,
        "day": 7,
        "yearDisplay": "1937",
        "exactDate": "7 July 1937",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "war",
        "importance": "critical",
        "title": "Marco Polo Bridge Incident",
        "subtitle": "Full-scale Sino-Japanese War begins",
        "location": "Beijing, China",
        "coordinates": [
            116.4074,
            39.9042
        ],
        "coordinatesLabel": "39.90° N, 116.41° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Marco_Polo_Bridge_air_view.PNG/960px-Marco_Polo_Bridge_air_view.PNG",
            "caption": "Marco Polo Bridge Incident — Full-scale Sino-Japanese War begins",
            "provenance": "Beijing, China · 7 July 1937",
            "yearLabel": "1937"
        },
        "summary": "Full-scale Sino-Japanese War begins",
        "essay": [
            "A skirmish between Chinese and Japanese troops at the Marco Polo Bridge (Lugou Bridge) near Beijing escalated into full-scale war. The incident marked the beginning of the Second Sino-Japanese War, which would merge into World War II."
        ],
        "keyFigures": [],
        "tags": [
            "marco-polo-bridge",
            "sino-japanese-war",
            "china",
            "japan"
        ]
    },
    {
        "id": "1937-second-united-front-formally-announced",
        "plateNumber": "123",
        "year": 1937,
        "month": 9,
        "day": 22,
        "yearDisplay": "1937",
        "exactDate": "22 September 1937",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "organization",
        "importance": "major",
        "title": "Second United Front Formally Announced",
        "subtitle": "KMT-CPC cooperation against Japan",
        "location": "China",
        "coordinates": [
            114.3054,
            30.5928
        ],
        "coordinatesLabel": "30.59° N, 114.31° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/9/96/Premier_Chou_En-Lai_in_the_Great_Hall_of_the_People%27s_Banquet_Hall_-_DPLA_-_a40021a8100507bc7a244420481bf488.jpg",
            "caption": "Second United Front Formally Announced — KMT-CPC cooperation against Japan",
            "provenance": "China · 22 September 1937",
            "yearLabel": "1937"
        },
        "summary": "KMT-CPC cooperation against Japan",
        "essay": [
            "The Kuomintang and Chinese Communist Party formally announced the Second United Front, pledging cooperation against Japanese aggression. The Red Army was reorganized as the Eighth Route Army under nominal Nationalist command."
        ],
        "keyFigures": [
            "Chiang Kai-shek",
            "Mao Zedong",
            "Zhou Enlai"
        ],
        "tags": [
            "second-united-front",
            "china",
            "kuomintang",
            "anti-japan"
        ]
    },
    {
        "id": "1937-nanjing-captured-by-japanese-forces",
        "plateNumber": "124",
        "year": 1937,
        "month": 12,
        "day": 13,
        "yearDisplay": "1937",
        "exactDate": "13 December 1937",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "war",
        "importance": "critical",
        "title": "Nanjing Captured by Japanese Forces",
        "subtitle": "Nanjing Massacre begins",
        "location": "Nanjing, China",
        "coordinates": [
            118.7969,
            32.0603
        ],
        "coordinatesLabel": "32.06° N, 118.80° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/7/72/Nanking_bodies_1937.jpg",
            "caption": "Nanjing Captured by Japanese Forces — Nanjing Massacre begins",
            "provenance": "Nanjing, China · 13 December 1937",
            "yearLabel": "1937"
        },
        "summary": "Nanjing Massacre begins",
        "essay": [
            "Japanese forces captured Nanjing, the capital of the Republic of China. In the weeks that followed, Japanese troops carried out mass killings, rape, and destruction against Chinese civilians and disarmed soldiers. Estimates of those killed range from tens of thousands to over 300,000."
        ],
        "keyFigures": [],
        "tags": [
            "nanjing-massacre",
            "sino-japanese-war",
            "china",
            "war-crimes"
        ]
    },
    {
        "id": "1938-sixth-plenary-session-of-cpc-central-commi",
        "plateNumber": "125",
        "year": 1938,
        "month": 9,
        "day": 29,
        "yearDisplay": "1938",
        "exactDate": "29 September 1938",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "organization",
        "importance": "major",
        "title": "Sixth Plenary Session of CPC Central Committee",
        "subtitle": "Mao's leadership consolidated",
        "location": "Yan'an, China",
        "coordinates": [
            109.4898,
            36.5853
        ],
        "coordinatesLabel": "36.59° N, 109.49° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/5/5e/Mao_Zedong_1950_Portrait_%283x4_cropped%29%282%29.jpg",
            "caption": "Sixth Plenary Session of CPC Central Committee — Mao's leadership consolidated",
            "provenance": "Yan'an, China · 29 September 1938",
            "yearLabel": "1938"
        },
        "summary": "Mao's leadership consolidated",
        "essay": [
            "The Sixth Plenary Session of the Sixth CPC Central Committee, held in Yan'an, consolidated Mao Zedong's leadership over the party. Mao presented his report on \"The New Stage,\" calling for the \"sinification of Marxism\" and adapting communist theory to Chinese conditions."
        ],
        "keyFigures": [
            "Mao Zedong"
        ],
        "tags": [
            "cpc",
            "sixth-plenum",
            "mao",
            "sinification",
            "yanan"
        ]
    },
    {
        "id": "1939-grundrisse-published",
        "plateNumber": "126",
        "year": 1939,
        "month": null,
        "day": null,
        "yearDisplay": "1939",
        "exactDate": "1939",
        "eraId": "counterrev",
        "region": "Russia & USSR",
        "category": "publication",
        "importance": "major",
        "title": "Grundrisse Published",
        "subtitle": "Marx's notebooks revealed",
        "location": "Moscow, Soviet Union",
        "coordinates": [
            37.6173,
            55.7558
        ],
        "coordinatesLabel": "55.76° N, 37.62° E",
        "layoutVariant": "portrait",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Grundrisse_by_Karl_Marx%2C_1953_German_cover.jpg/960px-Grundrisse_by_Karl_Marx%2C_1953_German_cover.jpg",
            "caption": "Grundrisse Published — Marx's notebooks revealed",
            "provenance": "Moscow, Soviet Union · 1939",
            "yearLabel": "1939"
        },
        "summary": "Marx's notebooks revealed",
        "essay": [
            "Limited Moscow edition. Only becomes widely known in West in 1970s."
        ],
        "keyFigures": [
            "Karl Marx"
        ],
        "tags": [
            "grundrisse",
            "political-economy"
        ]
    },
    {
        "id": "1939-franco-wins-spanish-civil-war",
        "plateNumber": "127",
        "year": 1939,
        "month": 4,
        "day": 1,
        "yearDisplay": "1939",
        "exactDate": "1 April 1939",
        "eraId": "counterrev",
        "region": "Europe",
        "category": "war",
        "importance": "major",
        "title": "Franco Wins Spanish Civil War",
        "subtitle": "Fascism triumphs",
        "location": "Spain",
        "coordinates": [
            -3.7038,
            40.4168
        ],
        "coordinatesLabel": "40.42° N, 3.70° W",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/a/a0/%D0%98%D1%81%D0%BF%D0%B0%D0%BD%D1%81%D0%BA%D0%B0%D1%8F_11_%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D0%B1%D1%80%D0%B8%D0%B3%D0%B0%D0%B4%D0%B0_%D0%B2_%D0%B1%D0%BE%D1%8E_%D0%BF%D0%BE%D0%B4_%D0%91%D0%B5%D0%BB%D1%8C%D1%87%D0%B8%D1%82%D0%B5._1937-edit.jpg",
            "caption": "Franco Wins Spanish Civil War — Fascism triumphs",
            "provenance": "Spain · 1 April 1939",
            "yearLabel": "1939"
        },
        "summary": "Fascism triumphs",
        "essay": [
            "Republic falls. Hundreds of thousands flee into exile."
        ],
        "keyFigures": [
            "Francisco Franco"
        ],
        "tags": [
            "spain",
            "franco",
            "fascism"
        ]
    },
    {
        "id": "1939-world-war-ii-begins-in-europe",
        "plateNumber": "128",
        "year": 1939,
        "month": 9,
        "day": 1,
        "yearDisplay": "1939",
        "exactDate": "1 September 1939",
        "eraId": "counterrev",
        "region": "Europe",
        "category": "war",
        "importance": "critical",
        "title": "World War II Begins in Europe",
        "subtitle": "Germany invades Poland",
        "location": "Poland",
        "coordinates": [
            21.0122,
            52.2297
        ],
        "coordinatesLabel": "52.23° N, 21.01° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/c/cf/Battle_of_Poland.png",
            "caption": "World War II Begins in Europe — Germany invades Poland",
            "provenance": "Poland · 1 September 1939",
            "yearLabel": "1939"
        },
        "summary": "Germany invades Poland",
        "essay": [
            "Nazi Germany invaded Poland, triggering declarations of war by Britain and France. The conflict would engulf the entire globe and kill an estimated 70-85 million people, fundamentally reshaping the world order."
        ],
        "keyFigures": [
            "Adolf Hitler"
        ],
        "tags": [
            "world-war-ii",
            "poland",
            "invasion",
            "germany"
        ]
    },
    {
        "id": "1940-assassination-of-trotsky",
        "plateNumber": "129",
        "year": 1940,
        "month": 8,
        "day": 20,
        "yearDisplay": "1940",
        "exactDate": "20 August 1940",
        "eraId": "counterrev",
        "region": "Americas & Africa",
        "category": "biography",
        "importance": "critical",
        "title": "Assassination of Trotsky",
        "subtitle": "Killed with an ice axe",
        "location": "Coyoacán, Mexico",
        "coordinates": [
            -99.1621,
            19.3467
        ],
        "coordinatesLabel": "19.35° N, 99.16° W",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Leon_Trotsky_1918_%283x4_rotated_cropped_b%29.jpg/960px-Leon_Trotsky_1918_%283x4_rotated_cropped_b%29.jpg",
            "caption": "Assassination of Trotsky — Killed with an ice axe",
            "provenance": "Coyoacán, Mexico · 20 August 1940",
            "yearLabel": "1940"
        },
        "summary": "Killed with an ice axe",
        "essay": [
            "Ramon Mercader (NKVD) kills Trotsky in Mexico. \"I am sure of the victory of the Fourth International.\""
        ],
        "keyFigures": [
            "Leon Trotsky",
            "Ramon Mercader"
        ],
        "tags": [
            "trotsky",
            "assassination"
        ]
    },
    {
        "id": "1941-germany-invades-soviet-union",
        "plateNumber": "130",
        "year": 1941,
        "month": 6,
        "day": 22,
        "yearDisplay": "1941",
        "exactDate": "22 June 1941",
        "eraId": "counterrev",
        "region": "Russia & USSR",
        "category": "war",
        "importance": "critical",
        "title": "Germany Invades Soviet Union",
        "subtitle": "Operation Barbarossa launched",
        "location": "Soviet Union",
        "coordinates": [
            37.6173,
            55.7558
        ],
        "coordinatesLabel": "55.76° N, 37.62° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Operation_Barbarossa_collage.jpg/960px-Operation_Barbarossa_collage.jpg",
            "caption": "Germany Invades Soviet Union — Operation Barbarossa launched",
            "provenance": "Soviet Union · 22 June 1941",
            "yearLabel": "1941"
        },
        "summary": "Operation Barbarossa launched",
        "essay": [
            "Nazi Germany launched Operation Barbarossa, the largest military invasion in history, attacking the Soviet Union along a 2,900-kilometer front with 3.8 million troops. The invasion would become the decisive theater of World War II."
        ],
        "keyFigures": [
            "Adolf Hitler",
            "Joseph Stalin"
        ],
        "tags": [
            "barbarossa",
            "world-war-ii",
            "eastern-front",
            "soviet-union"
        ]
    },
    {
        "id": "1941-japan-attacks-pearl-harbor",
        "plateNumber": "131",
        "year": 1941,
        "month": 12,
        "day": 7,
        "yearDisplay": "1941",
        "exactDate": "7 December 1941",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "war",
        "importance": "critical",
        "title": "Japan Attacks Pearl Harbor",
        "subtitle": "United States enters World War II",
        "location": "Pearl Harbor, Hawaii",
        "coordinates": [
            -157.95,
            21.3649
        ],
        "coordinatesLabel": "21.36° N, 157.95° W",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Attack_on_Pearl_Harbor_Japanese_planes_view.jpg/960px-Attack_on_Pearl_Harbor_Japanese_planes_view.jpg",
            "caption": "Japan Attacks Pearl Harbor — United States enters World War II",
            "provenance": "Pearl Harbor, Hawaii · 7 December 1941",
            "yearLabel": "1941"
        },
        "summary": "United States enters World War II",
        "essay": [
            "Japan launched a surprise attack on the US naval base at Pearl Harbor, Hawaii, destroying much of the Pacific Fleet. The attack brought the United States into World War II, transforming the conflict into a truly global war."
        ],
        "keyFigures": [],
        "tags": [
            "pearl-harbor",
            "world-war-ii",
            "japan",
            "usa",
            "pacific"
        ]
    },
    {
        "id": "1942-yan-an-rectification-movement",
        "plateNumber": "132",
        "year": 1942,
        "month": 2,
        "day": 1,
        "yearDisplay": "1942",
        "exactDate": "1 February 1942",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "organization",
        "importance": "major",
        "title": "Yan'an Rectification Movement",
        "subtitle": "Ideological campaign within CPC begins",
        "location": "Yan'an, China",
        "coordinates": [
            109.4898,
            36.5853
        ],
        "coordinatesLabel": "36.59° N, 109.49° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/5/55/Group_photo_of_representatives_of_the_Yan%27an_Forum_on_Literature_and_Art.png",
            "caption": "Yan'an Rectification Movement — Ideological campaign within CPC begins",
            "provenance": "Yan'an, China · 1 February 1942",
            "yearLabel": "1942"
        },
        "summary": "Ideological campaign within CPC begins",
        "essay": [
            "Mao Zedong launched the Yan'an Rectification Movement, a mass ideological campaign to consolidate his leadership and establish Mao Zedong Thought as the party's guiding ideology. The movement combined study, criticism, and self-criticism to unify the party around Mao's interpretation of Marxism."
        ],
        "keyFigures": [
            "Mao Zedong"
        ],
        "tags": [
            "yanan",
            "rectification",
            "mao",
            "ideology",
            "cpc"
        ]
    },
    {
        "id": "1943-internationalist-communist-party-of-italy-",
        "plateNumber": "133",
        "year": 1943,
        "month": null,
        "day": null,
        "yearDisplay": "1943",
        "exactDate": "1943",
        "eraId": "counterrev",
        "region": "Europe",
        "category": "organization",
        "importance": "major",
        "title": "Internationalist Communist Party of Italy Founded",
        "subtitle": "PCInt established by Damen and returning exiles",
        "location": "Italy",
        "coordinates": [
            12.4964,
            41.9028
        ],
        "coordinatesLabel": "41.90° N, 12.50° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Onorato_Damen%2C_1925.jpg",
            "caption": "Internationalist Communist Party of Italy Founded — PCInt established by Damen and returning exiles",
            "provenance": "Italy · 1943",
            "yearLabel": "1943"
        },
        "summary": "PCInt established by Damen and returning exiles",
        "essay": [
            "The Internationalist Communist Party of Italy (Partito Comunista Internazionalista) was founded by Onorato Damen, Bruno Maffi, and other returning exiles. The party sought to continue the tradition of the Italian Communist Left outside the Stalinist framework of the dissolved Comintern."
        ],
        "keyFigures": [
            "Onorato Damen",
            "Bruno Maffi"
        ],
        "tags": [
            "pcint",
            "italian-left",
            "damen",
            "left-communism"
        ]
    },
    {
        "id": "1943-communist-international-formally-dissolved",
        "plateNumber": "134",
        "year": 1943,
        "month": 5,
        "day": 22,
        "yearDisplay": "1943",
        "exactDate": "22 May 1943",
        "eraId": "counterrev",
        "region": "Russia & USSR",
        "category": "organization",
        "importance": "critical",
        "title": "Communist International Formally Dissolved",
        "subtitle": "Comintern dissolved by resolution of ECCI",
        "location": "Moscow, Soviet Union",
        "coordinates": [
            37.6173,
            55.7558
        ],
        "coordinatesLabel": "55.76° N, 37.62° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/StalinCropped1943.jpg/960px-StalinCropped1943.jpg",
            "caption": "Communist International Formally Dissolved — Comintern dissolved by resolution of ECCI",
            "provenance": "Moscow, Soviet Union · 22 May 1943",
            "yearLabel": "1943"
        },
        "summary": "Comintern dissolved by resolution of ECCI",
        "essay": [
            "The Communist International was formally dissolved by resolution of the Executive Committee. Stalin proposed the dissolution ostensibly to demonstrate goodwill to the Western Allies and to allow national parties greater freedom of action. The dissolution marked the definitive end of the organizational framework of world revolution established in 1919."
        ],
        "keyFigures": [
            "Joseph Stalin"
        ],
        "tags": [
            "comintern",
            "dissolution",
            "stalin",
            "world-revolution"
        ]
    },
    {
        "id": "1945-seventh-national-congress-of-cpc",
        "plateNumber": "135",
        "year": 1945,
        "month": 4,
        "day": 23,
        "yearDisplay": "1945",
        "exactDate": "23 April 1945",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "organization",
        "importance": "major",
        "title": "Seventh National Congress of CPC",
        "subtitle": "Mao Zedong Thought adopted as party guide",
        "location": "Yan'an, China",
        "coordinates": [
            109.4898,
            36.5853
        ],
        "coordinatesLabel": "36.59° N, 109.49° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/a/a2/7th_National_Congress_of_the_Communist_Party_of_China_1.jpg",
            "caption": "Seventh National Congress of CPC — Mao Zedong Thought adopted as party guide",
            "provenance": "Yan'an, China · 23 April 1945",
            "yearLabel": "1945"
        },
        "summary": "Mao Zedong Thought adopted as party guide",
        "essay": [
            "The Seventh National Congress, held in Yan'an, formally adopted Mao Zedong Thought as the guiding ideology of the Chinese Communist Party alongside Marxism-Leninism. The congress prepared the party for the final confrontation with the Kuomintang."
        ],
        "keyFigures": [
            "Mao Zedong",
            "Liu Shaoqi",
            "Zhou Enlai"
        ],
        "tags": [
            "cpc",
            "seventh-congress",
            "mao-zedong-thought",
            "yanan"
        ]
    },
    {
        "id": "1945-japan-surrenders",
        "plateNumber": "136",
        "year": 1945,
        "month": 8,
        "day": 15,
        "yearDisplay": "1945",
        "exactDate": "15 August 1945",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "war",
        "importance": "critical",
        "title": "Japan Surrenders",
        "subtitle": "World War II ends in Asia",
        "location": "Tokyo, Japan",
        "coordinates": [
            139.6917,
            35.6895
        ],
        "coordinatesLabel": "35.69° N, 139.69° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Mamoru_Shigemitsu_signs_the_Instrument_of_Surrender%2C_officially_ending_the_Second_World_War.jpg/960px-Mamoru_Shigemitsu_signs_the_Instrument_of_Surrender%2C_officially_ending_the_Second_World_War.jpg",
            "caption": "Japan Surrenders — World War II ends in Asia",
            "provenance": "Tokyo, Japan · 15 August 1945",
            "yearLabel": "1945"
        },
        "summary": "World War II ends in Asia",
        "essay": [
            "Emperor Hirohito announced Japan's unconditional surrender following the atomic bombings of Hiroshima and Nagasaki and the Soviet declaration of war against Japan. The end of the war created the conditions for the final phase of the Chinese Civil War."
        ],
        "keyFigures": [
            "Hirohito"
        ],
        "tags": [
            "japan-surrender",
            "world-war-ii",
            "atomic-bomb",
            "pacific"
        ]
    },
    {
        "id": "1945-mao-arrives-in-chongqing-for-negotiations",
        "plateNumber": "137",
        "year": 1945,
        "month": 8,
        "day": 28,
        "yearDisplay": "1945",
        "exactDate": "28 August 1945",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "historical",
        "importance": "major",
        "title": "Mao Arrives in Chongqing for Negotiations",
        "subtitle": "Peace negotiations between CPC and KMT",
        "location": "Chongqing, China",
        "coordinates": [
            106.5516,
            29.563
        ],
        "coordinatesLabel": "29.56° N, 106.55° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/9/95/Shuangshixieding.jpg",
            "caption": "Mao Arrives in Chongqing for Negotiations — Peace negotiations between CPC and KMT",
            "provenance": "Chongqing, China · 28 August 1945",
            "yearLabel": "1945"
        },
        "summary": "Peace negotiations between CPC and KMT",
        "essay": [
            "Mao Zedong flew to Chongqing for peace negotiations with Chiang Kai-shek, their first meeting since the war. Despite signing the \"Double Tenth Agreement\" on October 10, the negotiations failed to prevent the resumption of full-scale civil war."
        ],
        "keyFigures": [
            "Mao Zedong",
            "Chiang Kai-shek"
        ],
        "tags": [
            "chongqing",
            "negotiations",
            "civil-war",
            "china"
        ]
    },
    {
        "id": "1946-full-scale-chinese-civil-war-resumes",
        "plateNumber": "138",
        "year": 1946,
        "month": 6,
        "day": null,
        "yearDisplay": "1946",
        "exactDate": "June 1946",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "war",
        "importance": "major",
        "title": "Full-Scale Chinese Civil War Resumes",
        "subtitle": "CPC and KMT forces clash across China",
        "location": "China",
        "coordinates": [
            114.3054,
            30.5928
        ],
        "coordinatesLabel": "30.59° N, 114.31° E",
        "layoutVariant": "portrait",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/3/3f/Battle_of_Siping03.jpg",
            "caption": "Full-Scale Chinese Civil War Resumes — CPC and KMT forces clash across China",
            "provenance": "China · June 1946",
            "yearLabel": "1946"
        },
        "summary": "CPC and KMT forces clash across China",
        "essay": [
            "Full-scale civil war resumed between the Chinese Communist Party and the Kuomintang after the breakdown of American-mediated ceasefire negotiations. Nationalist forces initially held a significant advantage in manpower and equipment."
        ],
        "keyFigures": [
            "Mao Zedong",
            "Chiang Kai-shek"
        ],
        "tags": [
            "civil-war",
            "china",
            "kuomintang",
            "cpc"
        ]
    },
    {
        "id": "1947-cpc-central-committee-evacuates-yan-an",
        "plateNumber": "139",
        "year": 1947,
        "month": 3,
        "day": null,
        "yearDisplay": "1947",
        "exactDate": "March 1947",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "war",
        "importance": "major",
        "title": "CPC Central Committee Evacuates Yan'an",
        "subtitle": "Mobile headquarters established",
        "location": "Yan'an/Shaanxi, China",
        "coordinates": [
            109.4898,
            36.5853
        ],
        "coordinatesLabel": "36.59° N, 109.49° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/3/3f/Battle_of_Siping03.jpg",
            "caption": "CPC Central Committee Evacuates Yan'an — Mobile headquarters established",
            "provenance": "Yan'an/Shaanxi, China · March 1947",
            "yearLabel": "1947"
        },
        "summary": "Mobile headquarters established",
        "essay": [
            "Facing a major Nationalist offensive, the CPC Central Committee evacuated Yan'an, their base for nearly a decade. Mao established mobile headquarters in the hills of Shaanxi, demonstrating the party's resilience and flexibility."
        ],
        "keyFigures": [
            "Mao Zedong",
            "Zhou Enlai"
        ],
        "tags": [
            "yanan",
            "evacuation",
            "civil-war",
            "china"
        ]
    },
    {
        "id": "1948-three-great-campaigns",
        "plateNumber": "140",
        "year": 1948,
        "month": 9,
        "day": null,
        "yearDisplay": "1948",
        "exactDate": "September 1948",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "war",
        "importance": "critical",
        "title": "Three Great Campaigns",
        "subtitle": "CPC gains control of Manchuria and North China",
        "location": "Manchuria/North China",
        "coordinates": [
            123.4315,
            41.8057
        ],
        "coordinatesLabel": "41.81° N, 123.43° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/3/3f/Battle_of_Siping03.jpg",
            "caption": "Three Great Campaigns — CPC gains control of Manchuria and North China",
            "provenance": "Manchuria/North China · September 1948",
            "yearLabel": "1948"
        },
        "summary": "CPC gains control of Manchuria and North China",
        "essay": [
            "The Liaoshen, Huaihai, and Pingjin campaigns (September 1948 – January 1949) were the decisive battles of the Chinese Civil War. CPC forces destroyed the main Nationalist armies, gaining control of Manchuria, the Yangtze-Huai region, and North China, including Beijing and Tianjin."
        ],
        "keyFigures": [
            "Mao Zedong",
            "Lin Biao",
            "Chen Yi",
            "Deng Xiaoping"
        ],
        "tags": [
            "three-campaigns",
            "liaoshen",
            "huaihai",
            "pingjin",
            "civil-war"
        ]
    },
    {
        "id": "1949-beijing-captured-by-cpc-forces",
        "plateNumber": "141",
        "year": 1949,
        "month": 1,
        "day": 31,
        "yearDisplay": "1949",
        "exactDate": "31 January 1949",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "war",
        "importance": "major",
        "title": "Beijing Captured by CPC Forces",
        "subtitle": "Former imperial capital taken without major battle",
        "location": "Beijing, China",
        "coordinates": [
            116.4074,
            39.9042
        ],
        "coordinatesLabel": "39.90° N, 116.41° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "/assets/events/1949-tiananmen-b.jpg",
            "caption": "Beijing Captured by CPC Forces — Former imperial capital taken without major battle",
            "provenance": "Beijing, China · 31 January 1949",
            "yearLabel": "1949"
        },
        "summary": "Former imperial capital taken without major battle",
        "essay": [
            "CPC forces entered Beijing (then Beiping) with minimal resistance after the peaceful surrender of the Nationalist garrison commander Fu Zuoyi. The capture of the historic capital was a powerful symbolic victory for the communist movement."
        ],
        "keyFigures": [
            "Lin Biao",
            "Fu Zuoyi"
        ],
        "tags": [
            "beijing",
            "capture",
            "civil-war",
            "china"
        ]
    },
    {
        "id": "1949-cpc-forces-cross-the-yangtze",
        "plateNumber": "142",
        "year": 1949,
        "month": 4,
        "day": 21,
        "yearDisplay": "1949",
        "exactDate": "21 April 1949",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "war",
        "importance": "critical",
        "title": "CPC Forces Cross the Yangtze",
        "subtitle": "Nanjing captured; Nationalist capital falls",
        "location": "Nanjing, China",
        "coordinates": [
            118.7969,
            32.0603
        ],
        "coordinatesLabel": "32.06° N, 118.80° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/People%27s_Liberation_Army_occupied_the_presidential_palace_1949.jpg/960px-People%27s_Liberation_Army_occupied_the_presidential_palace_1949.jpg",
            "caption": "CPC Forces Cross the Yangtze — Nanjing captured; Nationalist capital falls",
            "provenance": "Nanjing, China · 21 April 1949",
            "yearLabel": "1949"
        },
        "summary": "Nanjing captured; Nationalist capital falls",
        "essay": [
            "CPC forces crossed the Yangtze River along a broad front, breaking through the Nationalist defensive line. Nanjing, the Nationalist capital, was captured on April 23. The crossing of the Yangtze marked the effective end of Nationalist resistance on the mainland."
        ],
        "keyFigures": [
            "Mao Zedong"
        ],
        "tags": [
            "yangtze-crossing",
            "nanjing",
            "civil-war",
            "china"
        ]
    },
    {
        "id": "1949-chinese-people-s-political-consultative-co",
        "plateNumber": "143",
        "year": 1949,
        "month": 9,
        "day": 21,
        "yearDisplay": "1949",
        "exactDate": "21 September 1949",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "organization",
        "importance": "major",
        "title": "Chinese People's Political Consultative Conference",
        "subtitle": "New state framework established",
        "location": "Beijing, China",
        "coordinates": [
            116.4074,
            39.9042
        ],
        "coordinatesLabel": "39.90° N, 116.41° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/9/96/Premier_Chou_En-Lai_in_the_Great_Hall_of_the_People%27s_Banquet_Hall_-_DPLA_-_a40021a8100507bc7a244420481bf488.jpg",
            "caption": "Chinese People's Political Consultative Conference — New state framework established",
            "provenance": "Beijing, China · 21 September 1949",
            "yearLabel": "1949"
        },
        "summary": "New state framework established",
        "essay": [
            "The CPPCC convened in Beijing with delegates from the CPC, democratic parties, mass organizations, and independent figures. The conference adopted the Common Programme as a provisional constitution and established the political framework for the People's Republic."
        ],
        "keyFigures": [
            "Mao Zedong",
            "Zhou Enlai"
        ],
        "tags": [
            "cppcc",
            "china",
            "common-programme",
            "prc"
        ]
    },
    {
        "id": "1949-chinese-revolution",
        "plateNumber": "144",
        "year": 1949,
        "month": 10,
        "day": 1,
        "yearDisplay": "1949",
        "exactDate": "1 October 1949",
        "eraId": "counterrev",
        "region": "East & SE Asia",
        "category": "revolution",
        "importance": "critical",
        "title": "Chinese Revolution",
        "subtitle": "Mao proclaims the People's Republic",
        "location": "Beijing, China",
        "coordinates": [
            116.4074,
            39.9042
        ],
        "coordinatesLabel": "39.90° N, 116.41° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "/assets/events/1949-prc-proclamation.jpg",
            "caption": "Chinese Revolution — Mao proclaims the People's Republic",
            "provenance": "Beijing, China · 1 October 1949",
            "yearLabel": "1949"
        },
        "summary": "Mao proclaims the People's Republic",
        "essay": [
            "\"The Chinese people have stood up!\" The peasantry surrounds the cities."
        ],
        "keyFigures": [
            "Mao Zedong"
        ],
        "tags": [
            "china",
            "prc",
            "mao"
        ],
        "secondaryPlate": {
            "src": "/assets/events/1949-tiananmen-b.jpg",
            "caption": "Archival companion plate — Chinese Revolution (1949).",
            "provenance": "Public Domain Archive · 1949",
            "yearLabel": "1949"
        }
    },
    {
        "id": "1952-bordiga-s-dialogue-with-stalin",
        "plateNumber": "145",
        "year": 1952,
        "month": null,
        "day": null,
        "yearDisplay": "1952",
        "exactDate": "1952",
        "eraId": "postwar",
        "region": "Europe",
        "category": "publication",
        "importance": "major",
        "title": "Bordiga's Dialogue with Stalin",
        "subtitle": "Proving USSR is capitalist",
        "location": "Italy",
        "coordinates": [
            12.4964,
            41.9028
        ],
        "coordinatesLabel": "41.90° N, 12.50° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/9/99/Amadeo_Bordiga_Russian_Archives_Crop.png",
            "caption": "Bordiga's Dialogue with Stalin — Proving USSR is capitalist",
            "provenance": "Italy · 1952",
            "yearLabel": "1952"
        },
        "summary": "Proving USSR is capitalist",
        "essay": [
            "Bordiga proves USSR is capitalist: wage, money, commodity exchange remain."
        ],
        "keyFigures": [
            "Amadeo Bordiga"
        ],
        "tags": [
            "bordiga",
            "state-capitalism",
            "ussr"
        ]
    },
    {
        "id": "1956-hungarian-revolution",
        "plateNumber": "146",
        "year": 1956,
        "month": 10,
        "day": null,
        "yearDisplay": "1956",
        "exactDate": "October 1956",
        "eraId": "postwar",
        "region": "Europe",
        "category": "revolution",
        "importance": "major",
        "title": "Hungarian Revolution",
        "subtitle": "Workers councils against Soviet bureaucracy",
        "location": "Budapest, Hungary",
        "coordinates": [
            19.0402,
            47.4979
        ],
        "coordinatesLabel": "47.50° N, 19.04° E",
        "layoutVariant": "portrait",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Hungarian_Revolution_of_1956_collage.jpg/960px-Hungarian_Revolution_of_1956_collage.jpg",
            "caption": "Hungarian Revolution — Workers councils against Soviet bureaucracy",
            "provenance": "Budapest, Hungary · October 1956",
            "yearLabel": "1956"
        },
        "summary": "Workers councils against Soviet bureaucracy",
        "essay": [
            "Workers demand \"Socialism without Russians.\" Crushed by Soviet tanks. 2,500 die."
        ],
        "keyFigures": [
            "Imre Nagy"
        ],
        "tags": [
            "hungary",
            "1956",
            "workers-councils"
        ]
    },
    {
        "id": "1959-cuban-revolution",
        "plateNumber": "147",
        "year": 1959,
        "month": 1,
        "day": 1,
        "yearDisplay": "1959",
        "exactDate": "1 January 1959",
        "eraId": "postwar",
        "region": "Americas & Africa",
        "category": "revolution",
        "importance": "critical",
        "title": "Cuban Revolution",
        "subtitle": "Castro enters Havana",
        "location": "Havana, Cuba",
        "coordinates": [
            -82.3666,
            23.1136
        ],
        "coordinatesLabel": "23.11° N, 82.37° W",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Fidel_Castro_and_his_men_in_the_Sierra_Maestra.jpg/960px-Fidel_Castro_and_his_men_in_the_Sierra_Maestra.jpg",
            "caption": "Cuban Revolution — Castro enters Havana",
            "provenance": "Havana, Cuba · 1 January 1959",
            "yearLabel": "1959"
        },
        "summary": "Castro enters Havana",
        "essay": [
            "26th of July Movement triumphs. Batista flees. Socialism 90 miles from USA."
        ],
        "keyFigures": [
            "Fidel Castro",
            "Che Guevara"
        ],
        "tags": [
            "cuba",
            "revolution",
            "castro"
        ]
    },
    {
        "id": "1961-assassination-of-patrice-lumumba",
        "plateNumber": "148",
        "year": 1961,
        "month": 1,
        "day": 17,
        "yearDisplay": "1961",
        "exactDate": "17 January 1961",
        "eraId": "postwar",
        "region": "Americas & Africa",
        "category": "historical",
        "importance": "major",
        "title": "Assassination of Patrice Lumumba",
        "subtitle": "Hope of African independence murdered",
        "location": "Katanga, Congo",
        "coordinates": [
            27.4794,
            -11.6876
        ],
        "coordinatesLabel": "11.69° S, 27.48° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/PatriceLumumba1960.jpg/960px-PatriceLumumba1960.jpg",
            "caption": "Assassination of Patrice Lumumba — Hope of African independence murdered",
            "provenance": "Katanga, Congo · 17 January 1961",
            "yearLabel": "1961"
        },
        "summary": "Hope of African independence murdered",
        "essay": [
            "CIA and Belgium eliminate Congo's democratically elected leader."
        ],
        "keyFigures": [
            "Patrice Lumumba"
        ],
        "tags": [
            "lumumba",
            "congo",
            "cia",
            "africa"
        ]
    },
    {
        "id": "1966-cultural-revolution-begins",
        "plateNumber": "149",
        "year": 1966,
        "month": null,
        "day": null,
        "yearDisplay": "1966",
        "exactDate": "1966",
        "eraId": "postwar",
        "region": "East & SE Asia",
        "category": "historical",
        "importance": "major",
        "title": "Cultural Revolution Begins",
        "subtitle": "Mao mobilizes Red Guards",
        "location": "China",
        "coordinates": [
            114.3054,
            30.5928
        ],
        "coordinatesLabel": "30.59° N, 114.31° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/0/0f/Little_Red_Book_First_Edition_English_Scan.png",
            "caption": "Cultural Revolution Begins — Mao mobilizes Red Guards",
            "provenance": "China · 1966",
            "yearLabel": "1966"
        },
        "summary": "Mao mobilizes Red Guards",
        "essay": [
            "\"Bombard the Headquarters!\" Chaotic attempt to purge rivals. \"To rebel is justified!\""
        ],
        "keyFigures": [
            "Mao Zedong"
        ],
        "tags": [
            "cultural-revolution",
            "red-guards",
            "china"
        ]
    },
    {
        "id": "1968-may-68-in-france",
        "plateNumber": "150",
        "year": 1968,
        "month": 5,
        "day": null,
        "yearDisplay": "1968",
        "exactDate": "May 1968",
        "eraId": "postwar",
        "region": "Europe",
        "category": "revolution",
        "importance": "major",
        "title": "May '68 in France",
        "subtitle": "10 million workers on general strike",
        "location": "Paris, France",
        "coordinates": [
            2.3522,
            48.8566
        ],
        "coordinatesLabel": "48.86° N, 2.35° E",
        "layoutVariant": "portrait",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/11-12.06.68_Mai_68._Nuit_d%27%C3%A9meutes._Manif._Barricades.D%C3%A9g%C3%A2ts_%281968%29_-_53Fi1037.jpg/960px-11-12.06.68_Mai_68._Nuit_d%27%C3%A9meutes._Manif._Barricades.D%C3%A9g%C3%A2ts_%281968%29_-_53Fi1037.jpg",
            "caption": "May '68 in France — 10 million workers on general strike",
            "provenance": "Paris, France · May 1968",
            "yearLabel": "1968"
        },
        "summary": "10 million workers on general strike",
        "essay": [
            "\"Be realistic, demand the impossible!\" PCF helps de-escalate strike to save Gaullist state."
        ],
        "keyFigures": [
            "Daniel Cohn-Bendit"
        ],
        "tags": [
            "may-68",
            "france",
            "general-strike"
        ]
    },
    {
        "id": "1975-fall-of-saigon",
        "plateNumber": "151",
        "year": 1975,
        "month": 4,
        "day": 30,
        "yearDisplay": "1975",
        "exactDate": "30 April 1975",
        "eraId": "postwar",
        "region": "East & SE Asia",
        "category": "historical",
        "importance": "major",
        "title": "Fall of Saigon",
        "subtitle": "US imperialism defeated",
        "location": "Saigon, Vietnam",
        "coordinates": [
            106.6297,
            10.8231
        ],
        "coordinatesLabel": "10.82° N, 106.63° E",
        "layoutVariant": "panoramic",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/d/d9/Helicopter_evacuation_of_Saigon_atop_22_Gia_Long_Street.webp",
            "caption": "Fall of Saigon — US imperialism defeated",
            "provenance": "Saigon, Vietnam · 30 April 1975",
            "yearLabel": "1975"
        },
        "summary": "US imperialism defeated",
        "essay": [
            "Vietnam unified. Most powerful military defeated by peasant army."
        ],
        "keyFigures": [
            "Ho Chi Minh"
        ],
        "tags": [
            "vietnam",
            "saigon",
            "anti-imperialism"
        ]
    },
    {
        "id": "1976-cambodian-genocide",
        "plateNumber": "152",
        "year": 1976,
        "month": null,
        "day": null,
        "yearDisplay": "1976",
        "exactDate": "1976",
        "eraId": "postwar",
        "region": "East & SE Asia",
        "category": "historical",
        "importance": "major",
        "title": "Cambodian Genocide",
        "subtitle": "Khmer Rouge's Year Zero",
        "location": "Cambodia",
        "coordinates": [
            104.916,
            11.5564
        ],
        "coordinatesLabel": "11.56° N, 104.92° E",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Skulls_from_the_killing_fields.jpg/960px-Skulls_from_the_killing_fields.jpg",
            "caption": "Cambodian Genocide — Khmer Rouge's Year Zero",
            "provenance": "Cambodia · 1976",
            "yearLabel": "1976"
        },
        "summary": "Khmer Rouge's Year Zero",
        "essay": [
            "Pol Pot attempts agrarian utopia by emptying cities. 1.5-2 million die."
        ],
        "keyFigures": [
            "Pol Pot"
        ],
        "tags": [
            "cambodia",
            "khmer-rouge",
            "genocide"
        ]
    },
    {
        "id": "1987-assassination-of-thomas-sankara",
        "plateNumber": "153",
        "year": 1987,
        "month": 10,
        "day": 15,
        "yearDisplay": "1987",
        "exactDate": "15 October 1987",
        "eraId": "postwar",
        "region": "Americas & Africa",
        "category": "biography",
        "importance": "major",
        "title": "Assassination of Thomas Sankara",
        "subtitle": "Africa's Che Guevara murdered",
        "location": "Ouagadougou, Burkina Faso",
        "coordinates": [
            -1.5197,
            12.3714
        ],
        "coordinatesLabel": "12.37° N, 1.52° W",
        "layoutVariant": "editorial",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Thomas_Sankara_in_Harlem_%281984%29.png",
            "caption": "Assassination of Thomas Sankara — Africa's Che Guevara murdered",
            "provenance": "Ouagadougou, Burkina Faso · 15 October 1987",
            "yearLabel": "1987"
        },
        "summary": "Africa's Che Guevara murdered",
        "essay": [
            "Killed by deputy Blaise Compaoré (backed by France). The \"Upright Man\" eliminated."
        ],
        "keyFigures": [
            "Thomas Sankara",
            "Blaise Compaoré"
        ],
        "tags": [
            "sankara",
            "burkina-faso",
            "africa"
        ]
    },
    {
        "id": "1991-dissolution-of-the-ussr",
        "plateNumber": "154",
        "year": 1991,
        "month": 12,
        "day": 26,
        "yearDisplay": "1991",
        "exactDate": "26 December 1991",
        "eraId": "postwar",
        "region": "Russia & USSR",
        "category": "historical",
        "importance": "critical",
        "title": "Dissolution of the USSR",
        "subtitle": "Red flag lowered over Kremlin",
        "location": "Moscow, Russia",
        "coordinates": [
            37.6173,
            55.7558
        ],
        "coordinatesLabel": "55.76° N, 37.62° E",
        "layoutVariant": "monumental",
        "image": {
            "src": "https://upload.wikimedia.org/wikipedia/commons/5/57/RIAN_archive_850809_General_Secretary_of_the_CPSU_CC_M._Gorbachev_%28crop%29.jpg",
            "caption": "Dissolution of the USSR — Red flag lowered over Kremlin",
            "provenance": "Moscow, Russia · 26 December 1991",
            "yearLabel": "1991"
        },
        "summary": "Red flag lowered over Kremlin",
        "essay": [
            "Russian state-capitalist experiment ends. Transitions to private bandit-capitalism."
        ],
        "keyFigures": [
            "Mikhail Gorbachev",
            "Boris Yeltsin"
        ],
        "tags": [
            "ussr",
            "dissolution",
            "cold-war"
        ]
    }
];
