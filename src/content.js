// TOÀN BỘ NỘI DUNG CỦA TRANG NẰM Ở ĐÂY. Sửa chữ trong file này rồi commit, web tự cập nhật.

export const profile = {
  name: ['Dương', 'Văn', 'Chiến'],
  role: 'Business Administration Student',
  tagline: 'Turning Digital Knowledge Into Real-World Capabilities.',
  // Ảnh chân dung: thay 4 file cùng tên trong public/images để đổi ảnh.
  portrait: { gray: 'images/chan-dung-xam', color: 'images/chan-dung-mau', alt: 'Chân dung Dương Văn Chiến đang chăm chú nhìn vào chiếc máy ảnh trên tay' },
  facts: [
    { label: 'University', value: 'Trường Đại học Kinh tế – ĐHQGHN' },
    { label: 'Major', value: 'Quản trị kinh doanh' },
    { label: 'Projects', value: 'Sản phẩm học tập', number: 6 },
  ],
}

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'goals', label: 'Goals' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  bio: [
    'Mình là Dương Văn Chiến, sinh viên ngành Quản trị kinh doanh tại Trường Đại học Kinh tế – Đại học Quốc gia Hà Nội. Mình thích nhìn mọi thứ dưới góc độ vận hành: một quy trình chạy ra sao, chỗ nào đang tốn thời gian và có thể tối ưu bằng công cụ số như thế nào.',
    'Ngoài giờ học, mình chơi game và đi du lịch. Game rèn cho mình phản xạ ra quyết định nhanh trong tình huống có giới hạn, còn những chuyến đi cho mình cơ hội quan sát thực tế về cách người ta kinh doanh ở mỗi nơi.',
  ],
  mindset: ['Quan sát thực tế', 'Phân tích quy trình', 'Tối ưu bằng công cụ số'],
  hobbies: [
    { icon: 'game', title: 'Gaming', text: 'Phản xạ ra quyết định nhanh trong tình huống có giới hạn.' },
    { icon: 'travel', title: 'Traveling', text: 'Quan sát cách người ta kinh doanh ở mỗi nơi.' },
  ],
  purpose: [
    'Hệ thống lại toàn bộ kỹ năng số đã học trong một sản phẩm thống nhất.',
    'Lưu trữ các sản phẩm cá nhân để dễ truy cập và chia sẻ.',
    'Xây dựng hồ sơ năng lực phục vụ việc giới thiệu bản thân khi ứng tuyển thực tập.',
  ],
}

export const goals = [
  {
    title: 'Academic Goals',
    subtitle: 'Mục tiêu học tập',
    items: [
      'Tốt nghiệp xuất sắc.',
      'Đạt nhiều thành tựu trong học tập và nghiên cứu khoa học.',
      'Tích lũy thật nhiều kinh nghiệm để thành công.',
    ],
  },
  {
    title: 'Personal Direction',
    subtitle: 'Định hướng cá nhân',
    items: [
      'Trở thành một doanh nhân thành đạt.',
      'Phát triển tư duy kinh doanh và khả năng quản trị.',
      'Biết tổ chức dữ liệu, thẩm định thông tin trước khi ra quyết định.',
      'Sử dụng AI để nâng cao hiệu quả công việc nhưng vẫn kiểm soát chất lượng.',
    ],
  },
]

