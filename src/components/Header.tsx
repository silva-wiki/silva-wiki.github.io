import styles from './Header.module.css';

export default function Header() {
	return (
		<header className={styles.header}>
			<a className={styles.brand} href="/">
				<img src="/silva-symbol-black.svg" alt="" />
				Silva
			</a>
		</header>
	);
}
