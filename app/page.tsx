'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Home() {
  const [activeTab, setActiveTab] = useState(0);

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const features = [
    {
      icon: '🏥',
      title: 'Zertifizierte Ärzte',
      description: 'Alle unsere Ärzte sind in Deutschland zugelassen und auf Cannabis-Medizin spezialisiert.'
    },
    {
      icon: '💻',
      title: 'Bequem von zu Hause',
      description: 'Videosprechstunden ohne Wartezeiten - wann und wo es Ihnen passt.'
    },
    {
      icon: '🔒',
      title: 'Sicher & Diskret',
      description: 'DSGVO-konforme Plattform mit höchsten Sicherheitsstandards für Ihre Daten.'
    },
    {
      icon: '⚡',
      title: 'Schnelle Rezeptausstellung',
      description: 'Nach der Konsultation erhalten Sie Ihr Rezept direkt digital oder per Post.'
    },
    {
      icon: '📋',
      title: 'Umfassende Beratung',
      description: 'Individuelle Behandlungspläne und kontinuierliche medizinische Betreuung.'
    },
    {
      icon: '💳',
      title: 'Transparente Preise',
      description: 'Keine versteckten Kosten - klare Preisgestaltung von Anfang an.'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Registrierung',
      description: 'Erstellen Sie Ihr Konto in wenigen Minuten und füllen Sie den medizinischen Fragebogen aus.'
    },
    {
      number: '02',
      title: 'Termin buchen',
      description: 'Wählen Sie einen passenden Termin für Ihre Online-Sprechstunde mit unseren Fachärzten.'
    },
    {
      number: '03',
      title: 'Videokonsultation',
      description: 'Besprechen Sie Ihre Beschwerden vertraulich per Videoanruf mit einem zertifizierten Arzt.'
    },
    {
      number: '04',
      title: 'Rezept erhalten',
      description: 'Ihr Rezept wird digital bereitgestellt oder direkt an Ihre Apotheke gesendet.'
    }
  ];

  const conditions = [
    'Chronische Schmerzen',
    'Migräne & Kopfschmerzen',
    'Schlafstörungen',
    'Angststörungen',
    'ADHS',
    'Multiple Sklerose',
    'Epilepsie',
    'Fibromyalgie',
    'Rheuma',
    'Morbus Crohn',
    'Tourette-Syndrom',
    'PTBS'
  ];

  const testimonials = [
    {
      name: 'Anna M.',
      location: 'Berlin',
      rating: 5,
      text: 'Die Konsultation war professionell und diskret. Endlich habe ich eine Behandlung gefunden, die mir bei meinen chronischen Schmerzen hilft.'
    },
    {
      name: 'Michael K.',
      location: 'München',
      rating: 5,
      text: 'Sehr kompetente Ärzte und ein unkomplizierter Prozess. Ich bin beeindruckt von der Qualität der Betreuung.'
    },
    {
      name: 'Sarah T.',
      location: 'Hamburg',
      rating: 5,
      text: 'Nach Jahren der Schlafstörungen hat mir die Cannabis-Therapie endlich geholfen. Danke für die excellente Beratung!'
    }
  ];

  const faqData = [
    {
      question: 'Ist medizinisches Cannabis in Deutschland legal?',
      answer: 'Ja, seit 2017 können Ärzte in Deutschland medizinisches Cannabis auf Rezept verschreiben. Die Verschreibung erfolgt nach einer medizinischen Indikation und unter bestimmten Voraussetzungen.'
    },
    {
      question: 'Übernimmt die Krankenkasse die Kosten?',
      answer: 'In vielen Fällen übernehmen gesetzliche Krankenkassen die Kosten für medizinisches Cannabis. Wir unterstützen Sie bei der Antragstellung und beraten Sie zu Ihren Möglichkeiten.'
    },
    {
      question: 'Wie läuft eine Videokonsultation ab?',
      answer: 'Nach der Terminbuchung erhalten Sie einen Link zur Videosprechstunde. Der Arzt bespricht mit Ihnen Ihre Symptome, Krankengeschichte und mögliche Behandlungsoptionen. Die Konsultation dauert etwa 15-30 Minuten.'
    },
    {
      question: 'Wie schnell erhalte ich mein Rezept?',
      answer: 'Nach erfolgreicher Konsultation wird Ihr Rezept in der Regel innerhalb von 24 Stunden ausgestellt und kann digital abgerufen oder direkt an Ihre Apotheke gesendet werden.'
    }
  ];

  return (
    <main className="min-h-screen gradient-bg">
      {/* Navigation */}
      <motion.nav
        className="glass-strong fixed top-0 left-0 right-0 z-50 shadow-lg"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <span className="text-4xl">🌿</span>
              <span className="text-2xl font-bold gradient-text">MediCann</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">Vorteile</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">So funktioniert's</a>
              <a href="#conditions" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">Indikationen</a>
              <a href="#testimonials" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">Erfahrungen</a>
              <a href="#faq" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">FAQ</a>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                Anmelden
              </button>
              <button className="bg-gradient-to-r from-primary-600 to-primary-500 text-white px-6 py-3 rounded-full font-semibold hover:shadow-xl transform hover:scale-105 transition-all">
                Termin buchen
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Medizinisches Cannabis
                <span className="gradient-text block">Einfach. Sicher. Legal.</span>
              </h1>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                Deutschlands führende Telemedizin-Plattform für medizinisches Cannabis.
                Zertifizierte Ärzte beraten Sie diskret und professionell von zu Hause aus.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-gradient-to-r from-primary-600 to-primary-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transform hover:scale-105 transition-all">
                  Jetzt Termin buchen
                </button>
                <button className="glass px-8 py-4 rounded-full font-semibold text-lg text-gray-700 hover:shadow-xl transform hover:scale-105 transition-all">
                  Mehr erfahren
                </button>
              </div>
              <div className="mt-12 flex items-center space-x-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600">10.000+</div>
                  <div className="text-gray-600 text-sm">Behandelte Patienten</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600">98%</div>
                  <div className="text-gray-600 text-sm">Zufriedenheit</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600">50+</div>
                  <div className="text-gray-600 text-sm">Fachärzte</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="glass rounded-3xl p-8 shadow-2xl animate-float">
                <div className="bg-gradient-to-br from-primary-100 to-primary-50 rounded-2xl p-8 h-96 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-9xl mb-4">🌿</div>
                    <div className="text-2xl font-bold text-gray-800">Ihre Gesundheit</div>
                    <div className="text-lg text-gray-600">in guten Händen</div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 glass rounded-2xl p-6 shadow-xl">
                <div className="flex items-center space-x-3">
                  <div className="bg-primary-500 rounded-full p-3">
                    <span className="text-2xl">✓</span>
                  </div>
                  <div>
                    <div className="font-bold text-gray-800">TÜV Zertifiziert</div>
                    <div className="text-sm text-gray-600">DSGVO konform</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Warum <span className="gradient-text">MediCann?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Wir bieten Ihnen den einfachsten und sichersten Weg zu Ihrer Cannabis-Therapie
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="glass rounded-2xl p-8 hover:shadow-2xl transition-all transform hover:-translate-y-2"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              So <span className="gradient-text">funktioniert's</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              In nur 4 einfachen Schritten zu Ihrer Cannabis-Therapie
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className="glass rounded-2xl p-8 h-full hover:shadow-2xl transition-all">
                  <div className="text-5xl font-bold gradient-text mb-4">{step.number}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <span className="text-3xl text-primary-400">→</span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mt-12"
          >
            <button className="bg-gradient-to-r from-primary-600 to-primary-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transform hover:scale-105 transition-all">
              Jetzt starten
            </button>
          </motion.div>
        </div>
      </section>

      {/* Conditions Section */}
      <section id="conditions" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Behandelte <span className="gradient-text">Indikationen</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Medizinisches Cannabis kann bei einer Vielzahl von Erkrankungen helfen
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-12"
          >
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {conditions.map((condition, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="bg-white rounded-xl p-4 text-center hover:shadow-lg transition-all transform hover:-translate-y-1"
                >
                  <span className="text-primary-600 font-semibold">{condition}</span>
                </motion.div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <p className="text-gray-600 mb-4">Ihre Erkrankung ist nicht aufgelistet?</p>
              <button className="text-primary-600 font-semibold hover:text-primary-700 transition-colors">
                Kontaktieren Sie uns für eine individuelle Beratung →
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Das sagen unsere <span className="gradient-text">Patienten</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Echte Erfahrungen von echten Menschen
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass rounded-2xl p-8 hover:shadow-2xl transition-all"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-2xl text-yellow-400">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed italic">&ldquo;{testimonial.text}&rdquo;</p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.location}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Häufig gestellte <span className="gradient-text">Fragen</span>
            </h2>
            <p className="text-xl text-gray-600">
              Alle wichtigen Informationen auf einen Blick
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="glass rounded-2xl overflow-hidden hover:shadow-xl transition-all"
              >
                <button
                  onClick={() => setActiveTab(activeTab === index ? -1 : index)}
                  className="w-full px-8 py-6 text-left flex justify-between items-center"
                >
                  <span className="font-bold text-gray-900 text-lg">{faq.question}</span>
                  <span className={`text-2xl text-primary-600 transform transition-transform ${activeTab === index ? 'rotate-45' : ''}`}>
                    +
                  </span>
                </button>
                {activeTab === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-8 pb-6"
                  >
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-strong rounded-3xl p-12 md:p-16 text-center shadow-2xl"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Bereit für Ihre <span className="gradient-text">Cannabis-Therapie?</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Vereinbaren Sie jetzt einen Termin mit einem unserer zertifizierten Fachärzte
              und starten Sie Ihre Behandlung noch heute.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-primary-600 to-primary-500 text-white px-10 py-5 rounded-full font-semibold text-lg hover:shadow-2xl transform hover:scale-105 transition-all">
                Termin buchen
              </button>
              <button className="glass px-10 py-5 rounded-full font-semibold text-lg text-gray-700 hover:shadow-xl transform hover:scale-105 transition-all">
                Kostenlose Beratung
              </button>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <span className="text-primary-600">✓</span>
                <span>Keine Wartezeit</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-primary-600">✓</span>
                <span>100% diskret</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-primary-600">✓</span>
                <span>Zertifizierte Ärzte</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-primary-600">✓</span>
                <span>DSGVO-konform</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="glass-strong py-12 px-4 sm:px-6 lg:px-8 mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-3xl">🌿</span>
                <span className="text-xl font-bold gradient-text">MediCann</span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Deutschlands führende Telemedizin-Plattform für medizinisches Cannabis.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Unternehmen</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-primary-600 transition-colors">Über uns</a></li>
                <li><a href="#" className="hover:text-primary-600 transition-colors">Unsere Ärzte</a></li>
                <li><a href="#" className="hover:text-primary-600 transition-colors">Karriere</a></li>
                <li><a href="#" className="hover:text-primary-600 transition-colors">Presse</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Rechtliches</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-primary-600 transition-colors">Impressum</a></li>
                <li><a href="#" className="hover:text-primary-600 transition-colors">Datenschutz</a></li>
                <li><a href="#" className="hover:text-primary-600 transition-colors">AGB</a></li>
                <li><a href="#" className="hover:text-primary-600 transition-colors">Widerrufsrecht</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Kontakt</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>📧 info@medicann.de</li>
                <li>📞 +49 30 12345678</li>
                <li>📍 Berlin, Deutschland</li>
                <li className="pt-2 flex space-x-3">
                  <a href="#" className="text-2xl hover:text-primary-600 transition-colors">📘</a>
                  <a href="#" className="text-2xl hover:text-primary-600 transition-colors">📸</a>
                  <a href="#" className="text-2xl hover:text-primary-600 transition-colors">🐦</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 text-center text-sm text-gray-600">
            <p>&copy; 2024 MediCann. Alle Rechte vorbehalten. | Medizinisches Cannabis auf Rezept | TÜV zertifiziert</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
