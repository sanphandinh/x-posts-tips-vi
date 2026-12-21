# prompt tự cải thiện cho codex

- **Tác giả:** Greg Brockman (@gdb)
- **Thời gian:** 2026-05-25 00:18:49 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/gdb/status/2058598608224858442
- **Loại:** post

prompt tự cải thiện cho codex

---

## Bài được quote — Vaibhav (VB) Srivastav (@reach_vb)

https://x.com/reach_vb/status/2058538305872949490

> UPDATE: Came up with an even better version of this prompt after the feedback
> 
> Ask Codex to look across your sessions, Memories, and Chronicle, identify patterns, reuse what already exists, and only create the smallest useful skill, subagent, or automation.
> 
> "Look back over my recent work from the last 30 days, or all available history if shorter, and identify repeated manual workflows worth packaging.
> 
> Use available evidence in this order:
> - Recent Codex sessions and task summaries.
> - Codex Memories and rollout summaries to find patterns repeated across sessions.
> - Chronicle, if enabled, to spot repeated work outside Codex. Use Chronicle for discovery only; confirm important details in the relevant source system when possible.
> - Existing skills, custom agents, and automations, so you reuse or extend what already exists instead of duplicating it.
> 
> Look broadly for work that is repeated, time-consuming, error-prone, context-heavy, or benefits from a consistent process. Include workflows across coding, research, writing, planning, communication, operations, analysis, and personal administration.
> 
> Only act on a candidate when it:
> - occurred at least twice, or is clearly likely to recur and costly to repeat;
> - has stable inputs, a repeatable procedure, and a clear output or stopping condition;
> - would materially improve speed, quality, consistency, or reliability;
> - is not already adequately covered.
> 
> Choose the smallest appropriate form:
> - Skill: a reusable workflow or playbook.
> - Custom subagent: a bounded specialist role or investigation task suitable for delegation.
> - Automation: a scheduled or recurring check, report, reminder, or monitor.
> - Skip: work that is too one-off, ambiguous, sensitive, or poorly evidenced to package.
> 
> First produce a compact shortlist with:
> - repeated workflow
> - supporting evidence and dates
> - frequency/confidence
> - recommended form: skill, subagent, automation, extend existing, or skip
> - why it is or is not worth creating
> 
> Then create only the high-confidence missing items. Keep them narrow, practical, source-aware, and easy to validate. Do not create speculative, overlapping, or overly broad assets.
> 
> Finish with:
> - what you created or extended
> - what you deliberately skipped
> - what needs more evidence before packaging"

Bản dịch:

> CẬP NHẬT: Đã nghĩ ra một phiên bản còn tốt hơn của prompt này sau phản hồi
> 
> Hãy yêu cầu Codex xem xét các phiên làm việc, Memories và Chronicle của bạn, xác định các mẫu, tái sử dụng những gì đã tồn tại, và chỉ tạo skill, subagent hoặc automation hữu ích nhỏ nhất.
> 
> "Hãy xem lại công việc gần đây của tôi trong 30 ngày qua, hoặc toàn bộ lịch sử có sẵn nếu ngắn hơn, và xác định các quy trình thủ công lặp lại đáng đóng gói.
> 
> Sử dụng bằng chứng có sẵn theo thứ tự này:
> - Các phiên Codex gần đây và tóm tắt nhiệm vụ.
> - Codex Memories và tóm tắt rollout để tìm các mẫu lặp lại qua các phiên.
> - Chronicle, nếu được bật, để phát hiện công việc lặp lại bên ngoài Codex. Chỉ dùng Chronicle để khám phá; xác nhận các chi tiết quan trọng trong hệ thống nguồn liên quan khi có thể.
> - Các skill, agent tùy chỉnh và automation hiện có, để bạn tái sử dụng hoặc mở rộng những gì đã tồn tại thay vì sao chép nó.
> 
> Hãy xem xét rộng rãi công việc lặp lại, tốn thời gian, dễ lỗi, nặng ngữ cảnh, hoặc hưởng lợi từ một quy trình nhất quán. Bao gồm các quy trình trong lập trình, nghiên cứu, viết lách, lập kế hoạch, giao tiếp, vận hành, phân tích và quản trị cá nhân.
> 
> Chỉ hành động với một ứng viên khi nó:
> - đã xảy ra ít nhất hai lần, hoặc rõ ràng có khả năng lặp lại và tốn kém khi lặp lại;
> - có đầu vào ổn định, một quy trình có thể lặp lại, và đầu ra hoặc điều kiện dừng rõ ràng;
> - sẽ cải thiện đáng kể tốc độ, chất lượng, tính nhất quán hoặc độ tin cậy;
> - chưa được bao phủ đầy đủ.
> 
> Chọn hình thức phù hợp nhỏ nhất:
> - Skill: một quy trình hoặc playbook có thể tái sử dụng.
> - Subagent tùy chỉnh: một vai trò chuyên gia có giới hạn hoặc nhiệm vụ điều tra phù hợp để giao phó.
> - Automation: một kiểm tra, báo cáo, lời nhắc hoặc giám sát theo lịch hoặc lặp lại.
> - Bỏ qua: công việc quá một lần, mơ hồ, nhạy cảm hoặc bằng chứng kém để đóng gói.
> 
> Trước tiên, tạo một danh sách rút gọn súc tích với:
> - quy trình lặp lại
> - bằng chứng hỗ trợ và ngày tháng
> - tần suất/độ tin cậy
> - hình thức được đề xuất: skill, subagent, automation, mở rộng hiện có, hoặc bỏ qua
> - vì sao nó đáng hoặc không đáng tạo
> 
> Sau đó chỉ tạo các mục còn thiếu có độ tin cậy cao. Giữ chúng hẹp, thực tế, nhận biết nguồn và dễ xác thực. Không tạo các tài sản suy đoán, chồng chéo hoặc quá rộng.
> 
> Kết thúc với:
> - những gì bạn đã tạo hoặc mở rộng
> - những gì bạn cố tình bỏ qua
> - những gì cần thêm bằng chứng trước khi đóng gói"

![](image_01.jpg)
