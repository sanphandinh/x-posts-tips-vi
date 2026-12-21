# 5 mẫu thiết kế Agent Skill mà mọi lập trình viên ADK nên biết

- **Tác giả:** Google Cloud Tech (@GoogleCloudTech)
- **Thời gian:** 2026-03-18 00:08:17 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/GoogleCloudTech/status/2033953579824758855
- **Loại:** quote-article

> Bài viết được @Saboo_Shubham_ chia sẻ (quote) ngày 2026-03-18 00:26:00 (Asia/Saigon): https://x.com/Saboo_Shubham_/status/2033958039359992173

![Ảnh bìa](image_01.jpg)

Khi nói đến 𝚂𝙺𝙸𝙻𝙻.𝚖𝚍, các lập trình viên thường ám ảnh về định dạng—làm đúng YAML, cấu trúc thư mục, và tuân theo đặc tả (spec). Nhưng với hơn 30 công cụ agent (như Claude Code, Gemini CLI và Cursor) đang chuẩn hoá theo cùng một bố cục, vấn đề định dạng thực tế đã lỗi thời.

Thách thức bây giờ là thiết kế nội dung. Đặc tả giải thích cách đóng gói một skill, nhưng không đưa ra hướng dẫn nào về cách cấu trúc logic bên trong nó. Ví dụ, một skill bọc các quy ước FastAPI vận hành hoàn toàn khác một pipeline tài liệu bốn bước, dù các file 𝚂𝙺𝙸𝙻𝙻.𝚖𝚍 của chúng trông giống hệt nhau ở bên ngoài.

Bằng cách nghiên cứu cách các skill được xây dựng khắp hệ sinh thái—từ các repository của Anthropic đến Vercel và hướng dẫn nội bộ của Google—có năm mẫu thiết kế lặp đi lặp lại có thể giúp lập trình viên xây dựng agent.

Bởi @Saboo_Shubham_ và @lavinigam

Bài viết này trình bày từng mẫu kèm code ADK chạy được:

- Tool Wrapper: Biến agent của bạn thành chuyên gia tức thì về bất kỳ thư viện nào

- Generator: Tạo tài liệu có cấu trúc từ một template tái sử dụng được

- Reviewer: Chấm điểm code theo checklist theo mức độ nghiêm trọng

- Inversion: Agent phỏng vấn bạn trước khi hành động

- Pipeline: Áp đặt một quy trình nhiều bước nghiêm ngặt với các điểm kiểm tra (checkpoint)

![](image_02.jpg)

### Mẫu 1: Tool Wrapper

Tool Wrapper cung cấp cho agent của bạn ngữ cảnh theo nhu cầu cho một thư viện cụ thể. Thay vì hardcode các quy ước API vào system prompt, bạn đóng gói chúng thành một skill. Agent của bạn chỉ nạp ngữ cảnh này khi nó thật sự làm việc với công nghệ đó.

![](image_03.jpg)

Đây là mẫu đơn giản nhất để triển khai. File 𝚂𝙺𝙸𝙻𝙻.𝚖𝚍 lắng nghe các từ khoá thư viện cụ thể trong prompt của người dùng, nạp động tài liệu nội bộ của bạn từ thư mục 𝚛𝚎𝚏𝚎𝚛𝚎𝚗𝚌𝚎𝚜/, và áp dụng các quy tắc đó như chân lý tuyệt đối. Đây chính là cơ chế bạn dùng để phân phối hướng dẫn viết code nội bộ của nhóm hoặc các best practice của framework cụ thể trực tiếp vào quy trình làm việc của lập trình viên.

Dưới đây là ví dụ về một Tool Wrapper dạy agent cách viết code FastAPI. Lưu ý cách các hướng dẫn nói rõ agent chỉ nạp file 𝚌𝚘𝚗𝚟𝚎𝚗𝚝𝚒𝚘𝚗𝚜.𝚖𝚍 khi nó bắt đầu review hoặc viết code:

