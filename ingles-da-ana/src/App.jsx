import { useState } from 'react'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <div className="app">
      <header className="header">

  <a href="#inicio" className="logo"
    onClick={() => setMenuOpen(false)}>
    <img src="/logo.png" alt="Inglês da Ana" />
  </a>

  <button
    type="button"
    className={`menu-toggle ${menuOpen ? 'active' : ''}`}
    onClick={() => setMenuOpen(!menuOpen)}
    aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
    aria-expanded={menuOpen}
    aria-controls="main-nav"
  >
    <span></span>
    <span></span>
    <span></span>
  </button>

  <nav
    id="main-nav"
    className={`navbar ${menuOpen ? 'open' : ''}`}
  >
    <a href="#inicio" onClick={() => setMenuOpen(false)}>Início</a>
    <a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre mim</a>
    <a href="#cursos" onClick={() => setMenuOpen(false)}>Cursos</a>
    <a href="#metodologia" onClick={() => setMenuOpen(false)}>Metodologia</a>
    <a href="#depoimentos" onClick={() => setMenuOpen(false)}>Depoimentos</a>
    <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>

    <a
      href="#contato"
      className="btn-primary mobile-cta"
      onClick={() => setMenuOpen(false)}
    >
      Comece agora
    </a>
  </nav>

  <a href="#contato" className="btn-primary desktop-cta">
    Comece agora
  </a>

</header>

      <main>
        <section className="hero" id="inicio">

          <div className="hero-content">
            <span className="hero-tag">
              Inglês para transformar seu futuro
            </span>

            <h1>
              O mundo fala inglês.
              <br />
              <span>Chegou a sua vez.</span>
            </h1>

            <p>
              Aprenda inglês com confiança, naturalidade
              e uma metodologia personalizada para você.
              São mais de 32 anos de experiência
              transformando vidas através do ensino.
            </p>

            <div className="hero-buttons">
              <a href="#contato" className="btn-primary">
                Quero aprender inglês
              </a>

              <a href="#sobre" className="btn-secondary">
                Conheça a Ana
              </a>
            </div>
          </div>

          <div className="hero-visual">

            <div className="circle-outline"></div>
            <div className="circle-background"></div>

            <div className="decorative-lines">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <img
              src="/ana.png"
              alt="Professora Ana"
              className="ana-photo"
            />

            <div className="experience-card">
              <span className="experience-icon">🎓</span>
              <strong>+32 anos</strong>
              <span>de experiência</span>
              <small>no ensino de inglês</small>
            </div>

            <div className="language-card">
              <svg viewBox="0 0 60 60" aria-hidden="true">
                <defs>
                  <clipPath id="flag-circle">
                    <circle cx="30" cy="30" r="30" />
                  </clipPath>
                </defs>

                <g clipPath="url(#flag-circle)">
                  <rect width="60" height="60" fill="white" />

                  {Array.from({ length: 7 }, (_, i) => (
                    <rect
                      key={i}
                      y={i * 9.23}
                      width="60"
                      height="4.62"
                      fill="#d62839"
                    />
                  ))}

                  <rect width="29" height="32" fill="#10254c" />

                  {Array.from({ length: 25 }, (_, i) => (
                    <circle
                      key={i}
                      cx={3 + (i % 5) * 5.5}
                      cy={3 + Math.floor(i / 5) * 6}
                      r="1.2"
                      fill="white"
                    />
                  ))}
                </g>
              </svg>
            </div>

          </div>

          <svg
            className="hero-wave"
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              fill="#e0e7f8"
              d="M0,40 C300,-30 500,120 850,75 C1100,50 1250,90 1440,0 L1440,100 L0,100 Z"
            />
          </svg>
                  
        </section>
        <section className="about" id="sobre">

  <div className="about-image">
    <div className="about-decoration"></div>
    <img src="/ana2.png" alt="Professora Ana" />
  </div>

  <div className="about-content">

    <span className="section-tag">
      CONHEÇA SUA PROFESSORA
    </span>

    <h2>
      Prazer, sou a <span>Teacher Ana!</span>
    </h2>

    <p>
      Há mais de 32 anos, dedico minha carreira
      ao ensino da língua inglesa, ajudando alunos
      a desenvolver confiança e conquistar novas
      oportunidades.
    </p>

    <p>
      Acredito que aprender inglês não precisa ser
      complicado. Minha proposta é tornar o aprendizado
      leve, dinâmico e conectado com situações reais
      do seu dia a dia.
    </p>

    <div className="about-stats">

      <div className="stat">
        <strong>32+</strong>
        <span>Anos de experiência</span>
      </div>

      <div className="stat">
        <strong>8.247+</strong>
        <span>Alunos formados</span>
      </div>

      <div className="stat">
        <strong>Online</strong>
        <span>Aprenda de onde estiver</span>
      </div>

    </div>

    <a href="#cursos" className="btn-primary">
      Conheça meus cursos →
    </a>

  </div>

