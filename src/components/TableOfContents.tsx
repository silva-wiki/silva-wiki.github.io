import { useEffect, useState } from 'react';
import type { MarkdownHeading } from 'astro';
import styles from './TableOfContents.module.css';

type Props = { headings: MarkdownHeading[] };

export default function TableOfContents({ headings }: Props) {
	const sections = headings.filter((h) => h.depth === 2 || h.depth === 3);
	const [active, setActive] = useState('');

	useEffect(() => {
		function update() {
			const passed = sections.filter((h) => {
				const heading = document.getElementById(h.slug);
				return heading && heading.getBoundingClientRect().top < 120;
			});
			const { scrollHeight } = document.documentElement;
			const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= scrollHeight - 2;
			setActive((atBottom ? sections : passed).at(-1)?.slug ?? '');
		}

		update();
		window.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update);
		return () => {
			window.removeEventListener('scroll', update);
			window.removeEventListener('resize', update);
		};
	}, [headings]);

	return (
		<nav className={styles.toc} aria-label="On this page">
			<p>On this page</p>
			<ul>
				{sections.map((h) => (
					<li key={h.slug} className={h.depth === 3 ? styles.nested : undefined}>
						<a href={`#${h.slug}`} aria-current={h.slug === active ? 'location' : undefined}>
							{h.text}
						</a>
					</li>
				))}
			</ul>
		</nav>
	);
}
