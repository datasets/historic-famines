China's famine of 1958–62 killed about 36 million people, more than the next three deadliest famines together; the episodes since 1870 with an estimate add up to about 140 million excess deaths. A catalogue of 88 historical famines and episodes of mass starvation, transcribed from the World Peace Foundation's December 2024 synthesis table. The table covers 1870–2024 and was posted in January 2025. It is an event catalogue, with selected mortality estimates, rather than a complete record of every famine.

## What stands out

The largest estimate in this catalogue is **36 million excess deaths in China in 1958–62**. The methodological annex explains that WPF revised this estimate upward from 25 million in its earlier catalogue. These are historical estimates, not precise death counts.

Seven of the 88 entries are selected, well-known cases below the table's usual threshold of 100,000 deaths. Their inclusion does not make the catalogue complete below that threshold.

## Data

[Download the event catalogue](data/events.csv). Each row is a source table entry, including historical locations, populations and military groups. `event_id` identifies the transcribed row; it is not an identifier assigned by WPF. `source_page` and `source_url` locate the row in the six-page primary PDF. Narrative causes are available in that PDF and have not been transcribed into this resource.

`excess_deaths_source` preserves the printed mortality string. `excess_deaths_estimate` contains its numeric value when the formatting is valid. A plus sign means a lower bound. A star means a minimum number, an ongoing crisis, **or** a case under ongoing active investigation; the table does not distinguish these meanings, so `source_starred` records the marker without choosing one. Parentheses identify below-threshold cases.

The chart shows selected source estimates for the largest entries. Its points do not display uncertainty intervals, which the synthesis table does not provide. Do not treat the estimates as exact or sum them into an authoritative global total.

## Caveats

- WPF cautions that this is better understood as a catalogue: mortality methods, baseline assumptions and reliability differ greatly between events. The current methods select the most credible estimates, sometimes medians, rather than always selecting the lowest estimate.
- Mortality attributed to mass starvation can include disease and other consequences of deprivation. For war, genocide and societal catastrophe entries, the methods exclude deaths from direct violence. This is broader than deaths individually attributable to lack of food, and broader than modern IPC famine classifications.
- The source contains apparent errors. India 1899–1901 prints `1,000,00`; its numeric estimate is empty. Persia `1870-12`, Brazil `1876-19`, Armenians `1894-16` and Sudan `1998-89` retain their printed dates but have empty normalized end years. Start years preserve the first four printed digits and should not be taken as verified corrections. The source label `Tanganyika (Mau Mau)` is also retained despite appearing historically inconsistent. These fields require source investigation before fine-grained chronological analysis.
- Merged date cells in the PDF apply 1931–33 to three USSR entries and 1941–44 to three Hungerplan entries; the dates are repeated across those rows here and marked in `quality_note`.
- Historical geography and population groups do not map consistently to modern countries. Events can overlap in time and geography. No annual or decade allocation, modern-country mapping, or combined total has been invented.
- This snapshot ends in 2024. Omitted crises, including crises discussed after the table was compiled, are not evidence of an absence of famine. Recent starred estimates are especially provisional.

## Source and licence

Primary source: World Peace Foundation, [Historic Famines, synthesis table](https://worldpeacefoundation.org/wp-content/uploads/2025/01/Historic-Famines-synthesis-table-191224.pdf), linked from its [History and Future of Famine project](https://worldpeacefoundation.org/project/history-future-of-famine/). Suggested citation in the table: “Historic Famines”, World Peace Foundation. Method: Alex de Waal, Jennifer Hatton and Yael Krifcher, [Famine Datasets Methodological Annex, May 2025](https://worldpeacefoundation.org/wp-content/uploads/2025/05/Famine-dataset-Methods-updated-20250515.pdf). Retrieved 10 December 2026.

**No explicit data reuse licence was stated** on the project page or in the two PDFs checked. The site footer states copyright World Peace Foundation, all rights reserved. This package records those actual terms; it does not claim that WPF granted an open licence, and Our World in Data's licence does not automatically apply to this primary-source compilation.

The repository preserves the source bytes, SHA-256 hashes, extracted PDF text and a manual transcription in `archive/` for audit. These development materials are excluded from the DataHub page.

## Reproduce and upkeep

This is a **frozen snapshot**, retrieved on 10 December 2026, with no scheduled refresh. A later source revision requires a deliberate new snapshot, a fresh transcription comparison and independent review.

With Node.js 22 or later, run `node build.ts` to rebuild the CSV entirely offline from the checked-in, page-located transcription. The builder verifies the archived SHA-256 hashes and checks the row count and explicit source anomalies. The TSV is a manual derivative of the PDF; the builder does not claim to re-extract the PDF automatically. To reproduce the supporting layout text, use `pdftotext -layout archive/historic-famines-synthesis.pdf archive/historic-famines-synthesis.txt` and the equivalent command for `archive/methods.pdf`.

Run `npm ci` for the pinned README compiler, then `node scripts/validate-datapackage.mjs .`, `node scripts/run-dataset-check.mjs --new --prepublish` before first publication, and `node scripts/data-gate.mjs .` before committing a replacement. The vendored standard checker remains available as `node scripts/dataset-check.mjs . --new --prepublish`; it reports the source's lack of a recognized open licence as an error. The package wrapper changes only that exact, documented licence finding into a warning and fails for every other error.