</section>
      </main>
      <section className="courses" id="cursos">

  <div className="courses-heading">

    <span className="section-tag">
      INVISTA NO SEU FUTURO
    </span>

    <h2>
      Encontre o curso <span>ideal para você.</span>
    </h2>

    <p>
      Cada pessoa tem um objetivo diferente.
      Escolha o caminho que mais combina com você
      e dê o próximo passo no seu inglês.
    </p>

  </div>

  <div className="courses-grid">

    {/* CURSO 1 */}

    <article className="course-card">

      <div className="course-image">
        <img
          src="curso-entrevista.jpg"
          alt="Inglês para entrevistas de emprego"
          loading="lazy"
        />
        <span className="course-category">
          CARREIRA
        </span>
      </div>

      <div className="course-content">

        <h3>Inglês para entrevistas de emprego</h3>

        <p>
          Prepare-se para entrevistas internacionais
          e desenvolva confiança para conquistar
          novas oportunidades profissionais.
        </p>

        <ul className="course-benefits">
          <li>Simulação de entrevistas</li>
          <li>Vocabulário profissional</li>
          <li>Comunicação com confiança</li>
        </ul>

        <a href="#contato" className="course-button">
          Saiba mais <span>→</span>
        </a>

      </div>

    </article>

    {/* CURSO 2 */}

    <article className="course-card">

      <div className="course-image">
        <img
          src="/curso-universitarios.jpg"
          alt="Inglês para universitários"
          loading="lazy"
        />
        <span className="course-category">
          ACADÊMICO
        </span>
      </div>

      <div className="course-content">

        <h3>Inglês para universitários</h3>

        <p>
          Amplie suas possibilidades acadêmicas
          e prepare-se para experiências
          e oportunidades internacionais.
        </p>

        <ul className="course-benefits">
          <li>Vocabulário acadêmico</li>
          <li>Leitura e compreensão</li>
          <li>Preparação para intercâmbios</li>
        </ul>

        <a href="#contato" className="course-button">
          Saiba mais <span>→</span>
        </a>

      </div>

    </article>

    {/* CURSO 3 */}

    <article className="course-card">

      <div className="course-image">
        <img
          src="/curso-fluencia.jpg"
          alt="Inglês do zero à fluência"
          loading="lazy"
        />
        <span className="course-category">
          CURSO COMPLETO
        </span>
      </div>

      <div className="course-content">

        <h3>Inglês do zero à fluência</h3>

        <p>
          Desenvolva seu inglês de forma prática,
          natural e descomplicada, respeitando
          seu ritmo de aprendizado.
        </p>

        <ul className="course-benefits">
          <li>Do básico ao avançado</li>
          <li>Conversação e compreensão</li>
          <li>Inglês para situações reais</li>
        </ul>

        <a href="#contato" className="course-button">
          Saiba mais <span>→</span>
        </a>

      </div>

    </article>

  </div>

