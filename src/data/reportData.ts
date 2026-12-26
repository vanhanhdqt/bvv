export type ComparisonCategory = 'all' | 'rules' | 'judgment' | 'accountability';

export type AdvantageLevel = 'ai-leads' | 'shared' | 'human-leads';

export interface ComparisonItem {
  id: string;
  title: string;
  category: Exclude<ComparisonCategory, 'all'>;
  categoryLabel: string;
  advantage: AdvantageLevel;
  advantageLabel: string;
  aiPosition: number; // 0..100 anchor solely for visual spectrum illustration (not a benchmark score)
  humanPosition: number;
  aiStrength: string;
  realityLimit: string;
  humanUpgrade: string;
  drillTitle: string;
  drillSteps: string[];
  reportRef: string;
}

export const COMPARISON_ITEMS: ComparisonItem[] = [
  {
    id: 'data-synthesis',
    title: 'Xử lý, tìm kiếm và tổng hợp dữ liệu lớn',
    category: 'rules',
    categoryLabel: 'Nhiệm vụ rõ quy tắc',
    advantage: 'ai-leads',
    advantageLabel: 'AI đang vượt rõ',
    aiPosition: 88,
    humanPosition: 34,
    aiStrength: 'Quét, đối chiếu và tóm tắt khối lượng tài liệu lớn nhanh hơn nhiều lần so với đọc thủ công.',
    realityLimit: 'Dễ bỏ sót ngữ cảnh ngầm hoặc đưa ra kết luận tự tin nếu dữ liệu đầu vào thiếu, nhiễu hoặc lỗi thời.',
    humanUpgrade: 'Chuyển từ “đọc và gom thông tin” sang “đặt tiêu chí lọc, kiểm chứng nguồn gốc và phát hiện điểm mâu thuẫn”.',
    drillTitle: 'Rèn kỹ năng kiểm định bản tóm tắt AI',
    drillSteps: [
      'Đưa một tài liệu chuyên môn thật để AI tóm tắt thành 5 ý chính.',
      'Tự đối chiếu lại 2 nhận định quan trọng nhất với văn bản gốc.',
      'Ghi lại ít nhất 1 chi tiết tinh tế hoặc ngoại lệ mà AI đã làm phẳng.',
    ],
    reportRef: 'Mục 4 & 7',
  },
  {
    id: 'coding-debug',
    title: 'Lập trình, phân tích mã và hỗ trợ sửa lỗi',
    category: 'rules',
    categoryLabel: 'Nhiệm vụ rõ quy tắc',
    advantage: 'ai-leads',
    advantageLabel: 'AI đang vượt rõ',
    aiPosition: 82,
    humanPosition: 48,
    aiStrength: 'Sinh đoạn mã chuẩn, rà lỗi cú pháp và giải thích cấu trúc mã nguồn rõ ràng trong tác vụ cục bộ.',
    realityLimit: 'Thành tích tốt ở bài kiểm tra nhỏ không đảm bảo thiết kế đúng kiến trúc hệ thống dài hạn và bảo mật thực tế.',
    humanUpgrade: 'Nâng cấp từ “viết cú pháp nhanh” lên “thiết kế hệ thống, xác định biên an toàn và kiểm thử tình huống ngoại lệ”.',
    drillTitle: 'Chuyển vai thành người duyệt thiết kế',
    drillSteps: [
      'Trước khi dùng AI sinh giải pháp, tự viết rõ yêu cầu đầu vào, đầu ra và 2 rủi ro có thể hỏng.',
      'Yêu cầu AI đề xuất phương án, rồi tự kiểm tra trường hợp biên và quyền truy cập.',
      'Lưu lại tiêu chí kiểm tra để dùng lặp lại cho lần sau.',
    ],
    reportRef: 'Mục 4 & 8',
  },
  {
    id: 'rule-optimization',
    title: 'Tối ưu phương án trong môi trường quy tắc rõ',
    category: 'rules',
    categoryLabel: 'Nhiệm vụ rõ quy tắc',
    advantage: 'ai-leads',
    advantageLabel: 'AI đang vượt rõ',
    aiPosition: 85,
    humanPosition: 40,
    aiStrength: 'Tìm kiếm nhanh các phương án tối ưu khi mục tiêu, ràng buộc và hàm đánh giá đã được định nghĩa rõ.',
    realityLimit: 'Ngoài đời thực, các mục tiêu thường xung đột nhau (chi phí, đạo đức, niềm tin khách hàng) và không có đáp án duy nhất.',
    humanUpgrade: 'Rèn năng lực định nghĩa “điều gì thực sự đáng tối ưu” trước khi giao bước tính toán cho AI.',
    drillTitle: 'Phân tách bài toán tối ưu khỏi giá trị',
    drillSteps: [
      'Chọn 1 quyết định công việc đang cân nhắc nhiều phương án.',
      'Liệt kê 2 ràng buộc định lượng giao cho AI so sánh.',
      'Tự xác định 1 tiêu chí con người (tác động lâu dài, uy tín) mà bảng tính không đo được.',
    ],
    reportRef: 'Mục 4',
  },
  {
    id: 'pattern-science',
    title: 'Nhận dạng mẫu, phân tích tài liệu khoa học và giả thuyết',
    category: 'judgment',
    categoryLabel: 'Phán đoán thực tế',
    advantage: 'shared',
    advantageLabel: 'Cần phối hợp người + AI',
    aiPosition: 78,
    humanPosition: 68,
    aiStrength: 'Phát hiện mẫu lặp trong văn bản, hình ảnh, âm thanh và gợi ý giả thuyết ban đầu từ kho tài liệu rộng.',
    realityLimit: 'Phạm vi benchmark hẹp và nhiễm dữ liệu khiến mô hình dễ nhầm giữa tương quan thống kê với nguyên nhân thực sự.',
    humanUpgrade: 'Giữ thói quen đặt giả thuyết độc lập và thiết kế phép thử thực tế thay vì tin ngay mẫu AI chỉ ra.',
    drillTitle: 'Đặt câu hỏi phản biện giả thuyết',
    drillSteps: [
      'Khi AI nêu một quy luật hoặc xu hướng, hỏi thêm: “Bằng chứng nào sẽ bác bỏ điều này?”',
      'Xác định điều kiện nào khiến mẫu đó ngừng đúng khi bối cảnh đổi.',
      'Thử kiểm chứng trên một tập dữ liệu nhỏ chưa từng đưa vào AI.',
    ],
    reportRef: 'Mục 4 (Hạn chế benchmark)',
  },
  {
    id: 'generalization-context',
    title: 'Khái quát hóa khi bối cảnh thực tế thay đổi',
    category: 'judgment',
    categoryLabel: 'Phán đoán thực tế',
    advantage: 'human-leads',
    advantageLabel: 'Lợi thế cốt lõi của con người',
    aiPosition: 42,
    humanPosition: 82,
    aiStrength: 'Có thể chuyển đổi văn phong và kết nối kiến thức rộng trong phạm vi đã quen thuộc với dữ liệu huấn luyện.',
    realityLimit: 'Điểm cao trong phòng thi không đảm bảo hoạt động ổn định khi điều kiện thay đổi hoặc xuất hiện tình huống lạ.',
    humanUpgrade: 'Đầu tư vào kinh nghiệm thực chiến đa bối cảnh, quan sát trực tiếp và khả năng ứng biến linh hoạt.',
    drillTitle: 'Thử nghiệm độ bền trước tình huống ngoại lệ',
    drillSteps: [
      'Chọn 1 quy trình đang dùng AI hiệu quả trong điều kiện bình thường.',
      'Tạo giả định 1 tình huống hiếm (dữ liệu thiếu, khách hàng bất thường, mục tiêu đổi gấp).',
      'Thiết kế bước xử lý thủ công hoặc kiểm tra chéo khi AI lúng túng.',
    ],
    reportRef: 'Mục 4 & 8',
  },
  {
    id: 'long-horizon-design',
    title: 'Điều hành, giảng dạy và thiết kế hệ thống dài hạn',
    category: 'judgment',
    categoryLabel: 'Phán đoán thực tế',
    advantage: 'human-leads',
    advantageLabel: 'Lợi thế cốt lõi của con người',
    aiPosition: 34,
    humanPosition: 88,
    aiStrength: 'Hỗ trợ soạn khung chương trình, mô phỏng kịch bản và tổng hợp phản hồi từ nhiều nguồn rời rạc.',
    realityLimit: 'Các nhiệm vụ dài hạn, liên quan đến tâm lý con người và tổ chức rất khó xác minh bằng đáp án đúng/sai đơn giản.',
    humanUpgrade: 'Rèn kỹ năng dẫn dắt mục tiêu dài hạn, lắng nghe động lực con người và duy trì nhất quán qua nhiều quý.',
    drillTitle: 'Xây dựng vòng phản hồi dài hạn',
    drillSteps: [
      'Xác định 1 mục tiêu kéo dài 3–6 tháng không có thước đo đúng/sai tức thì.',
      'Tách các mốc kiểm tra hành vi thực tế hàng tuần do chính bạn quan sát.',
      'Chỉ dùng AI để hệ thống hóa ghi chú, không giao việc chọn ưu tiên chiến lược.',
    ],
    reportRef: 'Mục 4',
  },
  {
    id: 'high-stakes-responsibility',
    title: 'Quyết định rủi ro cao và chịu trách nhiệm khi sai sót',
    category: 'accountability',
    categoryLabel: 'Trách nhiệm & kiểm soát',
    advantage: 'human-leads',
    advantageLabel: 'Lợi thế cốt lõi của con người',
    aiPosition: 22,
    humanPosition: 94,
    aiStrength: 'Cung cấp danh sách rủi ro gợi ý và mô phỏng nhanh các phương án để con người cân nhắc trước khi quyết.',
    realityLimit: 'AI không thể gánh trách nhiệm pháp lý, đạo đức hay thiệt hại thực tế khi một quyết định sai gây hậu quả.',
    humanUpgrade: 'Rèn kỷ luật giữ quyền quyết định cuối cùng, phân quyền rõ ràng, lưu vết và sẵn sàng phương án quay lại thủ công.',
    drillTitle: 'Thiết lập chốt chặn cho quyết định quan trọng',
    drillSteps: [
      'Đánh dấu các quyết định trong công việc có chi phí sai sót cao.',
      'Quy định bắt buộc phải có bước kiểm tra độc lập của con người trước khi thực thi.',
      'Ghi lại lý do quyết định và phương án khôi phục nếu kết quả lệch dự kiến.',
    ],
    reportRef: 'Mục 8 & 9',
  },
  {
    id: 'independent-verification',
    title: 'Phân biệt tuyên bố truyền thông và kiểm chứng độc lập',
    category: 'accountability',
    categoryLabel: 'Trách nhiệm & kiểm soát',
    advantage: 'human-leads',
    advantageLabel: 'Lợi thế cốt lõi của con người',
    aiPosition: 28,
    humanPosition: 90,
    aiStrength: 'Hỗ trợ tìm kiếm nhanh các bài báo, báo cáo liên quan và so sánh từ ngữ giữa nhiều nguồn.',
    realityLimit: 'Lãnh đạo công ty công nghệ có lợi ích riêng; lời tuyên bố tự thân không phải phép đo khoa học độc lập.',
    humanUpgrade: 'Rèn tư duy phản biện nguồn tin: phân biệt dữ liệu đo lường, lời tự tuyên bố, quan điểm cá nhân và luật đã có hiệu lực.',
    drillTitle: 'Áp dụng 3 câu hỏi khi đọc tin AI nóng',
    drillSteps: [
      'Xác định ai nói câu đó và lợi ích của họ là gì.',
      'Tách riêng phần “phạm vi hẹp” (ví dụ: ở một số khía cạnh) khỏi tiêu đề giật gân.',
      'Kiểm tra xem đã có đánh giá độc lập hoặc văn bản pháp lý chính thức chưa.',
    ],
    reportRef: 'Mục 1, 7 & Ghi chú phương pháp',
  },
];

