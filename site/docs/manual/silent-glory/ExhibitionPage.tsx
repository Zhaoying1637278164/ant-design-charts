import React from 'react';
import { Helmet } from 'dumi';
import {
  characters,
  hero,
  intro,
  outro,
  quotes,
  scenes,
  siteMeta,
  themes,
} from './data';
import styles from './styles.module.less';

const ExhibitionPage: React.FC = () => {
  return (
    <main className={styles.page}>
      <Helmet>
        <title>{siteMeta.title}</title>
        <meta name="description" content={siteMeta.description} />
      </Helmet>

      <section className={`${styles.section} ${styles.hero}`}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>数字微展 / 人物信念主题展</p>
          <h1 className={styles.heroTitle}>{hero.title}</h1>
          <p className={styles.heroSubtitle}>{hero.subtitle}</p>
          <div className={styles.heroLead}>
            {hero.lead.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <p className={styles.guide}>
            <span className={styles.guideLine} />
            向下阅读，进入人物群像与精神章节
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.introBox}>
          <p className={styles.eyebrow}>Curatorial Preface</p>
          <h2 className={styles.introHeading}>{intro.heading}</h2>
          {intro.paragraphs.map((paragraph) => (
            <p key={paragraph} className={styles.introText}>
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <p className={styles.eyebrow}>人物群像 / Character Ensemble</p>
        <h2 className={styles.gridTitle}>他们不是符号，而是有代价的人</h2>
        <div className={styles.characters}>
          {characters.map((character) => (
            <article key={character.name} className={styles.card}>
              <header className={styles.cardTitle}>
                <h3 className={styles.cardName}>{character.name}</h3>
                <span className={styles.cardHint}>{character.visualHint}</span>
              </header>
              <div className={styles.tagList}>
                {character.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <p className={styles.cardText}>{character.interpretation}</p>
              <p className={styles.cardLine}>{character.line}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <p className={styles.eyebrow}>情绪章节 / Thematic Emotions</p>
        <h2 className={styles.gridTitle}>沉默、选择与荣耀，不是并列词，而是同一条路</h2>
        <div className={styles.themes}>
          {themes.map((theme) => (
            <article key={theme.title} className={styles.theme}>
              <h3 className={styles.themeTitle}>{theme.title}</h3>
              {theme.lines.map((line) => (
                <p key={line} className={styles.themeLine}>
                  {line}
                </p>
              ))}
              <p className={styles.themeHint}>意象层：{theme.imageHint}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <p className={styles.eyebrow}>意象章节 / Visual Chapters</p>
        <h2 className={styles.gridTitle}>不按集数，不按时间；只按情绪重量</h2>
        <div className={styles.scenes}>
          {scenes.map((scene) => (
            <article key={scene.title} className={styles.scene}>
              <strong className={styles.sceneTitle}>{scene.title}</strong>
              <p className={styles.sceneDesc}>{scene.description}</p>
              <span className={styles.sceneCue}>{scene.cue}</span>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <p className={styles.eyebrow}>观众回应 / Resonance Wall</p>
        <h2 className={styles.gridTitle}>说出一句你认同的沉默</h2>
        <div className={styles.quotes}>
          {quotes.map((quote) => (
            <article key={`${quote.author}-${quote.text}`} className={styles.quote}>
              <p className={styles.quoteText}>“{quote.text}”</p>
              <span className={styles.quoteAuthor}>— {quote.author}</span>
            </article>
          ))}
        </div>
        <div className={styles.responseMock}>
          <label htmlFor="resonance">你的回应（前端示意，不提交到服务端）</label>
          <textarea
            id="resonance"
            placeholder="写下你记住的一句沉默，或一个你认同的选择。"
            maxLength={120}
          />
          <small>此区域为静态交互样式，便于后续接入真实留言系统。</small>
        </div>
      </section>

      <section className={`${styles.section} ${styles.outro}`}>
        <div className={styles.outroInner}>
          <p className={styles.eyebrow}>End Note</p>
          <h2 className={styles.outroLine}>{outro.closingLine}</h2>
          <p className={styles.outroText}>{outro.epilogue}</p>
        </div>
      </section>
    </main>
  );
};

export default ExhibitionPage;
