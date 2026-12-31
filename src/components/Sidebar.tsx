import styles from './Sidebar.module.css';

type Folder = { name: string; notes: string[] };

type Props = { folders: Folder[]; current: string };

export default function Sidebar({ folders, current }: Props) {
	return (
		<nav className={styles.sidebar} aria-label="Notes">
			{folders.map((folder) => (
				<section key={folder.name}>
					<h2>{folder.name}</h2>
					<ul>
						{folder.notes.map((note) => (
							<li key={note}>
								<a href="#" aria-current={note === current ? 'page' : undefined}>
									{note}
								</a>
							</li>
						))}
					</ul>
				</section>
			))}
		</nav>
	);
}
