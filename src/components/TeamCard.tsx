import styles from '../styles/TeamCard.module.css';
import type { TeamCardProps } from '../props/TeamCardProps';
import { Link } from 'react-router-dom';
import type { CSSProperties } from 'react';

const TeamCard = ({
	name,
	badge,
	stadium,
	formedYear,
	slug,
	mainColor,
}: TeamCardProps) => {
	return (
		<Link
			to={`/team/${slug}`}
			className={styles.card}
			style={
				{
					textDecoration: 'none',
					border: `3px solid ${mainColor}`,
					'--hover-glow-color': mainColor,
				} as CSSProperties
			}
		>
			<h1 className={styles.title} style={{ color: mainColor }}>
				{name}
			</h1>
			<img
				src={badge || ''}
				alt={`Escudo de ${name}`}
				className={styles.badge}
			/>
			<p className={styles.stadium}>
				<strong>Stadium: </strong>
				{stadium}
			</p>
			<p>
				<span className={styles.year}>Formed on: </span>
				{formedYear}
			</p>
		</Link>
	);
};

export default TeamCard;
