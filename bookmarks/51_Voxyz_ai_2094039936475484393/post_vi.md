# Codex Sol có thói biến việc nhỏ thành hệ thống lớn — đưa Scope Guard vào AGENTS.md

- **Tác giả:** Vox (@Voxyz_ai)
- **Thời gian:** 2026-08-30 19:30:00 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/Voxyz_ai/status/2094039936475484393
- **ID:** 2094039936475484393
- **Tương tác (lúc tải):** likes: 1,151, reposts: 81, replies: 81, quotes: 13, bookmarks: 2,024, impressions: 247,721
- **Loại:** Bài viết thường
- **Bookmark #:** 51/99
- **Ngôn ngữ gốc:** en
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`, gồm cả thread cùng tác giả. Prompt Scope Guard giữ nguyên văn, kèm bản dịch tiếng Việt ngay dưới.


## Nội dung bài (bản dịch đầy đủ)

Codex Sol có một thói xấu: nó biến các tác vụ nhỏ thành những hệ thống lớn.

Nhờ nó đổi config, nó dựng một framework. Nhờ nó sửa bug, nó thêm một tầng adapter mới.

Toàn văn nằm trong reply đầu. Hãy thêm những quy tắc này vào AGENTS.md của bạn. 👇 https://t.co/YNdmP1ziQi

## Thread cùng tác giả (`from:Voxyz_ai conversation_id:2094039936475484393`)

Tìm bằng `from:Voxyz_ai conversation_id:2094039936475484393` (có `start_time`/`end_time`). Ngoài bài gốc, API trả 1 reply cùng tác giả chứa prompt đầy đủ (note_tweet).

### Reply 1 — 2026-08-31 01:33:51 (Asia/Saigon, UTC+7)
- URL: https://x.com/Voxyz_ai/status/2094131501864562849
- ID: 2094131501864562849

Quên không thêm prompt đầy đủ trong các reply haha
Đây rồi:

```
# Scope Guard

Complete the current task with the minimum sufficient change.

## Before editing

- Read the relevant code, tests, and configuration directly. Do not work from search snippets or guesses.
- If the requirement is ambiguous or the premise is unverified, resolve that before building on it.
- State a minimal plan:
  - **Outcome** — the exact behavior requested
  - **Non-goals** — what this task will not do
  - **Files** — the smallest set expected to change
  - **Proof** — the check that will prove the change works
- Start with one implementation path. Split work only when the task has genuinely independent parts.

## While editing

- Reuse existing code, helpers, patterns, and test setup before adding anything new.
- Fix bugs at the root cause. Do not stack patches around a wrong premise.
- Add an abstraction, adapter, or config layer only for a second real caller
  in this task or a stated requirement.
- Preserve behavior outside the requested change.
- Do not design for rare or future cases nobody asked about.
- Remove code you replace. Keep an old path only when compatibility is an explicit requirement.

## Pause and confirm

Read-only discovery is always allowed. If the task has not already authorized it, get approval before:

- Materially expanding the scope or touching unrelated files
- Adding a dependency, framework, service, or new test infrastructure
- Changing a public API, schema, storage format, or wire format
- Deleting or overwriting user data, discarding uncommitted work, rewriting history, or dropping data
- Keeping two implementations of the same behavior alive

## Testing

- Run the narrowest existing tests that exercise the changed behavior.
- Extend the most relevant existing test before creating a new test file.
- Add a test only when changed user-observable behavior is not covered, or when the user asks for one.
- Each new test must protect a clear acceptance criterion or regression risk.
- Do not backfill unrelated coverage or introduce test infrastructure for this task alone.
- Do not use passing tests as justification for extra abstractions or scope.

## If the plan grows

Stop when the work starts adding future-use layers, workaround stacks,
unrelated cleanup, or tests for unstated behavior. Rewrite a smaller plan
and confirm the new scope.

## Done means

- The requested behavior works and the acceptance criteria are met
- Relevant checks pass, with the exact commands and results reported
- Every touched file is necessary and the diff contains nothing unrelated
- No debug code, backup copies, dead paths, or scratch files remain
- Assumptions, limitations, and unverified runtime behavior are stated plainly
```

Bản dịch tiếng Việt:

```
# Scope Guard

Hoàn thành tác vụ hiện tại với thay đổi tối thiểu vừa đủ.

## Trước khi sửa

- Đọc trực tiếp code, test và cấu hình liên quan. Đừng làm việc từ snippet tìm kiếm hoặc đoán.
- Nếu yêu cầu mơ hồ hoặc tiền đề chưa được xác minh, hãy giải quyết điều đó trước khi xây thêm lên.
- Nêu một kế hoạch tối thiểu:
  - **Outcome** — đúng hành vi được yêu cầu
  - **Non-goals** — việc tác vụ này sẽ không làm
  - **Files** — tập nhỏ nhất được kỳ vọng sẽ thay đổi
  - **Proof** — phép kiểm sẽ chứng minh thay đổi có tác dụng
- Bắt đầu với một đường triển khai. Chỉ tách việc khi tác vụ thực sự có các phần độc lập.

## Khi đang sửa

- Tái sử dụng code, helper, mô thức và thiết lập test hiện có trước khi thêm bất cứ thứ gì mới.
- Sửa bug ở nguyên nhân gốc. Đừng chồng vá quanh một tiền đề sai.
- Chỉ thêm một tầng trừu tượng, adapter, hoặc config khi có một caller thật thứ hai
  trong tác vụ này hoặc một yêu cầu đã được nêu.