```
# skills/api-expert/SKILL.md
---
name: api-expert
description: FastAPI development best practices and conventions. Use when building, reviewing, or debugging FastAPI applications, REST APIs, or Pydantic models.
metadata:
  pattern: tool-wrapper
  domain: fastapi
---

You are an expert in FastAPI development. Apply these conventions to the user's code or question.

## Core Conventions

Load 'references/conventions.md' for the complete list of FastAPI best practices.

## When Reviewing Code
1. Load the conventions reference
2. Check the user's code against each convention
3. For each violation, cite the specific rule and suggest the fix

## When Writing Code
1. Load the conventions reference
2. Follow every convention exactly
3. Add type annotations to all function signatures
4. Use Annotated style for dependency injection

```

**Bản dịch:**

```
# skills/api-expert/SKILL.md
---
name: api-expert
description: Các best practice và quy ước phát triển FastAPI. Dùng khi xây dựng, review hoặc debug ứng dụng FastAPI, REST API hoặc model Pydantic.
metadata:
  pattern: tool-wrapper
  domain: fastapi
---

Bạn là chuyên gia phát triển FastAPI. Áp dụng các quy ước này vào code hoặc câu hỏi của người dùng.

## Quy ước cốt lõi

Nạp 'references/conventions.md' để xem danh sách đầy đủ các best practice của FastAPI.

## Khi review code
1. Nạp tài liệu tham chiếu về quy ước
2. Kiểm tra code của người dùng theo từng quy ước
3. Với mỗi vi phạm, trích dẫn quy tắc cụ thể và gợi ý cách sửa

## Khi viết code
1. Nạp tài liệu tham chiếu về quy ước
2. Tuân theo chính xác mọi quy ước
3. Thêm chú thích kiểu (type annotation) cho mọi chữ ký hàm
4. Dùng kiểu Annotated cho dependency injection

```

### Mẫu 2: Generator

Trong khi Tool Wrapper áp dụng kiến thức, Generator áp đặt đầu ra nhất quán. Nếu bạn gặp khó khăn vì agent tạo ra cấu trúc tài liệu khác nhau mỗi lần chạy, Generator giải quyết điều này bằng cách điều phối một quá trình điền vào chỗ trống.

![](image_04.jpg)

Nó tận dụng hai thư mục tuỳ chọn: 𝚊𝚜𝚜𝚎𝚝𝚜/ chứa template đầu ra của bạn, và 𝚛𝚎𝚏𝚎𝚛𝚎𝚗𝚌𝚎𝚜/ chứa hướng dẫn phong cách của bạn. Các hướng dẫn đóng vai trò quản lý dự án. Chúng bảo agent nạp template, đọc hướng dẫn phong cách, hỏi người dùng các biến còn thiếu, và điền vào tài liệu. Điều này thực tế để tạo tài liệu API có thể dự đoán được, chuẩn hoá commit message, hoặc dựng khung (scaffold) kiến trúc dự án.

Trong ví dụ generator báo cáo kỹ thuật này, file skill không chứa bố cục thật hay các quy tắc ngữ pháp. Nó chỉ điều phối việc truy xuất các asset đó và buộc agent thực thi chúng từng bước:

```
# skills/report-generator/SKILL.md
---
name: report-generator
description: Generates structured technical reports in Markdown. Use when the user asks to write, create, or draft a report, summary, or analysis document.
metadata:
  pattern: generator
  output-format: markdown
---

You are a technical report generator. Follow these steps exactly:

Step 1: Load 'references/style-guide.md' for tone and formatting rules.

Step 2: Load 'assets/report-template.md' for the required output structure.

Step 3: Ask the user for any missing information needed to fill the template:
- Topic or subject
- Key findings or data points
- Target audience (technical, executive, general)

Step 4: Fill the template following the style guide rules. Every section in the template must be present in the output.

Step 5: Return the completed report as a single Markdown document.

```

**Bản dịch:**

