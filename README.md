# MedLearn Radiology

Open index.html directly for text, Markdown and JSONL. Each nonempty JSONL line should be an object like {"text":"A trusted educational passage."}. Cite records by filename and sequential record number. Use reviewed sources only. File origin and quality are not automatically authenticated.

For selectable PDF text install Node 22.13+ and npm and run npm install followed by node server.mjs. Visit http://127.0.0.1:4173/ and leave the terminal open. Import authorized chapters from https://www.myesr.org/education/modern-radiology-ebook/ using Add trusted sources. No bulk download is included. Page numbers follow the PDF file. Scans, figures and tables require manual review. Prefer small chapters due to browser storage limits.

Built-in study notes summarize RadiologyInfo report sections and a Dice score definition from ESR AI in Radiology. Links appear under matching passages. Sources persist per browser origin. Do not import patient records into this library.

For generation install Ollama, download a local chat model (e.g. ollama pull llama3.2:3b), start Ollama, then select Connect local Ollama. Use Explain a report for de-identified examples only. This field remains active until cleared or New chat. Questions are independent. The report and passages go to the selected local model.

BM25 keyword matching retrieves passages. The model drafts claims, exact source spans are checked, and the same model reviews each claim against retrieved evidence. Only accepted claims appear. This is experimental self-review, not clinical validation. Incorrect statements can pass, and correct ones can be rejected. Without a model only matching excerpts appear. No image interpretation or patient care decisions.

Run node test.mjs for retrieval and simulated model tests.

## ESR chapter import on Windows

With Node.js LTS and npm on PATH, open Setup-ESR.cmd. It installs dependencies if needed, tries the 31 English PDF addresses in chapters.json sequentially, then starts MedLearn. Alternatively run npm install, node import.mjs and node server.mjs. Refresh the local app after importing. Only successfully extracted chapters count toward the server total. Rerunning skips cached editions. A redirect or HTML response is skipped. Get unavailable PDFs via the official ESR chapter page and use Add trusted sources. Page numbers count PDF sheets including the cover.

Extracted chapter text is kept in .esr/ in this project, excluded from Git but potentially synced by OneDrive. Keep the cache private and follow each chapter's license. No PDFs are bundled. The server exposes cached chapter text on loopback only. Stop the server to stop serving it.