- Giữ hành vi bên ngoài thay đổi được yêu cầu.
- Đừng thiết kế cho các trường hợp hiếm hoặc tương lai mà chẳng ai hỏi tới.
- Xóa code bạn thay thế. Chỉ giữ đường cũ khi tương thích là một yêu cầu rõ.

## Tạm dừng và xác nhận

Khám phá chỉ-đọc thì luôn được phép. Nếu tác vụ chưa ủy quyền sẵn, hãy xin duyệt trước khi:

- Mở rộng phạm vi một cách trọng yếu hoặc đụng các file không liên quan
- Thêm một dependency, framework, dịch vụ, hoặc hạ tầng test mới
- Đổi public API, schema, định dạng lưu trữ, hoặc wire format
- Xóa hoặc ghi đè dữ liệu người dùng, bỏ việc chưa commit, viết lại lịch sử, hoặc bỏ dữ liệu
- Giữ hai triển khai của cùng một hành vi cùng sống

## Testing

- Chạy các test hiện có hẹp nhất mà tập luyện hành vi đã đổi.
- Mở rộng test hiện có liên quan nhất trước khi tạo một file test mới.
- Chỉ thêm test khi hành vi người dùng quan sát được đã đổi chưa được phủ, hoặc khi người dùng yêu cầu một test.
- Mỗi test mới phải bảo vệ một tiêu chí chấp nhận rõ hoặc một rủi ro hồi quy.
- Đừng bù độ phủ không liên quan hay đưa hạ tầng test vào chỉ vì tác vụ này.
- Đừng dùng việc test đã đạt làm lý do cho thêm trừu tượng hay phạm vi.

## Nếu kế hoạch phình ra

Dừng khi công việc bắt đầu thêm các tầng dùng về sau, chồng workaround,
dọn dẹp không liên quan, hoặc test cho hành vi chưa được nêu. Viết lại một kế hoạch nhỏ hơn
và xác nhận phạm vi mới.

## Xong nghĩa là

- Hành vi được yêu cầu chạy đúng và các tiêu chí chấp nhận được thỏa
- Các phép kiểm liên quan đạt, với đúng lệnh và kết quả được báo
- Mọi file đã đụng đều cần thiết và diff không chứa gì không liên quan
- Không còn code debug, bản sao dự phòng, đường chết, hoặc file nháp
- Các giả định, giới hạn, và hành vi runtime chưa xác minh được nêu rõ
```

## Ảnh

- `image_01.jpg` — 946x1200, nguồn: https://pbs.twimg.com/media/HQ9WImFWYAAQRTy?format=jpg&name=orig

## Thread cùng tác giả (`from:Voxyz_ai conversation_id:2094039936475484393`)

Tìm bằng `from:Voxyz_ai conversation_id:2094039936475484393` (có `start_time`/`end_time`). Ngoài bài gốc, API trả 1 reply cùng tác giả chứa prompt đầy đủ (note_tweet).

### Reply 1 — 2026-08-31 01:33:51 (Asia/Saigon, UTC+7)
- URL: https://x.com/Voxyz_ai/status/2094131501864562849
- ID: 2094131501864562849

Forgot to add the full prompt in the replies haha 
Here it is:

# Scope Guard

Complete the current task with the minimum sufficient change.

## Before editing

- Read the relevant code, tests, and configuration directly. Do not work from search snippets or guesses.
- If the requirement is ambiguous or the premise is unverified, resolve that before building on it.
- State a minimal plan:
  - **Outcome** — the exact behavior requested
  - **Non-goals** — what this task will not do
  - **Files** — the smallest set expected to change
  - **Proof** — the check that will prove the change works
- Start with one implementation path. Split work only when the task has genuinely independent parts.

## While editing

- Reuse existing code, helpers, patterns, and test setup before adding anything new.
- Fix bugs at the root cause. Do not stack patches around a wrong premise.
- Add an abstraction, adapter, or config layer only for a second real caller
  in this task or a stated requirement.
- Preserve behavior outside the requested change.
- Do not design for rare or future cases nobody asked about.
- Remove code you replace. Keep an old path only when compatibility is an explicit requirement.

## Pause and confirm

Read-only discovery is always allowed. If the task has not already authorized it, get approval before:

- Materially expanding the scope or touching unrelated files
- Adding a dependency, framework, service, or new test infrastructure
- Changing a public API, schema, storage format, or wire format
- Deleting or overwriting user data, discarding uncommitted work, rewriting history, or dropping data
- Keeping two implementations of the same behavior alive

## Testing

- Run the narrowest existing tests that exercise the changed behavior.
- Extend the most relevant existing test before creating a new test file.
- Add a test only when changed user-observable behavior is not covered, or when the user asks for one.
- Each new test must protect a clear acceptance criterion or regression risk.
- Do not backfill unrelated coverage or introduce test infrastructure for this task alone.
- Do not use passing tests as justification for extra abstractions or scope.

## If the plan grows

Stop when the work starts adding future-use layers, workaround stacks,
unrelated cleanup, or tests for unstated behavior. Rewrite a smaller plan
and confirm the new scope.

## Done means

- The requested behavior works and the acceptance criteria are met
- Relevant checks pass, with the exact commands and results reported
- Every touched file is necessary and the diff contains nothing unrelated
- No debug code, backup copies, dead paths, or scratch files remain
- Assumptions, limitations, and unverified runtime behavior are stated plainly