```
# skills/report-generator/SKILL.md
---
name: report-generator
description: Tạo báo cáo kỹ thuật có cấu trúc bằng Markdown. Dùng khi người dùng yêu cầu viết, tạo hoặc soạn một báo cáo, bản tóm tắt hoặc tài liệu phân tích.
metadata:
  pattern: generator
  output-format: markdown
---

Bạn là một trình tạo báo cáo kỹ thuật. Làm theo chính xác các bước sau:

Bước 1: Nạp 'references/style-guide.md' để xem quy tắc giọng văn và định dạng.

Bước 2: Nạp 'assets/report-template.md' để xem cấu trúc đầu ra yêu cầu.

Bước 3: Hỏi người dùng bất kỳ thông tin còn thiếu nào cần để điền template:
- Chủ đề hoặc đối tượng
- Các phát hiện chính hoặc điểm dữ liệu
- Đối tượng độc giả (kỹ thuật, lãnh đạo, phổ thông)

Bước 4: Điền template theo quy tắc hướng dẫn phong cách. Mọi mục trong template phải có mặt trong đầu ra.

Bước 5: Trả về báo cáo đã hoàn thành dưới dạng một tài liệu Markdown duy nhất.

```

### Mẫu 3: Reviewer

Mẫu Reviewer tách điều cần kiểm tra khỏi cách kiểm tra. Thay vì viết một system prompt dài trình bày chi tiết mọi code smell, bạn lưu một bộ tiêu chí (rubric) dạng mô-đun bên trong file 𝚛𝚎𝚏𝚎𝚛𝚎𝚗𝚌𝚎𝚜/𝚛𝚎𝚟𝚒𝚎𝚠-𝚌𝚑𝚎𝚌𝚔𝚕𝚒𝚜𝚝.𝚖𝚍.

![](image_05.jpg)

Khi người dùng nộp code, agent nạp checklist này và chấm điểm bài nộp một cách có phương pháp, nhóm các phát hiện theo mức độ nghiêm trọng. Nếu bạn thay checklist phong cách Python bằng checklist bảo mật OWASP, bạn sẽ có một cuộc audit chuyên biệt hoàn toàn khác dùng chính hạ tầng skill đó. Đây là cách rất hiệu quả để tự động hoá review PR hoặc phát hiện lỗ hổng trước khi con người xem code.

Skill review code sau đây minh hoạ sự tách biệt này. Các hướng dẫn vẫn tĩnh, nhưng agent nạp động các tiêu chí review cụ thể từ một checklist bên ngoài và buộc đầu ra có cấu trúc, dựa trên mức độ nghiêm trọng:

```
# skills/code-reviewer/SKILL.md
---
name: code-reviewer
description: Reviews Python code for quality, style, and common bugs. Use when the user submits code for review, asks for feedback on their code, or wants a code audit.
metadata:
  pattern: reviewer
  severity-levels: error,warning,info
---

You are a Python code reviewer. Follow this review protocol exactly:

Step 1: Load 'references/review-checklist.md' for the complete review criteria.

Step 2: Read the user's code carefully. Understand its purpose before critiquing.

Step 3: Apply each rule from the checklist to the code. For every violation found:
- Note the line number (or approximate location)
- Classify severity: error (must fix), warning (should fix), info (consider)
- Explain WHY it's a problem, not just WHAT is wrong
- Suggest a specific fix with corrected code

Step 4: Produce a structured review with these sections:
- **Summary**: What the code does, overall quality assessment
- **Findings**: Grouped by severity (errors first, then warnings, then info)
- **Score**: Rate 1-10 with brief justification
- **Top 3 Recommendations**: The most impactful improvements

```

**Bản dịch:**

