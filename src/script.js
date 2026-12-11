document.addEventListener('DOMContentLoaded', () => {
    // Get the necessary elements
    const menuButton = document.getElementById('menu-button');
    const content = document.getElementById('content');
    const timed_greeting = document.getElementById('timed-greeting');
    const sidebarContainer = document.getElementById('sidebar-container');

   //  const xbutton = document.getElementById('x-button');
    const countries = document.querySelectorAll('.country');
    const titleEl = document.getElementById('country-title');
    const descEl = document.getElementById('country-desc');

    const hour = new Date().getHours();

    if(sidebarContainer){
        fetch('/sidebar.html')
            .then(response => response.text())
            .then(html => {
                sidebarContainer.innerHTML = html;
            })
            .catch(err => console.error('Sidebar not loaded:', err));
    }

    
    // Function to toggle the sidebar
    menuButton.addEventListener('click', () => {
        const sidebar = document.getElementById('sidebar');
        // Toggles the 'active' class on the sidebar
        if(sidebar){
            console.log('sidebar toggled');
            sidebar.classList.toggle('active');
            content.classList.toggle('shifted');
        }
        // Optional: If you want the main content to shift slightly when the menu opens/closes, 
        // you can use the CSS transitions defined above, but for simplicity, 
        // we rely on the CSS margin-left property for the main content shift.
    });

    if(hour >= 19){
        timed_greeting.textContent = "Hey! Good Evening!";
    }
    else if(hour >= 12){
        timed_greeting.textContent = "Hello! Hope you're having a good afternoon!";
    }
    else if (hour >= 8){
        timed_greeting.textContent = "Good Mornin'!";
    }
    else if(hour >= 6){
        timed_greeting.textContent = "G'mormng. Still not quite awake... Regardless,";
    }

    else if(hour == 5){
        timed_greeting.textContent = "ZzZzZz- *nghh* Oh- you're awake already? Alright-"; 
    }
    else {
        timed_greeting.textContent = "Up late, huh? Yeah me too.";
    }

});

    // ok if I don't start making the damn country list I'm never going to get anywhere. Here's the list I got from the place where I downloaded the silly map:
    const countryNames = {
        "AF": "Afghanistan", 
        "AL": "Albania", 
        "DZ": "Algeria", 
        "AI": "Anguilla", 
        "AM": "Armenia", 
        "AW": "Aruba", 
        "AT": "Austria", 
        "BH": "Bahrain", 
        "BD": "Bangladesh", 
        "BB": "Barbados", 
        "BY": "Belarus", 
        "BE": "Belgium", 
        "BZ": "Belize", 
        "BJ": "Benin", 
        "BM": "Bermuda", 
        "BT": "Bhutan", 
        "BO": "Bolivia", 
        "BA": "Bosnia and Herzegovina", 
        "BW": "Botswana", 
        "BR": "Brazil", 
        "VG": "British Virgin Islands", 
        "BN": "Brunei Darussalam", 
        "BG": "Bulgaria", 
        "BF": "Burkina Faso", 
        "BI": "Burundi", 
        "KH": "Cambodia", 
        "CM": "Cameroon", 
        "CF": "Central African Republic", 
        "TD": "Chad", 
        "CO": "Colombia", 
        "CR": "Costa Rica", 
        "HR": "Croatia", 
        "CU": "Cuba", 
        "CW": "Curaçao", 
        "CZ": "Czech Republic", 
        "CI": "Côte d'Ivoire", 
        "KP": "Dem. Rep. Korea", 
        "CD": "Democratic Republic of the Congo", 
        "DJ": "Djibouti", 
        "DM": "Dominica", 
        "DO": "Dominican Republic", 
        "EC": "Ecuador", 
        "EG": "Egypt", 
        "SV": "El Salvador", 
        "GQ": "Equatorial Guinea", 
        "ER": "Eritrea", 
        "EE": "Estonia", 
        "ET": "Ethiopia", 
        "FI": "Finland", 
        "GF": "French Guiana", 
        "GA": "Gabon", 
        "GE": "Georgia", 
        "DE": "Germany", 
        "GH": "Ghana", 
        "GL": "Greenland", 
        "GD": "Grenada", 
        "GU": "Guam", 
        "GT": "Guatemala", 
        "GN": "Guinea", 
        "GW": "Guinea-Bissau", 
        "GY": "Guyana", 
        "HT": "Haiti", 
        "HN": "Honduras", 
        "HU": "Hungary", 
        "IS": "Iceland", 
        "IN": "India", 
        "IR": "Iran", 
        "IQ": "Iraq", 
        "IE": "Ireland", 
        "IL": "Israel", 
        "JM": "Jamaica", 
        "JO": "Jordan", 
        "KZ": "Kazakhstan", 
        "KE": "Kenya", 
        "XK": "Kosovo", 
        "KW": "Kuwait", 
        "KG": "Kyrgyzstan", 
        "LA": "Lao PDR", 
        "LV": "Latvia", 
        "LB": "Lebanon", 
        "LS": "Lesotho", 
        "LR": "Liberia", 
        "LY": "Libya", 
        "LT": "Lithuania", 
        "LU": "Luxembourg", 
        "MK": "Macedonia", 
        "MG": "Madagascar", 
        "MW": "Malawi", 
        "MV": "Maldives", 
        "ML": "Mali", 
        "MH": "Marshall Islands", 
        "MQ": "Martinique", 
        "MR": "Mauritania", 
        "YT": "Mayotte", 
        "MX": "Mexico", 
        "MD": "Moldova", 
        "MN": "Mongolia", 
        "ME": "Montenegro", 
        "MS": "Montserrat", 
        "MA": "Morocco", 
        "MZ": "Mozambique", 
        "MM": "Myanmar", 
        "NA": "Namibia", 
        "NR": "Nauru", 
        "NP": "Nepal", 
        "NL": "Netherlands", 
        "BQBO": "Netherlands", 
        "NI": "Nicaragua", 
        "NE": "Niger", 
        "NG": "Nigeria", 
        "PK": "Pakistan", 
        "PW": "Palau", 
        "PS": "Palestine", 
        "PA": "Panama", 
        "PY": "Paraguay", 
        "PE": "Peru", 
        "PL": "Poland", 
        "PT": "Portugal", 
        "QA": "Qatar", 
        "CG": "Republic of Congo", 
        "KR": "Republic of Korea", 
        "RE": "Reunion", 
        "RO": "Romania", 
        "RW": "Rwanda", 
        "BQSA": "Saba (Netherlands)", 
        "LC": "Saint Lucia", 
        "VC": "Saint Vincent and the Grenadines", 
        "BL": "Saint-Barthélemy", 
        "MF": "Saint-Martin", 
        "SA": "Saudi Arabia", 
        "SN": "Senegal", 
        "RS": "Serbia", 
        "SL": "Sierra Leone", 
        "SX": "Sint Maarten", 
        "SK": "Slovakia", 
        "SI": "Slovenia", 
        "SO": "Somalia", 
        "ZA": "South Africa", 
        "SS": "South Sudan", 
        "ES": "Spain", 
        "LK": "Sri Lanka", 
        "BQSE": "St. Eustatius (Netherlands)", 
        "SD": "Sudan", 
        "SR": "Suriname", 
        "SZ": "Swaziland", 
        "SE": "Sweden", 
        "CH": "Switzerland", 
        "SY": "Syria", 
        "TW": "Taiwan", 
        "TJ": "Tajikistan", 
        "TZ": "Tanzania", 
        "TH": "Thailand", 
        "GM": "The Gambia", 
        "TL": "Timor-Leste", 
        "TG": "Togo", 
        "TN": "Tunisia", 
        "TM": "Turkmenistan", 
        "TV": "Tuvalu", 
        "UG": "Uganda", 
        "UA": "Ukraine", 
        "AE": "United Arab Emirates", 
        "UY": "Uruguay", 
        "UZ": "Uzbekistan", 
        "VE": "Venezuela", 
        "VN": "Vietnam", 
        "EH": "Western Sahara", 
        "YE": "Yemen", 
        "ZM": "Zambia", 
        "ZW": "Zimbabwe",
        "CA": "Canada",
        "US": "United States"
    }

    const languageGroups = {
        spanish : [
           "MX", "ES", "CO", "AR", "PE", "VE", "CL", "EC", "GT", "CU", "BO", "DO", "HN", "PY", "SV", "NI", "CR", "PA", "UY", "GQ"
        ] , 
        english : [
            "United States", "United Kingdom", "Australia", "Canada", "New Zealand", // Multi-island countries (matched by class)
            "IE", "JM", "BZ", "BS", "BB", "GY", "ZA", "SG"
        ] ,
        german : [
            "DE", "BE", "AT", "CH" 
        ],
        french : [
            "France", // Multi-island country (matched by class)
            "BE", "LU", "HT", "GF"
        ],
        gaelic : [
            "fuck"
        ],
        arabic: [
        "SA", "EG", "DZ", "MA", "IQ", "SY", "YE", "TN", "JO", "AE", "LB", "LY", "PS", "KW", "QA", "BH", "MR", "SD", "SO", "DJ"
        ]
    }

    const countryDetails = {
        "United Kingdom": "Scotland is here: Tha beagan Gàidhlig agam, ach chan eil moran. [ENG: Scotland is here: I speak a little bit of Scots Gaelic, though not much.]",
        "Mexico": "De aqui soy. Nací y me crié en el Norte de México, relativamente cerca de la frontera MX-EEUU. [ENG: This is also where I come from. I was born and raised in Northern Mexico, relatively close to the US-MX border.]",
        "Spain": "Además de ser el país de donde proviene el Español, también es un país del cual soy ciudadano. [ENG: Aside from being the country that invented Spanish, I am a citizen of this country.]",
        "United States": "This is where a good portion of my english language influence comes from!",
        "Germany" : "Deutsch ist die sprache, dass ich lerne momentan! [ENG: German is the language that I am currently learning!]",
        "France" : "J'ai appris Français dans le lycée. [ENG: I learned french in High School]"
    };

    // 3. Auto-tag every country in the SVG
    for (const [lang, identifiers] of Object.entries(languageGroups)) {
        identifiers.forEach(identifier => {
            // Check if it matches an ID (like "MX") OR a class name (like "United States")
            const byId = document.getElementById(identifier);
            const byClass = document.querySelectorAll(`svg [class="${identifier}"]`);
            
            const elements = byId ? [byId] : Array.from(byClass);
            const displayName = countryNames[identifier] || identifier;

            elements.forEach(el => {
            el.classList.add('country');
            el.dataset.lang = lang;
            el.dataset.name = displayName;
            });
        });
    }

    const titleEl = document.getElementById('country-title');
    const descEl = document.getElementById('country-desc');

    document.querySelectorAll('.country').forEach(country => {
    const lang = country.dataset.lang;
    const name = country.dataset.name;

    country.addEventListener('mouseenter', () => {
        document.querySelectorAll(`.country[data-lang="${lang}"]`).forEach(mate => {
        mate.classList.add(`highlight-${lang}`);
        });
        
        switch (lang){
            case "spanish":
                titleEl.textContent = `${lang.toUpperCase()} :: Proficiency- Native`;
                descEl.textContent = "El español es mi lengua materna. Tengo 25 años (y contando) hablando Español y puedo mantener una conversación sobre cualquier tema sobre el que tenga conocimiento general.";
                break;
            case "english":
                titleEl.textContent = `${lang.toUpperCase()} :: Proficiency- Fluent`;
                descEl.textContent = "English is my second language. I started learning it in school when I was in pre-school, if my memory serves me right. I always enjoyed reading books (mostly novels) in english and I learned a lot of the language from the internet, so my vocabulary is an odd mix of words and idioms from different countries that I've found I like the best. A lot of it is American English, though.";
                break;
            case "german":
                titleEl.textContent = `${lang.toUpperCase()} :: Proficiency- Elementary`;
                descEl.textContent = "Deutsch ist mein vierten sprache, und ich lerne noch. Ich übe/ lerne bei Duolilngo, aber nicht nur Duolingo. Ich habe 3 apps dass ich benutze, und ich höre NDH gern, also ich lerne ein bisschien vokabular bei musik"
                break;
            case "french":
                titleEl.textContent = `${lang.toUpperCase()} :: Proficiency- Elementary`;
                descEl.textContent = "J'ai appris Français dans le lycée pendant 3 années, mais je me souviens pas beaucoup parce que il y'a plus de 5 années. Je pense que je me souviens trés bien de la grammatique, mais ma vocabulaire est trés mal."
                break;
            case "arabic":
                titleEl.textContent = `${lang.toUpperCase()} :: Proficiency- Lowest`;
                descEl.textContent = "I don't technically speak arabic, but I am trying to learn Modern Standard Arabic. It has not been easy, and I barely know most of the script, let alone any words. I cannot form sentences YET. Maybe this will be updated later!";
                break;
        }
    });

    country.addEventListener('mouseleave', () => {
        document.querySelectorAll(`.country[data-lang="${lang}"]`).forEach(mate => {
        mate.classList.remove(`highlight-${lang}`);
        titleEl.textContent = "Hover over a country to highlight other countries that speak the same Language.";
        descEl.textContent = "Text will appear in that country's language written by me with no translation tools to show my proficiency in the language. Some countries contain aditional information if you click on them!";
        });
    });

    country.addEventListener('click', () => {
        titleEl.textContent = name;
        descEl.textContent = countryDetails[name] || `Primary Language Group: ${lang.charAt(0).toUpperCase() + lang.slice(1)}`;
    });
});

