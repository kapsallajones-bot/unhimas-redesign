const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const frenchTranslations = {
  "MINESUP Auth: N° 24-00383/MINESUP/SG/DES/UESUP/SDA/bol · Yaoundé, Cameroon": "Autorisation MINESUP : N° 24-00383/MINESUP/SG/DES/UESUP/SDA/bol · Yaoundé, Cameroun",
  "Bilingual University Institute": "Institut Universitaire Bilingue",
  "Home": "Accueil",
  "Skip to main content": "Passer au contenu principal",
  "Admission": "Admissions",
  "Faculty": "Équipe enseignante",
  "Programs": "Programmes",
  "About Us": "À propos",
  "Campus Tour": "Visite du campus",
  "Blog": "Actualités",
  "Apply Now": "Postuler",
  "Main navigation": "Navigation principale",
  "Open navigation": "Ouvrir le menu",
  "Close navigation": "Fermer le menu",
  "Follow us": "Suivez-nous",
  "Follow UNHIMAS on Facebook": "Suivre UNHIMAS sur Facebook",
  "Follow UNHIMAS on TikTok": "Suivre UNHIMAS sur TikTok",
  "Empowering top-notch professional pacesetters.": "Former des professionnels d’excellence, leaders de demain.",
  "UNHIMAS. All rights reserved.": "UNHIMAS. Tous droits réservés.",
  "Contact the team": "Contacter l’équipe",
  "Get in touch": "Contactez-nous",
  "Admissions desk": "Service des admissions",
  "Explore": "Explorer",
  "Campus tour": "Visite du campus",
  "Contact": "Contact",
  "Yaoundé, Cameroon": "Yaoundé, Cameroun",

  "Learn today. Lead tomorrow.": "Apprenez aujourd’hui. Dirigez demain.",
  "Build a future that moves you forward.": "Bâtissez un avenir qui vous fait avancer.",
  "Find your path at UNHIMAS, a bilingual university institute in Yaoundé built around practical learning, flexible schedules, and the careers you want.": "Trouvez votre voie à l’UNHIMAS, un institut universitaire bilingue à Yaoundé axé sur la pratique, des horaires flexibles et les carrières qui vous inspirent.",
  "Start your application": "Commencer votre candidature",
  "Explore programs": "Découvrir les programmes",
  "Study your way": "Étudiez à votre rythme",
  "On campus or online": "Sur le campus ou en ligne",
  "Flexible schedules": "Horaires flexibles",
  "Morning or evening": "Le matin ou le soir",
  "Learning in": "Étudier en",
  "English & French": "anglais et français",
  "Find your direction": "Trouvez votre voie",
  "Education with room to grow": "Une formation pour grandir",
  "Explore flexible pathways designed to turn your ambition into practical expertise.": "Découvrez des parcours flexibles qui transforment votre ambition en compétences concrètes.",
  "01 · Academics": "01 · Formation",
  "Programs for your goals": "Des programmes adaptés à vos objectifs",
  "Choose from business, technology, engineering, and hospitality pathways across multiple degree levels.": "Choisissez parmi des parcours en commerce, technologie, ingénierie et hôtellerie, à plusieurs niveaux de diplôme.",
  "Browse programs": "Voir les programmes",
  "02 · Community": "02 · Communauté",
  "Learn with experienced faculty": "Apprenez avec des enseignants expérimentés",
  "Build your confidence with bilingual educators and industry practitioners who bring learning to life.": "Gagnez en confiance grâce à des enseignants bilingues et des professionnels qui rendent les cours concrets.",
  "Meet our faculty": "Rencontrer l’équipe enseignante",
  "03 · Your next step": "03 · Votre prochaine étape",
  "A clear path to enrollment": "Un parcours d’inscription clair",
  "Get to know the entry requirements, prepare your documents, and choose a schedule that works for you.": "Découvrez les conditions d’admission, préparez vos documents et choisissez un horaire adapté à vos besoins.",
  "A place to make progress": "Un lieu pour progresser",
  "Professional skills. Broader possibilities.": "Des compétences professionnelles. Plus de possibilités.",
  "At UNHIMAS, education is about more than a qualification. It is a foundation for meaningful work, lifelong learning, and opportunities beyond borders.": "À l’UNHIMAS, la formation va au-delà d’un diplôme. Elle ouvre la voie à un travail porteur de sens, à l’apprentissage continu et à des possibilités sans frontières.",
  "Discover UNHIMAS": "Découvrir l’UNHIMAS",
  "Get to know campus": "Découvrez le campus",
  "Explore learning spaces and student life": "Découvrez les espaces d’apprentissage et la vie étudiante",
  "See what’s happening": "Suivez l’actualité",
  "Read campus news and announcements": "Lisez les nouvelles et annonces du campus",
  "Talk to our team": "Échangez avec notre équipe",
  "Get help choosing your next step": "Faites-vous accompagner pour choisir la suite de votre parcours.",
  "Learning in action": "La pratique en action",
  "Put your knowledge to work.": "Mettez vos connaissances en pratique.",
  "See how practical learning brings professional pathways to life across the UNHIMAS community.": "Découvrez comment la formation pratique donne vie aux parcours professionnels au sein de la communauté UNHIMAS.",
  "Explore campus life": "Découvrir la vie du campus",
  "Your future starts here": "Votre avenir commence ici",
  "Ready to take the next step?": "Prêt à passer à l’étape suivante ?",
  "Our admissions team can help you find the right program and schedule.": "Notre équipe des admissions vous aide à trouver le programme et l’horaire qui vous conviennent.",
  "Apply to UNHIMAS": "Postuler à l’UNHIMAS",
  "Campus highlights": "Temps forts du campus",
  "Stories from life at UNHIMAS": "La vie à l’UNHIMAS en images",
  "Catch up on student achievements, learning milestones, and moments from across our campus community.": "Retrouvez les réussites étudiantes, les étapes marquantes de la formation et les moments forts de la communauté du campus.",
  "View all updates": "Voir toutes les actualités",
  "Student feedback": "Avis des étudiants",
  "Learning experiences that leave a mark": "Des expériences d’apprentissage marquantes",
  "These short summaries reflect themes shared in published student feedback.": "Ces résumés présentent les thèmes évoqués dans les avis publiés par les étudiants.",
  "Postgraduate · Civil Engineering": "Troisième cycle · Génie civil",
  "Professional online assessments": "Des examens en ligne encadrés avec professionnalisme",
  "A postgraduate civil engineering student praised the professionalism and close supervision of online examinations.": "Un étudiant de troisième cycle en génie civil a salué le professionnalisme et l’encadrement attentif des examens en ligne.",
  "HND · Hotel Management & Tourism": "HND · Gestion hôtelière et tourisme",
  "Learning through practice": "Apprendre par la pratique",
  "A first-year HND student highlighted how their training uniform reflects their Hotel Management and Tourism studies.": "Un étudiant en première année de HND a expliqué le lien entre sa tenue de formation et ses études en gestion hôtelière et tourisme.",
  "Master’s · Accountancy": "Master · Comptabilité",
  "Milestones built through perseverance": "Des étapes franchies avec persévérance",
  "A master’s graduate in accountancy reflected on the perseverance and commitment behind completing the programme.": "Un diplômé de master en comptabilité a évoqué la persévérance et l’engagement nécessaires pour terminer son parcours.",
  "Stay connected": "Restez informé",
  "Campus news, straight to your inbox.": "Les actualités du campus dans votre boîte mail.",
  "Request email updates about UNHIMAS news, events, and opportunities.": "Recevez par e-mail les actualités, les événements et les possibilités offertes par l’UNHIMAS.",
  "Email address": "Adresse e-mail",
  "Request updates": "Demander les actualités",
  "Your email app will open with a draft. Your request is sent only when you send the email.": "Votre application de messagerie ouvrira un brouillon. Votre demande sera envoyée uniquement lorsque vous enverrez l’e-mail.",

  "Our commitment": "Notre engagement",
  "Why Choose UNHIMAS": "Pourquoi choisir l’UNHIMAS ?",
  "We are committed to maintaining academic and moral excellence, helping learners forge ahead nationally and internationally in their postgraduate endeavors.": "Nous nous engageons à maintenir l’excellence académique et morale afin d’aider les apprenants à progresser au Cameroun comme à l’international dans la suite de leur parcours.",

  "Our Institution": "Notre établissement",
  "About UNHIMAS": "À propos de l’UNHIMAS",
  "Guided by our motto: \"Empowering Top-Notch Professional Pacesetters.\"": "Guidés par notre devise : « Former des professionnels d’excellence, leaders de demain. »",
  "Our Vision": "Notre vision",
  "To form a platform on which academic excellence is bred and professionalism is born, positioning graduates ahead of their peers locally and abroad.": "Créer un cadre où s’épanouissent l’excellence académique et le professionnalisme, afin que nos diplômés se distinguent au Cameroun et à l’international.",
  "Our Goal": "Notre objectif",
  "To equip students with practical skills and innovative abilities to thrive in an ever-evolving educational and professional environment.": "Doter les étudiants de compétences pratiques et d’un esprit d’innovation pour réussir dans un environnement éducatif et professionnel en constante évolution.",
  "International Partnerships": "Partenariats internationaux",
  "Opportunities to continue studies abroad with pre-arranged scholarship, lodging, and part-time employment support where eligible.": "Possibilités de poursuivre des études à l’étranger avec un accompagnement pour les bourses, le logement et un emploi à temps partiel, selon les critères d’admissibilité.",

  "Admissions Office": "Service des admissions",
  "Your next chapter starts here.": "Le prochain chapitre commence ici.",
  "Flexible intake for HND, BTS, Bachelor's, and Master's candidates—with on-site and online options and morning or evening schedules.": "Inscriptions flexibles en HND, BTS, licence et master, en présentiel ou à distance, le matin ou le soir.",
  "Talk to admissions": "Contacter les admissions",
  "Simple steps": "Des étapes simples",
  "How to apply": "Comment postuler",
  "Our admissions team is ready to help you prepare your application.": "Notre équipe des admissions est prête à vous aider à préparer votre candidature.",
  "Step 1": "Étape 1",
  "Check requirements": "Vérifiez les conditions",
  "HND / BTS / Bachelor's:": "HND / BTS / Licence :",
  "GCE A/L, Baccalauréat, or equivalent.": "GCE A/L, baccalauréat ou diplôme équivalent.",
  "Master's:": "Master :",
  "Relevant Bachelor's degree or equivalent.": "Licence dans un domaine pertinent ou diplôme équivalent.",
  "Step 2": "Étape 2",
  "Prepare your documents": "Préparez vos documents",
  "Certified copies of transcripts or certificates, birth certificate, national ID or passport, and passport-size photographs.": "Copies certifiées des relevés de notes ou diplômes, acte de naissance, carte nationale d’identité ou passeport et photos d’identité.",
  "Step 3": "Étape 3",
  "Choose your study schedule": "Choisissez votre rythme d’études",
  "Tell us whether you prefer morning, evening, on-campus, or online study, and our team will guide you through enrollment.": "Indiquez si vous préférez les cours du matin ou du soir, sur le campus ou en ligne ; notre équipe vous guidera pour l’inscription.",
  "Let's get started": "Commençons",
  "Speak with admissions": "Échangez avec les admissions",
  "Send your details to our admissions desk on WhatsApp. We’ll help you confirm your program, entry requirements, and next steps.": "Envoyez vos coordonnées au service des admissions sur WhatsApp. Nous vous aiderons à confirmer votre programme, les conditions d’admission et les prochaines étapes.",
  "Call:": "Téléphone :",
  "Request application guidance": "Demander conseil pour votre candidature",
  "Full name": "Nom complet",
  "Your name": "Votre nom",
  "Phone / WhatsApp": "Téléphone / WhatsApp",
  "Program level or track": "Niveau ou filière",
  "e.g. HND in Accountancy": "ex. HND en comptabilité",
  "Continue on WhatsApp": "Continuer sur WhatsApp",

  "News & Events": "Actualités et événements",
  "Campus Updates": "Actualités du campus",
  "News, student achievements, academic events, and moments from across the UNHIMAS community.": "Actualités, réussites étudiantes, événements académiques et moments forts de la communauté UNHIMAS.",
  "Academic Event · 2025": "Événement académique · 2025",
  "Africa Animal Welfare Conference": "Conférence africaine sur le bien-être animal",
  "UNHIMAS participated in the 9th Africa Animal Welfare Conference in 2025.": "L’UNHIMAS a participé à la 9e Conférence africaine sur le bien-être animal en 2025.",
  "Student Achievement · 2026": "Réussite étudiante · 2026",
  "Start-up Project Winners": "Lauréats du projet de start-up",
  "Meet the winning team from UNHIMAS’s 2026 student start-up project.": "Découvrez l’équipe lauréate du projet étudiant de start-up 2026 de l’UNHIMAS.",
  "Milestone": "Étape importante",
  "Graduation Ceremony": "Cérémonie de remise des diplômes",
  "Celebrating the achievements of UNHIMAS graduates and the next steps in their journeys.": "Célébrons les réussites des diplômés de l’UNHIMAS et les prochaines étapes de leur parcours.",

  "Explore Campus": "Explorer le campus",
  "Campus Tour & Student Life": "Visite du campus et vie étudiante",
  "Explore practical learning, student activities, and the people who make campus life at UNHIMAS.": "Découvrez la formation pratique, les activités étudiantes et les personnes qui font vivre le campus de l’UNHIMAS.",
  "Agriculture": "Agriculture",
  "Learning in the field": "Apprendre sur le terrain",
  "Students apply classroom knowledge through hands-on agricultural practice.": "Les étudiants mettent en pratique leurs connaissances grâce à des activités agricoles concrètes.",
  "Student Life": "Vie étudiante",
  "Learning together": "Apprendre ensemble",
  "Students build confidence and professional skills through shared experiences.": "Les étudiants gagnent en confiance et développent leurs compétences professionnelles grâce à des expériences communes.",
  "Campus Community": "Communauté du campus",
  "A welcoming community": "Une communauté accueillante",
  "Get to know the people and places that shape the UNHIMAS experience.": "Découvrez les personnes et les lieux qui façonnent l’expérience UNHIMAS.",
  "Engineering": "Ingénierie",
  "Real-world practice": "La pratique sur le terrain",
  "Build applied skills through supervised, hands-on engineering activities.": "Développez des compétences concrètes grâce à des activités d’ingénierie pratiques et encadrées.",
  "Work safely as a team": "Travailler en équipe et en sécurité",
  "Students develop practical teamwork and safety habits in the field.": "Sur le terrain, les étudiants développent leur esprit d’équipe et adoptent de bonnes pratiques de sécurité.",
  "Hospitality": "Hôtellerie",
  "Hospitality in practice": "L’hôtellerie en pratique",
  "Prepare for the industry through hands-on hospitality training.": "Préparez-vous aux métiers du secteur grâce à une formation pratique en hôtellerie.",
  "Health Sciences": "Sciences de la santé",
  "Clinical learning": "Apprentissage clinique",
  "Connect academic learning with practical health science experience.": "Mettez en lien les cours théoriques et l’expérience pratique en sciences de la santé.",
  "Technology": "Technologie",
  "Technology labs": "Ateliers technologiques",
  "Practice technical skills in a collaborative computer lab setting.": "Mettez vos compétences techniques en pratique dans un laboratoire informatique collaboratif.",
  "Learn as a cohort": "Apprendre en équipe",
  "Grow alongside classmates as you prepare for a professional career.": "Progressez aux côtés de vos camarades tout en vous préparant à une carrière professionnelle.",
  "Visit UNHIMAS": "Visitez l’UNHIMAS",
  "See campus for yourself.": "Découvrez le campus par vous-même.",
  "Schedule a guided visit through our WhatsApp admissions desk.": "Organisez une visite guidée en contactant notre service des admissions sur WhatsApp.",
  "Plan your visit": "Planifiez votre visite",
  "Book an in-person tour": "Réserver une visite sur place",
  "Contact the team to arrange a time that works for you.": "Contactez l’équipe pour convenir d’un horaire qui vous convient.",
  "Book on WhatsApp": "Réserver sur WhatsApp",

  "Get In Touch": "Prenez contact",
  "Contact UNHIMAS": "Contacter l’UNHIMAS",
  "Reach our admissions and administrative team by phone, email, or WhatsApp.": "Joignez notre équipe des admissions et de l’administration par téléphone, e-mail ou WhatsApp.",
  "Direct Contact Details": "Coordonnées directes",
  "Phone:": "Téléphone :",
  "Email:": "E-mail :",
  "Location:": "Adresse :",
  "Chat on WhatsApp": "Écrire sur WhatsApp",
  "Send a Message": "Envoyer un message",
  "Full Name": "Nom complet",
  "Email or Phone": "E-mail ou téléphone",
  "you@example.com or +237...": "vous@exemple.com ou +237...",
  "Message": "Message",
  "How can we help you?": "Comment pouvons-nous vous aider ?",
  "Send Inquiry": "Envoyer la demande",

  "Academic Leadership": "Direction académique",
  "Faculties & Lecturers": "Facultés et enseignants",
  "Experienced bilingual educators and industry practitioners supervising on-site lectures and proctored online exams.": "Des enseignants bilingues expérimentés et des professionnels encadrent les cours en présentiel ainsi que les examens en ligne supervisés.",
  "School of Business": "École de commerce",
  "Management & Finance": "Gestion et finance",
  "Accounting, Banking, Logistics, Marketing, and Human Resource Management faculty.": "Des enseignants en comptabilité, banque, logistique, marketing et gestion des ressources humaines.",
  "School of Technology": "École des technologies",
  "Computing & Engineering": "Informatique et ingénierie",
  "Software Engineering, Networking, Civil Engineering, and Applied Sciences lecturers.": "Des enseignants en génie logiciel, réseaux, génie civil et sciences appliquées.",
  "School of Hospitality": "École d’hôtellerie",
  "Hands-on hospitality operations, catering, and tourism service mentors.": "Un encadrement pratique en hôtellerie, restauration et services touristiques.",

  "Academic Catalog": "Catalogue des formations",
  "HND, BTS, Bachelor's & Master's": "HND, BTS, licence et master",
  "Filter by degree level to explore UNHIMAS programs available in English and French.": "Filtrez par niveau d’études pour découvrir les formations de l’UNHIMAS proposées en anglais et en français.",
  "All Levels": "Tous les niveaux",
  "HND & BTS": "HND et BTS",
  "Bachelor's": "Licence",
  "Master's": "Master",
  "Accountancy & Banking": "Comptabilité et banque",
  "Practical accounting, auditing, and financial operations.": "Comptabilité pratique, audit et opérations financières.",
  "Hotel Management & Tourism": "Gestion hôtelière et tourisme",
  "Hospitality operations, tourism planning, and practical uniform training.": "Activités hôtelières, planification touristique et formation pratique en tenue professionnelle.",
  "Software Engineering & ICT": "Génie logiciel et TIC",
  "Systems development, databases, networks, and cybersecurity foundations.": "Développement de systèmes, bases de données, réseaux et fondamentaux de la cybersécurité.",
  "Civil & Mechanical Engineering": "Génie civil et mécanique",
  "Applied engineering design, field supervision, and project delivery.": "Conception en ingénierie, supervision sur le terrain et réalisation de projets.",
  "Master's in Accountancy": "Master en comptabilité",
  "Advanced corporate finance, reporting standards, and audit leadership.": "Finance d’entreprise avancée, normes de reporting et direction d’audit.",
  "Postgraduate Civil Engineering": "Génie civil de troisième cycle",
  "Structural analysis, infrastructure management, and research defense.": "Analyse structurelle, gestion des infrastructures et soutenance de recherche.",

  "UNHIMAS — Bilingual University Institute": "UNHIMAS — Institut Universitaire Bilingue",
  "About Us — UNHIMAS": "À propos — UNHIMAS",
  "Admissions — UNHIMAS": "Admissions — UNHIMAS",
  "Blog & Events — UNHIMAS": "Actualités et événements — UNHIMAS",
  "Campus Tour — UNHIMAS": "Visite du campus — UNHIMAS",
  "Contact Us — UNHIMAS": "Contact — UNHIMAS",
  "Faculty — UNHIMAS": "Équipe enseignante — UNHIMAS",
  "Programs — UNHIMAS": "Formations — UNHIMAS",
  "Discover UNHIMAS, a bilingual university institute in Yaounde offering flexible, career-focused programs.": "Découvrez l’UNHIMAS, un institut universitaire bilingue à Yaoundé proposant des formations flexibles axées sur les carrières.",
  "Learn how to apply to UNHIMAS and get in touch with the admissions team.": "Découvrez comment postuler à l’UNHIMAS et contactez l’équipe des admissions.",
  "Learn about UNHIMAS, its vision, goals, and international partnerships.": "Découvrez l’UNHIMAS, sa vision, ses objectifs et ses partenariats internationaux.",
  "Read UNHIMAS campus news, student achievements, and academic events.": "Lisez les actualités du campus de l’UNHIMAS, les réussites étudiantes et les événements académiques.",
  "Explore campus life and practical learning at UNHIMAS.": "Découvrez la vie du campus et la formation pratique à l’UNHIMAS.",
  "Contact UNHIMAS in Yaoundé by phone, email, or WhatsApp.": "Contactez l’UNHIMAS à Yaoundé par téléphone, e-mail ou WhatsApp.",
  "Explore UNHIMAS faculties and the educators who support student learning.": "Découvrez les facultés de l’UNHIMAS et les enseignants qui accompagnent les étudiants.",
  "Explore HND, BTS, bachelor's, and master's programs at UNHIMAS.": "Découvrez les formations HND, BTS, licence et master de l’UNHIMAS.",
  "UNHIMAS students in health and engineering training uniforms outside campus.": "Étudiants de l’UNHIMAS en tenue de formation dans les domaines de la santé et de l’ingénierie, à l’extérieur du campus.",
  "UNHIMAS representative speaking at the 9th Africa Animal Welfare Conference.": "Représentant de l’UNHIMAS intervenant lors de la 9e Conférence africaine sur le bien-être animal.",
  "Student team celebrating at the UNHIMAS Start-up Project 2026 awards.": "Équipe étudiante célébrant sa victoire aux prix du projet de start-up 2026 de l’UNHIMAS.",
  "UNHIMAS graduates in academic dress at a graduation ceremony.": "Diplômés de l’UNHIMAS en tenue universitaire lors d’une cérémonie de remise des diplômes.",
  "UNHIMAS students carrying out practical agricultural work.": "Étudiants de l’UNHIMAS réalisant des travaux agricoles pratiques.",
  "UNHIMAS students in protective uniforms during practical training.": "Étudiants de l’UNHIMAS en tenue de protection pendant une formation pratique.",
  "UNHIMAS community members outside a campus building.": "Membres de la communauté UNHIMAS devant un bâtiment du campus.",
  "Engineering students gaining practical experience at a construction site.": "Étudiants en ingénierie acquérant une expérience pratique sur un chantier.",
  "UNHIMAS engineering students wearing safety equipment.": "Étudiants en ingénierie de l’UNHIMAS portant des équipements de sécurité.",
  "Hospitality students preparing food in their training kitchen.": "Étudiants en hôtellerie préparant des plats dans leur cuisine de formation.",
  "Health science students taking part in a clinical learning activity.": "Étudiants en sciences de la santé participant à une activité d’apprentissage clinique.",
  "Students working at computers during a networking practical.": "Étudiants travaillant sur des ordinateurs pendant un cours pratique de réseautique.",
  "UNHIMAS nursing students gathered in their clinical uniforms.": "Étudiants en soins infirmiers de l’UNHIMAS réunis en tenue clinique.",
  "UNHIMAS students in professional attire outside campus.": "Étudiants de l’UNHIMAS en tenue professionnelle à l’extérieur du campus.",
  "Hospitality students preparing food during practical training.": "Étudiants en hôtellerie préparant des plats pendant une formation pratique.",
  "Engineering students wearing protective equipment during training.": "Étudiants en ingénierie portant des équipements de protection pendant une formation.",
  "Engineering students learning at a construction site.": "Étudiants en ingénierie en formation sur un chantier.",

  "WhatsApp is opening with your details. Send the message there to complete your request.": "WhatsApp va s’ouvrir avec vos coordonnées. Envoyez le message pour finaliser votre demande.",
  "WhatsApp is opening with your inquiry. Send the message there to complete your request.": "WhatsApp va s’ouvrir avec votre demande. Envoyez le message pour la finaliser.",
  "Please review the email draft and send it to request updates.": "Veuillez vérifier le brouillon et l’envoyer pour demander les actualités."
};

