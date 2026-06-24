import styles from '../styles/TeamDetail.module.css';
import { useNavigate, useParams } from 'react-router-dom';
import { LocalTeams } from '../data/LocalTeams';

export const TeamDetail = () => {
	const { teamSlug } = useParams<{ teamSlug: string }>();
	const navigate = useNavigate();
	const team = LocalTeams.find((t) => t.slug === teamSlug);

	return (
		<div>
			{!team && (
				<div className={styles.errorContainer}>
					<h2>Team not found</h2>
					<button
						className={styles.backButton}
						onClick={() => navigate('/')}
					>
						Back to Wiki
					</button>
				</div>
			)}
			<div className={styles.pageContainer}>
				<button
					className={styles.backButton}
					onClick={() => navigate('/')}
				>
					Back to Wiki
				</button>
				<div
					className={styles.detailCard}
					style={{ borderColor: team?.mainColor }}
				>
					<img
						src={team?.strTeamBadge || ''}
						alt={team?.strTeam}
						className={styles.badge}
					/>
					<h1 style={{ color: team?.mainColor }}>{team?.strTeam}</h1>
					<p className={styles.description}>{team?.description}</p>
					<div className={styles.infoGrid}>
						<div className={styles.infoBox}>
							<strong>Fundation: </strong>
							<span>{team?.intFormedYear}</span>
						</div>
						<div className={styles.infoBox}>
							<strong>Stadium:</strong>
							<span>{team?.strStadium}</span>
						</div>
						<div className={styles.infoBox}>
							<strong>Capacity: </strong>
							<span>{team?.stadiumCapacity}</span>
						</div>
					</div>
					<a
						href={team?.strUrl}
						target="_blank"
						rel="noopener noreferrer"
						className={styles.externalList}
					>
						Visit Official Web Site
					</a>
				</div>
			</div>
		</div>
	);
};

export default TeamDetail;