// Báo cáo PDF: chép file vào public/reports/bai-1.pdf ... bai-6.pdf, nút tải sẽ tự hiện.
// Ảnh minh chứng: chép vào public/evidence/bai-1/ ... bai-6/, ảnh sẽ tự hiện trong trang chi tiết.
export const projects = [
  {
    id: 1,
    topic: 'Máy tính & thiết bị ngoại vi',
    title: 'Thao tác cơ bản với tệp tin và thư mục',
    summary:
      'Thực hiện 12 bước thực hành trên File Explorer: tạo thư mục trên ổ dữ liệu, tạo và đổi tên tệp GhiChu.txt, xây dựng thư mục con TaiLieu, sao chép, di chuyển, xóa vào Thùng rác, xóa vĩnh viễn và khôi phục. Có ảnh chụp minh chứng từng bước.',
    goal: 'Thành thạo các thao tác nền tảng với tệp và thư mục, biết sắp xếp dữ liệu có quy tắc.',
    process: [
      'Tạo thư mục trên ổ dữ liệu.',
      'Tạo và đổi tên tệp GhiChu.txt.',
      'Xây dựng thư mục con TaiLieu.',
      'Sao chép và di chuyển tệp.',
      'Xóa vào Thùng rác, xóa vĩnh viễn và khôi phục.',
    ],
    output: 'Báo cáo 12 bước thực hành, có ảnh chụp minh chứng từng bước.',
    learned: 'Phân biệt rõ xóa tạm và xóa vĩnh viễn, biết cách khôi phục khi thao tác nhầm.',
  },
  {
    id: 2,
    topic: 'Khai thác dữ liệu & thông tin',
    title: 'Tìm kiếm và đánh giá thông tin học thuật',
    summary:
      'Nghiên cứu chủ đề tác động của mạng xã hội đến kết quả học tập của sinh viên. Báo cáo thu thập tài liệu từ nhiều cơ sở dữ liệu, phân tích hai mặt tích cực – tiêu cực và đánh giá độ tin cậy của từng nguồn.',
    goal: 'Tìm được tài liệu học thuật đúng chủ đề và biết nguồn nào đủ tin cậy để sử dụng.',
    process: [
      'Xác định chủ đề: tác động của mạng xã hội đến kết quả học tập của sinh viên.',
      'Thu thập tài liệu từ nhiều cơ sở dữ liệu.',
      'Phân tích hai mặt tích cực – tiêu cực.',
      'Đánh giá độ tin cậy của từng nguồn.',
    ],
    output: 'Báo cáo tổng hợp tài liệu kèm phần đánh giá độ tin cậy của từng nguồn.',
    learned: 'Đánh giá độ tin cậy của tài liệu trước khi trích dẫn, thay vì tin ngay kết quả tìm được đầu tiên.',
  },
  {
    id: 3,
    topic: 'Tổng quan trí tuệ nhân tạo',
    title: 'Viết Prompt hiệu quả cho các tác vụ học tập',
    summary:
      'Thực hiện ba tác vụ: tóm tắt tài liệu học thuật, giải thích khái niệm phức tạp và tạo bộ câu hỏi ôn tập. Mỗi tác vụ thử nghiệm nhiều cấp độ Prompt trên ChatGPT rồi so sánh chất lượng đầu ra.',
    goal: 'Hiểu cách viết Prompt ảnh hưởng thế nào đến chất lượng câu trả lời của AI.',
    process: [
      'Tác vụ 1: tóm tắt tài liệu học thuật.',
      'Tác vụ 2: giải thích khái niệm phức tạp.',
      'Tác vụ 3: tạo bộ câu hỏi ôn tập.',
      'Thử nghiệm nhiều cấp độ Prompt trên ChatGPT cho mỗi tác vụ.',
      'So sánh chất lượng đầu ra.',
    ],
    output: 'Bản so sánh đầu ra giữa các cấp độ Prompt của ba tác vụ.',
    learned: 'Viết Prompt có bối cảnh và ràng buộc rõ ràng.',
  },
  {
    id: 4,
    topic: 'Công cụ hợp tác trực tuyến',
    title: 'Kế hoạch Marketing cho ứng dụng di động',
    summary:
      'Dự án nhóm 04 gồm 5 thành viên, thực hiện trong một tuần (07–13/04/2026). Tôi đảm nhận vai trò trưởng nhóm kiêm phụ trách phân tích thị trường, phối hợp với các thành viên qua những nền tảng cộng tác trực tuyến.',
    goal: 'Sử dụng công cụ hợp tác trực tuyến để cùng nhóm hoàn thành một kế hoạch Marketing.',
    process: [
      'Nhóm 04 gồm 5 thành viên, làm việc trong một tuần (07–13/04/2026).',
      'Vai trò của mình: trưởng nhóm kiêm phụ trách phân tích thị trường.',
      'Phối hợp với các thành viên qua những nền tảng cộng tác trực tuyến.',
    ],
    output: 'Kế hoạch Marketing cho ứng dụng di động do cả nhóm thực hiện.',
    learned: 'Cách phân việc, giữ tiến độ và tổng hợp kết quả của cả nhóm đúng hạn.',
  },
  {
    id: 5,
    topic: 'Sáng tạo nội dung số',
    title: 'Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung',
    summary:
      'Báo cáo trình bày chính sách của ĐHQGHN về sử dụng AI, sau đó áp dụng vào một nhiệm vụ cụ thể: chuẩn bị bài thuyết trình học thuật 15 phút về ứng dụng AI và dữ liệu lớn trong quản lý đô thị thông minh. Nội dung bao gồm các Prompt đã sử dụng, đầu ra của AI và cách chỉnh sửa để tạo thành sản phẩm hoàn chỉnh.',
    goal: 'Dùng AI tạo sinh để hỗ trợ làm nội dung, trong khuôn khổ chính sách của ĐHQGHN.',
    process: [
      'Trình bày chính sách của ĐHQGHN về sử dụng AI.',
      'Chọn nhiệm vụ: bài thuyết trình học thuật 15 phút về ứng dụng AI và dữ liệu lớn trong quản lý đô thị thông minh.',
      'Ghi lại các Prompt đã sử dụng và đầu ra của AI.',
      'Chỉnh sửa đầu ra để tạo thành sản phẩm hoàn chỉnh.',
    ],
    output: 'Nội dung bài thuyết trình 15 phút, kèm các Prompt, đầu ra của AI và cách chỉnh sửa.',
    learned: 'Đầu ra của AI cần được chỉnh sửa trước khi trở thành sản phẩm của mình.',
  },
  {
    id: 6,
    topic: 'An toàn & liêm chính học thuật',
    title: 'Sử dụng AI có trách nhiệm trong học tập',
    summary:
      'Phân tích chính sách của ĐHQGHN về sử dụng AI, sau đó ghi lại một nhiệm vụ thực tế: chuẩn bị bài thuyết trình về ứng dụng AI và dữ liệu lớn trong quản lý đô thị thông minh. Báo cáo kèm các Prompt đã dùng, cách kiểm chứng số liệu và chỉnh sửa đầu ra.',
    goal: 'Sử dụng AI minh bạch, có kiểm chứng và giữ được liêm chính học thuật.',
    process: [
      'Phân tích chính sách của ĐHQGHN về sử dụng AI.',
      'Ghi lại nhiệm vụ thực tế: chuẩn bị bài thuyết trình về ứng dụng AI và dữ liệu lớn trong quản lý đô thị thông minh.',
      'Lưu các Prompt đã dùng.',
      'Kiểm chứng số liệu và chỉnh sửa đầu ra.',
    ],
    output: 'Báo cáo kèm các Prompt đã dùng, cách kiểm chứng số liệu và chỉnh sửa đầu ra.',
    learned: 'Luôn kiểm chứng lại số liệu AI đưa ra trước khi sử dụng.',
  },
]