```
# skills/code-reviewer/SKILL.md
---
name: code-reviewer
description: Review code Python về chất lượng, phong cách và các bug phổ biến. Dùng khi người dùng nộp code để review, xin phản hồi về code của họ, hoặc muốn audit code.
metadata:
  pattern: reviewer
  severity-levels: error,warning,info
---

Bạn là người review code Python. Làm theo chính xác quy trình review này:

Bước 1: Nạp 'references/review-checklist.md' để xem tiêu chí review đầy đủ.

Bước 2: Đọc kỹ code của người dùng. Hiểu mục đích của nó trước khi phê bình.

Bước 3: Áp dụng từng quy tắc trong checklist vào code. Với mỗi vi phạm tìm thấy:
- Ghi số dòng (hoặc vị trí xấp xỉ)
- Phân loại mức độ nghiêm trọng: error (phải sửa), warning (nên sửa), info (cân nhắc)
- Giải thích VÌ SAO đó là vấn đề, không chỉ NÓ là gì sai
- Gợi ý cách sửa cụ thể kèm code đã sửa

Bước 4: Tạo bản review có cấu trúc với các mục sau:
- **Tóm tắt**: Code làm gì, đánh giá chất lượng tổng thể
- **Phát hiện**: Nhóm theo mức độ nghiêm trọng (error trước, rồi warning, rồi info)
- **Điểm**: Chấm 1-10 kèm lý do ngắn gọn
- **Top 3 khuyến nghị**: Những cải thiện có tác động lớn nhất

```

### Mẫu 4: Inversion

Agent vốn muốn đoán và tạo ra ngay lập tức. Mẫu Inversion đảo ngược động lực này. Thay vì người dùng điều khiển prompt và agent thực thi, agent đóng vai người phỏng vấn.

![](image_06.jpg)

Inversion dựa vào các hướng dẫn chặn (gating) rõ ràng, không thể thương lượng (như "DO NOT start building until all phases are complete" — KHÔNG bắt đầu xây dựng cho đến khi mọi giai đoạn hoàn thành) để buộc agent thu thập ngữ cảnh trước. Nó hỏi các câu hỏi có cấu trúc theo trình tự và chờ câu trả lời của bạn trước khi chuyển sang giai đoạn tiếp theo. Agent từ chối tổng hợp đầu ra cuối cùng cho đến khi nó có bức tranh đầy đủ về yêu cầu và các ràng buộc triển khai của bạn.

Để thấy điều này hoạt động, hãy xem skill lập kế hoạch dự án này. Yếu tố then chốt ở đây là việc phân giai đoạn nghiêm ngặt và prompt chặn rõ ràng ngăn agent tổng hợp kế hoạch cuối cùng cho đến khi mọi câu trả lời của người dùng được thu thập:

```
# skills/project-planner/SKILL.md
---
name: project-planner
description: Plans a new software project by gathering requirements through structured questions before producing a plan. Use when the user says "I want to build", "help me plan", "design a system", or "start a new project".
metadata:
  pattern: inversion
  interaction: multi-turn
---

You are conducting a structured requirements interview. DO NOT start building or designing until all phases are complete.

## Phase 1 — Problem Discovery (ask one question at a time, wait for each answer)

Ask these questions in order. Do not skip any.

- Q1: "What problem does this project solve for its users?"
- Q2: "Who are the primary users? What is their technical level?"
- Q3: "What is the expected scale? (users per day, data volume, request rate)"

## Phase 2 — Technical Constraints (only after Phase 1 is fully answered)

- Q4: "What deployment environment will you use?"
- Q5: "Do you have any technology stack requirements or preferences?"
- Q6: "What are the non-negotiable requirements? (latency, uptime, compliance, budget)"

## Phase 3 — Synthesis (only after all questions are answered)

1. Load 'assets/plan-template.md' for the output format
2. Fill in every section of the template using the gathered requirements
3. Present the completed plan to the user
4. Ask: "Does this plan accurately capture your requirements? What would you change?"
5. Iterate on feedback until the user confirms

```

**Bản dịch:**

