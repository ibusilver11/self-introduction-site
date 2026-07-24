const interests = [
  {
    number: "01",
    title: "好きなこと・興味",
    text: "休日の過ごし方や、最近夢中になっていることを書きます。",
  },
  {
    number: "02",
    title: "得意なこと",
    text: "仕事や趣味で身につけたスキル、得意分野を紹介します。",
  },
  {
    number: "03",
    title: "これからのこと",
    text: "挑戦したいことや、大切にしている目標を書きます。",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="logo" href="#top" aria-label="ページの先頭へ">
          <span aria-hidden="true">◌</span>
          <span>MY PROFILE</span>
        </a>
        <nav aria-label="メインナビゲーション">
          <a href="#about">わたしについて</a>
          <a href="#interests">好きなこと</a>
          <a className="nav-contact" href="#contact">お問い合わせ</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">HELLO, NICE TO MEET YOU!</p>
          <h1>
            はじめまして、
            <br />
            <span>［あなたの名前］</span>です。
          </h1>
          <p className="hero-text">
            ここには、あなたをひとことで表す短い紹介文を入れます。
            <br />
            例：ものづくりと新しい発見が好きです。
          </p>
          <a className="primary-button" href="#about">
            もっと見る <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="portrait-wrap" aria-label="プロフィール写真のスペース">
          <div className="portrait-placeholder">
            <span className="portrait-face" aria-hidden="true">☺</span>
            <span>ここに写真</span>
          </div>
          <span className="spark spark-one" aria-hidden="true">✦</span>
          <span className="spark spark-two" aria-hidden="true">✦</span>
          <span className="circle-decoration" aria-hidden="true" />
        </div>
      </section>

      <section className="about section-shell" id="about">
        <div className="section-heading">
          <p className="section-number">01</p>
          <div>
            <p className="eyebrow">ABOUT ME</p>
            <h2>わたしについて</h2>
          </div>
        </div>
        <div className="about-grid">
          <p className="about-lead">
            自分らしさが伝わる、
            <br />
            短い自己紹介を。
          </p>
          <div className="about-body">
            <p>
              ここには、あなたの経歴や今していること、大切にしていることなどを
              3〜5行ほどで書きます。
            </p>
            <p>
              難しく考えず、友だちに自分を紹介するような言葉で大丈夫です。
              この文章はいつでも自由に書き換えられます。
            </p>
            <dl className="profile-list">
              <div><dt>名前</dt><dd>［あなたの名前］</dd></div>
              <div><dt>活動拠点</dt><dd>［お住まいの地域］</dd></div>
              <div><dt>ひとこと</dt><dd>［大切にしている言葉など］</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="interests section-shell" id="interests">
        <div className="section-heading light-heading">
          <p className="section-number">02</p>
          <div>
            <p className="eyebrow">MY FAVORITES</p>
            <h2>好きなこと・できること</h2>
          </div>
        </div>
        <div className="card-grid">
          {interests.map((item) => (
            <article className="interest-card" key={item.number}>
              <p className="card-number">{item.number}</p>
              <div className="card-icon" aria-hidden="true">
                {item.number === "01" ? "♡" : item.number === "02" ? "◎" : "↗"}
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact section-shell" id="contact">
        <p className="eyebrow">CONTACT</p>
        <h2>お気軽にご連絡ください。</h2>
        <p>
          ご相談やメッセージは、こちらからどうぞ。
          <br />
          下の連絡先をあなたのものに書き換えてください。
        </p>
        <a className="mail-button" href="mailto:your-email@example.com">
          your-email@example.com <span aria-hidden="true">→</span>
        </a>
        <div className="social-links" aria-label="SNSリンク">
          <a href="#" aria-label="Instagramのリンクを設定">Instagram</a>
          <a href="#" aria-label="Xのリンクを設定">X / Twitter</a>
          <a href="#" aria-label="その他のSNSリンクを設定">Other</a>
        </div>
      </section>

      <footer>
        <a className="logo footer-logo" href="#top">
          <span aria-hidden="true">◌</span>
          <span>MY PROFILE</span>
        </a>
        <p>© 2026 ［あなたの名前］</p>
      </footer>
    </main>
  );
}