export interface AiTier {
  id: 'narrow' | 'agi' | 'asi';
  label: string;
  englishTerm: string;
  definition: string;
  currentStatus: string;
  statusNote: string;
  mistakeToAvoid: string;
  humanAction: string;
}

export const AI_TIERS: AiTier[] = [
  {
    id: 'narrow',
    label: 'AI chuyên biệt',
    englishTerm: 'Narrow AI',
    definition: 'Hệ thống làm tốt một hoặc một nhóm nhiệm vụ nhất định có mục tiêu và tiêu chí đánh giá tương đối rõ.',
    currentStatus: 'Đang hiện diện và tác động thực tế',
    statusNote: 'Đây là tầng năng lực đã có bằng chứng mạnh trong nhiều tác vụ cụ thể và bài kiểm tra chuyên biệt.',
    mistakeToAvoid: 'Nghĩ rằng vì chưa có AGI nên AI chưa làm thay đổi công việc và giá trị nghề nghiệp của mình.',
    humanAction: 'Đánh giá lại từng quy trình lặp lại ngay bây giờ; dùng AI để tăng tốc nhưng luôn giữ khâu kiểm tra chất lượng.',
  },
  {
    id: 'agi',
    label: 'Trí tuệ nhân tạo tổng quát',
    englishTerm: 'AGI',
    definition: 'Hệ thống có khả năng học và thực hiện nhiều loại nhiệm vụ trí tuệ trong phạm vi rộng.',
    currentStatus: 'Chưa có bằng chứng thống nhất',
    statusNote: 'Chưa tồn tại một định nghĩa vận hành và phép thử duy nhất được toàn ngành công nhận để kết luận AGI đã xuất hiện.',
    mistakeToAvoid: 'Đánh đồng câu nói “AI vượt con người ở một số khía cạnh” của Sam Altman với việc AGI đã thành hiện thực.',
    humanAction: 'Rèn năng lực học liên ngành, khái quát hóa giữa các lĩnh vực và làm chủ những bài toán khó đóng khung.',
  },
  {
    id: 'asi',
    label: 'Siêu trí tuệ',
    englishTerm: 'ASI',
    definition: 'Khái niệm chỉ hệ thống vượt trội đáng kể so với con người trên nhiều lĩnh vực trí tuệ.',
    currentStatus: 'Khái niệm lý thuyết, chưa tồn tại',
    statusNote: 'Không thể suy luận siêu trí tuệ đã tồn tại từ các điểm số chuyên biệt hiện tại; đây vẫn là chủ đề tranh luận chính sách dài hạn.',
    mistakeToAvoid: 'Để nỗi sợ hoặc sự cường điệu về siêu trí tuệ làm bạn tê liệt hoặc bỏ bê kỹ năng thực tế trước mắt.',
    humanAction: 'Theo dõi tiêu chuẩn an toàn và trách nhiệm giải trình, đồng thời tập trung nâng cấp bản thân ở năng lực phán đoán thực tế.',
  },
];

