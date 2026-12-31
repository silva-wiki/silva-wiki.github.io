import type { MarkdownHeading } from 'astro';
import styles from './TableOfContents.module.css';

type Props = { headings: MarkdownHeading[] };

export default function TableOfContents({ headings }: Props) {
	const sections = headings.filter((h) => h.depth === 2 || h.depth === 3);

	return (
		<aside className={styles.toc} aria-label="On this page">
			<h2>On this page</h2>
			<ul>
				{sections.map((h) => (
					<li key={h.slug} className={h.depth === 3 ? styles.nested : undefined}>
						<a href={`#${h.slug}`}>{h.text}</a>
					</li>
				))}
			</ul>
		</aside>
	);
}
