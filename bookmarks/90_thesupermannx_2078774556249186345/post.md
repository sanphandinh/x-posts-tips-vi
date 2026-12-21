# China open-sourced a peanut-sized OCR that parses entire 100-page PDFs in one shot..

- **Tác giả:** Superman (@thesupermannx)
- **Thời gian:** 2026-07-19 16:30:50 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/thesupermannx/status/2078774556249186345
- **Loại:** thread (2 bài)

## Bài 1/2

China open-sourced a peanut-sized OCR that parses entire 100-page PDFs in one shot..

It's called Unlimited-OCR. Only 3B params. Runs locally.

Every other OCR tool chops your doc into pages and loses the thread. this one reads the whole thing in a single pass.

→ One-shot "long-horizon" parsing (32K context window)
→ Multilingual, out of the box
→ 93% on the standard parsing benchmark (+6 over baseline)
→ <0.11 error rate past 40 pages
→ Runs 100% locally on your own hardware
→ Works with Transformers, vLLM, SGLang, Docker, Ollama, llama.cpp

Traditional cloud OCR (Textract, Google Vision, Azure Doc Intelligence) costs $1.50–$15 per 1,000 pages.

This runs on your machine. For free. Forever.

Baidu built it explicitly to push DeepSeek-OCR one step further. Already at 1.9M downloads on Hugging Face and most people have no idea it exists yet.

100% open source.

[![Video](image_01.jpg)](https://x.com/thesupermannx/status/2078774556249186345)

*Video (14s) — bấm vào ảnh để xem trên X.*

## Bài 2/2

http://huggingface.co/baidu/Unlimited-OCR

🔗 [baidu/Unlimited-OCR · Hugging Face](https://t.co/VYdPKKfWB6)

> Image-Text-to-Text model with 3B parameters. Download, explore files and run it on Hugging Face.