export interface BenchmarkFlaw {
  id: string;
  title: string;
  problem: string;
  realLifeLesson: string;
}

export const BENCHMARK_FLAWS: BenchmarkFlaw[] = [
  {
    id: 'narrow-scope',
    title: '01. Phạm vi hẹp',
    problem: 'Bài kiểm tra có thể chỉ đo một lát cắt rất nhỏ của năng lực trí tuệ.',
    realLifeLesson: 'Đừng đánh giá một công cụ (hay chính bản thân mình) chỉ qua một thước đo đơn lẻ.',
  },
  {
    id: 'data-contamination',
    title: '02. Nhiễm dữ liệu',
    problem: 'Câu hỏi hoặc đáp án tương tự có thể đã nằm sẵn trong dữ liệu huấn luyện.',
    realLifeLesson: 'Học thuộc mẫu cũ sẽ bị lỗi thời; hãy luyện tư duy trên bài toán thực tế mới phát sinh.',
  },
  {
    id: 'teaching-to-test',
    title: '03. Tối ưu hóa theo bài thi',
    problem: 'Mô hình có thể đạt điểm rất cao mà không hình thành năng lực tổng quát tương ứng.',
    realLifeLesson: 'Đừng chạy theo thành tích bề mặt hay chứng chỉ nếu không tạo được kết quả thật trong công việc.',
  },
  {
    id: 'generalization',
    title: '04. Khả năng khái quát',
    problem: 'Kết quả tốt trong phòng thử nghiệm không đảm bảo hoạt động tốt khi bối cảnh đổi.',
    realLifeLesson: 'Giá trị của bạn nằm ở khả năng thích nghi và xử lý khi điều kiện thực tế khác với kịch bản mẫu.',
  },
  {
    id: 'long-horizon',
    title: '05. Nhiệm vụ dài hạn và khó xác minh',
    problem: 'Điều hành tổ chức, giảng dạy hay thiết kế hệ thống không thể chấm bằng đáp án đúng/sai đơn giản.',
    realLifeLesson: 'Càng tiến lên công việc đòi hỏi tầm nhìn dài hạn và sự tin cậy, khoảng trống dành cho con người càng lớn.',
  },
];