</section>
<section className="methodology" id="metodologia">

  {/* FUNDO ANIMADO */}
  <div className="study-background" aria-hidden="true">

    <div className="study-orb orb-one"></div>
    <div className="study-orb orb-two"></div>

    <span className="study-word word-one">Hello!</span>
    <span className="study-word word-two">Let's talk!</span>
    <span className="study-word word-three">ABC</span>
    <span className="study-word word-four">Keep learning!</span>
    <span className="study-word word-five">Dream big.</span>
    <img
  src="/logo.png"
  className="study-logo study-logo-one"
  alt=""
/>

<img
  src="/logo.png"
  className="study-logo study-logo-two"
  alt=""
/>

    <svg
      className="study-book"
      viewBox="0 0 400 300"
      fill="none"
    >
      <path
        d="M200 80 Q120 25 30 65 V230 Q120 195 200 255 Q280 195 370 230 V65 Q280 25 200 80Z"
        stroke="currentColor"
        strokeWidth="3"
      />

      <path
        d="M200 80 V255 M60 105 Q125 80 170 115 M60 140 Q125 115 170 150 M60 175 Q125 150 170 185 M230 115 Q280 80 340 105 M230 150 Q280 115 340 140 M230 185 Q280 150 340 175"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>

    <svg
      className="study-wave"
      viewBox="0 0 1440 300"
      preserveAspectRatio="none"
    >
      <path
        d="M0 150 Q360 0 720 150 T1440 150 V300 H0Z"
        fill="#254c89"
      />
    </svg>

  </div>

  {/* APRESENTAÇÃO */}
  <div className="methodology-inner">

    <div className="methodology-heading">

      <span className="section-tag">
        THE WAY WE LEARN
      </span>

      <h2>
        Mais do que aprender inglês.
        <span> Aprender para a vida.</span>
      </h2>

      <p>
        Cada aluno tem uma história, um objetivo
        e um jeito de aprender. Por isso, sua jornada
        começa com você.
      </p>

    </div>

    {/* JORNADA DE APRENDIZADO */}
    <div className="learning-journey">

      {[
        {
          number: '01',
          english: 'Discover',
          title: 'Conhecemos você',
          description:
            'Entendemos seu nível, seus objetivos e suas dificuldades para construir um aprendizado personalizado.',
          icon: (
            <>
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
            </>
          )
        },
        {
          number: '02',
          english: 'Speak',
          title: 'Começamos a conversar',
          description:
            'Você pratica inglês desde o início, desenvolvendo confiança para se expressar.',
          icon: (
            <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2.5-4A8.5 8.5 0 1 1 21 11.5Z" />
          )
        },
        {
          number: '03',
          english: 'Practice',
          title: 'Levamos para a prática',
          description:
            'Aprendemos com situações reais, como viagens, trabalho e conversas do cotidiano.',
          icon: (
            <>
              <circle cx="12" cy="12" r="9" />
              <ellipse cx="12" cy="12" rx="4" ry="9" />
              <path d="M3 12h18" />
            </>
          )
        },
        {
          number: '04',
          english: 'Grow',
          title: 'Evoluímos juntos',
          description:
            'Acompanhamos seu progresso e trabalhamos seus desafios em cada etapa da jornada.',
          icon: (
            <>
              <path d="M3 3v18h18" />
              <path d="m6 16 5-5 4 3 6-8" />
              <path d="M16 6h5v5" />
            </>
          )
        }
      ].map((step) => (

        <article
          className="journey-step"
          key={step.number}
        >

          <div className="journey-icon">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {step.icon}
            </svg>

            <span>{step.number}</span>

          </div>

          <span className="journey-english">
            {step.english}
          </span>

          <h3>{step.title}</h3>

          <p>{step.description}</p>

        </article>

      ))}

    </div>

    <div className="methodology-cta">

      <p>Every journey begins with a first step.</p>

      <a href="#contato" className="btn-primary">
        Dê seu primeiro passo →
      </a>

    </div>

  </div>

