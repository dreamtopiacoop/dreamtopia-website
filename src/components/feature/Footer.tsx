export default function Footer() {
  return (
    <footer className="w-full bg-foreground-950 text-foreground-300 px-4 md:px-10 lg:px-20 py-10">
      <div className="flex flex-col lg:flex-row justify-between gap-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-background-50 p-1">
              <img
                src="https://storage.helloreaddy.io/project_files/5f39c182-0a41-433e-b594-8c6676606105/8a81cb96-34a7-48b2-bb6f-d438cebcb1bb_compressed_--.webp"
                alt="협동조합 드림토피아 로고"
                title="협동조합 드림토피아"
                className="h-full w-full object-contain"
              />
            </span>
            <p className="font-heading font-extrabold text-xl text-background-50">드림토피아</p>
          </div>
          <p className="mt-2 text-sm">학생 · 취업 · 창업 · 기업 · 리서치 · 전통시장활성화 교육컨설팅</p>
          <ul className="mt-5 space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <i className="ri-map-pin-line mt-0.5 text-primary-400"></i>
              <span>부산광역시 동구 중앙대로 274번길 4(동아빌딩)</span>
            </li>
            <li className="flex items-start gap-2">
              <i className="ri-phone-line mt-0.5 text-primary-400"></i>
              <a href="tel:0518933600" className="hover:text-background-50 cursor-pointer">051-893-3600</a>
            </li>
            <li className="flex items-start gap-2">
              <i className="ri-printer-line mt-0.5 text-primary-400"></i>
              <span>Fax <span className="whitespace-nowrap">051-853-3601</span></span>
            </li>
            <li className="flex items-start gap-2">
              <i className="ri-mail-line mt-0.5 text-primary-400"></i>
              <a href="mailto:dreamtopia_coop@naver.com" className="hover:text-background-50 cursor-pointer">dreamtopia_coop@naver.com</a>
            </li>
            <li className="flex items-start gap-2">
              <i className="ri-file-list-3-line mt-0.5 text-primary-400"></i>
              <span>사업자등록번호 <span className="whitespace-nowrap">379-88-00864</span></span>
            </li>
          </ul>
        </div>
        <div className="lg:self-end lg:text-right">
          <p className="text-xs text-foreground-500">상담 시간 · 평일 09:00 ~ 18:00</p>
          <p className="mt-2 text-xs text-foreground-500">© 2026 Dreamtopia. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}