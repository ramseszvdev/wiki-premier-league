import styles from './styles/App.module.css';
import { useEffect, useState } from 'react';
import TeamCard from './components/TeamCard';
import type { TeamFromAPI } from './props/TeamFromAPI';
import { LocalTeams } from './data/LocalTeams';
import { EmptyCard } from './components/EmptyCard';

const App = () => {
	const [teams, setTeams] = useState<TeamFromAPI[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const [searchTerm, setSearchTerm] = useState<string>('');
	const [filterTeamsByOld, setFilterTeamsByOld] = useState(false);
	const [filterTeamsByStadiumCapacity, setFilterTeamsByStadiumCapacity] =
		useState(false);

	useEffect(() => {
		const timer = setTimeout(() => {
			setTeams(LocalTeams);
			setLoading(false);
		}, 1000);
		return () => clearTimeout(timer);
	}, []);

	const filterTeams = teams.filter(
		(team) =>
			(team.intFormedYear < 1900 || filterTeamsByOld === false) &&
			(team.stadiumCapacity > 50 ||
				filterTeamsByStadiumCapacity === false)
	);

	const filteredTeams = filterTeams.filter(
		(team) =>
			team.strTeam.toLowerCase().includes(searchTerm.toLowerCase()) ||
			team.strStadium.toLowerCase().includes(searchTerm.toLowerCase())
	);

	return (
		<div className={styles.container}>
			<h1 className={styles.title}>Wiki Premier League</h1>
			<input
				className={styles.searchInput}
				type="text"
				placeholder="Search a Team"
				value={searchTerm}
				onChange={(e) => setSearchTerm(e.target.value)}
			/>
			<div className={styles.filterButtonsContainer}>
				<h2>Advanced Filters</h2>
				<button
					className={`${styles.filterButtonByOld} ${filterTeamsByOld ? styles.activeFilterByOld : ''}`}
					onClick={() => setFilterTeamsByOld((prev) => !prev)}
				>
					Older than 1900
				</button>
				<button
					className={`${styles.filterButtonByCapacity} ${filterTeamsByStadiumCapacity ? styles.activeFilterByCapacity : ''}`}
					onClick={() =>
						setFilterTeamsByStadiumCapacity((prev) => !prev)
					}
				>
					Stadium Capacity {'>'} 50k
				</button>
			</div>
			{loading && (
				<div className={styles.grid}>
					{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
						<EmptyCard key={n} />
					))}
				</div>
			)}
			<div className={styles.grid}>
				{filteredTeams.length > 0
					? filteredTeams.map((team) => (
							<TeamCard
								key={team.idTeam}
								name={team.strTeam}
								badge={team.strTeamBadge}
								stadium={team.strStadium}
								url={team.strUrl}
								description={team.description}
								formedYear={team.intFormedYear}
								mainColor={team.mainColor}
								slug={team.slug}
							/>
						))
					: !loading && (
							<div className={styles.noResultsContainer}>
								<p className={styles.noResultsText}>
									Not founded any team or any stadium that
									matches with search
								</p>
								<button
									className={styles.clearButton}
									onClick={() => {
										setSearchTerm('');
										setFilterTeamsByOld(false);
										setFilterTeamsByStadiumCapacity(false);
									}}
								>
									Back to Wiki
								</button>
							</div>
						)}
			</div>
		</div>
	);
};

export default App;