export interface SharpQuestion {
  id: string;
  shortLabel: string;
  question: string;
  badHabit: string;
  betterExample: string;
}

export const SHARP_QUESTIONS: SharpQuestion[] = [
  {
    id: 'who',
    shortLabel: 'Vượt ai?',
    question: 'Hệ thống đang được so sánh với ai?',
    badHabit: 'Nói chung chung “AI giỏi hơn con người”.',
    betterExample: 'So với người mới vào nghề, người làm đúng quy trình, hay chuyên gia 10 năm kinh nghiệm xử lý ngoại lệ?',
  },
  {
    id: 'task',
    shortLabel: 'Nhiệm vụ nào?',
    question: 'Cụ thể trong nhiệm vụ nào của quy trình?',
    badHabit: 'Coi cả nghề nghiệp là một khối duy nhất dễ bị thay thế.',
    betterExample: 'AI vượt ở bước soạn thảo nháp và rà lỗi, nhưng yếu ở bước đàm phán ưu tiên và chịu trách nhiệm cuối.',
  },
  {
    id: 'condition',
    shortLabel: 'Điều kiện nào?',
    question: 'Hiệu suất đó đạt được dưới điều kiện nào?',
    badHabit: 'Tin rằng kết quả demo hoàn hảo sẽ tự động đúng trong môi trường thật.',
    betterExample: 'Dữ liệu đầu vào có sạch không? Đã có người chuẩn hóa yêu cầu và chặn lỗi trước đó chưa?',
  },
  {
    id: 'method',
    shortLabel: 'Đo bằng gì?',
    question: 'Năng lực được đo bằng phương pháp nào?',
    badHabit: 'Chỉ nhìn điểm số quảng cáo hoặc một phát biểu trên mạng xã hội.',
    betterExample: 'Đo bằng thời gian hoàn thành, tỷ lệ lỗi thực tế, chi phí kiểm tra lại và đánh giá độc lập.',
  },
  {
    id: 'stability',
    shortLabel: 'Có lặp lại ổn định?',
    question: 'Kết quả có lặp lại ổn định trong thực tế không?',
    badHabit: 'Choáng ngợp trước một lần chạy ấn tượng duy nhất.',
    betterExample: 'Qua 20 ca làm việc thật (kể cả ca khó), độ tin cậy có đủ cao để đưa vào quy trình hay không?',
  },
];