const savedLanguage = localStorage.getItem("unhimas-language");
let currentLanguage = savedLanguage === "fr" ? "fr" : "en";
const initialLanguageChoice = savedLanguage === "en" || savedLanguage === "fr";
const originalTextNodes = new WeakMap();
const originalAttributes = new WeakMap();
const translatedAttributes = ["alt", "aria-label", "placeholder", "title"];
const originalTitle = document.title;
const descriptionMeta = document.querySelector('meta[name="description"]');
const originalDescription = descriptionMeta?.content;

const languageDialog = document.createElement("dialog");
languageDialog.className = "language-dialog";
languageDialog.setAttribute("aria-labelledby", "languageDialogTitle");
languageDialog.innerHTML = `
  <div class="language-dialog-card">
    <img class="language-dialog-logo" src="assets/unhimas.jpg" alt="" />
    <p class="language-dialog-kicker">WELCOME / BIENVENUE</p>
    <h2 id="languageDialogTitle">Choose your language<br /><span>Choisissez votre langue</span></h2>
    <p class="language-dialog-copy">Your choice is saved on this device.<br />Votre choix est enregistré sur cet appareil.</p>
    <div class="language-choice-grid">
      <button class="language-choice" type="button" data-language-choice="en" aria-label="Continue in English / Continuer en anglais">
        <span class="language-choice-code">EN</span><span class="language-choice-copy"><strong>English</strong><small>Continue in English</small></span><span class="language-choice-arrow" aria-hidden="true">→</span>
      </button>
      <button class="language-choice" type="button" data-language-choice="fr" aria-label="Continuer en français / Continue in French">
        <span class="language-choice-code">FR</span><span class="language-choice-copy"><strong>Français</strong><small>Continuer en français</small></span><span class="language-choice-arrow" aria-hidden="true">→</span>
      </button>
    </div>
  </div>`;