</section>
<section className="testimonials" id="depoimentos">

  <div className="testimonials-heading">
    <span className="section-tag">
      HISTÓRIAS REAIS
    </span>

    <h2>
      Histórias de quem <span>transformou seu inglês.</span>
    </h2>

    <p>
      Conheça as experiências de quem escolheu
      dar o próximo passo no aprendizado de inglês.
    </p>
  </div>

  <div className="testimonials-carousel">

    <button
      className="testimonial-arrow"
      aria-label="Depoimento anterior"
      onClick={() =>
        document.getElementById('testimonial-track')
          .scrollBy({ left: -400, behavior: 'smooth' })
      }
    >
      ‹
    </button>

    <div className="testimonials-track" id="testimonial-track">

      {[1, 2, 3].map((item) => (

        <article className="testimonial-card" key={item}>

          <span className="testimonial-quote">“</span>

          <p className="testimonial-text">
            Espaço reservado para o depoimento real
            de um aluno do Inglês da Ana.
          </p>

          <div className="testimonial-person">

            <div className="testimonial-avatar">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 22v-2a8 8 0 0 1 16 0v2" />
              </svg>
            </div>

            <div>
              <h4>Nome do aluno</h4>
              <span>Curso realizado</span>
            </div>

          </div>

          <small className="testimonial-placeholder">
            Conteúdo demonstrativo
          </small>

        </article>

      ))}

    </div>

    <button
      className="testimonial-arrow"
      aria-label="Próximo depoimento"
      onClick={() =>
        document.getElementById('testimonial-track')
          .scrollBy({ left: 400, behavior: 'smooth' })
      }
    >
      ›
    </button>

  </div>

</section>
<section className="faq" id="faq">

  <div className="faq-heading">

    <span className="section-tag">
      LET'S CLEAR YOUR DOUBTS
    </span>

    <h2>
      Perguntas <span>frequentes.</span>
    </h2>

    <p>
      Tudo o que você precisa saber antes de
      começar sua jornada no inglês.
    </p>

  </div>

  <div className="faq-list">

    {[
      {
        question: 'Preciso saber inglês para começar?',
        answer: 'Não! A proposta é atender alunos de diferentes níveis, inclusive aqueles que estão começando do zero.'
      },
      {
        question: 'Como funcionam as aulas?',
        answer: 'As aulas são planejadas de acordo com o nível, os objetivos e as necessidades de cada aluno.'
      },
      {
        question: 'As aulas são online?',
        answer: 'Entre em contato para conhecer as modalidades disponíveis e escolher a melhor opção para você.'
      },
      {
        question: 'Quanto tempo leva para aprender inglês?',
        answer: 'O tempo de aprendizado varia de acordo com seu nível, sua dedicação, frequência de estudo e objetivos.'
      },
      {
        question: 'Como saber qual curso é ideal para mim?',
        answer: 'Converse com a Teacher Ana para identificar o curso mais adequado ao seu momento e aos seus objetivos.'
      },
      {
        question: 'Como faço para me matricular?',
        answer: 'Entre em contato para receber informações sobre valores, horários, disponibilidade e matrícula.'
      }
    ].map((item, index) => (

      <details
        className="faq-item"
        key={index}
        name="faq-accordion"
      >

        <summary>
          <span>{item.question}</span>
          <span className="faq-icon"></span>
        </summary>

        <div className="faq-answer">
          <p>{item.answer}</p>
        </div>

      </details>

    ))}

  </div>

  <div className="faq-contact">

    <h3>Ainda ficou com alguma dúvida?</h3>

    <p>
      Vamos conversar! Estou aqui para ajudar você.
    </p>

    <a href="#contato" className="btn-primary">
      Fale com a Ana →
    </a>

  </div>

</section>
    </div>
  )
}

export default App