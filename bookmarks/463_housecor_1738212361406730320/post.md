# Problem: We need to upgrade an npm package. But upgrading in one PR will create a big, ris

- **Tác giả:** Cory House (@housecor)
- **Thời gian:** 2023-12-22 21:58:16 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/housecor/status/1738212361406730320
- **Loại:** post

Problem: We need to upgrade an npm package. But upgrading in one PR will create a big, risky PR. 

Solution: 
1. Use npm package aliases. This allows running two versions of the same package.
2. Migrate to the new version one file at a time via multiple PRs.

Example: https://x.com/housecor/status/1738212361406730320/photo/1

![](image_01.jpg)