const languageToggle = document.createElement("div");
languageToggle.className = "language-toggle";
languageToggle.setAttribute("role", "group");
languageToggle.setAttribute("aria-label", "Language / Langue");
languageToggle.innerHTML = `
  <span class="language-toggle-label" aria-hidden="true">LANG / LANGUE</span>
  <button type="button" data-language-choice="en" aria-label="Switch to English / Passer en anglais">EN</button>
  <button type="button" data-language-choice="fr" aria-label="Switch to French / Passer en français">FR</button>`;

document.body.append(languageDialog, languageToggle);

function localizedText(englishText) {
  return currentLanguage === "fr" ? frenchTranslations[englishText] || englishText : englishText;
}

function applyLanguage() {
  document.documentElement.lang = currentLanguage;
  document.title = localizedText(originalTitle);
  if (descriptionMeta && originalDescription) {
    descriptionMeta.content = localizedText(originalDescription);
  }

  const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let textNode;
  while ((textNode = textWalker.nextNode())) {
    if (textNode.parentElement?.closest("[data-translation-key]")) continue;
    if (!originalTextNodes.has(textNode)) {
      originalTextNodes.set(textNode, textNode.nodeValue || "");
    }
    const original = originalTextNodes.get(textNode);
    const trimmed = original.trim();
    if (!trimmed) continue;
    const start = original.indexOf(trimmed);
    textNode.nodeValue = `${original.slice(0, start)}${localizedText(trimmed)}${original.slice(start + trimmed.length)}`;
  }

  document.querySelectorAll("*").forEach((element) => {
    let originals = originalAttributes.get(element);
    if (!originals) {
      originals = new Map();
      originalAttributes.set(element, originals);
    }
    translatedAttributes.forEach((attribute) => {
      const value = element.getAttribute(attribute);
      if (value === null) return;
      if (!originals.has(attribute)) originals.set(attribute, value);
      element.setAttribute(attribute, localizedText(originals.get(attribute)));
    });
  });

  document.querySelectorAll("[data-translation-key]").forEach((element) => {
    element.textContent = localizedText(element.dataset.translationKey || "");
  });

  const navToggleButton = document.getElementById("navToggle");
  if (navToggleButton) {
    const isOpen = navToggleButton.getAttribute("aria-expanded") === "true";
    navToggleButton.setAttribute("aria-label", localizedText(isOpen ? "Close navigation" : "Open navigation"));
  }

  languageToggle.querySelectorAll("[data-language-choice]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.languageChoice === currentLanguage));
  });
}

