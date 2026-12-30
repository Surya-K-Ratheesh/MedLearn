<div align="center">

# ✚ MedLearn

**A radiology study room where every answer starts with a source.**

[![Launch MedLearn](https://img.shields.io/badge/Launch_live_demo-11665C?style=for-the-badge&logo=vercel&logoColor=white)](https://medlearn-radiology.vercel.app/demo.html)
[![Local setup](https://img.shields.io/badge/Run_locally-103D40?style=for-the-badge&logo=nodedotjs&logoColor=9EEAC9)](#run-locally)

[Try a case](#try-a-case) · [How it works](#how-it-works) · [Build your library](#build-your-library) · [Tests](#tests)

</div>

## Try a case

Open the [live demo](https://medlearn-radiology.vercel.app/demo.html) and select **Sample report → Explain terms**. No account or installation is required.

> **Fictional chest X-ray**  
> **Findings** — No pleural effusion or pneumothorax.  
> **Impression** — Unremarkable chest radiograph.

Notice the word **“No”**. It applies to both findings. MedLearn keeps the original sentence visible while you explore the terms. Expand a reference to compare the explanation with its source.

| Try this next | What to look for |
| --- | --- |
| `Compare CT and MRI` | Two imaging methods with separate citations |
| `Check: MRI uses X-rays` | A claim flagged as contradicted |
| `Check: CT uses X-rays` | A claim marked as supported |
| `Check: MRI is always best` | An unverified claim outside the demo rules |

## Choose your workspace

| | [Hosted demo](https://medlearn-radiology.vercel.app/demo.html) | [Local workspace](index.html) |
| --- | --- | --- |
| **Library** | 15 curated study notes | Starter notes, your documents and optional ESR imports |
| **Retrieval** | Keywords and aliases | BM25 ranking over overlapping passages |
| **Answers** | Prepared explanations | Source excerpts or local generation with Ollama |
| **Evidence checks** | Rules for selected examples | Citation checks and a second pass by the same model |
| **Entry point** | [demo.html](demo.html) | [server.mjs](server.mjs) |

The hosted demo uses study notes based on [RadiologyInfo](https://www.radiologyinfo.org/en/info/all-about-your-radiology-report), [MedlinePlus](https://medlineplus.gov/) and the [ESR Modern Radiology eBook](https://www.myesr.org/education/modern-radiology-ebook/). It runs in your browser without a live LLM.

## How it works

The local workspace uses retrieval-augmented generation (RAG) when you connect Ollama. Each question starts a fresh search.

```mermaid
flowchart TD
    A[Study materials] --> B[Split into passages]
    B --> C[Rank passages with BM25]
    Q[Study question] --> C
    C --> D{Ollama connected?}
    D -->|No| E[Show source excerpts]
    D -->|Yes| F[Draft claims with quotations]
    F --> G[Check source IDs and exact quotes]
    G --> H[Review claims against the passages]
    H --> I[Show supported claims with citations]
    H --> J[Withhold conflicting or unsupported claims]
```

> [!IMPORTANT]
> An exact quotation can still be misinterpreted. The same model drafts and reviews claims, so it can repeat an error. Check the original references. MedLearn is an educational prototype for text, with no clinical validation or image interpretation.

## Run locally

Install [Node.js](https://nodejs.org/) 22.13+ or a newer LTS release with npm, then run the following commands.

```bash
git clone https://github.com/Surya-K-Ratheesh/MedLearn.git
cd MedLearn
npm ci
npm start
```

Open [127.0.0.1:4173](http://127.0.0.1:4173/) and ask **“What does unremarkable mean?”** Expand the matching passage. The server stays active until you press Ctrl+C.

<details>
<summary><strong>Enable local AI answers with Ollama</strong></summary>

Install [Ollama](https://ollama.com/), start it and download a local chat model in a second terminal.

```bash
ollama pull llama3.2:3b
```

Choose **Connect local Ollama** and select the downloaded model. The app sends your question, any report context and retrieved passages to the local model. If generation or review fails, it falls back to excerpts.

</details>

## Build your library

Choose **Add trusted sources** to import selectable-text PDFs, TXT, Markdown or JSONL. For JSONL, put one object with a `text` field on each line. Check the source and edition before importing. Review scans, tables and figures manually.

<details>
<summary><strong>Import ESR chapters</strong></summary>

On Windows, open [Setup-ESR.cmd](Setup-ESR.cmd). On other systems, run `node import.mjs` after installing dependencies. Start or refresh the local app when the import finishes.

[chapters.json](chapters.json) lists 31 chapter addresses. The importer skips cached editions and rejects redirects or non-PDF responses. Only successfully extracted chapters appear in the server count. For skipped chapters, obtain an authorized PDF from the [ESR catalogue](https://www.myesr.org/education/modern-radiology-ebook/) and import it manually. Page numbers include the cover.

No textbook PDFs are bundled. Keep the extracted text in `.esr/` private and follow each chapter’s licence. Git ignores this folder, but cloud sync tools may still copy it.

</details>

> [!TIP]
> Use **Explain a report** for fictional or de-identified text. Report context stays active until you clear it or start a new chat. Uploaded references persist in browser storage. Keep patient records out of the library.

## Tests

Run `npm test` to check retrieval, simulated claim reviews, the ESR catalogue, mock downloads and PDF page numbering. These checks do not measure medical accuracy or test live Ollama responses.
