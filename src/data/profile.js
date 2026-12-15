export const cv = './CV-DevOps-Intern.html'
export const email = 'trancuong13112005@gmail.com'
export const github = 'https://github.com/lucastran05'
export const linkedin = 'https://www.linkedin.com/in/tran-quoc-cuong-b4a72730a/'
export const name = 'Trần Quốc Cường'
export const projects = [
  {
    title: 'Network Defense Exercises on the KYPO Cyber Range',
    titleVi: 'Triển khai các bài tập phòng thủ mạng trên thao trường mạng KYPO',
    type: 'Student Research',
    date: '2026',
    tech: 'Linux, OpenStack, Kubernetes (k3s), Helm, YAML, Terraform',
    en: [
      'OpenStack and CyberRangeCZ (CRCZ) deployment and administration.',
      'I redeployed OpenStack and CRCZ from their open-source repositories, using Helm to deploy CRCZ services on Kubernetes (k3s).',
      'I configured and maintained network connectivity between CRCZ and OpenStack. When VM connections became unstable, I checked network bridges, routes, security groups and MTU settings.',
      'I wrote YAML files defining the virtual machines for the labs. CRCZ used Terraform to provision those machines on OpenStack. Our team verified the deployment across two training scenarios.',
    ],
    vi: [
      'Triển khai và quản trị hạ tầng OpenStack và CyberRangeCZ (CRCZ).',
      'Tôi triển khai lại OpenStack và CRCZ từ mã nguồn mở của hai dự án, dùng Helm để triển khai các dịch vụ CRCZ trên Kubernetes (k3s).',
      'Tôi cấu hình và duy trì kết nối mạng giữa CRCZ và OpenStack. Khi kết nối tới máy ảo không ổn định, tôi kiểm tra network bridge, bảng định tuyến, security group và MTU để khoanh vùng nguyên nhân.',
      'Tôi viết các tệp YAML để khai báo máy ảo cho bài thực hành. Dựa trên các khai báo này, CRCZ dùng Terraform để tạo máy ảo trên OpenStack. Nhóm đã kiểm chứng hệ thống qua hai kịch bản phòng thủ mạng.',
    ],
  },
  {
    title: 'Linux Log Anomaly Detection',
    hidden: true,
    type: 'Monitoring',
    date: '03–04 / 2026',
    tech: 'Linux, Python, pandas, scikit-learn',
    url: github + '/linux-log-anomaly-detection-PYP',
    en: [
      'Real-time analysis of Linux authentication logs.',
      'Parsed login events from /var/log/auth.log and exported timestamps, users, IP addresses and outcomes to CSV.',
      'Used Isolation Forest to flag unusual login frequency, failed attempts per minute and unique IP counts. Tested the model with simulated logins.',
    ],
    vi: [
      'Phân tích log đăng nhập Linux theo thời gian thực.',
      'Đọc sự kiện từ /var/log/auth.log và xuất thời gian, tên người dùng, IP và kết quả đăng nhập ra CSV.',
      'Dùng Isolation Forest để phát hiện bất thường theo tần suất đăng nhập, số lần thất bại mỗi phút và số IP khác nhau. Kiểm thử bằng dữ liệu đăng nhập mô phỏng.',
    ],
  },
  {
    title: 'Pac4j JWT Patch Review',
    hidden: true,
    type: 'Security',
    date: '05–06 / 2026',
    tech: 'Java, JWT, JWE, pac4j, Spring Boot',
    url: 'https://hackmd.io/@a3oVEmssREaHsbt5Z_FZmQ/ByNyUNd-Me',
    en: [
      'Authentication changes in pac4j-jwt after CVE-2026-29000.',
      'Compared token validation before and after the patch across the 4.x, 5.x and 6.x branches.',
    ],
    vi: [
      'Thay đổi trong cơ chế xác thực của pac4j-jwt sau CVE-2026-29000.',
      'Đối chiếu quá trình xác thực token trước và sau bản vá trên ba nhánh 4.x, 5.x và 6.x.',
    ],
  },
  {
    title: 'Fast-JWT Algorithm Review',
    hidden: true,
    type: 'Security',
    date: '02–03 / 2026',
    tech: 'Node.js, JWT, Express, fast-jwt',
    url: 'https://hackmd.io/@a3oVEmssREaHsbt5Z_FZmQ/SJwL5Q_i-x',
    en: [
      'Signature verification in fast-jwt and CVE-2023-48223.',
      'Reviewed signature checks and documented how to restrict the set of accepted signing algorithms.',
    ],
    vi: [
      'Kiểm tra chữ ký trong fast-jwt và CVE-2023-48223.',
      'Rà soát bước kiểm tra chữ ký và ghi lại cách giới hạn thuật toán ký được chấp nhận.',
    ],
  },
]

export const skills = [
  ['Containers', 'Docker, Kubernetes'],
  ['Cloud & OS', 'AWS (EC2, S3, IAM), OpenStack, Linux'],
  ['CI/CD', 'GitLab CI (basic), Argo'],
  ['Networking', 'TCP/IP, DNS, SSH, HTTP/HTTPS'],
  ['Tools', 'Git, Vault, Wireshark'],
  ['Programming', 'Python, JavaScript'],
]
export const certificates = [
  ['PTIT & Samsung · 2025', 'Penetration Testing: A Hands-On Approach'],
  [
    'Coursera · 2024',
    'Linux Introduction',
    'https://coursera.org/share/2e0d1138eab88044dbc885f3fb13a625',
  ],
  [
    'IBM · 2024',
    'Cybersecurity Foundations',
    'https://coursera.org/share/a4b8b1423ec834ea0b7a0dc40fcb2956',
  ],
  ['British Council · 2024', 'Aptis ESOL · B2 (CEFR)'],
]
export const awards = [
  ['PTIT CTF', '2025 + 2026', 'Honorable mention', 'Giải khuyến khích'],
  ['ProCon PTIT', '2026', 'Third prize', 'Giải ba'],
  ['PTIT AI Challenge', '2025', 'Third prize', 'Giải ba'],
  ['P-Innovation', '2025', 'Top 8 · EcoFundX', 'Top 8 · EcoFundX'],
]
