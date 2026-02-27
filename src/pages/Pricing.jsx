import PageNav from "../components/PageNav";
import styles from "./Product.module.css";

function Pricing() {
  return (
    <main className={styles.product}>
      <PageNav />
      <section>
        <span>
          <h2>Simple pricing. Just $9/month.</h2>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vitae vel
            labore mollitia iusto. Recusandae quos provident, laboriosam fugit
            voluptatem iste.
          </p>
        </span>
        <img src="img-2.jpg" alt="img-2" />
      </section>
    </main>
  );
}

export default Pricing;