export interface LeaderPerspective {
  id: string;
  name: string;
  org: string;
  stanceGroup: 'oversight' | 'open-market' | 'pragmatic';
  stanceLabel: string;
  summary: string;
  takeawayForYou: string;
}

export const LEADER_PERSPECTIVES: LeaderPerspective[] = [
  {
    id: 'altman',
    name: 'Sam Altman',
    org: 'OpenAI',
    stanceGroup: 'oversight',
    stanceLabel: 'Giám sát tiên phong',
    summary: 'Kêu gọi lập cơ quan liên bang Mỹ giám sát hệ thống AI tiên tiến, đặt ngưỡng năng lực, tiêu chuẩn an toàn và cân nhắc giới hạn năng lực tương quan với con người. Nói OpenAI chủ động làm chậm tốc độ để ưu tiên an toàn.',
    takeawayForYou: 'Cần đặt lời tuyên bố cạnh dữ liệu kiểm toán độc lập; đồng thời ghi nhận đề xuất cơ quan mới chưa phải luật.',
  },
  {
    id: 'amodei',
    name: 'Dario Amodei',
    org: 'Anthropic',
    stanceGroup: 'oversight',
    stanceLabel: 'Giám sát tiên phong',
    summary: 'Ủng hộ cách tiếp cận quản lý đối với các mô hình AI tiên tiến.',
    takeawayForYou: 'Nhắc nhở rằng an toàn của hệ thống mạnh cần tiêu chuẩn kiểm soát rõ chứ không thể phó mặc hoàn toàn cho tốc độ ra mắt.',
  },
  {
    id: 'lecun',
    name: 'Yann LeCun',
    org: 'AMI Labs, cựu Meta',
    stanceGroup: 'open-market',
    stanceLabel: 'Cạnh tranh & mã nguồn mở',
    summary: 'Chỉ trích cách tiếp cận mà ông cho rằng có thể hạn chế AI mã nguồn mở và tạo lợi thế tập trung cho một số ít công ty. (Đây là quan điểm/nhận định của LeCun.)',
    takeawayForYou: 'Khi đánh giá chính sách AI, luôn hỏi quy định đó bảo vệ công chúng hay vô tình thu hẹp cơ hội của doanh nghiệp nhỏ và cộng đồng mở.',
  },
  {
    id: 'huang',
    name: 'Jensen Huang',
    org: 'Nvidia',
    stanceGroup: 'pragmatic',
    stanceLabel: 'Vấn đề thực tế & luật hiện hành',
    summary: 'Nhấn mạnh nên xử lý các vấn đề thực tế và xem xét luật hiện hành trước khi bổ sung thêm quy định AI mới.',
    takeawayForYou: 'Trong công việc hằng ngày, ưu tiên giải quyết rủi ro có thật (dữ liệu, lỗi sai, trách nhiệm) trước khi tranh luận kịch bản viễn tưởng.',
  },
  {
    id: 'zuckerberg',
    name: 'Mark Zuckerberg',
    org: 'Meta',
    stanceGroup: 'open-market',
    stanceLabel: 'Cạnh tranh & mã nguồn mở',
    summary: 'Theo các bản tin dẫn nguồn Politico, từng bày tỏ lo ngại về việc thiết lập một cơ quan quản lý AI quốc gia.',
    takeawayForYou: 'Tranh luận AI không chỉ xoay quanh “ủng hộ an toàn” hay “chống an toàn”, mà còn là phạm vi quản lý và phân bổ quyền lực.',
  },
];