function selectLanguage(language) {
  currentLanguage = language;
  localStorage.setItem("unhimas-language", language);
  applyLanguage();
  if (languageDialog.open) languageDialog.close();
}

document.querySelectorAll("[data-language-choice]").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.languageChoice === "en" || button.dataset.languageChoice === "fr") {
      selectLanguage(button.dataset.languageChoice);
    }
  });
});

languageDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  selectLanguage("en");
});

applyLanguage();
if (!initialLanguageChoice) {
  languageDialog.showModal();
}

const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", localizedText(isOpen ? "Close navigation" : "Open navigation"));
  });

  navMenu.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", localizedText("Open navigation"));
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("open")) {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", localizedText("Open navigation"));
      navToggle.focus();
    }
  });

  const pathname = window.location.pathname;
  const currentPath = (pathname.endsWith("/") ? `${pathname}index.html` : pathname).replace(/\/+$/, "") || "/";
  navMenu.querySelectorAll("a:not(.btn)").forEach((link) => {
    const linkPath = new URL(link.href, window.location.href).pathname.replace(/\/+$/, "") || "/";
    if (linkPath === currentPath) {
      link.setAttribute("aria-current", "page");
    }
  });
}

const chips = document.querySelectorAll(".chip");
const programCards = document.querySelectorAll("#programsGrid .card");

