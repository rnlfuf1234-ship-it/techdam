import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-blue-700 rounded-xl flex items-center justify-center text-white font-bold">T</div>
            <span className="font-bold text-gray-900 text-xl">Techdam</span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">로그인</h1>
          <p className="text-gray-500 text-sm mt-1">계정에 로그인하세요</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">이메일</label>
              <input type="email" className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-400" placeholder="example@email.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">비밀번호</label>
              <input type="password" className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-400" placeholder="비밀번호를 입력하세요" />
            </div>
          </div>

          <div className="flex items-center justify-between mb-6 text-sm">
            <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
              <input type="checkbox" className="rounded" />
              로그인 상태 유지
            </label>
            <Link href="#" className="text-blue-600 hover:underline">비밀번호 찾기</Link>
          </div>

          <button className="w-full bg-blue-700 text-white py-3 rounded-xl text-sm font-medium hover:bg-blue-800 mb-4">로그인</button>

          <div className="relative mb-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200" /></div>
            <div className="relative text-center"><span className="bg-white px-3 text-xs text-gray-400">또는</span></div>
          </div>

          <div className="space-y-2">
            <button className="w-full border border-gray-200 py-3 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center justify-center gap-2">
              <span className="text-lg">G</span> Google로 로그인
            </button>
            <button className="w-full bg-yellow-400 py-3 rounded-xl text-sm font-medium text-yellow-900 hover:bg-yellow-500 flex items-center justify-center gap-2">
              <span className="text-lg">K</span> 카카오로 로그인
            </button>
            <button className="w-full bg-green-500 py-3 rounded-xl text-sm font-medium text-white hover:bg-green-600 flex items-center justify-center gap-2">
              <span className="text-lg">N</span> 네이버로 로그인
            </button>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          계정이 없으신가요?{' '}
          <Link href="/signup" className="text-blue-600 font-medium hover:underline">회원가입</Link>
        </p>
      </div>
    </div>
  );
}
