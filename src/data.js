export const initialProjects = [
  {
    id: 'p1',
    name: 'Website Relaunch',
    color: '#378ADD',
    contacts: [
      { id: 'c1', name: 'Laura Meier', role: 'Projektleiterin', type: 'Ich' },
      { id: 'c2', name: 'Jonas Beck', role: 'Lead Developer', type: 'Intern' },
      { id: 'c3', name: 'Sarah Klein', role: 'UX Designerin', type: 'Intern' },
      { id: 'c4', name: 'Marco Stein', role: 'Freelance Texter', type: 'Extern' },
      { id: 'c5', name: 'Lisa Braun', role: 'Stakeholder Marketing', type: 'Intern' },
    ],
    costs: [
      { id: 'k1', category: 'Design & UX', spent: 12000, budget: 18000 },
      { id: 'k2', category: 'Entwicklung', spent: 32000, budget: 40000 },
      { id: 'k3', category: 'Content & Texte', spent: 4500, budget: 5000 },
      { id: 'k4', category: 'Hosting & Infrastruktur', spent: 1800, budget: 3000 },
      { id: 'k5', category: 'Testing & QA', spent: 2200, budget: 6000 },
    ],
    documents: [
      { id: 'd1', name: 'Projektplan_v2.pdf', type: 'pdf', category: 'Planung', author: 'Laura Meier', date: '2026-01-15', size: '2.4 MB' },
      { id: 'd2', name: 'Wireframes_Homepage.pptx', type: 'pptx', category: 'Design', author: 'Sarah Klein', date: '2026-02-03', size: '8.1 MB' },
      { id: 'd3', name: 'Content_Strategie.docx', type: 'docx', category: 'Planung', author: 'Marco Stein', date: '2026-02-20', size: '1.2 MB' },
      { id: 'd4', name: 'Budget_Tracking.xlsx', type: 'xlsx', category: 'Finanzen', author: 'Laura Meier', date: '2026-03-01', size: '540 KB' },
      { id: 'd5', name: 'Assets_Bilder.zip', type: 'zip', category: 'Design', author: 'Sarah Klein', date: '2026-03-10', size: '45.2 MB' },
      { id: 'd6', name: 'SEO_Analyse.pdf', type: 'pdf', category: 'Planung', author: 'Lisa Braun', date: '2026-03-18', size: '3.7 MB' },
    ],
    messages: [
      { id: 'm1', type: 'E-Mail', sender: 'Lisa Braun', subject: 'Freigabe Landing Page', content: 'Hi Laura, die Landing Page sieht super aus. Freigabe von meiner Seite. Bitte noch den CTA-Button anpassen.', date: '2026-06-20', filed: null },
      { id: 'm2', type: 'Teams', sender: 'Jonas Beck', subject: 'API-Anbindung fertig', content: 'Die REST-API für das Kontaktformular ist deployed. Bitte Frontend-Integration starten.', date: '2026-06-22', filed: null },
      { id: 'm3', type: 'E-Mail', sender: 'Marco Stein', subject: 'Texte Über-uns-Seite', content: 'Anbei die finalen Texte für die Über-uns-Seite. Bitte um Feedback bis Freitag.', date: '2026-06-23', filed: null },
      { id: 'm4', type: 'Telefonat', sender: 'Kunde Weber', subject: 'Go-Live Termin bestätigt', content: 'Telefonat mit Hr. Weber: Go-Live am 15.07. bestätigt. Staging-Umgebung muss bis 01.07. stehen.', date: '2026-06-18', filed: 'Entscheidungen' },
      { id: 'm5', type: 'WhatsApp', sender: 'Sarah Klein', subject: 'Icon-Set Vorschlag', content: 'Hey, hab ein tolles Icon-Set gefunden das perfekt zum Design passt. Schick dir den Link gleich per Mail.', date: '2026-06-24', filed: null },
      { id: 'm6', type: 'E-Mail', sender: 'Jonas Beck', subject: 'Performance-Report', content: 'Lighthouse Score ist bei 94. Bilder-Optimierung hat viel gebracht. Details im Anhang.', date: '2026-06-15', filed: 'Zur Information' },
    ],
  },
  {
    id: 'p2',
    name: 'App Launch',
    color: '#639922',
    contacts: [
      { id: 'c6', name: 'Laura Meier', role: 'Projektleiterin', type: 'Ich' },
      { id: 'c7', name: 'Tim Hofmann', role: 'iOS Developer', type: 'Intern' },
      { id: 'c8', name: 'Anna Richter', role: 'Android Developer', type: 'Intern' },
      { id: 'c9', name: 'Extern: Designbüro Kraus', role: 'UI/UX Agentur', type: 'Extern' },
      { id: 'c10', name: 'Felix Wagner', role: 'Product Owner', type: 'Intern' },
    ],
    costs: [
      { id: 'k6', category: 'App Design', spent: 15000, budget: 20000 },
      { id: 'k7', category: 'iOS Entwicklung', spent: 28000, budget: 35000 },
      { id: 'k8', category: 'Android Entwicklung', spent: 25000, budget: 35000 },
      { id: 'k9', category: 'Backend & API', spent: 8000, budget: 12000 },
      { id: 'k10', category: 'App Store & Marketing', spent: 1500, budget: 8000 },
    ],
    documents: [
      { id: 'd7', name: 'App_Konzept_v3.pdf', type: 'pdf', category: 'Planung', author: 'Felix Wagner', date: '2026-01-20', size: '4.1 MB' },
      { id: 'd8', name: 'UI_Screens_Final.pptx', type: 'pptx', category: 'Design', author: 'Designbüro Kraus', date: '2026-03-05', size: '12.3 MB' },
      { id: 'd9', name: 'API_Dokumentation.pdf', type: 'pdf', category: 'Planung', author: 'Tim Hofmann', date: '2026-04-12', size: '1.8 MB' },
      { id: 'd10', name: 'Testprotokoll_Beta.xlsx', type: 'xlsx', category: 'Planung', author: 'Anna Richter', date: '2026-05-20', size: '890 KB' },
      { id: 'd11', name: 'Vertrag_Designbuero.pdf', type: 'pdf', category: 'Verträge', author: 'Laura Meier', date: '2026-01-10', size: '320 KB' },
    ],
    messages: [
      { id: 'm7', type: 'E-Mail', sender: 'Felix Wagner', subject: 'Feature-Priorisierung Q3', content: 'Habe die Features für Q3 priorisiert. Push-Notifications und Offline-Modus haben höchste Prio.', date: '2026-06-21', filed: null },
      { id: 'm8', type: 'Teams', sender: 'Tim Hofmann', subject: 'iOS Build fehlgeschlagen', content: 'Der aktuelle Build schlägt auf iOS 16 fehl. Muss das Deployment Target anpassen. Fix kommt heute.', date: '2026-06-23', filed: null },
      { id: 'm9', type: 'E-Mail', sender: 'Designbüro Kraus', subject: 'Rechnung Juni', content: 'Rechnung für UI-Überarbeitung im Juni: 4.500 EUR. Zahlungsziel 30 Tage.', date: '2026-06-24', filed: 'Aufgaben & Anfragen' },
      { id: 'm10', type: 'Telefonat', sender: 'Apple Developer Support', subject: 'App Review Feedback', content: 'App wurde abgelehnt wegen fehlender Datenschutzerklärung im Onboarding. Muss vor Re-Submission ergänzt werden.', date: '2026-06-19', filed: null },
    ],
  },
  {
    id: 'p3',
    name: 'CRM Migration',
    color: '#BA7517',
    contacts: [
      { id: 'c11', name: 'Laura Meier', role: 'Projektleiterin', type: 'Ich' },
      { id: 'c12', name: 'Peter Schulz', role: 'CRM Consultant', type: 'Extern' },
      { id: 'c13', name: 'Marie Fischer', role: 'Datenbank-Admin', type: 'Intern' },
      { id: 'c14', name: 'Extern: DataFlow GmbH', role: 'Migrationspartner', type: 'Extern' },
      { id: 'c15', name: 'Claudia Neumann', role: 'Vertriebsleiterin', type: 'Intern' },
    ],
    costs: [
      { id: 'k11', category: 'Beratung & Konzept', spent: 18000, budget: 20000 },
      { id: 'k12', category: 'Lizenzen CRM', spent: 24000, budget: 25000 },
      { id: 'k13', category: 'Datenmigration', spent: 9000, budget: 15000 },
      { id: 'k14', category: 'Schulungen', spent: 3000, budget: 8000 },
      { id: 'k15', category: 'Anpassungen & Plugins', spent: 7500, budget: 10000 },
    ],
    documents: [
      { id: 'd12', name: 'Migrationsplan.pdf', type: 'pdf', category: 'Planung', author: 'Peter Schulz', date: '2026-02-01', size: '3.2 MB' },
      { id: 'd13', name: 'Datenmodell_Alt_Neu.xlsx', type: 'xlsx', category: 'Planung', author: 'Marie Fischer', date: '2026-02-15', size: '1.5 MB' },
      { id: 'd14', name: 'Schulungsunterlagen.pptx', type: 'pptx', category: 'Schulung', author: 'Peter Schulz', date: '2026-05-01', size: '6.8 MB' },
      { id: 'd15', name: 'Vertrag_DataFlow.pdf', type: 'pdf', category: 'Verträge', author: 'Laura Meier', date: '2026-01-05', size: '450 KB' },
      { id: 'd16', name: 'Testdaten_Export.zip', type: 'zip', category: 'Planung', author: 'Marie Fischer', date: '2026-04-20', size: '28.4 MB' },
    ],
    messages: [
      { id: 'm11', type: 'E-Mail', sender: 'Peter Schulz', subject: 'Datenmapping abgeschlossen', content: 'Das Mapping der Altdaten auf das neue Schema ist fertig. 98% der Felder konnten automatisch zugeordnet werden.', date: '2026-06-22', filed: null },
      { id: 'm12', type: 'Teams', sender: 'Claudia Neumann', subject: 'Feedback Vertriebsteam', content: 'Das Vertriebsteam hat die Testumgebung ausprobiert. Hauptkritik: Suchfunktion zu langsam, Kontakthistorie fehlt.', date: '2026-06-23', filed: null },
      { id: 'm13', type: 'Brief', sender: 'DataFlow GmbH', subject: 'Nachtrag zum Vertrag', content: 'Vertragsergänzung für zusätzliche Migrationstage. Bitte unterschrieben zurücksenden.', date: '2026-06-20', filed: 'Entscheidungen' },
      { id: 'm14', type: 'E-Mail', sender: 'Marie Fischer', subject: 'Backup-Strategie', content: 'Habe die Backup-Strategie für die Migration dokumentiert. Rollback-Plan ist ebenfalls fertig.', date: '2026-06-24', filed: 'Zur Information' },
      { id: 'm15', type: 'WhatsApp', sender: 'Claudia Neumann', subject: 'Schulungstermine', content: 'Können wir die Schulungen auf Juli verschieben? Im Juni ist das Team komplett ausgelastet.', date: '2026-06-25', filed: null },
    ],
  },
];

