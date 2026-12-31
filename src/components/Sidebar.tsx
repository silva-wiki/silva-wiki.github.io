import type { Folder } from '../lib/notes';
import styles from './Sidebar.module.css';

type Props = { tree: Folder; current?: string };

function FolderContents({ tree, current }: Props) {
	return (
		<>
			{tree.folders.map((folder) => (
				<details key={folder.name} open>
					<summary>
						<svg viewBox="0 0 16 16" aria-hidden="true">
							<path d="m6 4 4 4-4 4" />
						</svg>
						{folder.name}
					</summary>
					<div className={styles.contents}>
						<FolderContents tree={folder} current={current} />
					</div>
				</details>
			))}
			{tree.notes.length > 0 && (
				<ul>
					{tree.notes.map((note) => (
						<li key={note.id}>
							<a href={`/${note.id}`} aria-current={note.id === current ? 'page' : undefined}>
								{note.title}
							</a>
						</li>
					))}
				</ul>
			)}
		</>
	);
}

export default function Sidebar({ tree, current }: Props) {
	return (
		<div className={styles.sidebar}>
			<a className={styles.brand} href="/">
				<img src="/silva-symbol-black.svg" alt="" />
				Silva
			</a>

			<nav aria-label="Notes">
				<FolderContents tree={tree} current={current} />
			</nav>
		</div>
	);
}
