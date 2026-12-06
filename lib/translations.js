export const LOCALES = ["en", "nl"];
export const DEFAULT_LOCALE = "en";

export const translations = {
  en: {
    nav: {
      howItWorks: "How it works",
      why: "Why Huurbaken",
      faq: "FAQ",
      contact: "Contact",
      cta: "Get a free offer",
    },
    a11y: {
      openMenu: "Open menu",
      closeMenu: "Close menu",
      mainNav: "Main navigation",
      language: "Language",
      skipToContent: "Skip to content",
    },
    hero: {
      badge: "Direct purchase from owners",
      title: "Sell your rented property without the hassle.",
      subtitle:
        "Own a rented home or building? Huurbaken buys it directly from you. No agents, no open viewings, and a clear offer with a timeline you control.",
      ctaPrimary: "Share your property",
      ctaSecondary: "See how it works",
      points: ["No obligation", "No agent fees", "Fully confidential"],
      cardTitle: "Your property",
      cardStatus: "Under review",
      cardRows: [
        { label: "Property type", value: "Apartment building" },
        { label: "Tenancy", value: "Occupied, long-term lease" },
        { label: "Next step", value: "Advisor call" },
      ],
      progressLabel: "Review progress",
      chipTitle: "Written offer to follow",
      chipText: "Typically within 5 working days",
    },
    trust: {
      items: [
        { title: "Direct from owners", text: "We buy straight from you, with no middlemen." },
        { title: "No agent fees", text: "No commissions or brokerage costs taken from your proceeds." },
        { title: "Clear process", text: "You know what happens next and when, from day one." },
        { title: "Discreet, no obligation", text: "Your details stay confidential and there is no commitment." },
      ],
    },
    how: {
      eyebrow: "How it works",
      title: "Three simple steps",
      subtitle:
        "From your first message to a signed agreement, you always know what happens next.",
      steps: [
        {
          title: "Share your details",
          text: "Fill in the short form with your property and contact details. It takes about two minutes.",
        },
        {
          title: "We review and call you",
          text: "A Huurbaken advisor checks your property and contacts you to discuss the details and your goals.",
        },
        {
          title: "Receive a fair offer",
          text: "Accept a transparent offer and we agree on a timeline that suits you, including how existing tenancies are handled.",
        },
      ],
    },
    why: {
      eyebrow: "Why Huurbaken",
      title: "A calm, fair way to sell",
      subtitle:
        "A rented property is more than a transaction. We make selling simple, respectful and predictable.",
      items: [
        {
          title: "Certainty of sale",
          text: "No waiting for viewings or uncertain buyers. We make a firm decision, so you know where you stand.",
        },
        {
          title: "Fair, transparent pricing",
          text: "Our offer is based on the condition of the property, its rental income and the local market, explained in plain language.",
        },
        {
          title: "Tenancies handled with care",
          text: "We take over existing leases respectfully, so you don't have to manage tenant communication alone.",
        },
        {
          title: "Personal support",
          text: "One clear contact person from the first call to signing, so nothing gets lost along the way.",
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Frequently asked questions",
      subtitle: "Can't find your answer here? Send us your details and we'll reply personally.",
      items: [
        {
          q: "Who can sell to Huurbaken?",
          a: "Private owners and small investors of rented homes, apartments and buildings. Not sure your property qualifies? Send us the details and we will let you know.",
        },
        {
          q: "Do I have to pay any fees?",
          a: "No. Huurbaken does not charge owners agent commissions or listing fees. All costs are stated in writing before you sign.",
        },
        {
          q: "What happens to my tenants?",
          a: "Existing tenancy agreements generally transfer to the new owner with the tenants' rights intact. We inform tenants respectfully and in line with applicable tenancy law.",
        },
        {
          q: "How long does the process take?",
          a: "Most owners hear back within two working days, and a written offer typically follows within five working days of our first review. Completion timing is agreed with you.",
        },
        {
          q: "Is my information kept confidential?",
          a: "Yes. We only use your details to contact you about your property. See our privacy policy in the footer for full details.",
        },
      ],
    },
    form: {
      eyebrow: "For property owners",
      title: "Tell us about your property",
      subtitle:
        "Leave your details and a Huurbaken advisor will get in touch. It's free and without obligation.",
      optional: "Optional",
      aside: {
        title: "What happens next?",
        items: [
          "We review your details within two working days.",
          "An advisor calls or emails you to discuss your property.",
          "You receive a written, no-obligation offer.",
        ],
      },
      fields: {
        name: { label: "Full name", placeholder: "Jane de Vries" },
        email: { label: "Email address", placeholder: "you@example.com" },
        phone: { label: "Phone number", placeholder: "+31 6 1234 5678" },
        type: { label: "Property type", placeholder: "Select a type" },
        address: { label: "Property address", placeholder: "Street and house number" },
        postcode: { label: "Postcode and city", placeholder: "1234 AB Amsterdam" },
        units: { label: "Number of rental units", placeholder: "e.g. 4" },
        message: {
          label: "Anything else we should know?",
          placeholder: "Tenancy situation, timing, questions…",
        },
      },
      propertyTypes: {
        apartment: "Apartment",
        house: "Detached or semi-detached house",
        building: "Apartment building",
        commercial: "Mixed-use or commercial",
      },
      consent:
        "I agree that Huurbaken may contact me about my property and that my details are processed as described in the privacy policy.",
      privacy: "We only use your details to contact you about your property.",
      submit: "Send my details",
      submitting: "Sending…",
      submitFailed: "Something went wrong while sending. Please try again.",
      errors: {
        required: "This field is required.",
        name: "Please enter at least 2 characters.",
        email: "Please enter a valid email address.",
        phone: "Please enter a valid phone number.",
        units: "Please enter a whole number of 1 or more.",
        message: "Please keep your message under 1000 characters.",
        consent: "Please agree before sending.",
        submitError: "Please check the form for errors and try again.",
      },
      success: {
        title: "Thank you, we've received your details.",
        text: "A Huurbaken advisor will review your property and contact you within two working days.",
        reset: "Submit another property",
        close: "Close",
      },
    },
    footer: {
      tagline:
        "We buy rented homes and buildings directly from their owners, calmly, fairly and transparently.",
      navHeading: "Navigate",
      legalHeading: "Legal",
      contactHeading: "Contact",
      rights: "Huurbaken GmbH. All rights reserved.",
      contact: {
        email: "info@huurbaken.example",
        phone: "+49 (0) 000 000 0000",
        address: "Musterstraße 1, 00000 Musterstadt, Germany",
      },
    },
  },

  nl: {
    nav: {
      howItWorks: "Hoe het werkt",
      why: "Waarom Huurbaken",
      faq: "Veelgestelde vragen",
      contact: "Contact",
      cta: "Gratis bod aanvragen",
    },
    a11y: {
      openMenu: "Menu openen",
      closeMenu: "Menu sluiten",
      mainNav: "Hoofdnavigatie",
      language: "Taal",
      skipToContent: "Naar de inhoud",
    },
    hero: {
      badge: "Directe aankoop van eigenaren",
      title: "Verkoop uw verhuurde woning zonder gedoe.",
      subtitle:
        "Bent u eigenaar van een verhuurde woning of gebouw? Huurbaken koopt het direct van u. Geen makelaars, geen open huizendagen en een helder bod met een planning die u zelf meebepaalt.",
      ctaPrimary: "Deel uw woning",
      ctaSecondary: "Bekijk hoe het werkt",
      points: ["Vrijblijvend", "Geen makelaarskosten", "Volledig vertrouwelijk"],
      cardTitle: "Uw woning",
      cardStatus: "In beoordeling",
      cardRows: [
        { label: "Woningtype", value: "Appartementengebouw" },
        { label: "Huurcontract", value: "Verhuurd, langlopend contract" },
        { label: "Volgende stap", value: "Gesprek met adviseur" },
      ],
      progressLabel: "Voortgang beoordeling",
      chipTitle: "Schriftelijk bod volgt",
      chipText: "Doorgaans binnen 5 werkdagen",
    },
    trust: {
      items: [
        { title: "Direct van eigenaren", text: "Wij kopen rechtstreeks van u, zonder tussenpersonen." },
        { title: "Geen makelaarskosten", text: "Geen commissie of bemiddelingskosten die van uw opbrengst afgaan." },
        { title: "Heldere procedure", text: "U weet vanaf dag één wat er daarna gebeurt en wanneer." },
        { title: "Discreet, vrijblijvend", text: "Uw gegevens blijven vertrouwelijk en er zijn geen verplichtingen." },
      ],
    },
    how: {
      eyebrow: "Hoe het werkt",
      title: "Drie eenvoudige stappen",
      subtitle:
        "Van uw eerste bericht tot een getekende overeenkomst: u weet altijd wat er daarna gebeurt.",
      steps: [
        {
          title: "Deel uw gegevens",
          text: "Vul het korte formulier in met uw woning- en contactgegevens. Dat duurt ongeveer twee minuten.",
        },
        {
          title: "Wij bekijken en bellen u",
          text: "Een Huurbaken-adviseur bekijkt uw woning en neemt contact op om de details en uw wensen te bespreken.",
        },
        {
          title: "Ontvang een eerlijk bod",
          text: "Accepteer een transparant bod en wij spreken een planning af die bij u past, inclusief hoe we met bestaande huurcontracten omgaan.",
        },
      ],
    },
    why: {
      eyebrow: "Waarom Huurbaken",
      title: "Een rustige, eerlijke manier van verkopen",
      subtitle:
        "Een verhuurde woning is meer dan een transactie. Wij maken verkopen eenvoudig, respectvol en voorspelbaar.",
      items: [
        {
          title: "Zekerheid van verkoop",
          text: "Geen wachten op bezichtigingen of onzekere kopers. Wij nemen een duidelijke beslissing, zodat u weet waar u aan toe bent.",
        },
        {
          title: "Eerlijke, transparante prijs",
          text: "Ons bod is gebaseerd op de staat van de woning, de huuropbrengst en de lokale markt, en wordt in begrijpelijke taal toegelicht.",
        },
        {
          title: "Huurders zorgvuldig begeleid",
          text: "Wij nemen bestaande huurcontracten met zorg over, zodat u de communicatie met huurders niet alleen hoeft te doen.",
        },
        {
          title: "Persoonlijke begeleiding",
          text: "Eén vaste contactpersoon van het eerste gesprek tot de ondertekening, zodat er niets tussen wal en schip raakt.",
        },
      ],
    },
    faq: {
      eyebrow: "Veelgestelde vragen",
      title: "Veelgestelde vragen",
      subtitle:
        "Staat uw antwoord er niet bij? Stuur ons uw gegevens en wij reageren persoonlijk.",
      items: [
        {
          q: "Wie kan aan Huurbaken verkopen?",
          a: "Particuliere eigenaren en kleine beleggers van verhuurde woningen, appartementen en gebouwen. Twijfelt u of uw woning in aanmerking komt? Stuur ons de gegevens, dan laten we het u weten.",
        },
        {
          q: "Moet ik kosten betalen?",
          a: "Nee. Huurbaken rekent eigenaren geen makelaarscommissie of aanmeldkosten. Alle kosten staan vóór ondertekening schriftelijk vermeld.",
        },
        {
          q: "Wat gebeurt er met mijn huurders?",
          a: "Bestaande huurovereenkomsten gaan in de regel met behoud van rechten over op de nieuwe eigenaar. Wij informeren huurders zorgvuldig en volgens het toepasselijke huurrecht.",
        },
        {
          q: "Hoe lang duurt het proces?",
          a: "De meeste eigenaren krijgen binnen twee werkdagen een reactie en doorgaans binnen vijf werkdagen na onze eerste beoordeling een schriftelijk bod. De afrondingstermijn spreken we samen met u af.",
        },
        {
          q: "Worden mijn gegevens vertrouwelijk behandeld?",
          a: "Ja. Wij gebruiken uw gegevens alleen om contact met u op te nemen over uw woning. Lees ons privacybeleid in de footer voor alle details.",
        },
      ],
    },
    form: {
      eyebrow: "Voor eigenaren",
      title: "Vertel ons over uw woning",
      subtitle:
        "Laat uw gegevens achter en een Huurbaken-adviseur neemt contact met u op. Vrijblijvend en zonder kosten.",
      optional: "Optioneel",
      aside: {
        title: "Wat gebeurt er daarna?",
        items: [
          "We beoordelen uw gegevens binnen twee werkdagen.",
          "Een adviseur belt of mailt u om uw woning te bespreken.",
          "U ontvangt een schriftelijk, vrijblijvend bod.",
        ],
      },
      fields: {
        name: { label: "Volledige naam", placeholder: "Jan de Vries" },
        email: { label: "E-mailadres", placeholder: "u@voorbeeld.nl" },
        phone: { label: "Telefoonnummer", placeholder: "+31 6 1234 5678" },
        type: { label: "Type woning", placeholder: "Kies een type" },
        address: { label: "Adres van de woning", placeholder: "Straat en huisnummer" },
        postcode: { label: "Postcode en plaats", placeholder: "1234 AB Amsterdam" },
        units: { label: "Aantal verhuureenheden", placeholder: "bijv. 4" },
        message: {
          label: "Nog iets dat we moeten weten?",
          placeholder: "Huursituatie, timing, vragen…",
        },
      },
      propertyTypes: {
        apartment: "Appartement",
        house: "Vrijstaande of geschakelde woning",
        building: "Appartementengebouw",
        commercial: "Commercieel of gemengd gebruik",
      },
      consent:
        "Ik ga ermee akkoord dat Huurbaken contact met mij opneemt over mijn woning en dat mijn gegevens worden verwerkt zoals beschreven in het privacybeleid.",
      privacy: "Uw gegevens gebruiken we alleen om contact over uw woning op te nemen.",
      submit: "Verstuur mijn gegevens",
      submitting: "Versturen…",
      submitFailed: "Er ging iets mis bij het versturen. Probeer het opnieuw.",
      errors: {
        required: "Dit veld is verplicht.",
        name: "Vul minimaal 2 tekens in.",
        email: "Vul een geldig e-mailadres in.",
        phone: "Vul een geldig telefoonnummer in.",
        units: "Vul een geheel getal van 1 of meer in.",
        message: "Houd uw bericht onder de 1000 tekens.",
        consent: "Ga akkoord voordat u verstuurt.",
      },
      success: {
        title: "Bedankt, we hebben uw gegevens ontvangen.",
        text: "Een Huurbaken-adviseur bekijkt uw woning en neemt binnen twee werkdagen contact met u op.",
        reset: "Nog een woning aanmelden",
        close: "Sluiten",
      },
    },
    footer: {
      tagline:
        "Wij kopen verhuurde woningen en gebouwen rechtstreeks van de eigenaar: rustig, eerlijk en transparant.",
      navHeading: "Navigatie",
      legalHeading: "Juridisch",
      contactHeading: "Neem contact op",
      rights: "Huurbaken GmbH. Alle rechten voorbehouden.",
      links: {
        privacy: "Privacybeleid",
        terms: "Gebruiksvoorwaarden",
        imprint: "Impressum",
        cookies: "Cookie-instellingen",
      },
      contact: {
        email: "info@huurbaken.example",
        phone: "+49 (0) 000 000 0000",
        address: "Musterstraße 1, 00000 Musterstadt, Duitsland",
      },
    },
  },
};