const today = new Date();
const d = (offset) => {
  const dt = new Date(today);
  dt.setDate(dt.getDate() + offset);
  return dt.toISOString().split('T')[0];
};

export const initialTasks = [
  // Website Relaunch
  { id: 't1', projectId: 'p1', name: 'Homepage Design finalisieren', description: 'Finale Abstimmung des Homepage-Designs mit allen Stakeholdern', assignee: 'Sarah Klein', assigneeType: 'Intern', startDate: d(-14), dueDate: d(-2), status: 'Fertig', priority: 'Hoch', createdDate: d(-20), completedDate: d(-2), archived: false, deleted: false },
  { id: 't2', projectId: 'p1', name: 'Content für Über-uns-Seite', description: 'Texte und Bilder für die Unternehmensseite erstellen und freigeben', assignee: 'Marco Stein', assigneeType: 'Extern', startDate: d(-7), dueDate: d(2), status: 'In Arbeit', priority: 'Mittel', createdDate: d(-10), completedDate: '', archived: false, deleted: false },
  { id: 't3', projectId: 'p1', name: 'Kontaktformular implementieren', description: 'React-Formular mit Validierung und API-Anbindung umsetzen', assignee: 'Jonas Beck', assigneeType: 'Intern', startDate: d(-5), dueDate: d(1), status: 'In Arbeit', priority: 'Hoch', createdDate: d(-8), completedDate: '', archived: false, deleted: false },
  { id: 't4', projectId: 'p1', name: 'SEO-Optimierung durchführen', description: 'Meta-Tags, Structured Data und Sitemap konfigurieren', assignee: 'Laura Meier', assigneeType: 'Ich', startDate: d(0), dueDate: d(5), status: 'Offen', priority: 'Mittel', createdDate: d(-5), completedDate: '', archived: false, deleted: false },
  { id: 't5', projectId: 'p1', name: 'Staging-Umgebung aufsetzen', description: 'CI/CD-Pipeline und Staging-Server für Kundenpräsentation einrichten', assignee: 'Jonas Beck', assigneeType: 'Intern', startDate: d(1), dueDate: d(4), status: 'Offen', priority: 'Kritisch', createdDate: d(-3), completedDate: '', archived: false, deleted: false },
  { id: 't6', projectId: 'p1', name: 'Browser-Testing', description: 'Kompatibilitätstests in Chrome, Firefox, Safari und Edge durchführen', assignee: 'Laura Meier', assigneeType: 'Ich', startDate: d(3), dueDate: d(8), status: 'Offen', priority: 'Hoch', createdDate: d(-3), completedDate: '', archived: false, deleted: false },
  { id: 't7', projectId: 'p1', name: 'Performance-Optimierung', description: 'Ladezeiten optimieren: Bildkomprimierung, Lazy Loading, Code Splitting', assignee: 'Jonas Beck', assigneeType: 'Intern', startDate: d(-10), dueDate: d(-3), status: 'Fertig', priority: 'Hoch', createdDate: d(-15), completedDate: d(-3), archived: false, deleted: false },
  { id: 't8', projectId: 'p1', name: 'Datenschutz-Seite erstellen', description: 'DSGVO-konforme Datenschutzerklärung und Cookie-Banner', assignee: 'Marco Stein', assigneeType: 'Extern', startDate: d(2), dueDate: d(7), status: 'Offen', priority: 'Niedrig', createdDate: d(-2), completedDate: '', archived: false, deleted: false },

  // App Launch
  { id: 't9', projectId: 'p2', name: 'Push-Notifications implementieren', description: 'Firebase Cloud Messaging für iOS und Android einrichten', assignee: 'Tim Hofmann', assigneeType: 'Intern', startDate: d(-3), dueDate: d(3), status: 'In Arbeit', priority: 'Kritisch', createdDate: d(-7), completedDate: '', archived: false, deleted: false },
  { id: 't10', projectId: 'p2', name: 'Onboarding-Flow designen', description: 'Willkommens-Screens mit Feature-Highlights für Erstnutzer', assignee: 'Extern: Designbüro Kraus', assigneeType: 'Extern', startDate: d(-5), dueDate: d(0), status: 'Überfällig', priority: 'Hoch', createdDate: d(-10), completedDate: '', archived: false, deleted: false },
  { id: 't11', projectId: 'p2', name: 'Offline-Modus entwickeln', description: 'Lokale Datenhaltung mit Sync-Mechanismus bei Netzwerkverbindung', assignee: 'Anna Richter', assigneeType: 'Intern', startDate: d(0), dueDate: d(10), status: 'Offen', priority: 'Hoch', createdDate: d(-5), completedDate: '', archived: false, deleted: false },
  { id: 't12', projectId: 'p2', name: 'Beta-Test auswerten', description: 'Feedback der Beta-Tester analysieren und priorisieren', assignee: 'Felix Wagner', assigneeType: 'Intern', startDate: d(-8), dueDate: d(-1), status: 'Fertig', priority: 'Mittel', createdDate: d(-12), completedDate: d(-1), archived: false, deleted: false },
  { id: 't13', projectId: 'p2', name: 'App Store Screenshots', description: 'Marketing-Screenshots für App Store und Play Store erstellen', assignee: 'Extern: Designbüro Kraus', assigneeType: 'Extern', startDate: d(5), dueDate: d(12), status: 'Offen', priority: 'Mittel', createdDate: d(-3), completedDate: '', archived: false, deleted: false },
  { id: 't14', projectId: 'p2', name: 'Datenschutz Onboarding ergänzen', description: 'Datenschutzerklärung im Onboarding-Flow ergänzen für App Review', assignee: 'Laura Meier', assigneeType: 'Ich', startDate: d(0), dueDate: d(2), status: 'Offen', priority: 'Kritisch', createdDate: d(-1), completedDate: '', archived: false, deleted: false },
  { id: 't15', projectId: 'p2', name: 'Crash-Reporting einrichten', description: 'Sentry SDK integrieren für automatisches Crash-Reporting', assignee: 'Tim Hofmann', assigneeType: 'Intern', startDate: d(-12), dueDate: d(-6), status: 'Fertig', priority: 'Mittel', createdDate: d(-18), completedDate: d(-6), archived: false, deleted: false },

  // CRM Migration
  { id: 't16', projectId: 'p3', name: 'Datenmapping validieren', description: 'Automatisches Mapping der Altdaten auf neues Schema überprüfen', assignee: 'Peter Schulz', assigneeType: 'Extern', startDate: d(-4), dueDate: d(1), status: 'In Arbeit', priority: 'Kritisch', createdDate: d(-8), completedDate: '', archived: false, deleted: false },
  { id: 't17', projectId: 'p3', name: 'Testmigration durchführen', description: 'Erste vollständige Testmigration mit Produktivdaten-Kopie', assignee: 'Extern: DataFlow GmbH', assigneeType: 'Extern', startDate: d(1), dueDate: d(6), status: 'Offen', priority: 'Kritisch', createdDate: d(-4), completedDate: '', archived: false, deleted: false },
  { id: 't18', projectId: 'p3', name: 'Suchfunktion optimieren', description: 'Elasticsearch-Index für schnelle Kontaktsuche konfigurieren', assignee: 'Marie Fischer', assigneeType: 'Intern', startDate: d(0), dueDate: d(5), status: 'Offen', priority: 'Hoch', createdDate: d(-3), completedDate: '', archived: false, deleted: false },
  { id: 't19', projectId: 'p3', name: 'Kontakthistorie importieren', description: 'E-Mail- und Anrufhistorie aus Altsystem migrieren', assignee: 'Extern: DataFlow GmbH', assigneeType: 'Extern', startDate: d(3), dueDate: d(9), status: 'Offen', priority: 'Hoch', createdDate: d(-3), completedDate: '', archived: false, deleted: false },
  { id: 't20', projectId: 'p3', name: 'Schulungsplan erstellen', description: 'Trainingskonzept und Terminplan für Vertriebsteam aufsetzen', assignee: 'Laura Meier', assigneeType: 'Ich', startDate: d(-2), dueDate: d(3), status: 'In Arbeit', priority: 'Mittel', createdDate: d(-6), completedDate: '', archived: false, deleted: false },
  { id: 't21', projectId: 'p3', name: 'Rollback-Plan testen', description: 'Notfall-Rollback auf Altsystem simulieren und dokumentieren', assignee: 'Marie Fischer', assigneeType: 'Intern', startDate: d(-6), dueDate: d(-1), status: 'Fertig', priority: 'Hoch', createdDate: d(-10), completedDate: d(-1), archived: false, deleted: false },
  { id: 't22', projectId: 'p3', name: 'Vertragsnachtrag prüfen', description: 'Juristisch prüfen und Freigabe für Vertragsnachtrag DataFlow', assignee: 'Laura Meier', assigneeType: 'Ich', startDate: d(0), dueDate: d(2), status: 'Offen', priority: 'Hoch', createdDate: d(-2), completedDate: '', archived: false, deleted: false },
  { id: 't23', projectId: 'p3', name: 'Benutzerrechte konfigurieren', description: 'Rollenkonzept und Zugriffsrechte im neuen CRM einrichten', assignee: 'Peter Schulz', assigneeType: 'Extern', startDate: d(5), dueDate: d(11), status: 'Offen', priority: 'Mittel', createdDate: d(-2), completedDate: '', archived: false, deleted: false },
];