export const ALTMAN_PRINCIPLES = [
  {
    num: '01.',
    title: 'Tập trung vào nhóm nhỏ công ty tiên phong',
    desc: 'Chỉ giám sát những nhà phát triển hệ thống AI tiên tiến nhất, đặc biệt các hệ thống có khả năng gây tác hại thảm khốc.',
  },
  {
    num: '02.',
    title: 'Thiết lập ngưỡng năng lực và tiêu chuẩn an toàn chung',
    desc: 'Xem xét năng lực tổng quát, năng lực cụ thể, độ tin cậy về căn chỉnh hành vi (alignment) và an ninh trung tâm dữ liệu; muốn vượt ngưỡng phải chứng minh biện pháp bảo vệ.',
  },
  {
    num: '03.',
    title: 'Có thể đặt giới hạn năng lực AI tương quan với con người',
    desc: 'Mục tiêu nêu ra là duy trì quyền kiểm soát tương lai của con người. Đây là đề xuất chính sách, chưa phải giới hạn kỹ thuật đã xác định hay quy định có hiệu lực.',
  },
  {
    num: '04.',
    title: 'Khung quản lý cấp liên bang',
    desc: 'Cho rằng một khuôn khổ quốc gia thống nhất phù hợp hơn việc mỗi bang tự xây dựng quy định riêng lẻ.',
  },
  {
    num: '05.',
    title: 'Thúc đẩy tiêu chuẩn quốc tế',
    desc: 'Về lâu dài, cơ quan liên bang có thể dẫn dắt xây dựng tiêu chuẩn quốc tế về an toàn, bảo mật và phân phối lợi ích công nghệ.',
  },
];

export interface CriticalCheck {
  id: string;
  title: string;
  detail: string;
}

export const CRITICAL_CHECKS: CriticalCheck[] = [
  {
    id: 'c1',
    title: 'Lời tuyên bố không phải phép đo độc lập',
    detail: 'Người đứng đầu doanh nghiệp AI có động cơ thương mại và chính sách; luôn tìm thêm đánh giá độc lập để đối chiếu.',
  },
  {
    id: 'c2',
    title: '“Thông minh hơn” bắt buộc phải kèm định nghĩa',
    detail: 'Không có một chỉ số duy nhất đủ đại diện cho toàn bộ trí tuệ con người và AI; hãy giữ nguyên giới hạn “ở một số khía cạnh”.',
  },
  {
    id: 'c3',
    title: '“Làm chậm năng lực” cần dữ liệu và kiểm toán',
    detail: 'Không coi lời tự tuyên bố của công ty phát triển là bằng chứng đầy đủ nếu thiếu tiêu chí và kiểm toán bên ngoài.',
  },
  {
    id: 'c4',
    title: 'Đề xuất cơ quan quản lý chưa phải luật',
    detail: 'Phân biệt rõ giữa ý tưởng chính sách được nêu trên báo với quy định hoặc giới hạn thực sự đang có hiệu lực.',
  },
  {
    id: 'c5',
    title: 'Không đồng nhất AGI với siêu trí tuệ',
    detail: 'Đây là các khái niệm khác nhau về mức độ, chưa có định nghĩa và phép thử thống nhất hoàn toàn trong ngành.',
  },
];

export interface AssessmentPillar {
  id: string;
  title: string;
  question: string;
  differenceNote: string;
  recommendedAction: string;
  categoryLabel: string;
}

