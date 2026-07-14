import Link from 'next/link';

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-blue-700 rounded-xl flex items-center justify-center text-white font-bold">T</div>
            <span className="font-bold text-gray-900 text-xl">Techdam</span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">회원가입</h1>
          <p className="text-gray-500 text-sm mt-1">Techdam에 오신 것을 환영합니다</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          {/* Account type */}
          <div className="mb-6">
            <p className="text-sm font-medium text-gray-700 mb-3">가입 유형</p>
            <div className="grid grid-cols-2 gap-3">
              <button className="border-2 border-blue-600 rounded-xl p-4 text-center bg-blue-50">
                <div className="text-2xl mb-1">👷</div>
                <p className="text-sm font-medium text-blue-700">기술자</p>
                <p className="text-xs text-gray-500">일자리 찾기</p>
              </button>
              <button className="border-2 border-gray-200 rounded-xl p-4 text-center hover:border-gray-300">
                <div className="text-2xl mb-1">🏢</div>
                <p className="text-sm font-medium text-gray-700">발주자</p>
                <p className="text-xs text-gray-500">기술자 구하기</p>
              </button>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">이름 <span className="text-red-500">*</span></label>
              <input className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-400" placeholder="홍길동" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">이메일 <span className="text-red-500">*</span></label>
              <input type="email" className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-400" placeholder="example@email.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">연락처 <span className="text-red-500">*</span></label>
              <input type="tel" className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-400" placeholder="010-1234-5678" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">비밀번호 <span className="text-red-500">*</span></label>
              <input type="password" className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-400" placeholder="8자 이상 입력" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">비밀번호 확인 <span className="text-red-500">*</span></label>
              <input type="password" className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-400" placeholder="비밀번호 재입력" />
            </div>
          </div>

          <div className="space-y-2 mb-6 text-sm text-gray-600">
            <label className="flex items-start gap-2 cursor-pointer">
              <input type="checkbox" className="mt-0.5 rounded" />
              <span>이용약관 동의 <span className="text-red-500">*</span> <Link href="#" className="text-blue-600">[보기]</Link></span>
            </label>
            <label className="flex items-start gap-2 cursor-pointer">
              <input type="checkbox" className="mt-0.5 rounded" />
              <span>개인정보 처리방침 동의 <span className="text-red-500">*</span> <Link href="#" className="text-blue-600">[보기]</Link></span>
            </label>
            <label className="flex items-start gap-2 cursor-pointer">
              <input type="checkbox" className="mt-0.5 rounded" />
              <span>마케팅 수신 동의 (선택)</span>
            </label>
          </div>

          <button className="w-full bg-blue-700 text-white py-3 rounded-xl text-sm font-medium hover:bg-blue-800">회원가입</button>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          이미 계정이 있으신가요?{' '}
          <Link href="/login" className="text-blue-600 font-medium hover:underline">로그인</Link>
        </p>
      </div>
    </div>
  );
}
