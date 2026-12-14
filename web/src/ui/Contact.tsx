import { motion } from 'framer-motion'

export default function Contact() {
    return (
        <section className="contact-section">
            <motion.div
                className="contact-content"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <p className="contact-label">LET'S CONNECT</p>

                <h2 className="contact-title">Get in touch.</h2>

                <p className="contact-description">
                    I'm open to internship opportunities, collaborations
                    and new learning experiences in software development,
                    AI and automation.
                </p>

                <div className="contact-links">
                    <a
                        href="https://www.linkedin.com/in/eloikhan"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        LinkedIn ↗
                    </a>
                </div>

                <p className="contact-copyright">
                    © 2026 Eloi Dal Khan Khual
                </p>
            </motion.div>
        </section>
    )
}