export const ASSESSMENT_PILLARS: AssessmentPillar[] = [
  {
    id: 'p1',
    title: 'Đặt câu hỏi cụ thể',
    question: 'Tôi thay câu hỏi “AI có giỏi hơn người không?” bằng tiêu chí rõ: việc nào, điều kiện nào, đo bằng gì và lặp lại ổn định không.',
    differenceNote: 'AI trả lời theo yêu cầu bạn đặt; người đặt câu hỏi đúng tạo ra khác biệt lớn nhất.',
    recommendedAction: 'Viết lại 1 mục tiêu công việc tuần này theo đủ 5 tiêu chí: ai, nhiệm vụ nào, điều kiện, thước đo, độ ổn định.',
    categoryLabel: 'Tư duy đánh giá',
  },
  {
    id: 'p2',
    title: 'Đọc tin có bộ lọc',
    question: 'Khi gặp phát biểu hoặc tin tức lớn về AI, tôi phân biệt rõ lời tuyên bố cá nhân, nghiên cứu độc lập và đề xuất chưa thành luật.',
    differenceNote: 'Giúp bạn nâng cấp bình tĩnh theo bằng chứng, không chạy theo khẩu hiệu hay hoang mang.',
    recommendedAction: 'Áp dụng bộ lọc 5 điểm kiểm chứng cho 1 bài báo công nghệ trước khi chia sẻ hoặc thay đổi kế hoạch.',
    categoryLabel: 'Kiểm chứng độc lập',
  },
  {
    id: 'p3',
    title: 'Phân rã quy trình thực tế',
    question: 'Tôi tách rõ phần việc lặp lại có đầu vào/đầu ra rõ ràng khỏi phần việc dài hạn, ngoại lệ khó xác minh.',
    differenceNote: 'Biết nơi nào nên tăng tốc bằng AI và nơi nào cần tập trung năng lực phán đoán của mình.',
    recommendedAction: 'Liệt kê 5 tác vụ trong tuần, tách rõ nhóm lặp lại (thử dùng AI) và nhóm phán đoán/ngoại lệ (tự chủ trì).',
    categoryLabel: 'Thiết kế công việc',
  },
  {
    id: 'p4',
    title: 'Đo lường & kiểm tra chéo',
    question: 'Tôi luôn thử nghiệm AI trên dữ liệu đại diện, có người kiểm tra kết quả và theo dõi thời gian, chi phí, tỷ lệ lỗi.',
    differenceNote: 'Tránh rơi vào “ảo giác điểm thi cao” khi đưa công cụ vào việc thật.',
    recommendedAction: 'Ghi chép ngắn 1 tuần về thời gian tiết kiệm, số lỗi phát hiện và chất lượng kết quả khi dùng AI.',
    categoryLabel: 'Đảm bảo chất lượng',
  },
  {
    id: 'p5',
    title: 'Giữ quyền quyết định & dự phòng',
    question: 'Tôi không giao quyết định rủi ro cao cho hệ thống chưa được kiểm chứng và luôn giữ phương án quay lại xử lý thủ công.',
    differenceNote: 'AI gợi ý phương án, còn con người chịu trách nhiệm thực tế và kiểm soát rủi ro.',
    recommendedAction: 'Xác định 2 quyết định rủi ro cao trong công việc bắt buộc phải tự duyệt và lập quy trình dự phòng thủ công.',
    categoryLabel: 'Trách nhiệm & kiểm soát',
  },
  {
    id: 'p6',
    title: 'Bảo mật, phân quyền & lưu vết',
    question: 'Tôi kiểm soát dữ liệu nhạy cảm đưa vào AI, rõ ai được phép dùng ở mức nào và có lưu vết các quyết định quan trọng.',
    differenceNote: 'Nâng cấp từ người dùng cá nhân tự phát thành người làm việc chuyên nghiệp và đáng tin cậy.',
    recommendedAction: 'Tự rà lại quy tắc dữ liệu của cá nhân/nhóm: loại thông tin nào tuyệt đối không đưa lên công cụ ngoài.',
    categoryLabel: 'Kỷ luật vận hành',
  },
];

export const PRACTICAL_WORKFLOW_STEPS = [
  {
    num: '01.',
    title: 'Liệt kê việc lặp lại, rõ đầu vào – đầu ra',
    detail: 'Bắt đầu từ quy trình cụ thể thay vì khẩu hiệu “AI thay thế con người”.',
  },
  {
    num: '02.',
    title: 'Thử nghiệm trên dữ liệu đại diện, có người kiểm tra',
    detail: 'Không đánh giá qua một ví dụ demo đẹp nhất.',
  },
  {
    num: '03.',
    title: 'Đo thời gian, chi phí, tỷ lệ lỗi và ngoại lệ',
    detail: 'Quyết định mở rộng dựa trên số liệu công việc thực tế.',
  },
  {
    num: '04.',
    title: 'Giữ quyền quyết định rủi ro cao',
    detail: 'Không giao hệ thống chưa được kiểm chứng tự xử lý các ca có hậu quả lớn.',
  },
  {
    num: '05.',
    title: 'Bảo mật, phân quyền, lưu vết & dự phòng thủ công',
    detail: 'Đảm bảo luôn quay lại được quy trình chuẩn khi AI sai hoặc ngừng hoạt động.',
  },
];

export type ActionStatus = 'todo' | 'in_progress' | 'done';

export interface RoadmapAction {
  id: string;
  title: string;
  category: string;
  source: string;
  status: ActionStatus;
  isCustom?: boolean;
}