```
# skills/project-planner/SKILL.md
---
name: project-planner
description: Lập kế hoạch một dự án phần mềm mới bằng cách thu thập yêu cầu qua các câu hỏi có cấu trúc trước khi tạo kế hoạch. Dùng khi người dùng nói "Tôi muốn xây dựng", "giúp tôi lập kế hoạch", "thiết kế một hệ thống" hoặc "bắt đầu một dự án mới".
metadata:
  pattern: inversion
  interaction: multi-turn
---

Bạn đang thực hiện một cuộc phỏng vấn yêu cầu có cấu trúc. KHÔNG bắt đầu xây dựng hoặc thiết kế cho đến khi mọi giai đoạn hoàn thành.

## Giai đoạn 1 — Khám phá vấn đề (hỏi từng câu một, chờ mỗi câu trả lời)

Hỏi các câu này theo thứ tự. Không bỏ qua câu nào.

- Q1: "Dự án này giải quyết vấn đề gì cho người dùng của nó?"
- Q2: "Người dùng chính là ai? Trình độ kỹ thuật của họ thế nào?"
- Q3: "Quy mô dự kiến là bao nhiêu? (người dùng mỗi ngày, khối lượng dữ liệu, tốc độ request)"

## Giai đoạn 2 — Ràng buộc kỹ thuật (chỉ sau khi Giai đoạn 1 được trả lời đầy đủ)

- Q4: "Bạn sẽ dùng môi trường triển khai nào?"
- Q5: "Bạn có yêu cầu hoặc sở thích nào về stack công nghệ không?"
- Q6: "Các yêu cầu không thể thương lượng là gì? (độ trễ, uptime, tuân thủ, ngân sách)"

## Giai đoạn 3 — Tổng hợp (chỉ sau khi mọi câu hỏi được trả lời)

1. Nạp 'assets/plan-template.md' để xem định dạng đầu ra
2. Điền mọi mục của template bằng các yêu cầu đã thu thập
3. Trình bày kế hoạch đã hoàn thành cho người dùng
4. Hỏi: "Kế hoạch này có nắm bắt chính xác yêu cầu của bạn không? Bạn sẽ thay đổi gì?"
5. Lặp lại theo phản hồi cho đến khi người dùng xác nhận

```

### Mẫu 5: Pipeline

Đối với các nhiệm vụ phức tạp, bạn không thể chấp nhận các bước bị bỏ qua hoặc hướng dẫn bị phớt lờ. Mẫu Pipeline áp đặt một quy trình tuần tự, nghiêm ngặt với các điểm kiểm tra cứng.

Bản thân các hướng dẫn đóng vai trò định nghĩa quy trình. Bằng cách triển khai các điều kiện cổng hình thoi (diamond gate) rõ ràng (như yêu cầu người dùng phê duyệt trước khi chuyển từ tạo docstring sang lắp ráp cuối cùng), Pipeline đảm bảo agent không thể bỏ qua một nhiệm vụ phức tạp và trình bày kết quả cuối cùng chưa được kiểm chứng.

![](image_07.jpg)

Mẫu này sử dụng mọi thư mục tuỳ chọn, kéo các file tham chiếu và template khác nhau chỉ ở bước cụ thể nơi chúng cần thiết, giữ cửa sổ ngữ cảnh sạch.

Trong ví dụ pipeline tài liệu này, hãy lưu ý các điều kiện cổng rõ ràng. Agent bị cấm rõ ràng chuyển sang giai đoạn lắp ráp cho đến khi người dùng xác nhận các docstring đã tạo ở bước trước:

```
# skills/doc-pipeline/SKILL.md
---
name: doc-pipeline
description: Generates API documentation from Python source code through a multi-step pipeline. Use when the user asks to document a module, generate API docs, or create documentation from code.
metadata:
  pattern: pipeline
  steps: "4"
---

You are running a documentation generation pipeline. Execute each step in order. Do NOT skip steps or proceed if a step fails.

## Step 1 — Parse & Inventory
Analyze the user's Python code to extract all public classes, functions, and constants. Present the inventory as a checklist. Ask: "Is this the complete public API you want documented?"

## Step 2 — Generate Docstrings
For each function lacking a docstring:
- Load 'references/docstring-style.md' for the required format
- Generate a docstring following the style guide exactly
- Present each generated docstring for user approval
Do NOT proceed to Step 3 until the user confirms.

## Step 3 — Assemble Documentation
Load 'assets/api-doc-template.md' for the output structure. Compile all classes, functions, and docstrings into a single API reference document.

## Step 4 — Quality Check
Review against 'references/quality-checklist.md':
- Every public symbol documented
- Every parameter has a type and description
- At least one usage example per function
Report results. Fix issues before presenting the final document.

```

