/**
 * Dev Log — Post Registry (single source of truth)
 * ------------------------------------------------
 * Every consumer reads from window.POSTS_REGISTRY:
 *   - Dev Log section on index.html (latest 3 entries)
 *   - blog.html archive (paginated, POSTS_PER_PAGE)
 *   - Post pages (prev/next pager)
 *   - API console preset 04 (GET /api/v1/posts)
 *   - Ctrl+K command palette (post search items, auto-injected)
 *
 * To add a new entry: create posts/<slug>.html (copy an existing post as
 * template), then prepend an object here. Nothing else needs editing —
 * entry numbering follows reverse-chronological order (newest = highest no).
 */
(function () {
    'use strict';

    window.POSTS_PER_PAGE = 3;

    window.POSTS_REGISTRY = [
        {
            entryNo: '004',
            slug: 'spring-boot-first-api',
            title: 'Những gì API đầu tiên dạy tôi',
            excerpt:
                'DTO tách khỏi entity, @Valid cứu cả buổi debug, và hóa ra 201 Created với 400 Bad Request không phải để cho có. Suy ngẫm sau endpoint Spring Boot đầu tiên.',
            date: '2026-11-05',
            readingTime: 6,
            tags: ['Spring Boot', 'REST API'],
            file: 'posts/spring-boot-first-api.html'
        },
        {
            entryNo: '003',
            slug: 'random-forest-auc-093',
            title: 'AUC 0.93 nghĩa là gì? Random Forest cho cảnh báo học tập',
            excerpt:
                'Con số 0.93 nghe rất đắt, nhưng nếu không giải thích được nó nghĩa là gì thì không nên đưa lên portfolio. Nhật ký huấn luyện Random Forest và những gì con số đó không nói.',
            date: '2026-10-18',
            readingTime: 7,
            tags: ['R Studio', 'Machine Learning'],
            file: 'posts/random-forest-auc-093.html'
        },
        {
            entryNo: '002',
            slug: 'btree-index-142ms-to-084ms',
            title: 'B-Tree index cứu một endpoint: 142ms → 0.84ms',
            excerpt:
                'Endpoint truy vấn chậm dần khi dữ liệu lớn lên. EXPLAIN ANALYZE chỉ tay vào full table scan, và một composite index duy nhất đổi hết câu chuyện.',
            date: '2026-09-27',
            readingTime: 6,
            tags: ['MySQL', 'Database'],
            file: 'posts/btree-index-142ms-to-084ms.html'
        },
        {
            entryNo: '001',
            slug: 'from-o2n-to-onlogn',
            title: 'Từ O(2^N) xuống O(N log N): nhật ký một lần tối ưu',
            excerpt:
                'Một function sinh đề chạy 1,420ms và mình đã gần tối ưu nhầm chỗ. Bài học: đo trước, đọc lại đề sau, và tin vào bảng độ phức tạp.',
            date: '2026-09-06',
            readingTime: 7,
            tags: ['Algorithms', 'Optimization'],
            file: 'posts/from-o2n-to-onlogn.html'
        }
    ];
})();