export const DEFAULT_ROADMAP: RoadmapAction[] = [
  {
    id: 'rm-1',
    title: 'Tách 5 công việc lặp lại hằng tuần khỏi các việc cần phán đoán và xử lý ngoại lệ',
    category: 'Thiết kế công việc',
    source: 'Báo cáo mục 8',
    status: 'todo',
  },
  {
    id: 'rm-2',
    title: 'Thử nghiệm AI trên 1 quy trình thật với dữ liệu đại diện và ghi lại tỷ lệ lỗi cần sửa',
    category: 'Đảm bảo chất lượng',
    source: 'Báo cáo mục 8',
    status: 'todo',
  },
  {
    id: 'rm-3',
    title: 'Dùng bộ 5 câu hỏi cụ thể (vượt ai, việc gì, điều kiện, đo bằng gì, ổn định không) khi đọc tin AI mới',
    category: 'Kiểm chứng độc lập',
    source: 'Báo cáo mục 4 & 7',
    status: 'todo',
  },
  {
    id: 'rm-4',
    title: 'Viết rõ quy tắc bảo mật cá nhân: dữ liệu nào không đưa vào AI và bước dự phòng thủ công',
    category: 'Trách nhiệm & kiểm soát',
    source: 'Báo cáo mục 8',
    status: 'todo',
  },
];

export interface ReportSource {
  id: number;
  publisher: string;
  date: string;
  title: string;
  url: string;
}

export const REPORT_SOURCES: ReportSource[] = [
  {
    id: 1,
    publisher: 'TechCrunch',
    date: '23/12/2026',
    title: 'Sam Altman proposes a new federal agency, says AI safety requires the attention of the federal government',
    url: 'https://techcrunch.com/2026/12/23/sam-altman-proposes-a-new-federal-agency-says-ai-safety-requires-the-attention-of-the-federal-government/',
  },
  {
    id: 2,
    publisher: 'Associated Press / The Guardian',
    date: '24/12/2026',
    title: 'OpenAI chief Sam Altman calls for greater AI oversight',
    url: 'https://www.theguardian.com/technology/2026/dec/24/openai-sam-altman-ai',
  },
  {
    id: 3,
    publisher: 'OpenAI',
    date: '30/11/2026',
    title: 'People must remain in control of the future',
    url: 'https://openai.com/index/people-must-remain-in-control-of-the-future/',
  },
  {
    id: 4,
    publisher: 'The Next Web',
    date: '12/2026',
    title: 'Sam Altman asks for a federal agency to limit how smart AI can be',
    url: 'https://thenextweb.com/news/sam-altman-federal-ai-agency-limit-how-smart',
  },
  {
    id: 5,
    publisher: 'OECD',
    date: '2026',
    title: 'Exploring possible AI trajectories through 2030',
    url: 'https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/02/exploring-possible-ai-trajectories-through-2030_b6fb75d9/cb41117a-en.pdf',
  },
  {
    id: 6,
    publisher: 'International AI Safety Report',
    date: '2026',
    title: 'International AI Safety Report 2026',
    url: 'https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026',
  },
  {
    id: 7,
    publisher: 'AI & Society / Wiley',
    date: '2026',
    title: 'Six principles for evaluating cognitive capabilities in AI models',
    url: 'https://onlinelibrary.wiley.com/doi/10.1002/aaai.70061',
  },
  {
    id: 8,
    publisher: 'Reuters',
    date: '02/09/2026',
    title: 'Nvidia CEO urges G20 to avoid AI rules based on theoretical harms',
    url: 'https://www.reuters.com/business/media-telecom/nvidia-ceo-urges-g20-avoid-ai-rules-theoretical-harms-2026-09-02/',
  },
];

export const KEY_DISTINCTION_STRIP = [
  {
    value: '23/12/2026',
    label: 'Phát biểu gốc được xác nhận',
    note: 'TechCrunch & AP xác nhận; không nói AI vượt con người về mọi mặt',
  },
  {
    value: '5 nhóm',
    label: 'Vùng AI đạt hiệu suất cao',
    note: 'Khi mục tiêu, dữ liệu và tiêu chí đánh giá tương đối rõ ràng',
  },
  {
    value: '5 lỗ hổng',
    label: 'Hạn chế của bài kiểm tra AI',
    note: 'Theo OECD: điểm thi cao chưa bảo đảm độ tin cậy ngoài thực tế',
  },
  {
    value: '5 bước',
    label: 'Quy trình ứng dụng thực tế',
    note: 'Kiểm chứng, đo sai số và luôn giữ quyền kiểm soát của con người',
  },
];
