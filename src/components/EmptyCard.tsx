import styles from '../styles/EmptyCard.module.css';

export const EmptyCard = () => {
	return (
		<div className={styles.EmptyCard}>
			<div className={styles.EmptyBadge}></div>
			<div className={styles.EmptyTitle}></div>
			<div className={styles.EmptyText}></div>
		</div>
	);
};
