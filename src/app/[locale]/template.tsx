// template.tsx được remount mỗi lần điều hướng → animation entrance chạy lại
// cho từng trang khi lần đầu vào mục đó.
export default function Template({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="animate-page-in">{children}</div>;
}
