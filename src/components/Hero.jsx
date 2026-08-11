import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="hero">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <p className="hero-eyebrow">110+ postal codes · All zones</p>
        <h1>Find any pincode in Bangalore</h1>
        <p>
          Search across every neighbourhood, post office, and zone in the city.
          Quick lookup for the code you need.
        </p>
      </motion.div>
    </section>
  );
}
