import styles from './Sidebar.module.css';

type Folder = { name: string; notes: string[] };

type Props = { folders: Folder[]; current: string };

export default function Sidebar({ folders, current }: Props) {
	return (
		<nav className={styles.sidebar} aria-label="Notes">
			{folders.map((folder) => (
				<details key={folder.name} open>
					<summary>
						<svg viewBox="0 0 16 16" aria-hidden="true">
							<path d="m6 4 4 4-4 4" />
						</svg>
						{folder.name}
					</summary>
					<ul>
						{folder.notes.map((note) => (
							<li key={note}>
								<a href="#" aria-current={note === current ? 'page' : undefined}>
									{note}
								</a>
							</li>
						))}
					</ul>
				</details>
			))}
		</nav>
	);
}
