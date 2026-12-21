# Let's build a RAG app using DeepSeek-R1 running locally (100% Open Source):

- **Tác giả:** Reflex (@getreflex)
- **Thời gian:** 2025-01-22 20:26:42 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/getreflex/status/1882057300556313025
- **Loại:** thread (9 bài)

## Bài 1/9

Let's build a RAG app using DeepSeek-R1 running locally (100% Open Source):

## Bài 2/9

1. Check out the RAG app we're building!

This app allows you to upload PDF files and chat with them using the DeepSeek-R1 model running locally.

Built entirely in Python using Reflex https://x.com/getreflex/status/1882057301391000021/video/1

[![Video](image_01.jpg)](https://x.com/getreflex/status/1882057301391000021)

*Video (51s) — bấm vào ảnh để xem trên X.*

## Bài 3/9

2. Backend State

Define state variables to manage the chat, file uploads, and knowledge base.

The setup_llamaindex method initializes LlamaIndex with custom models and a prompt template. It also loads uploaded documents from the folder, indexes them, and sets up a query engine https://x.com/getreflex/status/1882057302548578507/photo/1

![](image_02.jpg)

## Bài 4/9

3. Next, let's Handle file uploads & Process questions!

handle_upload method saves files, encodes them, adds to the knowledge base, & initializes LlamaIndex for querying.

process_question method fetches streaming answers from LlamaIndex, updating chats in real-time. https://x.com/getreflex/status/1882057304981262543/photo/1

![](image_03.jpg)

## Bài 5/9

4. Now let's work on the frontend

Let’s start by defining the sidebar! 

It lets users upload PDFs, displays a preview, and shows the knowledge base files. This component ensures seamless file handling and intuitive design. https://x.com/getreflex/status/1882057307690868932/photo/1

![](image_04.jpg)

## Bài 6/9

5. Next, let’s define the action bar! 

This component lets users send messages by typing their queries. 

It includes an input field to enter the prompt, a submit button, and feedback for the app's processing state. https://x.com/getreflex/status/1882057310610079804/photo/1

![](image_05.jpg)

## Bài 7/9

6. Next, let’s define chat, message, and pdf_preview components. 

These display the conversation, show individual Q&A messages, and render the uploaded PDF. Together, they create the interactive chat interface. https://x.com/getreflex/status/1882057313663475940/photo/1

![](image_06.jpg)

## Bài 8/9

7. Finally, building the Main Interface

We now bring everything together! The index function ties the sidebar, chat interface, and action bar into the main UI. https://x.com/getreflex/status/1882057316414947582/photo/1

![](image_07.jpg)

## Bài 9/9

Checkout the code here: https://github.com/reflex-dev/reflex-llm-examples

🔗 [GitHub - reflex-dev/reflex-llm-examples](https://t.co/6hKggnGRau)

> Contribute to reflex-dev/reflex-llm-examples development by creating an account on GitHub.
