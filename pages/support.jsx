import Head from "next/head";
import Layout from "../components/Layout";
import styles from "../styles/Support.module.css";
import Icon from "../components/Icon";
import Link from "next/link";

export default function Support() {
  return (
    <Layout>
      <Head>
        <title>ฝ่ายสนับสนุน - xCloud Studio</title>
        <meta name="description" content="ศูนย์ช่วยเหลือและสนับสนุนของ xCloud Studio" />
      </Head>

      <div className={styles.supportPage}>
        
        {/* ===== HERO ===== */}
        <header className="ui-page-head">
          <nav className="ui-crumbs" aria-label="breadcrumb">
            <Link href="/"><Icon name="home" size="0.75rem" /> หน้าแรก</Link>
            <Icon name="angle-right" size="0.7rem" />
            <strong>ซัพพอร์ต</strong>
          </nav>
          <h1 className="ui-page-title">ศูนย์ช่วยเหลือ</h1>
          <p>ทีมงานของเราพร้อมให้ความช่วยเหลือคุณ</p>
        </header>

        {/* ===== COMING SOON ===== */}
        <div className={styles.comingSoon}>
          <div className={styles.comingSoonIcon}>
            <Icon name="settings" size="3rem" color="#3b82f6" />
          </div>
          <h2>กำลังจะเปิดให้บริการ</h2>
          <p>
            เรากำลังพัฒนาระบบสนับสนุนเพื่อให้บริการที่ดีที่สุดแก่คุณ
          </p>
          <p className={styles.comingSoonSub}>
            ในระหว่างนี้สามารถติดต่อเราได้ที่ Discord
          </p>
          
          <div className={styles.comingSoonActions}>
            <a 
              href="https://discord.gg/ntGypaUBNG" 
              target="_blank" 
              rel="noopener noreferrer"
              className={styles.btnDiscord}
            >
              <Icon name="discord" size="1rem" color="#60a5fa" />
              Join Discord
            </a>
            <Link href="/" className={styles.btnBack}>
              <Icon name="arrow-left" size="0.8rem" />
              กลับหน้าหลัก
            </Link>
          </div>

          {/* ===== FEATURES COMING ===== */}
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <Icon name="message" size="1.5rem" color="#3b82f6" />
              <h4>ระบบตั๋วช่วยเหลือ</h4>
              <p>เปิดตั๋วเพื่อรับความช่วยเหลือจากทีมงาน</p>
            </div>
            <div className={styles.featureCard}>
              <Icon name="clock" size="1.5rem" color="#f59e0b" />
              <h4>ตอบกลับรวดเร็ว</h4>
              <p>ทีมงานตอบกลับภายใน 24 ชั่วโมง</p>
            </div>
            <div className={styles.featureCard}>
              <Icon name="book" size="1.5rem" color="#10b981" />
              <h4>ฐานความรู้</h4>
              <p>คู่มือและคำแนะนำในการใช้งานสินค้า</p>
            </div>
            <div className={styles.featureCard}>
              <Icon name="users" size="1.5rem" color="#60a5fa" />
              <h4>ทีมงานมืออาชีพ</h4>
              <p>ทีมสนับสนุนที่พร้อมช่วยเหลือคุณ</p>
            </div>
          </div>
        </div>

        {/* ===== CONTACT SECTION ===== */}
        <div className={styles.contactSection}>
          <div className={styles.glassCard}>
            <h3>
              <Icon name="mail" size="1rem" color="#60a5fa" />
              ติดต่อเรา
            </h3>
            <p>หากมีข้อสงสัยหรือต้องการความช่วยเหลือ สามารถติดต่อเราได้ที่</p>
            <div className={styles.contactLinks}>
              <a 
                href="https://discord.gg/ntGypaUBNG" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.contactLink}
              >
                <Icon name="discord" size="1rem" color="#60a5fa" />
                Discord
              </a>
              <a 
                href="mailto:ets2promodth@gmail.com" 
                className={styles.contactLink}
              >
                <Icon name="email" size="1rem" color="#60a5fa" />
                ets2promodth@gmail.com
              </a>
            </div>
          </div>
        </div>

      </div>
    </Layout>
  );
}