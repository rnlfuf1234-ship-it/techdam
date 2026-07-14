import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">T</div>
              <span className="font-bold text-white text-lg">Techdam</span>
            </div>
            <p className="text-sm leading-relaxed">검증된 기술자와 발주자를 연결하는<br />건설 인력 매칭 플랫폼</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">서비스</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/matching" className="hover:text-white">인력 매칭</Link></li>
              <li><Link href="/equipment" className="hover:text-white">장비 거래</Link></li>
              <li><Link href="/community" className="hover:text-white">커뮤니티</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">고객지원</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-white">자주 묻는 질문</Link></li>
              <li><Link href="#" className="hover:text-white">이용약관</Link></li>
              <li><Link href="#" className="hover:text-white">개인정보처리방침</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">문의</h4>
            <ul className="space-y-2 text-sm">
              <li>02-1234-5678</li>
              <li>contact@howon.co.kr</li>
              <li>서울시 강남구 테헤란로 123</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-2 text-sm">
          <p>© 2025 호원건설. All rights reserved.</p>
          <p>Powered by Readdy</p>
        </div>
      </div>
    </footer>
  );
}