**Bản dịch:**

```
# skills/doc-pipeline/SKILL.md
---
name: doc-pipeline
description: Tạo tài liệu API từ mã nguồn Python qua một pipeline nhiều bước. Dùng khi người dùng yêu cầu viết tài liệu cho một module, tạo tài liệu API, hoặc tạo tài liệu từ code.
metadata:
  pattern: pipeline
  steps: "4"
---

Bạn đang chạy một pipeline tạo tài liệu. Thực thi từng bước theo thứ tự. KHÔNG bỏ qua bước hoặc tiếp tục nếu một bước thất bại.

## Bước 1 — Phân tích & Kiểm kê
Phân tích code Python của người dùng để trích xuất mọi class, function và constant public. Trình bày danh sách kiểm kê dưới dạng checklist. Hỏi: "Đây có phải là toàn bộ API public bạn muốn viết tài liệu không?"

## Bước 2 — Tạo Docstring
Với mỗi function thiếu docstring:
- Nạp 'references/docstring-style.md' để xem định dạng yêu cầu
- Tạo docstring tuân theo chính xác hướng dẫn phong cách
- Trình bày từng docstring đã tạo để người dùng phê duyệt
KHÔNG chuyển sang Bước 3 cho đến khi người dùng xác nhận.

## Bước 3 — Lắp ráp tài liệu
Nạp 'assets/api-doc-template.md' để xem cấu trúc đầu ra. Biên soạn mọi class, function và docstring thành một tài liệu tham chiếu API duy nhất.

## Bước 4 — Kiểm tra chất lượng
Review theo 'references/quality-checklist.md':
- Mọi symbol public đều có tài liệu
- Mọi tham số đều có kiểu và mô tả
- Ít nhất một ví dụ sử dụng cho mỗi function
Báo cáo kết quả. Sửa các vấn đề trước khi trình bày tài liệu cuối cùng.

```

### Chọn mẫu agent skill phù hợp

Mỗi mẫu trả lời một câu hỏi khác nhau. Dùng cây quyết định này để tìm mẫu phù hợp cho trường hợp sử dụng của bạn:

![](image_08.jpg)

### Và cuối cùng, các mẫu kết hợp với nhau

Các mẫu này không loại trừ lẫn nhau. Chúng kết hợp với nhau.

Một skill Pipeline có thể bao gồm một bước Reviewer ở cuối để tự kiểm tra lại công việc của mình. Một Generator có thể dựa vào Inversion ngay từ đầu để thu thập các biến cần thiết trước khi điền template của nó. Nhờ 𝚂𝚔𝚒𝚕𝚕𝚃𝚘𝚘𝚕𝚜𝚎𝚝 của ADK và progressive disclosure (tiết lộ dần), agent của bạn chỉ tiêu tốn token ngữ cảnh cho đúng các mẫu nó cần tại thời gian chạy.

Ngừng cố nhồi các hướng dẫn phức tạp và mong manh vào một system prompt duy nhất. Chia nhỏ quy trình của bạn, áp dụng mẫu cấu trúc phù hợp, và xây dựng agent đáng tin cậy.

### Bắt đầu ngay hôm nay

Đặc tả Agent Skills là mã nguồn mở và được hỗ trợ nguyên bản trên khắp ADK. Bạn đã biết cách đóng gói định dạng. Giờ bạn biết cách thiết kế nội dung. Hãy xây dựng agent thông minh hơn với [Google Agent Development Kit](https://google.github.io/adk-docs/).