chips.forEach((chip) => {
  chip.setAttribute("aria-pressed", String(chip.classList.contains("active")));
  chip.addEventListener("click", () => {
    const filter = chip.dataset.filter;
    chips.forEach((item) => {
      const isActive = item === chip;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    programCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.level !== filter;
    });
  });
});

function openWhatsAppMessage(message) {
  const url = `https://wa.me/237675583090?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

const applicationForm = document.getElementById("applicationForm");
applicationForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!(form instanceof HTMLFormElement)) return;

  const values = new FormData(form);
  openWhatsAppMessage(
    currentLanguage === "fr"
      ? `Bonjour, je souhaite être accompagné(e) pour ma candidature à l’UNHIMAS.\nNom : ${values.get("name")}\nTéléphone : ${values.get("phone")}\nProgramme : ${values.get("track")}`
      : `Hello UNHIMAS Admissions, I would like application guidance.\nName: ${values.get("name")}\nPhone: ${values.get("phone")}\nProgram: ${values.get("track")}`
  );

  const message = document.getElementById("applicationMsg");
  if (message) {
    message.dataset.translationKey = "WhatsApp is opening with your details. Send the message there to complete your request.";
    message.textContent = localizedText(message.dataset.translationKey);
  }
});

const contactForm = document.getElementById("contactForm");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!(form instanceof HTMLFormElement)) return;

  const values = new FormData(form);
  openWhatsAppMessage(
    currentLanguage === "fr"
      ? `Bonjour, j’ai une demande de renseignements concernant l’UNHIMAS.\nNom : ${values.get("name")}\nE-mail ou téléphone : ${values.get("contact")}\nMessage : ${values.get("message")}`
      : `Hello UNHIMAS, I have an inquiry.\nName: ${values.get("name")}\nEmail or phone: ${values.get("contact")}\nMessage: ${values.get("message")}`
  );

  const message = document.getElementById("contactMsg");
  if (message) {
    message.dataset.translationKey = "WhatsApp is opening with your inquiry. Send the message there to complete your request.";
    message.textContent = localizedText(message.dataset.translationKey);
  }
  form.reset();
});

const newsletterForm = document.getElementById("newsletterForm");
newsletterForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!(form instanceof HTMLFormElement)) return;

  const values = new FormData(form);
  const email = String(values.get("email") || "");
  const subject = currentLanguage === "fr"
    ? "Demande d’inscription à la newsletter de l’UNHIMAS"
    : "UNHIMAS newsletter subscription request";
  const body = currentLanguage === "fr"
    ? `Bonjour, veuillez m’ajouter à la liste d’actualités par e-mail de l’UNHIMAS.\nAdresse e-mail : ${email}\nMerci de m’indiquer les prochaines étapes.`
    : `Hello, please add me to the UNHIMAS email updates list.\nEmail address: ${email}\nPlease let me know the next steps.`;
  const url = `mailto:uniethmas@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.open(url, "_blank", "noopener,noreferrer");

  const message = document.getElementById("newsletterMsg");
  if (message) {
    message.dataset.translationKey = "Please review the email draft and send it to request updates.";
    message.textContent = localizedText(message.dataset.translationKey);
  }
});