export const skills = [
  { icon: 'data', title: 'Data Organization', text: 'Sắp xếp tệp và thư mục có quy tắc, phân biệt rõ xóa tạm và xóa vĩnh viễn, biết cách khôi phục khi thao tác nhầm.' },
  { icon: 'evaluate', title: 'Information Evaluation', text: 'Đánh giá độ tin cậy của tài liệu trước khi trích dẫn, thay vì tin ngay kết quả tìm được đầu tiên.' },
  { icon: 'ai', title: 'AI Collaboration', text: 'Viết Prompt có bối cảnh và ràng buộc rõ ràng, luôn kiểm chứng lại số liệu AI đưa ra trước khi sử dụng.' },
  { icon: 'team', title: 'Team Leadership', text: 'Ở vai trò trưởng nhóm, học cách phân việc, giữ tiến độ và tổng hợp kết quả của cả nhóm đúng hạn.' },
]

export const quote = {
  text: 'Công cụ nào cũng chỉ nhanh bằng người dùng nó. Học phần này dạy mình rằng tốc độ chỉ có giá trị khi mình vẫn kiểm soát được chất lượng của thứ mình đưa ra.',
  author: 'Dương Văn Chiến',
}

export const contact = {
  lines: [
    'Sinh viên Quản trị kinh doanh – Trường Đại học Kinh tế, ĐHQGHN.',
    'Portfolio môn Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo.',
  ],
  thanks: 'Cảm ơn bạn đã ghé thăm Portfolio của mình.',
  // Điền value và href để biến dòng thành liên kết. Ví dụ email:
  // { icon: 'email', label: 'Email', value: 'ten@gmail.com', href: 'mailto:ten@gmail.com' }
  links: [
    { icon: 'email', label: 'Email', value: '', href: '' },
    { icon: 'github', label: 'GitHub', value: 'chien2007zzz-jpg', href: 'https://github.com/chien2007zzz-jpg' },
    { icon: 'linkedin', label: 'LinkedIn', value: '', href: '' },
  ],
}
